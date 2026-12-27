// Post-traitement (v1.16) : rendu HDR dans une cible flottante, bloom séparable (seuil doux,
// deux passes de flou gaussien), étalonnage par chapitre (exposition, teinte, contraste,
// saturation, lift), vignette, grain, scanlines, aberration chromatique, distorsion de chaleur,
// FXAA et anticrénelage MSAA en qualité « haut ». Trois qualités : bas / moyen / haut.

import * as THREE from 'three';

import {
  DEFAULT_MOOD,
  POST_QUALITY,
  type PostMood,
  type QualityLevel,
} from './renderData';

export { DEFAULT_MOOD, POST_QUALITY };
export type { PostMood, QualityLevel };

/** En qualité « haut », le rendu interne ne descend pas sous « moyen » (MSAA + bloom). */
const RENDER_FLOOR: Record<QualityLevel, QualityLevel> = { low: 'low', medium: 'medium', high: 'high' };

const VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

// ---------------------------------------------------------------- bright pass
const BRIGHT_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D tScene;
uniform vec2 uTexel;
uniform float uThreshold;
uniform float uKnee;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tScene, vUv + uTexel * vec2(-0.5, -0.5)).rgb;
  c += texture2D(tScene, vUv + uTexel * vec2(0.5, -0.5)).rgb;
  c += texture2D(tScene, vUv + uTexel * vec2(-0.5, 0.5)).rgb;
  c += texture2D(tScene, vUv + uTexel * vec2(0.5, 0.5)).rgb;
  c *= 0.25;
  float br = max(c.r, max(c.g, c.b));
  float soft = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
  soft = soft * soft / (4.0 * uKnee + 0.0001);
  float contrib = max(soft, br - uThreshold) / max(br, 0.0001);
  gl_FragColor = vec4(c * contrib, 1.0);
}
`;

// ---------------------------------------------------------------- flou séparable
const BLUR_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D tMap;
uniform vec2 uDir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tMap, vUv).rgb * 0.227027;
  c += (texture2D(tMap, vUv + uDir * 1.384615).rgb + texture2D(tMap, vUv - uDir * 1.384615).rgb) * 0.316216;
  c += (texture2D(tMap, vUv + uDir * 3.230769).rgb + texture2D(tMap, vUv - uDir * 3.230769).rgb) * 0.070270;
  gl_FragColor = vec4(c, 1.0);
}
`;

// ---------------------------------------------------------------- composition + étalonnage
const COMPOSITE_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform vec2 uResolution;
uniform vec2 uTexel;
uniform float uSharpen;
uniform float uTime;
uniform float uDamage;
uniform float uLow;
uniform float uAberr;
uniform float uBaseAberr;
uniform float uScan;
uniform float uGrain;
uniform float uHeat;
uniform float uVignette;
uniform float uFlash;
uniform float uExposure;
uniform vec3 uTint;
uniform vec3 uLift;
uniform float uSat;
uniform float uContrast;
uniform float uBloom;
uniform float uBloomOn;
// v1.41 : halation filmique — frange chaude autour des hautes lumières (même échantillon de bloom).
uniform float uHalo;
// v1.45 : proximité de la caméra à une source lumineuse (0 = loin, 1 = tout près) — baisse du halo additif.
uniform float uHaloNear;
// v1.38 : étalonnage par chapitre — virage ombres / hautes lumières, teinte du halo, traînée anamorphique, courbe en S.
uniform vec3 uShadowTint;
uniform vec3 uHighTint;
uniform vec3 uBloomTint;
uniform float uStreak;
uniform float uCurve;
// v1.40 : fondu au noir des transitions de niveau.
uniform float uFade;
varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

