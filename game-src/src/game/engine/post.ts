// Une seule passe de post-traitement : scanlines, grain, aberration chromatique,
// vignette rouge à bas PV, distorsion de chaleur au-dessus du sang.

import * as THREE from 'three';

const VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const FRAG = /* glsl */ `
precision highp float;
uniform sampler2D tDiffuse;
uniform vec2 uResolution;
uniform float uTime;
uniform float uDamage;
uniform float uLow;
uniform float uAberr;
uniform float uScan;
uniform float uGrain;
uniform float uHeat;
uniform float uVignette;
uniform float uFlash;
varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
  vec2 uv = vUv;

  // Distorsion de chaleur, plus forte en bas de l'écran (sang au sol).
  float heat = uHeat * smoothstep(0.55, 1.0, uv.y);
  uv.x += sin(uv.y * 80.0 + uTime * 5.0) * 0.0016 * heat;
  uv.y += cos(uv.x * 50.0 + uTime * 3.7) * 0.0011 * heat;

  // Micro-vieillissement VHS vertical.
  uv.x += sin(uv.y * 6.0 + uTime * 0.6) * 0.0004;

  vec2 dir = uv - 0.5;
  float ab = uAberr + uDamage * 0.007;
  vec3 col;
  col.r = texture2D(tDiffuse, uv + dir * ab).r;
  col.g = texture2D(tDiffuse, uv).g;
  col.b = texture2D(tDiffuse, uv - dir * ab).b;

  // Grain animé.
  float g = hash(uv * uResolution + fract(uTime) * 133.0) - 0.5;
  col += g * uGrain;

  // Scanlines fines.
  float scan = sin(uv.y * uResolution.y * 1.6) * 0.5 + 0.5;
  col *= mix(1.0, scan * 0.6 + 0.7, uScan);

  // Vignette sombre.
  float vig = smoothstep(0.95, 0.28, length(dir * vec2(1.0, 0.92)));
  col *= mix(1.0, vig, uVignette);

  // Vignette rouge à bas PV.
  col = mix(col, vec3(0.62, 0.015, 0.02), uLow * (1.0 - vig) * 0.85);

  // Flash de dégâts / parry.
  col = mix(col, vec3(0.85, 0.05, 0.04), uDamage * 0.4);
  col = mix(col, vec3(1.0, 0.97, 0.92), uFlash * 0.55);

  gl_FragColor = vec4(col, 1.0);
}
`;

export type QualityLevel = 'low' | 'medium' | 'high';

const SCALE: Record<QualityLevel, number> = { low: 0.55, medium: 0.8, high: 1 };

export class PostFX {
  private readonly renderer: THREE.WebGLRenderer;
  private target: THREE.WebGLRenderTarget;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly material: THREE.ShaderMaterial;
  private width = 1;
  private height = 1;
  private quality: QualityLevel = 'medium';
  private pixelRatio: number;

  constructor(renderer: THREE.WebGLRenderer, quality: QualityLevel) {
    this.renderer = renderer;
    this.quality = quality;
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    this.target = new THREE.WebGLRenderTarget(1, 1, {
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      depthBuffer: true,
      stencilBuffer: false,
      colorSpace: THREE.SRGBColorSpace,
    });
    this.material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms: {
        tDiffuse: { value: this.target.texture },
        uResolution: { value: new THREE.Vector2(1, 1) },
        uTime: { value: 0 },
        uDamage: { value: 0 },
        uLow: { value: 0 },
        uAberr: { value: 0.0009 },
        uScan: { value: 0.42 },
        uGrain: { value: 0.055 },
        uHeat: { value: 0 },
        uVignette: { value: 0.6 },
        uFlash: { value: 0 },
      },
      depthTest: false,
      depthWrite: false,
    });
    this.scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.material));
  }

  setQuality(quality: QualityLevel): void {
    if (this.quality === quality) return;
    this.quality = quality;
    this.resize(this.width, this.height);
  }

  resize(width: number, height: number): void {
    this.width = Math.max(1, Math.floor(width));
    this.height = Math.max(1, Math.floor(height));
    const scale = SCALE[this.quality] * Math.min(this.pixelRatio, 1.5);
    const w = Math.max(2, Math.floor(this.width * scale));
    const h = Math.max(2, Math.floor(this.height * scale));
    this.target.setSize(w, h);
    this.material.uniforms.uResolution!.value = new THREE.Vector2(w, h);
  }

  private set(name: string, value: number): void {
    const u = this.material.uniforms[name];
    if (u) u.value = value;
  }

  render(scene: THREE.Scene, camera: THREE.Camera, time: number): void {
    this.set('uTime', time);
    this.renderer.setRenderTarget(this.target);
    this.renderer.clear();
    this.renderer.render(scene, camera);
    this.renderer.setRenderTarget(null);
    this.renderer.render(this.scene, this.camera);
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

  setAberration(v: number): void {
    this.set('uAberr', v);
  }

  getSize(): { width: number; height: number } {
    return { width: this.width, height: this.height };
  }

  dispose(): void {
    this.target.dispose();
    this.material.dispose();
    const mesh = this.scene.children[0];
    if (mesh instanceof THREE.Mesh) mesh.geometry.dispose();
    this.scene.clear();
  }
}