vec3 aces(vec3 x) {
  const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

vec3 sampleScene(vec2 uv) {
  return texture2D(tScene, uv).rgb;
}

void main() {
  vec2 uv = vUv;

  // Distorsion de chaleur, plus forte en bas de l'écran (sang au sol).
  float heat = uHeat * smoothstep(0.55, 1.0, uv.y);
  uv.x += sin(uv.y * 80.0 + uTime * 5.0) * 0.0016 * heat;
  uv.y += cos(uv.x * 50.0 + uTime * 3.7) * 0.0011 * heat;

  // Micro-vieillissement VHS vertical.
  uv.x += sin(uv.y * 6.0 + uTime * 0.6) * 0.0004;

  // v1.39 : à la touche, l'image se crispe vers le centre (léger coup de zoom) — effet d'écran bref.
  uv = mix(vec2(0.5), uv, 1.0 + uDamage * 0.018);

  // Aberration chromatique radiale (renforcée par les dégâts). v1.40 : base légèrement plus sensible.
  vec2 dir = uv - 0.5;
  float ab = uAberr + uBaseAberr + 0.0004 + uDamage * 0.007;
  vec3 col;
  col.r = sampleScene(uv + dir * ab).r;
  col.g = sampleScene(uv).g;
  col.b = sampleScene(uv - dir * ab).b;

  // v1.36 : accentuation légère (masque flou 4 voisins) — arêtes, reflets et silhouettes plus nets.
  vec3 nb = (
    sampleScene(uv + vec2(uTexel.x, 0.0)) +
    sampleScene(uv - vec2(uTexel.x, 0.0)) +
    sampleScene(uv + vec2(0.0, uTexel.y)) +
    sampleScene(uv - vec2(0.0, uTexel.y))
  ) * 0.25;
  col += (col - nb) * uSharpen;

  // v1.37 : bord de champ adouci (léger flou radial hors du centre de visée, lecture du combat intacte).
  float edge = smoothstep(0.44, 1.04, length(dir * vec2(1.0, 0.9)));
  if (edge > 0.001) {
    vec3 far = (
      sampleScene(uv + vec2(uTexel.x * 2.4, uTexel.y * 1.5)) +
      sampleScene(uv + vec2(-uTexel.x * 2.4, uTexel.y * 1.5)) +
      sampleScene(uv + vec2(uTexel.x * 2.4, -uTexel.y * 1.5)) +
      sampleScene(uv + vec2(-uTexel.x * 2.4, -uTexel.y * 1.5))
    ) * 0.25;
    col = mix(col, far, edge * 0.6);
  }

  // Bloom (déjà linéaire, ajouté avant le tone mapping pour un halo HDR).
  // v1.45 : les surfaces proches très claires (HDR > 1,15) reçoivent moins de bloom et de halo additif :
  // le modèle garde ses formes au lieu de brûler. Les zones sombres et moyennes gardent tout l'effet.
  float sceneHot = max(col.r, max(col.g, col.b));
  float hot = smoothstep(1.15, 2.4, sceneHot);
  if (uBloomOn > 0.5) {
    vec3 bloom = texture2D(tBloom, uv).rgb * uBloomTint;
    // v1.38 : traînée horizontale anamorphique autour des hautes lumières.
    // v1.40 : quatre lectures au lieu de six (±1, ±2 pas, la seconde paire plus faible) — même traînée, deux lectures de moins.
    if (uStreak > 0.001) {
      vec2 sx = vec2(uTexel.x * 6.0, 0.0);
      vec3 st =
        texture2D(tBloom, uv + sx).rgb + texture2D(tBloom, uv - sx).rgb +
        (texture2D(tBloom, uv + sx * 2.0).rgb + texture2D(tBloom, uv - sx * 2.0).rgb) * 0.62;
      bloom += st * (uStreak / 4.1) * uBloomTint;
    }
    col += bloom * uBloom * (1.0 - 0.55 * hot);
    // v1.41 : halation — frange rouge-orangée autour des lampes, braises et explosions, sans lecture de plus.
    // v1.45 : halation réduite sur les surfaces brûlantes et quand la caméra est près d'une source.
    col += bloom * vec3(1.0, 0.34, 0.16) * uHalo * (1.0 - 0.55 * uHaloNear) * (1.0 - 0.72 * hot);
  }

  // Exposition + teinte du chapitre, puis tone mapping filmique (ACES).
  // v1.45 : épaulement doux des hautes lumières au-delà de 0,9 (linéaire) — les surfaces très claires
  // gardent leur détail ; tout ce qui est sous 0,9 n'est pas touché, l'image ne s'assombrit pas.
  vec3 hdr = col * uExposure * uTint;
  vec3 over = max(hdr - vec3(0.9), vec3(0.0));
  hdr -= over * (1.0 - 1.0 / (1.0 + over * 0.9));
  col = aces(hdr);

  // Encodage gamma (sRGB approché) puis étalonnage subjectif.
  col = pow(col, vec3(1.0 / 2.2));
  col = (col - 0.5) * uContrast + 0.5 + uLift;
  // v1.38 : courbe en S douce (noirs plus denses, hautes lumières plus fermes).
  vec3 cc = clamp(col, 0.0, 1.0);
  col = mix(col, cc * cc * (3.0 - 2.0 * cc), uCurve);
  float l = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(l), col, uSat);
  // v1.37 : virage couleur cinéma — ombres froides, hautes lumières chaudes.
  // v1.38 : couleurs du virage propres à chaque chapitre (uniforms lues dans PostMood).
  vec3 split = mix(uShadowTint, uHighTint, smoothstep(0.16, 0.84, l));
  col *= split;
  col = clamp(col, 0.0, 1.0);

  // Grain animé (v1.41 : plus discret dans les hautes lumières, un peu plus présent dans les ombres).
  float g = hash(vUv * uResolution + fract(uTime) * 133.0) - 0.5;
  float lumG = dot(col, vec3(0.299, 0.587, 0.114));
  col += g * uGrain * mix(1.08, 0.62, clamp(lumG, 0.0, 1.0));

  // Scanlines fines.
  float scan = sin(vUv.y * uResolution.y * 1.6) * 0.5 + 0.5;
  col *= mix(1.0, scan * 0.6 + 0.7, uScan);

  // Vignette sombre sculptée (v1.38 : coins et bord bas un peu plus denses ; v1.40 : coins encore un peu creusés).
  float vig = smoothstep(0.99, 0.27, length(dir * vec2(1.02, 1.1)));
  col *= mix(1.0, vig, uVignette);

  // Vignette rouge à bas PV.
  col = mix(col, vec3(0.62, 0.015, 0.02), uLow * (1.0 - vig) * 0.85);

  // Flash de dégâts / parry.
  col = mix(col, vec3(0.85, 0.05, 0.04), uDamage * 0.4);
  // v1.39 : liseré rouge qui serre les bords de l'écran quand le joueur est touché.
  col = mix(col, vec3(0.9, 0.06, 0.04), uDamage * (1.0 - vig) * 0.55);
  // Légère désaturation au centre pour marquer le coup.
  float lumHit = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(col, vec3(lumHit), uDamage * 0.18);
  col = mix(col, vec3(1.0, 0.97, 0.92), uFlash * 0.55);

  // v1.38 : tramage fin pour supprimer les bandes dans les dégradés sombres.
  col += (hash(vUv * uResolution + 7.0) - 0.5) * (1.5 / 255.0);

  // v1.40 : fondu au noir à l'entrée d'un niveau (0 = normal, 1 = noir).
  col = mix(clamp(col, 0.0, 1.0), vec3(0.0), uFade);

  gl_FragColor = vec4(col, 1.0);
}
`;

// ---------------------------------------------------------------- FXAA + présentation
const FXAA_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D tImage;
uniform vec2 uTexel;
uniform float uOn;
varying vec2 vUv;

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

void main() {
  vec3 rgbM = texture2D(tImage, vUv).rgb;
  if (uOn < 0.5) {
    gl_FragColor = vec4(rgbM, 1.0);
    return;
  }
  vec3 rgbNW = texture2D(tImage, vUv + vec2(-1.0, -1.0) * uTexel).rgb;
  vec3 rgbNE = texture2D(tImage, vUv + vec2(1.0, -1.0) * uTexel).rgb;
  vec3 rgbSW = texture2D(tImage, vUv + vec2(-1.0, 1.0) * uTexel).rgb;
  vec3 rgbSE = texture2D(tImage, vUv + vec2(1.0, 1.0) * uTexel).rgb;
  float lM = luma(rgbM);
  float lNW = luma(rgbNW);
  float lNE = luma(rgbNE);
  float lSW = luma(rgbSW);
  float lSE = luma(rgbSE);
  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
  float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  if (lMax - lMin < max(0.0312, lMax * 0.125)) {
    gl_FragColor = vec4(rgbM, 1.0);
    return;
  }
  vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), ((lNW + lSW) - (lNE + lSE)));
  float dirReduce = max((lNW + lNE + lSW + lSE) * 0.25 * 0.03125, 0.0078125);
  float rcpDirMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + dirReduce);
  dir = clamp(dir * rcpDirMin, vec2(-8.0), vec2(8.0)) * uTexel;
  vec3 rgbA = 0.5 * (
    texture2D(tImage, vUv + dir * (1.0 / 3.0 - 0.5)).rgb +
    texture2D(tImage, vUv + dir * (2.0 / 3.0 - 0.5)).rgb
  );
  vec3 rgbB = rgbA * 0.5 + 0.25 * (
    texture2D(tImage, vUv + dir * -0.5).rgb +
    texture2D(tImage, vUv + dir * 0.5).rgb
  );
  float lB = luma(rgbB);
  gl_FragColor = vec4((lB < lMin || lB > lMax) ? rgbA : rgbB, 1.0);
}
`;

interface TargetOpts {
  half?: boolean;
  depth?: boolean;
  samples?: number;
  linear?: boolean;
}

export class PostFX {
  private readonly renderer: THREE.WebGLRenderer;
  private sceneRT!: THREE.WebGLRenderTarget;
  private ldrRT!: THREE.WebGLRenderTarget;
  private bloomA: THREE.WebGLRenderTarget | null = null;
  private bloomB: THREE.WebGLRenderTarget | null = null;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly quad: THREE.Mesh;
  private readonly brightMat: THREE.ShaderMaterial;
  private readonly blurMat: THREE.ShaderMaterial;
  private readonly compositeMat: THREE.ShaderMaterial;
  private readonly fxaaMat: THREE.ShaderMaterial;
  private width = 1;
  private height = 1;
  private fxW = 1;
  private fxH = 1;
  private quality: QualityLevel = 'medium';
  private pixelRatio: number;
  private mood: PostMood = {
    ...DEFAULT_MOOD,
    tint: [...DEFAULT_MOOD.tint],
    lift: [...DEFAULT_MOOD.lift],
    shadowTint: [...DEFAULT_MOOD.shadowTint],
    highTint: [...DEFAULT_MOOD.highTint],
    bloomTint: [...DEFAULT_MOOD.bloomTint],
  };
  private hdr = true;
  private bloomScale = 1;

  constructor(renderer: THREE.WebGLRenderer, quality: QualityLevel) {
    this.renderer = renderer;
    this.quality = quality;
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    this.hdr = renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float');

    this.brightMat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: BRIGHT_FRAG,
      uniforms: {
        tScene: { value: null },
        uTexel: { value: new THREE.Vector2() },
        uThreshold: { value: 0.86 },
        uKnee: { value: 0.36 },
      },
      depthTest: false,
      depthWrite: false,
    });
    this.blurMat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: BLUR_FRAG,
      uniforms: { tMap: { value: null }, uDir: { value: new THREE.Vector2() } },
      depthTest: false,
      depthWrite: false,
    });
    this.compositeMat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: COMPOSITE_FRAG,
      uniforms: {
        tScene: { value: null },
        tBloom: { value: null },
        uResolution: { value: new THREE.Vector2(1, 1) },
        uTexel: { value: new THREE.Vector2(1, 1) },
        uSharpen: { value: 0.32 },
        uTime: { value: 0 },
        uDamage: { value: 0 },
        uLow: { value: 0 },
        uAberr: { value: 0.0009 },
        uBaseAberr: { value: 0.0009 },
        uScan: { value: 0.16 },
        uGrain: { value: 0.045 },
        uHeat: { value: 0 },
        uVignette: { value: 0.62 },
        uFlash: { value: 0 },
        uExposure: { value: 1 },
        uTint: { value: new THREE.Vector3(1, 1, 1) },
        uLift: { value: new THREE.Vector3(0, 0, 0) },
        uSat: { value: 1.08 },
        uContrast: { value: 1.06 },
        uBloom: { value: 0.48 },
        uBloomOn: { value: 1 },
        uHalo: { value: 0.22 },
        uHaloNear: { value: 0 },
        uShadowTint: { value: new THREE.Vector3(0.94, 0.98, 1.06) },
        uHighTint: { value: new THREE.Vector3(1.05, 1.008, 0.95) },
        uBloomTint: { value: new THREE.Vector3(1, 1, 1) },
        uStreak: { value: 0.08 },
        uFade: { value: 0 },
        uCurve: { value: 0.18 },
      },
      depthTest: false,
      depthWrite: false,
    });
    this.fxaaMat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FXAA_FRAG,
      uniforms: { tImage: { value: null }, uTexel: { value: new THREE.Vector2() }, uOn: { value: 1 } },
      depthTest: false,
      depthWrite: false,
    });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.fxaaMat);
    this.quad.frustumCulled = false;
    this.scene.add(this.quad);
    this.createTargets();
    this.resize(1, 1);
  }

  private makeTarget(w: number, h: number, o: TargetOpts): THREE.WebGLRenderTarget {
    const rt = new THREE.WebGLRenderTarget(Math.max(2, w), Math.max(2, h), {
      minFilter: o.linear ? THREE.LinearFilter : THREE.NearestFilter,
      magFilter: o.linear ? THREE.LinearFilter : THREE.NearestFilter,
      depthBuffer: o.depth ?? false,
      stencilBuffer: false,
      type: o.half && this.hdr ? THREE.HalfFloatType : THREE.UnsignedByteType,
      samples: o.samples ?? 0,
    });
    rt.texture.generateMipmaps = false;
    return rt;
  }

  private createTargets(): void {
    this.disposeTargets();
    const outW = Math.max(2, this.width);
    const outH = Math.max(2, this.height);
    const q = this.quality;
    const qq = POST_QUALITY[q];
    const ratio = Math.min(this.pixelRatio, qq.ratioCap);
    const scale = qq.scale * ratio;
    const maxTex = this.renderer.capabilities.maxTextureSize || 4096;
    // Le rendu interne peut dépasser la taille du canvas (supersampling en « haut » sur écran HiDPI).
    const cap = Math.min(scale, Math.max(1, maxTex / Math.max(outW, outH)));
    this.fxW = Math.max(2, Math.floor(outW * cap));
    this.fxH = Math.max(2, Math.floor(outH * cap));
    const msaa = qq.msaa;
    this.sceneRT = this.makeTarget(this.fxW, this.fxH, { half: true, depth: true, samples: msaa, linear: true });
    this.sceneRT.texture.name = 'bf-scene';
    this.ldrRT = this.makeTarget(this.fxW, this.fxH, { half: false, depth: false, linear: true });
    this.ldrRT.texture.name = 'bf-ldr';
    if (q !== 'low') {
      const bw = Math.max(2, this.fxW >> 1);
      const bh = Math.max(2, this.fxH >> 1);
      this.bloomA = this.makeTarget(bw, bh, { half: true, depth: false, linear: true });
      this.bloomB = this.makeTarget(bw, bh, { half: true, depth: false, linear: true });
    }
    // Nombre de passes de flou (paire H+V) : 2 en « haut » pour un halo plus large, 1 en « moyen ».
    this.bloomScale = qq.bloomPasses;
  }

  private disposeTargets(): void {
    this.sceneRT?.dispose();
    this.ldrRT?.dispose();
    this.bloomA?.dispose();
    this.bloomB?.dispose();
    this.bloomA = null;
    this.bloomB = null;
  }

  setQuality(quality: QualityLevel): void {
    if (this.quality === quality) return;
    this.quality = quality;
    this.createTargets();
    this.resize(this.width, this.height);
  }

  getQuality(): QualityLevel {
    return this.quality;
  }

  /** Qualité effective du rendu (plancher de rendu appliqué : « haut » ne redescend pas sous « moyen »). */
  getRenderQuality(): QualityLevel {
    const q = this.quality;
    const rank = { low: 0, medium: 1, high: 2 } as const;
    return rank[RENDER_FLOOR[q]] === rank[q] ? q : RENDER_FLOOR[q];
  }

  resize(width: number, height: number): void {
    const w = Math.max(1, Math.floor(width));
    const h = Math.max(1, Math.floor(height));
    const changed = w !== this.width || h !== this.height;
    this.width = w;
    this.height = h;
    if (changed) {
      this.createTargets();
    }
    this.ldrRT.setSize(this.fxW, this.fxH);
    this.sceneRT.setSize(this.fxW, this.fxH);
    if (this.bloomA && this.bloomB) {
      this.bloomA.setSize(Math.max(2, this.fxW >> 1), Math.max(2, this.fxH >> 1));
      this.bloomB.setSize(Math.max(2, this.fxW >> 1), Math.max(2, this.fxH >> 1));
    }
    this.compositeMat.uniforms.uResolution!.value.set(this.fxW, this.fxH);
    this.fxaaMat.uniforms.uTexel!.value.set(1 / this.fxW, 1 / this.fxH);
  }

  /** Applique l'étalonnage d'un chapitre (couleurs, exposition, bloom, vignette...). */
  setMood(mood: Partial<PostMood>): void {
    this.mood = {
      ...this.mood,
      ...mood,
      tint: mood.tint ? [...mood.tint] : this.mood.tint,
      lift: mood.lift ? [...mood.lift] : this.mood.lift,
      shadowTint: mood.shadowTint ? [...mood.shadowTint] : this.mood.shadowTint,
      highTint: mood.highTint ? [...mood.highTint] : this.mood.highTint,
      bloomTint: mood.bloomTint ? [...mood.bloomTint] : this.mood.bloomTint,
    };
  }

  getMood(): PostMood {
    return this.mood;
  }

  private set(name: string, value: number): void {
    const u = this.compositeMat.uniforms[name];
    if (u) u.value = value;
  }

  private blit(material: THREE.ShaderMaterial, target: THREE.WebGLRenderTarget | null): void {
    this.quad.material = material;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.scene, this.camera);
  }

  /** Profilage (v1.26) : quand il est vrai, chaque passe appelle gl.finish() et se chronomètre dans `prof` (ms). */
  profiling = false;
  /** Dernier relevé de profilage : scène, bloom, composition, FXAA, appels et triangles de la passe scène. */
  readonly prof = { scene: 0, bloom: 0, composite: 0, fxaa: 0, callsScene: 0, trisScene: 0 };

  render(scene: THREE.Scene, camera: THREE.Camera, time: number): void {
    const r = this.renderer;
    const mood = this.mood;
    const pf = this.profiling;
    const gl = pf ? r.getContext() : null;
    const p = this.prof;
    const lap = (): number => {
      if (!gl) return 0;
      gl.finish();
      return performance.now();
    };
    let tp = pf ? performance.now() : 0;

    // 1) Scène en HDR (linéaire) dans la cible principale.
    r.setRenderTarget(this.sceneRT);
    r.clear();
    r.render(scene, camera);
    if (pf) {
      p.callsScene = r.info.render.calls;
      p.trisScene = r.info.render.triangles;
      const n = lap();
      p.scene = n - tp;
      tp = n;
    }

    // 2) Bloom : bright pass + flou séparable (désactivé en qualité « bas »).
    const bloomOn =
      POST_QUALITY[this.quality].bloom && this.bloomA !== null && this.bloomB !== null && mood.bloom > 0.001;
    if (bloomOn && this.bloomA && this.bloomB) {
      const bw = this.bloomA.width;
      const bh = this.bloomA.height;
      const bu = this.brightMat.uniforms;
      bu.tScene!.value = this.sceneRT.texture;
      bu.uTexel!.value.set(1 / this.fxW, 1 / this.fxH);
      bu.uThreshold!.value = mood.bloomThreshold;
      bu.uKnee!.value = Math.max(0.05, mood.bloomThreshold * 0.5);
      this.blit(this.brightMat, this.bloomA);
      const bl = this.blurMat.uniforms;
      bl.tMap!.value = this.bloomA.texture;
      bl.uDir!.value.set(1 / bw, 0);
      this.blit(this.blurMat, this.bloomB);
      bl.tMap!.value = this.bloomB.texture;
      bl.uDir!.value.set(0, 1 / bh);
      this.blit(this.blurMat, this.bloomA);
      if (this.bloomScale >= 2) {
        // v1.40 : seconde passe de flou plus large (1,6 → 2,05) — halo des lampes et des braises plus doux.
        bl.tMap!.value = this.bloomA.texture;
        bl.uDir!.value.set(2.05 / bw, 0);
        this.blit(this.blurMat, this.bloomB);
        bl.tMap!.value = this.bloomB.texture;
        bl.uDir!.value.set(0, 2.05 / bh);
        this.blit(this.blurMat, this.bloomA);
      }
    }

    if (pf) {
      const n = lap();
      p.bloom = n - tp;
      tp = n;
    }

    // 3) Composition + étalonnage dans la cible LDR.
    const u = this.compositeMat.uniforms;
    u.tScene!.value = this.sceneRT.texture;
    u.tBloom!.value = this.bloomA ? this.bloomA.texture : null;
    u.uBloomOn!.value = bloomOn ? 1 : 0;
    u.uBloom!.value = mood.bloom;
    u.uTime!.value = time;
    u.uExposure!.value = mood.exposure;
    (u.uTexel!.value as THREE.Vector2).set(1 / Math.max(1, this.fxW), 1 / Math.max(1, this.fxH));
    const tint = u.uTint!.value as THREE.Vector3;
    tint.set(mood.tint[0], mood.tint[1], mood.tint[2]);
    const lift = u.uLift!.value as THREE.Vector3;
    lift.set(mood.lift[0], mood.lift[1], mood.lift[2]);
    const sh = u.uShadowTint!.value as THREE.Vector3;
    sh.set(mood.shadowTint[0], mood.shadowTint[1], mood.shadowTint[2]);
    const hi = u.uHighTint!.value as THREE.Vector3;
    hi.set(mood.highTint[0], mood.highTint[1], mood.highTint[2]);
    const bt = u.uBloomTint!.value as THREE.Vector3;
    bt.set(mood.bloomTint[0], mood.bloomTint[1], mood.bloomTint[2]);
    u.uStreak!.value = mood.streak;
    u.uCurve!.value = mood.curve;
    u.uSat!.value = mood.saturation;
    u.uContrast!.value = mood.contrast;
    u.uVignette!.value = mood.vignette;
    u.uGrain!.value = mood.grain;
    u.uScan!.value = mood.scan;
    u.uBaseAberr!.value = mood.aberration;
    this.blit(this.compositeMat, this.ldrRT);
    if (pf) {
      const n = lap();
      p.composite = n - tp;
      tp = n;
    }

    // 4) Présentation : FXAA (bas / moyen) ou copie directe (haut, déjà anticrénelé par MSAA).
    const f = this.fxaaMat.uniforms;
    f.tImage!.value = this.ldrRT.texture;
    f.uOn!.value = POST_QUALITY[this.quality].fxaa ? 1 : 0;
    this.blit(this.fxaaMat, null);
    if (pf) {
      const n = lap();
      p.fxaa = n - tp;
    }
  }

  setDamage(v: number): void {
    this.set('uDamage', v);
  }

  setLowHealth(v: number): void {
    this.set('uLow', v);
  }

  setHeat(v: number): void {
    this.set('uHeat', v);
  }

  setFlash(v: number): void {
    this.set('uFlash', v);
  }

  /** v1.45 : proximité de la caméra à une source lumineuse (0 = loin, 1 = tout près) — baisse le halo additif. */
  setHaloNear(v: number): void {
    this.set('uHaloNear', v < 0 ? 0 : v > 1 ? 1 : v);
  }

  /** v1.40 : fondu au noir des transitions de niveau (0 = image normale, 1 = noir). */
  setFade(v: number): void {
    this.set('uFade', v < 0 ? 0 : v > 1 ? 1 : v);
  }

  setAberration(v: number): void {
    this.set('uAberr', v);
  }

  getSize(): { width: number; height: number } {
    return { width: this.width, height: this.height };
  }

  dispose(): void {
    this.disposeTargets();
    this.brightMat.dispose();
    this.blurMat.dispose();
    this.compositeMat.dispose();
    this.fxaaMat.dispose();
    this.quad.geometry.dispose();
    this.scene.clear();
  }
}
