// Modèles 3D procéduraux des armes (vue première personne).
// Silhouettes biseautées, matériaux contrastés, pièces mécaniques animées
// et effets de tir (flash de bouche, douilles éjectées, fumée, recul).
// Aucun asset externe : tout est construit avec des primitives Three.js.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export interface WeaponModelState {
  time: number;
  dt: number;
  recoil: number;
  heat: number;
  charge: number;
}

export interface WeaponModelRig {
  root: THREE.Group;
  muzzle: THREE.Vector3;
  update(state: WeaponModelState): void;
  fire(power?: number): void;
}

type Axis = 'x' | 'y' | 'z';
type Pt = [number, number];

// ------------------------------------------------------------------ MATÉRIAUX
// Éclairage fixe en espace caméra : contraste fort, reflets métalliques et
// liseré de contour pour que l'arme se détache du décor sombre.
const MAT_VERT = /* glsl */ `
varying vec3 vNormal;
varying vec3 vViewDir;
varying vec3 vLocal;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vViewDir = normalize(-mv.xyz);
  vLocal = position;
  gl_Position = projectionMatrix * mv;
}
`;

const MAT_FRAG = /* glsl */ `
uniform vec3 uColor;
uniform vec3 uEmissive;
uniform float uEmissiveIntensity;
uniform float uMetal;
uniform float uRough;
uniform float uDetail;
uniform vec3 uAmb;
uniform vec3 uRim;
// v1.40 : temps partagé pour le reflet animé qui glisse sur le métal.
uniform float uTime;
varying vec3 vNormal;
varying vec3 vViewDir;
varying vec3 vLocal;
float hash(vec3 p) {
  return fract(sin(dot(floor(p), vec3(12.9898, 78.233, 45.164))) * 43758.5453);
}
void main() {
  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(vViewDir);
  vec3 L1 = normalize(vec3(-0.55, 0.74, 0.5));
  vec3 L2 = normalize(vec3(0.8, 0.14, 0.4));
  vec3 L3 = normalize(vec3(0.25, -0.76, 0.32));
  float d1 = max(dot(N, L1), 0.0);
  float d2 = max(dot(N, L2), 0.0);
  float d3 = max(dot(N, L3), 0.0);
  float hemi = 0.5 + 0.5 * N.y;
  vec3 amb = mix(vec3(0.03, 0.03, 0.038), vec3(0.085, 0.095, 0.12), hemi);
  // v1.39 : la lumière de l'arme suit l'ambiance du chapitre (ambiante et clé teintées, reflets rim).
  // v1.46 : moins de lumière plate (le métal se détache par ses reflets, pas par un bain blanc).
  vec3 light = amb * (0.3 + 0.55 * max(uAmb.r, max(uAmb.g, uAmb.b)))
    + uAmb * vec3(1.0, 0.9, 0.76) * d1 * 1.05
    + vec3(0.45, 0.56, 0.78) * d2 * 0.12
    + vec3(0.9, 0.46, 0.24) * d3 * 0.18;
  float n = hash(vLocal * 170.0);
  // v1.46 : usure et rayures fines calculées dans le shader (aucun triangle ni texture en plus) :
  // taches de métal nu, grain et griffes directionnelles le long du canon, lissées par uDetail.
  float wear = hash(floor(vLocal * vec3(44.0, 44.0, 44.0)) + 3.1);
  float scratches = hash(floor(vec3(vLocal.x * 460.0, vLocal.y * 44.0, vLocal.z * 30.0)));
  float grain = hash(floor(vLocal * 210.0));
  float bare = smoothstep(0.84, 1.0, wear) * 0.5 + smoothstep(0.94, 1.0, scratches) * 0.42 + step(0.972, grain) * 0.3;
  float wearMask = clamp(bare * clamp(uMetal * 1.35, 0.0, 1.0) * uDetail * 2.0, 0.0, 0.85);
  light *= mix(1.0, 0.9 + 0.2 * n, uDetail) * (1.0 - wearMask * 0.42);
  vec3 col = uColor * light;
  col += vec3(0.3, 0.32, 0.35) * wearMask * (0.16 + 0.3 * d1);
  // v1.46 : reflets directionnels plus serrés (spéculaire étroite sur le métal), moins de lumière plate.
  float shin = mix(22.0, 300.0, 1.0 - uRough);
  vec3 H1 = normalize(L1 + V);
  float spec = pow(max(dot(N, H1), 0.0), shin) * mix(0.04, 0.62, uMetal) * (1.0 - uRough * 0.3);
  vec3 H2 = normalize(L2 + V);
  float spec2 = pow(max(dot(N, H2), 0.0), shin * 0.75) * uMetal * 0.1;
  // Les rayures accrochent la lumière rasante : éclat fin sur les griffes.
  float scratchSpec = smoothstep(0.9, 1.0, scratches) * wearMask * (0.25 + 0.75 * d1);
  // v1.46 : reflet teinté par le métal (acier, laiton, chrome) — les facettes plates ne blanchissent plus.
  vec3 specCol = mix(uColor * 3.2 + vec3(0.05, 0.055, 0.06), uRim * 0.85 + 0.22, 0.3);
  col += specCol * (spec + scratchSpec * 0.3) + uRim * spec2 * 0.9;
  col += uRim * uAmb * 0.02 * (1.0 - uRough);
  float rim = pow(1.0 - max(dot(N, V), 0.0), 3.6);
  float lum = max(uAmb.r, max(uAmb.g, uAmb.b));
  col += (uColor * 0.75 + uRim * 0.1) * rim * (0.22 + 0.2 * lum);
  // v1.40 : reflet animé — une bande de lumière glisse lentement le long du canon et du cuivre, plus nette sur le métal.
  float sweep = pow(max(0.0, sin(vLocal.y * 7.5 + vLocal.z * 5.0 - uTime * 1.9 + vLocal.x * 2.0)), 20.0);
  float glint = sweep * (0.12 + 0.5 * uMetal) * (0.3 + 0.5 * lum);
  col += (uColor * 1.6 + vec3(0.08, 0.085, 0.095)) * glint;
  col += uEmissive * uEmissiveIntensity * 1.0;
  gl_FragColor = vec4(pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2)), 1.0);
}
`;

// v1.39 : uniformes partagés par tous les matériaux d'armes — teintés par l'ambiance du chapitre.
const AMBIENCE_UNIFORMS = {
  uAmb: { value: new THREE.Color(1.0, 0.97, 0.92) },
  uRim: { value: new THREE.Color(0.62, 0.72, 0.9) },
  uTime: { value: 0 },
};

/** v1.40 : horloge partagée des matériaux d'armes (reflet animé). */
export function setWeaponTime(t: number): void {
  AMBIENCE_UNIFORMS.uTime.value = t;
}

/** Règle les reflets des armes sur la lumière du chapitre (clé + rim), pour tous les modèles à la fois. */
export function setWeaponAmbience(keyColor: string | number, keyGain = 1, rimColor: string | number = 0x9fb4e6): void {
  AMBIENCE_UNIFORMS.uAmb.value.set(keyColor).multiplyScalar(keyGain);
  AMBIENCE_UNIFORMS.uRim.value.set(rimColor);
}

type ToonMat = THREE.ShaderMaterial & { emissiveIntensity: number };

interface Mats {
  steel: ToonMat;
  lightSteel: ToonMat;
  darkSteel: ToonMat;
  black: ToonMat;
  polymer: ToonMat;
  rubber: ToonMat;
  chrome: ToonMat;
  brass: ToonMat;
  wood: ToonMat;
  accent: ToonMat;
  accentGlow: ToonMat;
  accentDark: ToonMat;
  lens: ToonMat;
  glove: ToonMat;
  cuff: ToonMat;
  flash: ToonMat;
}

function std(
  color: number,
  metalness: number,
  roughness: number,
  emissive = 0x000000,
  emissiveIntensity = 1,
  detail = 0.25,
): ToonMat {
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uEmissive: { value: new THREE.Color(emissive) },
      uEmissiveIntensity: { value: emissiveIntensity },
      uMetal: { value: metalness },
      uRough: { value: roughness },
      uDetail: { value: detail },
      uAmb: AMBIENCE_UNIFORMS.uAmb,
      uRim: AMBIENCE_UNIFORMS.uRim,
      uTime: AMBIENCE_UNIFORMS.uTime,
    },
    vertexShader: MAT_VERT,
    fragmentShader: MAT_FRAG,
  }) as ToonMat;
  Object.defineProperty(mat, 'emissiveIntensity', {
    get() {
      return (this.uniforms.uEmissiveIntensity as { value: number }).value;
    },
    set(v: number) {
      (this.uniforms.uEmissiveIntensity as { value: number }).value = v;
    },
  });
  return mat;
}

function makeMats(accent: number): Mats {
  const darkAccent = new THREE.Color(accent).multiplyScalar(0.32).getHex();
  return {
    // v1.46 : métaux plus sombres et saturés (le revolver ne sort plus blanc et plat), usure lue par le shader.
    // v1.46 : le shader sort en gamma 1/2,2 ; les teintes de base sont donc très sombres pour donner un vrai métal
    // (acier bleuté, canon noir, laiton profond) qui se détache d'un mur clair sans blanchir.
    steel: std(0x101318, 0.88, 0.24, 0, 1, 0.34),
    lightSteel: std(0x1f242b, 0.92, 0.18, 0, 1, 0.26),
    darkSteel: std(0x07080b, 0.74, 0.34, 0, 1, 0.34),
    black: std(0x040506, 0.42, 0.5, 0, 1, 0.3),
    polymer: std(0x090a0c, 0.08, 0.82, 0, 1, 0.4),
    rubber: std(0x040405, 0.04, 0.92, 0, 1, 0.25),
    chrome: std(0x333942, 0.96, 0.1, 0, 1, 0.18),
    brass: std(0x4c3410, 0.9, 0.22, 0, 1, 0.26),
    wood: std(0x24110a, 0.06, 0.64, 0, 1, 0.5),
    accent: std(accent, 0.42, 0.34, accent, 0.12, 0.2),
    // v1.46 : parties émissives colorées (fente, voyant, canon) — teinte propre à chaque arme, sous le seuil de brûlure du bloom.
    accentGlow: std(accent, 0.2, 0.22, accent, 1.1, 0),
    accentDark: std(darkAccent, 0.32, 0.5, accent, 0.04, 0.25),
    lens: std(0x0a141a, 0.3, 0.06, accent, 1.5, 0),
    glove: std(0x0d0b0c, 0.06, 0.85, 0, 1, 0.3),
    cuff: std(0x360b07, 0.08, 0.75, 0, 1, 0.35),
    flash: std(0x1b1d21, 0.2, 0.7, 0, 1, 0.25),
  };
}

// ------------------------------------------------------------- GÉOMÉTRIE
// Normales plates : facettes nettes sur les cylindres et les chanfreins.
function flatGeo<T extends THREE.BufferGeometry>(geo: T): T {
  if (geo.index) {
    const flat = geo.toNonIndexed();
    geo.dispose();
    flat.computeVertexNormals();
    return flat as unknown as T;
  }
  geo.computeVertexNormals();
  return geo;
}

function box(
  parent: THREE.Object3D,
  mat: THREE.Material,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  rx = 0,
  ry = 0,
  rz = 0,
): THREE.Mesh {
  const mesh = new THREE.Mesh(flatGeo(new THREE.BoxGeometry(w, h, d)), mat);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  parent.add(mesh);
  return mesh;
}

// Profil 2D (z, y) extrudé sur la largeur X, avec chanfreins et perçages.
function profile(
  parent: THREE.Object3D,
  mat: THREE.Material,
  pts: Pt[],
  width: number,
  x: number,
  y: number,
  z: number,
  bevel = 0.006,
  holes: Pt[][] = [],
): THREE.Mesh {
  const b = Math.min(bevel, width * 0.24);
  const depth = Math.max(0.001, width - b * 2);
  const shape = new THREE.Shape(pts.map((p) => new THREE.Vector2(p[0], p[1])));
  for (const h of holes) {
    shape.holes.push(new THREE.Path(h.map((p) => new THREE.Vector2(p[0], p[1]))));
  }
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    steps: 1,
    bevelEnabled: b > 0,
    bevelThickness: b,
    bevelSize: b,
    bevelSegments: 1,
    curveSegments: 2,
  });
  geo.translate(0, 0, -depth / 2);
  geo.rotateY(-Math.PI / 2);
  const mesh = new THREE.Mesh(flatGeo(geo), mat);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

// Boîte chanfreinée : arêtes adoucies qui accrochent la lumière.
function ebox(
  parent: THREE.Object3D,
  mat: THREE.Material,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  bevel = 0.006,
  rx = 0,
  ry = 0,
  rz = 0,
): THREE.Mesh {
  const b = Math.min(bevel, Math.min(w, h, d) * 0.22);
  const hz = d / 2 - b;
  const hy = h / 2 - b;
  const c = Math.min(b, Math.min(hz, hy) * 0.9);
  const pts: Pt[] = [
    [-hz + c, -hy],
    [hz - c, -hy],
    [hz, -hy + c],
    [hz, hy - c],
    [hz - c, hy],
    [-hz + c, hy],
    [-hz, hy - c],
    [-hz, -hy + c],
  ];
  const mesh = profile(parent, mat, pts, w, x, y, z, b);
  mesh.rotation.set(rx, ry, rz);
  return mesh;
}

function cyl(
  parent: THREE.Object3D,
  mat: THREE.Material,
  rTop: number,
  rBottom: number,
  h: number,
  seg: number,
  x: number,
  y: number,
  z: number,
  axis: Axis = 'z',
): THREE.Mesh {
  const mesh = new THREE.Mesh(flatGeo(new THREE.CylinderGeometry(rTop, rBottom, h, seg, 1)), mat);
  if (axis === 'z') mesh.rotation.x = Math.PI / 2;
  else if (axis === 'x') mesh.rotation.z = Math.PI / 2;
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

// Pièce tournée : le profil [rayon, longueur] part de (x,y,z) et avance
// vers -Z (axe 'z'), +X (axe 'x') ou +Y (axe 'y').
function lathe(
  parent: THREE.Object3D,
  mat: THREE.Material,
  pts: [number, number][],
  seg: number,
  x: number,
  y: number,
  z: number,
  axis: Axis = 'z',
): THREE.Mesh {
  const geo = new THREE.LatheGeometry(
    pts.map((p) => new THREE.Vector2(Math.max(0.0004, p[0]), p[1])),
    seg,
  );
  if (axis === 'z') geo.rotateX(-Math.PI / 2);
  else if (axis === 'x') geo.rotateZ(-Math.PI / 2);
  const mesh = new THREE.Mesh(flatGeo(geo), mat);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

function ring(
  parent: THREE.Object3D,
  mat: THREE.Material,
  radius: number,
  tube: number,
  x: number,
  y: number,
  z: number,
  axis: Axis = 'z',
  tubularSeg = 14,
  radialSeg = 6,
): THREE.Mesh {
  const mesh = new THREE.Mesh(flatGeo(new THREE.TorusGeometry(radius, tube, radialSeg, tubularSeg)), mat);
  if (axis === 'x') mesh.rotation.y = Math.PI / 2;
  else if (axis === 'y') mesh.rotation.x = Math.PI / 2;
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

function ball(
  parent: THREE.Object3D,
  mat: THREE.Material,
  r: number,
  x: number,
  y: number,
  z: number,
  detail = 1,
): THREE.Mesh {
  const mesh = new THREE.Mesh(flatGeo(new THREE.IcosahedronGeometry(r, detail)), mat);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

// Vis visible sur le flanc gauche (côté caméra).
function screw(parent: THREE.Object3D, mat: THREE.Material, r: number, x: number, y: number, z: number): THREE.Mesh {
  cyl(parent, mat, r, r, 0.006, 6, x, y, z, 'x');
  return box(parent, mat, 0.004, r * 1.5, r * 0.3, x - 0.002, y, z);
}

function railLugs(
  parent: THREE.Object3D,
  mat: THREE.Material,
  x: number,
  y: number,
  zStart: number,
  zEnd: number,
  step: number,
  w = 0.026,
  h = 0.008,
  d = 0.011,
): void {
  const count = Math.max(1, Math.round(Math.abs(zEnd - zStart) / step));
  for (let i = 0; i <= count; i++) {
    const z = zStart + ((zEnd - zStart) * i) / count;
    ebox(parent, mat, w, h, d, x, y, z, 0.002);
  }
}

// ------------------------------------------------------------------- FX TIR
let fxTexturesCache: { flash: THREE.CanvasTexture; glow: THREE.CanvasTexture } | null = null;

function fxTextures(): { flash: THREE.CanvasTexture; glow: THREE.CanvasTexture } {
  if (fxTexturesCache) return fxTexturesCache;
  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = glowCanvas.height = 128;
  const gctx = glowCanvas.getContext('2d')!;
  const gg = gctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gg.addColorStop(0, 'rgba(255,255,255,1)');
  gg.addColorStop(0.3, 'rgba(255,255,255,0.62)');
  gg.addColorStop(0.62, 'rgba(255,255,255,0.16)');
  gg.addColorStop(1, 'rgba(255,255,255,0)');
  gctx.fillStyle = gg;
  gctx.fillRect(0, 0, 128, 128);
  const glow = new THREE.CanvasTexture(glowCanvas);
  glow.colorSpace = THREE.SRGBColorSpace;

  const flashCanvas = document.createElement('canvas');
  flashCanvas.width = flashCanvas.height = 128;
  const fctx = flashCanvas.getContext('2d')!;
  fctx.translate(64, 64);
  fctx.globalCompositeOperation = 'lighter';
  const core = fctx.createRadialGradient(0, 0, 0, 0, 0, 60);
  core.addColorStop(0, 'rgba(255,255,255,1)');
  core.addColorStop(0.22, 'rgba(255,255,255,0.85)');
  core.addColorStop(0.55, 'rgba(255,255,255,0.2)');
  core.addColorStop(1, 'rgba(255,255,255,0)');
  fctx.fillStyle = core;
  fctx.fillRect(-64, -64, 128, 128);
  const angles = [0, 0.55, 1.2, 1.85, 2.65, 3.3, 4.05, 4.7, 5.35, 5.85];
  for (let i = 0; i < angles.length; i++) {
    const a = angles[i]!;
    const len = 46 + ((i * 29) % 22);
    const wid = 0.1 + ((i * 13) % 5) * 0.014;
    fctx.save();
    fctx.rotate(a);
    const grad = fctx.createLinearGradient(0, 0, 0, -len);
    grad.addColorStop(0, 'rgba(255,255,255,0.95)');
    grad.addColorStop(0.45, 'rgba(255,255,255,0.55)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    fctx.fillStyle = grad;
    fctx.beginPath();
    fctx.moveTo(-len * wid, 0);
    fctx.quadraticCurveTo(-len * wid * 0.4, -len * 0.55, 0, -len);
    fctx.quadraticCurveTo(len * wid * 0.4, -len * 0.55, len * wid, 0);
    fctx.closePath();
    fctx.fill();
    fctx.restore();
  }
  const flash = new THREE.CanvasTexture(flashCanvas);
  flash.colorSpace = THREE.SRGBColorSpace;
  fxTexturesCache = { flash, glow };
  return fxTexturesCache;
}

const FLASH_DURATION = 0.085;

class MuzzleFx {
  group = new THREE.Group();
  private star: THREE.Mesh;
  private halo: THREE.Mesh;
  private cone: THREE.Mesh;
  private starMat: THREE.MeshBasicMaterial;
  private haloMat: THREE.MeshBasicMaterial;
  private coneMat: THREE.MeshBasicMaterial;
  private t = 0;
  private duration = FLASH_DURATION;
  private power = 1;
  private baseScale: number;

  constructor(root: THREE.Object3D, muzzle: THREE.Vector3, scale: number, color: number) {
    const tex = fxTextures();
    this.baseScale = scale;
    this.group.position.copy(muzzle);
    this.group.visible = false;
    root.add(this.group);

    this.haloMat = new THREE.MeshBasicMaterial({
      map: tex.glow,
      color,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthTest: false,
      depthWrite: false,
    });
    this.halo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.haloMat);
    this.halo.renderOrder = 40;
    this.group.add(this.halo);

    this.starMat = new THREE.MeshBasicMaterial({
      map: tex.flash,
      color: 0xfff1d6,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthTest: false,
      depthWrite: false,
    });
    this.star = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.starMat);
    this.star.position.z = -0.015;
    this.star.renderOrder = 41;
    this.group.add(this.star);

    this.coneMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthTest: false,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const coneGeo = new THREE.ConeGeometry(0.075, 0.34, 7, 1, true);
    coneGeo.rotateX(-Math.PI / 2);
    this.cone = new THREE.Mesh(coneGeo, this.coneMat);
    this.cone.position.z = -0.17;
    this.cone.renderOrder = 39;
    this.group.add(this.cone);
  }

  trigger(power = 1, duration = FLASH_DURATION): void {
    this.t = 1;
    this.power = power;
    this.duration = duration;
    this.star.rotation.z = Math.random() * Math.PI * 2;
    const v = 0.85 + Math.random() * 0.3;
    this.star.scale.setScalar(v);
    this.group.visible = true;
  }

  update(dt: number): void {
    if (this.t <= 0) return;
    this.t = Math.max(0, this.t - dt / this.duration);
    if (this.t <= 0) {
      this.group.visible = false;
      return;
    }
    const f = Math.pow(this.t, 0.6);
    const s = this.baseScale * this.power;
    this.halo.scale.setScalar(0.52 * s * (0.7 + 0.3 * f));
    this.haloMat.opacity = f * 0.95;
    const starScale = this.star.scale.x * s * (0.55 + 0.45 * f);
    this.star.scale.setScalar(starScale);
    this.starMat.opacity = f;
    this.cone.scale.set(s * (0.75 + 0.25 * f), s * (0.75 + 0.25 * f), s * (0.7 + 0.5 * f));
    this.coneMat.opacity = f * 0.85;
  }
}

interface SmokePuff {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  size: number;
}

class SmokePool {
  private puffs: SmokePuff[] = [];
  private cursor = 0;

  constructor(root: THREE.Object3D, muzzle: THREE.Vector3, color = 0xa9afb8) {
    const tex = fxTextures();
    // v1.39 : deux bouffées de plus et une fumée plus dense à la bouche.
    for (let i = 0; i < 7; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: tex.glow,
        color,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
      mesh.position.copy(muzzle);
      mesh.visible = false;
      mesh.renderOrder = 38;
      root.add(mesh);
      this.puffs.push({ mesh, mat, vx: 0, vy: 0, vz: 0, life: 0, maxLife: 0.4, size: 0.16 });
    }
  }

  emit(pos: THREE.Vector3, power = 1): void {
    const p = this.puffs[this.cursor];
    this.cursor = (this.cursor + 1) % this.puffs.length;
    if (!p) return;
    p.mesh.position.copy(pos);
    p.vx = (Math.random() - 0.5) * 0.08;
    p.vy = 0.05 + Math.random() * 0.06;
    p.vz = -0.55 - Math.random() * 0.35 * power;
    p.maxLife = 0.36 + Math.random() * 0.2;
    p.life = p.maxLife;
    p.size = (0.12 + Math.random() * 0.055) * (0.82 + power * 0.42);
    p.mesh.rotation.z = Math.random() * Math.PI * 2;
    p.mesh.visible = true;
    p.mesh.scale.setScalar(p.size * 0.5);
  }

  update(dt: number): void {
    for (const p of this.puffs) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.mesh.visible = false;
        continue;
      }
      const k = 1 - p.life / p.maxLife;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.vz *= 1 - dt * 2.2;
      p.mesh.scale.setScalar(p.size * (0.55 + k * 1.5));
      p.mat.opacity = (1 - k) * 0.3;
    }
  }
}

interface Shell {
  g: THREE.Group;
  vx: number;
  vy: number;
  vz: number;
  sx: number;
  sy: number;
  sz: number;
  life: number;
}

class ShellPool {
  private shells: Shell[] = [];
  private cursor = 0;

  constructor(root: THREE.Object3D, brass: THREE.Material) {
    for (let i = 0; i < 6; i++) {
      const g = new THREE.Group();
      const casing = lathe(
        g,
        brass,
        [
          [0.0088, 0],
          [0.0105, 0.003],
          [0.0105, 0.007],
          [0.0086, 0.008],
          [0.0082, 0.03],
          [0.0066, 0.036],
        ],
        8,
        0.018,
        0,
        0,
        'z',
      );
      casing.scale.setScalar(1.15);
      g.visible = false;
      root.add(g);
      this.shells.push({ g, vx: 0, vy: 0, vz: 0, sx: 0, sy: 0, sz: 0, life: 0 });
    }
  }

  spawn(port: THREE.Vector3): void {
    const s = this.shells[this.cursor];
    this.cursor = (this.cursor + 1) % this.shells.length;
    if (!s) return;
    s.g.position.set(port.x, port.y, port.z);
    s.g.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    s.vx = 0.85 + Math.random() * 0.45;
    s.vy = 0.75 + Math.random() * 0.35;
    s.vz = 0.12 + Math.random() * 0.18;
    s.sx = (Math.random() - 0.5) * 26;
    s.sy = (Math.random() - 0.5) * 20;
    s.sz = (Math.random() - 0.5) * 26;
    s.life = 0.85;
    s.g.visible = true;
  }

  update(dt: number): void {
    for (const s of this.shells) {
      if (s.life <= 0) continue;
      s.life -= dt;
      if (s.life <= 0) {
        s.g.visible = false;
        continue;
      }
      s.vy -= 4.6 * dt;
      s.g.position.x += s.vx * dt;
      s.g.position.y += s.vy * dt;
      s.g.position.z += s.vz * dt;
      s.g.rotation.x += s.sx * dt;
      s.g.rotation.y += s.sy * dt;
      s.g.rotation.z += s.sz * dt;
    }
  }
}

// ------------------------------------------------------------- BRAS / MAIN
// Main gantée et avant-bras blindé, partagés par toutes les armes.
function addHand(root: THREE.Group, mats: Mats, anchor = new THREE.Vector3(0, -0.125, 0.085)): void {
  const hand = new THREE.Group();
  root.add(hand);
  const ay = anchor.y;
  const az = anchor.z;

  // Paume et dos de la main sur le côté droit de la poignée.
  ebox(hand, mats.glove, 0.078, 0.12, 0.086, 0.034, ay - 0.045, az + 0.035, 0.022, 0.16, 0, 0);
  ebox(hand, mats.darkSteel, 0.018, 0.076, 0.058, 0.072, ay - 0.04, az + 0.03, 0.006, 0.16, 0, 0);
  box(hand, mats.accentGlow, 0.005, 0.01, 0.042, 0.08, ay - 0.02, az + 0.03, 0.16, 0, 0);

  // Quatre doigts enroulés autour de la poignée (visibles côté caméra).
  for (let i = 0; i < 4; i++) {
    const y = ay + 0.012 - i * 0.0275;
    const curl = i * 0.004;
    // Phalange côté droit / devant.
    ebox(hand, mats.glove, 0.052, 0.026, 0.042, 0.032, y, az - 0.052 - curl * 0.5, 0.009);
    // Phalange médiane sur l'avant de la poignée.
    ebox(hand, mats.glove, 0.082, 0.024, 0.03, -0.006, y, az - 0.076 + curl * 0.3, 0.009);
    // Bout du doigt sur le flanc gauche + plaque de protection.
    ebox(hand, mats.glove, 0.026, 0.024, 0.056, -0.052, y, az - 0.036 + curl * 0.3, 0.009);
    ebox(hand, mats.darkSteel, 0.008, 0.019, 0.042, -0.065, y, az - 0.036 + curl * 0.3, 0.003);
  }

  // Pouce replié sur le flanc gauche du cadre.
  ebox(hand, mats.glove, 0.03, 0.08, 0.042, -0.056, ay + 0.05, az - 0.005, 0.012, 0.52, 0, 0.14);
  ebox(hand, mats.darkSteel, 0.01, 0.034, 0.024, -0.07, ay + 0.038, az - 0.012, 0.004, 0.52, 0, 0.14);
  // Paume côté gauche sous la crosse (talon de la main).
  ebox(hand, mats.glove, 0.036, 0.06, 0.07, -0.046, ay - 0.075, az + 0.06, 0.014, 0.2, 0.2, 0);

  // Poignet : bande rouge et bracelet métallique.
  ebox(hand, mats.cuff, 0.094, 0.055, 0.096, 0.05, ay - 0.15, az + 0.105, 0.014, 0.34, 0.26, 0);
  ebox(hand, mats.cuff, 0.06, 0.03, 0.05, -0.012, ay - 0.125, az + 0.085, 0.01, 0.34, 0.26, 0);
  ebox(hand, mats.darkSteel, 0.098, 0.022, 0.1, 0.058, ay - 0.175, az + 0.125, 0.008, 0.34, 0.26, 0);
  box(hand, mats.accentGlow, 0.03, 0.006, 0.006, 0.04, ay - 0.172, az + 0.19, 0.34, 0.26, 0);

  // Avant-bras blindé qui sort vers le coin inférieur droit.
  const forearm = new THREE.Group();
  forearm.position.set(0.075, ay - 0.185, az + 0.155);
  const dir = new THREE.Vector3(0.42, -0.6, 0.68).normalize();
  forearm.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir);
  hand.add(forearm);
  ebox(forearm, mats.polymer, 0.09, 0.34, 0.092, 0, -0.17, 0, 0.022);
  ebox(forearm, mats.darkSteel, 0.1, 0.115, 0.102, 0, -0.085, 0, 0.012);
  ebox(forearm, mats.steel, 0.098, 0.14, 0.1, 0, -0.225, 0, 0.012);
  ebox(forearm, mats.accentDark, 0.104, 0.02, 0.106, 0, -0.155, 0, 0.006);
  ebox(forearm, mats.accentGlow, 0.1, 0.012, 0.102, 0, -0.056, 0, 0.004);
  box(forearm, mats.chrome, 0.016, 0.16, 0.016, 0.052, -0.21, 0.02);
}

// Poignée pistolet, pontet et détente génériques.
function addGrip(
  root: THREE.Group,
  mats: Mats,
  gz: number,
  gy: number,
  width = 0.066,
  height = 0.175,
  guardMat: ToonMat = mats.darkSteel,
): THREE.Group {
  const grip = new THREE.Group();
  grip.position.set(0, gy, gz);
  grip.rotation.x = 0.32;
  root.add(grip);
  ebox(grip, mats.polymer, width, height, 0.09, 0, -height * 0.38, 0, 0.016);
  ebox(grip, mats.accentDark, width + 0.004, height * 0.55, 0.062, 0, -height * 0.38, 0, 0.008);
  // Stries de préhension côté caméra.
  for (let i = 0; i < 5; i++) {
    box(grip, mats.rubber, 0.006, 0.008, 0.052, -width / 2 - 0.004, -0.025 - i * 0.022, 0.0, 0, 0, 0);
  }
  ebox(grip, mats.steel, width + 0.006, 0.016, 0.096, 0, -height * 0.84, 0, 0.005);
  screw(grip, mats.lightSteel, 0.009, -width / 2 - 0.006, -height * 0.4, 0.018);

  const guardRing = ring(root, guardMat, 0.031, 0.0065, 0, gy + 0.02, gz - 0.062, 'x', 14, 6);
  guardRing.scale.set(1.32, 1.12, 1);

  const trigger = new THREE.Group();
  trigger.position.set(0, gy + 0.012, gz - 0.055);
  root.add(trigger);
  ebox(trigger, mats.chrome, 0.012, 0.042, 0.014, 0, -0.024, 0, 0.004, 0.24, 0, 0);
  box(trigger, mats.steel, 0.014, 0.012, 0.02, 0, -0.044, 0.004, 0.24, 0, 0);
  return trigger;
}

// -------------------------------------------------------------- REVOLVER
function buildRevolver(
  root: THREE.Group,
  mats: Mats,
  variant: number,
  glow: (v: number) => void,
): BuilderImpl {
  const heavy = variant === 3; // SLAB
  const long = variant === 2; // SHARPSHOOTER
  const marksman = variant === 1; // MARKSMAN
  const fw = heavy ? 0.08 : 0.066;
  const yB = 0.052;
  const zFront = -0.112;
  const zDrum = -0.02;
  const rDrum = heavy ? 0.05 : 0.042;
  const drumLen = heavy ? 0.104 : 0.088;
  const bl = heavy ? 0.3 : long ? 0.46 : marksman ? 0.27 : 0.37;
  const zb = zFront;
  const zMuzzle = zb - bl;
  const br = heavy ? 0.028 : long ? 0.018 : marksman ? 0.017 : 0.0165;

  // Cadre fin : profil extrudé avec fenêtre de barillet percée.
  const frameOuter: Pt[] = [
    [-0.126, 0.022],
    [-0.132, 0.06],
    [-0.112, 0.094],
    [-0.062, 0.106],
    [0.038, 0.108],
    [0.082, 0.096],
    [0.112, 0.058],
    [0.128, 0.02],
    [0.122, -0.012],
    [0.088, -0.038],
    [0.028, -0.024],
    [-0.045, -0.016],
    [-0.105, 0.0],
  ];
  const windowHole: Pt[] = [
    [-0.084, 0.016],
    [0.042, 0.016],
    [0.042, 0.086],
    [-0.084, 0.086],
  ];
  profile(root, mats.steel, frameOuter, fw, 0, 0, 0, 0.007, [windowHole]);
  // Flanc gauche (visible) : plaque, gravure lumineuse, vis, latch.
  ebox(root, mats.darkSteel, 0.01, 0.04, 0.09, -fw / 2 - 0.003, 0.022, -0.045, 0.004);
  ebox(root, mats.accentGlow, 0.006, 0.006, 0.052, -fw / 2 - 0.008, 0.036, -0.05, 0.002);
  ebox(root, mats.lightSteel, 0.008, 0.012, 0.06, -fw / 2 - 0.003, -0.008, 0.02, 0.003);
  screw(root, mats.chrome, 0.007, -fw / 2 - 0.009, -0.006, 0.05);
  screw(root, mats.chrome, 0.006, -fw / 2 - 0.009, 0.028, 0.07);
  ebox(root, mats.lightSteel, 0.012, 0.018, 0.042, -fw / 2 - 0.005, 0.06, 0.052, 0.004);
  for (let i = 0; i < 3; i++) box(root, mats.darkSteel, 0.004, 0.013, 0.004, -fw / 2 - 0.012, 0.06, 0.04 + i * 0.012);

  // Bandeau supérieur, hausse et guidon.
  ebox(root, mats.darkSteel, fw * 0.56, 0.012, 0.11, 0, 0.11, -0.02, 0.004);
  ebox(root, mats.steel, 0.02, 0.016, 0.018, 0.013, 0.121, 0.07, 0.003);
  ebox(root, mats.steel, 0.02, 0.016, 0.018, -0.013, 0.121, 0.07, 0.003);
  ebox(root, mats.accentGlow, 0.008, 0.008, 0.005, 0, 0.12, 0.079, 0.002);

  // Canon tourné avec couronne et âme creuse.
  lathe(
    root,
    mats.steel,
    [
      [br * 1.15, 0],
      [br * 1.15, 0.02],
      [br * 1.05, 0.035],
      [br * 1.05, bl - 0.055],
      [br * 1.22, bl - 0.05],
      [br * 1.22, bl - 0.016],
      [br * 1.0, bl - 0.008],
      [br * 0.62, bl - 0.002],
    ],
    12,
    0,
    yB,
    zb,
    'z',
  );
  cyl(root, mats.black, br * 0.62, br * 0.62, 0.006, 12, 0, yB, zMuzzle + 0.004, 'z');
  ring(root, mats.accentGlow, br * 0.42, 0.0025, 0, yB, zMuzzle - 0.002, 'z', 12, 4);
  // Nervure supérieure ventilée.
  ebox(root, mats.darkSteel, br * 1.35, 0.015, bl - 0.08, 0, yB + br + 0.006, zb - (bl - 0.08) / 2, 0.004);
  for (let i = 0; i < 5; i++) {
    const z = zb - 0.085 - i * 0.048;
    if (z > zMuzzle + 0.06) box(root, mats.black, br * 1.45, 0.008, 0.016, 0, yB + br + 0.012, z);
  }
  // Guidon.
  ebox(root, mats.steel, 0.02, 0.022, 0.03, 0, yB + br + 0.02, zMuzzle + 0.05, 0.004);
  ebox(root, mats.accentGlow, 0.007, 0.011, 0.005, 0, yB + br + 0.023, zMuzzle + 0.034, 0.002);
  // Logement de tige d'éjection sous le canon.
  ebox(root, mats.darkSteel, br * 1.5, br * 1.7, bl * 0.8, 0, yB - br - 0.012, zb - bl * 0.4, 0.006);
  lathe(
    root,
    mats.lightSteel,
    [
      [br * 0.48, 0],
      [br * 0.48, bl * 0.78],
      [br * 0.65, bl * 0.785],
      [br * 0.65, bl * 0.81],
      [br * 0.28, bl * 0.82],
    ],
    10,
    0,
    yB - br - 0.014,
    zb - bl * 0.07,
    'z',
  );

  // Barillet tournant : corps, cannelures, chambres, bandes.
  const drumMount = new THREE.Group();
  drumMount.position.set(0, yB, zDrum);
  root.add(drumMount);
  const drumSpin = new THREE.Group();
  drumMount.add(drumSpin);
  lathe(
    drumSpin,
    mats.steel,
    [
      [rDrum * 0.68, 0],
      [rDrum, 0.01],
      [rDrum, drumLen - 0.01],
      [rDrum * 0.84, drumLen],
      [rDrum * 0.68, drumLen - 0.005],
    ],
    16,
    0,
    0,
    drumLen / 2,
    'z',
  );
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const fx = Math.cos(a) * (rDrum - 0.0002);
    const fy = Math.sin(a) * (rDrum - 0.0002);
    ebox(drumSpin, mats.darkSteel, 0.011, 0.007, drumLen * 0.58, fx, fy, 0, 0.003, 0, 0, a + Math.PI / 2);
    if (i === 2 || i === 5) {
      box(drumSpin, mats.lightSteel, 0.006, 0.003, drumLen * 0.54, fx * 0.99, fy * 0.99, 0, 0, 0, a + Math.PI / 2);
    }
  }
  cyl(drumSpin, mats.darkSteel, rDrum + 0.0015, rDrum + 0.0015, 0.012, 16, 0, 0, -drumLen / 2 + 0.008, 'z');
  cyl(drumSpin, mats.darkSteel, rDrum + 0.0015, rDrum + 0.0015, 0.012, 16, 0, 0, drumLen / 2 - 0.008, 'z');
  cyl(drumSpin, mats.accent, rDrum + 0.002, rDrum + 0.002, 0.006, 16, 0, 0, -drumLen / 2 + 0.018, 'z');
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const cx = Math.cos(a) * rDrum * 0.6;
    const cy = Math.sin(a) * rDrum * 0.6;
    cyl(drumSpin, mats.black, 0.0085, 0.0085, 0.005, 8, cx, cy, drumLen / 2 - 0.002, 'z');
    cyl(drumSpin, mats.brass, 0.006, 0.006, 0.005, 8, cx, cy, drumLen / 2 + 0.0006, 'z');
    cyl(drumSpin, mats.black, 0.0075, 0.0075, 0.005, 8, cx, cy, -drumLen / 2 + 0.001, 'z');
  }
  cyl(drumSpin, mats.lightSteel, 0.015, 0.015, 0.01, 8, 0, 0, drumLen / 2 + 0.001, 'z');
  cyl(drumSpin, mats.darkSteel, 0.006, 0.006, 0.018, 6, 0, 0, drumLen / 2 + 0.004, 'z');

  // Fente de barillet lumineuse (flash entre barillet et canon).
  const gapGlow = ebox(root, mats.accentGlow, 0.012, 0.008, 0.009, 0, yB + 0.002, zFront + 0.004, 0.002);
  gapGlow.userData.dyn = true;

  // Chien mobile.
  const hammer = new THREE.Group();
  hammer.position.set(0, 0.08, 0.074);
  root.add(hammer);
  profile(
    hammer,
    mats.darkSteel,
    [
      [-0.011, -0.008],
      [0.011, -0.008],
      [0.016, 0.014],
      [0.026, 0.025],
      [0.032, 0.04],
      [0.023, 0.046],
      [0.005, 0.033],
      [0.0, 0.018],
      [-0.011, 0.013],
    ],
    0.021,
    0,
    0,
    0,
    0.004,
  );
  for (let i = 0; i < 3; i++) box(hammer, mats.lightSteel, 0.023, 0.004, 0.004, 0, 0.042 + i * 0.004, 0.028 + i * 0.005, -0.6, 0, 0);

  // Pontet extrudé et détente.
  const guardOuter: Pt[] = [
    [-0.008, -0.022],
    [0.082, -0.022],
    [0.092, -0.034],
    [0.094, -0.074],
    [0.08, -0.088],
    [-0.006, -0.088],
    [-0.016, -0.074],
    [-0.016, -0.034],
  ];
  const guardHole: Pt[] = [
    [0.004, -0.033],
    [0.074, -0.033],
    [0.08, -0.041],
    [0.08, -0.069],
    [0.071, -0.077],
    [0.004, -0.077],
    [-0.002, -0.069],
    [-0.002, -0.041],
  ];
  profile(root, mats.darkSteel, guardOuter, 0.026, 0, 0, 0, 0.004, [guardHole]);
  const trigger = new THREE.Group();
  trigger.position.set(0, -0.026, 0.036);
  root.add(trigger);
  profile(
    trigger,
    mats.chrome,
    [
      [0.0, 0.0],
      [-0.007, -0.004],
      [-0.012, -0.022],
      [-0.021, -0.04],
      [-0.01, -0.043],
      [-0.002, -0.024],
      [0.004, -0.005],
    ],
    0.011,
    0,
    0,
    0,
    0.002,
  );

  // Poignée : profil extrudé, plaquette quadrillée, médaillon.
  const gripOuter: Pt[] = [
    [0.064, -0.018],
    [0.122, -0.004],
    [0.148, -0.048],
    [0.166, -0.115],
    [0.156, -0.17],
    [0.082, -0.168],
    [0.064, -0.1],
  ];
  profile(root, mats.polymer, gripOuter, fw * 0.92, 0, 0, 0, 0.009);
  profile(
    root,
    heavy ? mats.wood : mats.accentDark,
    [
      [0.08, -0.03],
      [0.13, -0.016],
      [0.15, -0.058],
      [0.16, -0.115],
      [0.152, -0.156],
      [0.098, -0.152],
      [0.082, -0.098],
    ],
    0.014,
    -fw * 0.46 - 0.002,
    0,
    0,
    0.004,
  );
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 3; c++) {
      box(root, mats.rubber, 0.005, 0.007, 0.007, -fw * 0.46 - 0.01, -0.045 - r * 0.018, 0.096 + r * 0.0065 + c * 0.016);
    }
  }
  cyl(root, mats.brass, 0.012, 0.012, 0.007, 10, -fw * 0.46 - 0.011, -0.092, 0.122, 'x');
  cyl(root, mats.accentGlow, 0.006, 0.006, 0.008, 8, -fw * 0.46 - 0.015, -0.092, 0.122, 'x');
  ebox(root, mats.darkSteel, fw * 0.7, 0.024, 0.026, 0, -0.172, 0.12, 0.005, 0.34, 0, 0);

  // Variantes.
  if (marksman) {
    // Lunette de visée, tourelle, pièce d'or.
    lathe(
      root,
      mats.darkSteel,
      [
        [0.018, 0],
        [0.022, 0.016],
        [0.022, 0.085],
        [0.032, 0.1],
        [0.032, 0.185],
        [0.027, 0.198],
        [0.018, 0.2],
      ],
      12,
      0,
      0.158,
      0.06,
      'z',
    );
    cyl(root, mats.lens, 0.026, 0.026, 0.006, 12, 0, 0.158, -0.142, 'z');
    ring(root, mats.accentGlow, 0.027, 0.004, 0, 0.158, -0.144, 'z', 14, 4);
    cyl(root, mats.accentGlow, 0.011, 0.011, 0.006, 10, 0, 0.158, 0.064, 'z');
    ebox(root, mats.steel, 0.034, 0.03, 0.024, 0, 0.126, -0.008, 0.005);
    ebox(root, mats.steel, 0.034, 0.03, 0.024, 0, 0.126, -0.096, 0.005);
    cyl(root, mats.steel, 0.016, 0.016, 0.024, 8, 0, 0.192, -0.06, 'y');
    cyl(root, mats.lightSteel, 0.013, 0.013, 0.022, 8, -0.03, 0.158, -0.05, 'x');
    cyl(root, mats.brass, 0.018, 0.018, 0.009, 12, -fw / 2 - 0.007, 0.05, 0.02, 'x');
    cyl(root, mats.accentGlow, 0.01, 0.01, 0.01, 10, -fw / 2 - 0.009, 0.05, 0.02, 'x');
    ebox(root, mats.darkSteel, 0.044, 0.032, 0.046, 0, yB, zMuzzle + 0.024, 0.007);
    box(root, mats.accentGlow, 0.048, 0.007, 0.012, 0, yB + 0.008, zMuzzle + 0.03);
    box(root, mats.accentGlow, 0.048, 0.007, 0.012, 0, yB - 0.008, zMuzzle + 0.03);
  } else if (long) {
    // Long rail picatinny, lame sous le canon, frein à fentes.
    ebox(root, mats.lightSteel, 0.026, 0.012, 0.28, 0, 0.127, -0.08, 0.004);
    railLugs(root, mats.black, 0, 0.138, 0.02, -0.19, 0.022);
    profile(
      root,
      mats.chrome,
      [
        [-0.22, 0.0],
        [-0.22, -0.045],
        [-0.11, -0.016],
        [-0.05, -0.006],
        [-0.05, 0.0],
      ],
      0.01,
      -0.034,
      yB - br - 0.03,
      zb,
      0.003,
    );
    lathe(
      root,
      mats.darkSteel,
      [
        [br * 1.25, 0],
        [br * 1.25, 0.022],
        [br * 1.55, 0.03],
        [br * 1.55, 0.068],
        [br * 1.12, 0.076],
        [br * 0.6, 0.078],
      ],
      12,
      0,
      yB,
      zMuzzle + 0.08,
      'z',
    );
    for (let i = 0; i < 3; i++) {
      box(root, mats.black, 0.054, 0.01, 0.01, 0, yB + 0.015, zMuzzle + 0.03 + i * 0.016);
      box(root, mats.black, 0.054, 0.01, 0.01, 0, yB - 0.015, zMuzzle + 0.03 + i * 0.016);
    }
    ebox(root, mats.accentGlow, 0.007, 0.01, 0.24, -br - 0.006, yB - 0.004, zb - 0.165, 0.002);
    ebox(root, mats.accentGlow, 0.007, 0.01, 0.24, br + 0.006, yB - 0.004, zb - 0.165, 0.002);
  } else if (heavy) {
    // SLAB : blindage massif, frein de bouche à chambres, plaques dorées.
    ebox(root, mats.steel, fw + 0.012, 0.05, 0.2, 0, 0.022, -0.02, 0.01);
    ebox(root, mats.brass, fw + 0.018, 0.014, 0.15, 0, 0.058, -0.025, 0.004);
    ebox(root, mats.brass, 0.11, 0.018, 0.06, 0, yB, zMuzzle + 0.028, 0.005);
    ebox(root, mats.darkSteel, 0.112, 0.048, 0.06, 0, yB, zMuzzle + 0.056, 0.008);
    for (const sz of [-0.024, 0, 0.024]) {
      box(root, mats.black, 0.118, 0.052, 0.011, 0, yB, zMuzzle + 0.056 + sz);
    }
    box(root, mats.accentGlow, 0.008, 0.01, 0.12, -fw / 2 - 0.011, 0.05, -0.03);
    box(root, mats.accentGlow, 0.008, 0.01, 0.12, fw / 2 + 0.011, 0.05, -0.03);
    ebox(root, mats.darkSteel, fw + 0.014, 0.042, 0.085, 0, -0.004, 0.014, 0.007);
    ebox(root, mats.brass, 0.04, 0.016, 0.035, 0, 0.088, zMuzzle + 0.085, 0.003);
  } else {
    // PIERCER : module de charge sous le canon et ouïes lumineuses.
    ebox(root, mats.darkSteel, 0.05, 0.036, 0.21, 0, yB - br - 0.042, zb - 0.12, 0.008);
    box(root, mats.accentGlow, 0.007, 0.01, 0.16, -0.027, yB - br - 0.04, zb - 0.115);
    box(root, mats.accentGlow, 0.007, 0.01, 0.16, 0.027, yB - br - 0.04, zb - 0.115);
    cyl(root, mats.lens, 0.013, 0.013, 0.01, 10, 0, yB - br - 0.042, zb - 0.228, 'z');
    ring(root, mats.lightSteel, 0.017, 0.004, 0, yB - br - 0.042, zb - 0.225, 'z', 12, 4);
  }

  addHand(root, mats, new THREE.Vector3(0, -0.085, 0.128));

  let cylAngle = 0;
  let cylTarget = 0;
  let gapFlash = 0;

  return {
    muzzle: new THREE.Vector3(0, yB, zMuzzle - 0.035),
    flashScale: heavy ? 1.1 : 0.82,
    flashColor: 0xffd08a,
    onFire: () => {
      cylTarget -= Math.PI / 3;
      gapFlash = 1;
    },
    update: (s, age) => {
      // Le barillet indexe d'un sixième de tour après chaque tir.
      const k = 1 - Math.exp(-15 * s.dt);
      cylAngle += (cylTarget - cylAngle) * k;
      drumSpin.rotation.z = cylAngle;

      // Chien : armement bref puis retour.
      const up = Math.min(1, age / 0.045);
      const down = Math.min(1, Math.max(0, (age - 0.095) / 0.085));
      hammer.rotation.x = Math.max(0, up * (1 - down)) * 0.82;

      // Détente pressée puis relâchée.
      const pull = Math.min(1, age / 0.03) * (1 - Math.min(1, Math.max(0, (age - 0.12) / 0.08)));
      trigger.rotation.x = -0.28 * pull;

      gapFlash = Math.max(0, gapFlash - s.dt * 12);
      gapGlow.scale.setScalar(0.7 + gapFlash * 1.4 + Math.min(0.4, s.recoil * 0.4));
      glow(0.95 + Math.sin(s.time * 4.2) * 0.1 + Math.max(0, 1 - age / 0.1) * 0.9 + Math.min(0.45, s.recoil * 0.35));
    },
  };
}

interface BuilderImpl {
  muzzle: THREE.Vector3;
  flashScale?: number;
  flashColor?: number;
  ejectPort?: THREE.Vector3;
  ejectDelay?: number;
  onFire?: (power: number) => void;
  update: (s: WeaponModelState, age: number) => void;
}

// ------------------------------------------------------------------ SHOTGUN
function buildShotgun(
  root: THREE.Group,
  mats: Mats,
  variant: number,
  glow: (v: number) => void,
): BuilderImpl {
  const core = variant === 0; // CORE EJECT
  const charge = variant === 1; // PUMP CHARGE
  const sawed = variant === 2; // SAWED-ON
  const jack = variant === 3; // JACKHAMMER
  const yB = 0.062;
  const zRecvFront = -0.115;
  const bl = sawed ? 0.3 : jack ? 0.5 : 0.56;
  const zMuzzle = zRecvFront - bl;
  const br = jack ? 0.038 : sawed ? 0.028 : 0.033;

  // Boîtier profilé et plaque latérale (côté caméra).
  const recvOuter: Pt[] = [
    [-0.118, 0.018],
    [-0.122, 0.096],
    [-0.06, 0.114],
    [0.03, 0.122],
    [0.098, 0.104],
    [0.128, 0.06],
    [0.12, -0.008],
    [0.06, -0.062],
    [-0.06, -0.044],
    [-0.118, -0.014],
  ];
  profile(root, mats.steel, recvOuter, 0.102, 0, 0, 0, 0.011);
  ebox(root, mats.darkSteel, 0.014, 0.06, 0.175, -0.056, 0.028, -0.002, 0.006);
  screw(root, mats.chrome, 0.008, -0.065, 0.045, 0.062);
  screw(root, mats.chrome, 0.007, -0.064, -0.01, 0.045);
  ebox(root, mats.accentGlow, 0.006, 0.007, 0.11, -0.063, 0.028, -0.012, 0.002);
  // Porte d'éjection + culasse mobile.
  ebox(root, mats.black, 0.014, 0.034, 0.078, -0.058, 0.074, -0.022, 0.004);
  const bolt = ebox(root, mats.chrome, 0.014, 0.024, 0.048, -0.061, 0.074, -0.022, 0.004);
  bolt.userData.dyn = true;
  // Rail supérieur.
  ebox(root, mats.darkSteel, 0.034, 0.014, 0.18, 0, 0.124, 0.004, 0.005);
  railLugs(root, mats.lightSteel, 0, 0.136, 0.078, -0.072, 0.022);

  // Canons, guidon, boîtier de culasse.
  if (sawed) {
    for (const sx of [-0.031, 0.031]) {
      lathe(
        root,
        mats.steel,
        [
          [br * 1.28, 0],
          [br * 1.28, 0.03],
          [br, 0.05],
          [br, bl - 0.04],
          [br * 1.18, bl - 0.03],
          [br * 1.18, bl - 0.006],
          [br * 0.82, bl - 0.002],
        ],
        12,
        sx,
        yB,
        zRecvFront + 0.01,
        'z',
      );
      cyl(root, mats.black, br * 0.82, br * 0.82, 0.006, 12, sx, yB, zMuzzle + 0.006, 'z');
      ring(root, mats.accentGlow, br * 0.62, 0.003, sx, yB, zMuzzle - 0.002, 'z', 12, 4);
    }
    ebox(root, mats.darkSteel, 0.092, 0.022, 0.06, 0, yB + br + 0.012, zMuzzle + 0.06, 0.005);
  } else {
    lathe(
      root,
      mats.steel,
      [
        [br * 1.24, 0],
        [br * 1.24, 0.035],
        [br, 0.055],
        [br, bl - 0.05],
        [br * 1.12, bl - 0.04],
        [br * 1.12, bl - 0.008],
        [br * 0.82, bl - 0.002],
      ],
      12,
      0,
      yB,
      zRecvFront + 0.01,
      'z',
    );
    cyl(root, mats.black, br * 0.82, br * 0.82, 0.006, 12, 0, yB, zMuzzle + 0.006, 'z');
    ring(root, mats.accentGlow, br * 0.6, 0.003, 0, yB, zMuzzle - 0.002, 'z', 12, 4);
    // Bande de refroidissement et nervure supérieure.
    cyl(root, mats.darkSteel, br * 1.18, br * 1.18, 0.022, 12, 0, yB, zMuzzle + 0.035, 'z');
    ebox(root, mats.darkSteel, 0.022, 0.012, bl - 0.09, 0, yB + br + 0.004, zRecvFront - (bl - 0.09) / 2, 0.003);
    // Tube magasin sous le canon.
    lathe(
      root,
      mats.darkSteel,
      [
        [0.021, 0],
        [0.024, 0.012],
        [0.024, bl - 0.1],
        [0.027, bl - 0.088],
        [0.027, bl - 0.06],
        [0.016, bl - 0.052],
      ],
      10,
      0,
      yB - 0.064,
      zRecvFront + 0.02,
      'z',
    );
    ring(root, mats.lightSteel, 0.026, 0.0045, 0, yB - 0.064, zMuzzle + 0.07, 'z', 12, 4);
    // Collier de maintien canon / tube.
    ebox(root, mats.steel, 0.084, 0.112, 0.024, 0, yB - 0.03, zMuzzle + 0.12, 0.006);
    ebox(root, mats.accent, 0.088, 0.014, 0.03, 0, yB - 0.03, zMuzzle + 0.12, 0.003);
    // Bouclier thermique ajouré.
    if (!jack) {
      const shLen = 0.3;
      const shZ = zRecvFront - 0.05 - shLen / 2;
      ebox(root, mats.darkSteel, 0.082, 0.078, shLen, 0, yB, shZ, 0.012);
      for (let i = 0; i < 5; i++) {
        const z = shZ + shLen / 2 - 0.045 - i * 0.052;
        box(root, mats.black, 0.086, 0.016, 0.024, 0, yB + 0.03, z);
        box(root, mats.black, 0.01, 0.04, 0.024, 0.043, yB, z);
        box(root, mats.black, 0.01, 0.04, 0.024, -0.043, yB, z);
      }
      cyl(root, mats.lightSteel, 0.042, 0.042, 0.018, 12, 0, yB, shZ + shLen / 2 + 0.004, 'z');
      cyl(root, mats.lightSteel, 0.042, 0.042, 0.018, 12, 0, yB, shZ - shLen / 2 - 0.004, 'z');
    }
    ball(root, mats.brass, 0.009, 0, yB + br + 0.02, zMuzzle + 0.035);
  }

  // Pommeau coulissant (pompe).
  const pumpBaseZ = sawed ? -0.265 : -0.325;
  const pump = new THREE.Group();
  pump.position.set(0, yB - 0.066, pumpBaseZ);
  root.add(pump);
  ebox(pump, mats.polymer, 0.116, 0.084, 0.186, 0, 0, 0, 0.02);
  for (let i = 0; i < 6; i++) {
    ebox(pump, mats.rubber, 0.122, 0.012, 0.014, 0, 0.014, -0.066 + i * 0.027, 0.003);
  }
  ebox(pump, jack ? mats.accent : mats.steel, 0.12, 0.016, 0.12, 0, -0.038, 0, 0.004);
  ebox(pump, mats.lightSteel, 0.03, 0.022, 0.16, -0.062, 0.012, 0, 0.004);
  ebox(pump, mats.lightSteel, 0.03, 0.022, 0.16, 0.062, 0.012, 0, 0.004);

  // Crosse (sauf sciée).
  if (!sawed) {
    const stockMat = jack ? mats.polymer : mats.wood;
    profile(
      root,
      stockMat,
      [
        [0.1, 0.08],
        [0.108, 0.03],
        [0.235, -0.022],
        [0.366, -0.044],
        [0.388, -0.012],
        [0.378, 0.04],
        [0.24, 0.07],
        [0.12, 0.102],
      ],
      0.076,
      0,
      0,
      0,
      0.013,
    );
    ebox(root, mats.accentDark, 0.08, 0.03, 0.15, 0, 0.07, 0.245, 0.008, 0.06, 0, 0);
    ebox(root, mats.rubber, 0.084, 0.14, 0.028, 0, 0.002, 0.392, 0.008, 0.1, 0, 0);
    screw(root, mats.brass, 0.008, -0.041, 0.0, 0.16);
    if (jack) {
      ebox(root, mats.accent, 0.082, 0.018, 0.19, 0, 0.032, 0.22, 0.004, 0.12, 0, 0);
    }
  } else {
    ebox(root, mats.darkSteel, 0.092, 0.1, 0.026, 0, 0.012, 0.132, 0.008);
    ring(root, mats.lightSteel, 0.02, 0.005, 0, -0.03, 0.14, 'x', 10, 4);
  }

  // Poignée, pontet, détente.
  const trigger = addGrip(root, mats, 0.088, -0.06, 0.066, 0.172);

  // Variantes.
  if (core) {
    // Canister de noyau à gauche, bien visible.
    const can = new THREE.Group();
    can.position.set(-0.084, 0.036, -0.1);
    root.add(can);
    lathe(
      can,
      mats.darkSteel,
      [
        [0.03, 0],
        [0.038, 0.012],
        [0.038, 0.15],
        [0.034, 0.168],
        [0.028, 0.174],
      ],
      12,
      0,
      0,
      0.08,
      'z',
    );
    lathe(
      can,
      mats.accentGlow,
      [
        [0.02, 0],
        [0.028, 0.012],
        [0.028, 0.13],
        [0.02, 0.142],
      ],
      10,
      0,
      0,
      0.062,
      'z',
    );
    ring(can, mats.steel, 0.039, 0.006, 0, 0, -0.062, 'z', 14, 5);
    ring(can, mats.steel, 0.039, 0.006, 0, 0, 0.062, 'z', 14, 5);
    cyl(can, mats.lens, 0.026, 0.026, 0.008, 12, 0, 0, -0.092, 'z');
    ebox(root, mats.steel, 0.06, 0.03, 0.05, -0.058, 0.052, -0.04, 0.005);
    ebox(root, mats.steel, 0.06, 0.03, 0.05, -0.058, 0.052, -0.16, 0.005);
    ebox(root, mats.accentGlow, 0.012, 0.014, 0.1, 0.054, 0.086, -0.02, 0.003);
  } else if (charge) {
    // Cellules de charge sous le canon.
    for (let i = 0; i < 3; i++) {
      const z = -0.365 - i * 0.062;
      lathe(
        root,
        mats.darkSteel,
        [
          [0.022, 0],
          [0.03, 0.008],
          [0.03, 0.05],
          [0.022, 0.058],
        ],
        10,
        0,
        -0.112,
        z + 0.03,
        'z',
      );
      lathe(
        root,
        mats.accentGlow,
        [
          [0.015, 0],
          [0.02, 0.006],
          [0.02, 0.044],
          [0.015, 0.05],
        ],
        8,
        0,
        -0.112,
        z + 0.022,
        'z',
      );
      ring(root, mats.accent, 0.03, 0.005, 0, -0.112, z + 0.008, 'z', 12, 4);
      ring(root, mats.accent, 0.03, 0.005, 0, -0.112, z - 0.03, 'z', 12, 4);
    }
    ebox(root, mats.darkSteel, 0.05, 0.026, 0.22, 0, -0.088, -0.43, 0.006);
    for (let i = 0; i < 4; i++) ebox(root, mats.accent, 0.022, 0.03, 0.02, 0.056, 0.09, 0.02 - i * 0.05, 0.004);
  }

  let sawSpin: THREE.Group | null = null;
  let sawVel = 3;
  if (sawed) {
    ebox(root, mats.darkSteel, 0.096, 0.12, 0.09, 0, 0.0, -0.37, 0.01);
    const sawMount = new THREE.Group();
    sawMount.position.set(0, -0.048, -0.425);
    root.add(sawMount);
    sawSpin = new THREE.Group();
    sawMount.add(sawSpin);
    lathe(
      sawSpin,
      mats.chrome,
      [
        [0.0, 0],
        [0.079, 0.0],
        [0.084, 0.004],
        [0.084, 0.014],
        [0.079, 0.018],
        [0.0, 0.018],
      ],
      18,
      -0.009,
      0,
      0,
      'x',
    );
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      box(sawSpin, mats.lightSteel, 0.016, 0.026, 0.036, 0, Math.cos(a) * 0.094, Math.sin(a) * 0.094, a - Math.PI / 2, 0, 0);
    }
    cyl(sawSpin, mats.accent, 0.036, 0.036, 0.034, 10, 0, 0, 0, 'x');
    cyl(sawSpin, mats.chrome, 0.014, 0.014, 0.044, 6, 0, 0, 0, 'x');
    ring(sawSpin, mats.accentGlow, 0.068, 0.007, -0.022, 0, 0, 'x', 18, 4);
    ebox(root, mats.steel, 0.06, 0.035, 0.19, 0, 0.108, -0.36, 0.006, -0.14, 0, 0);
    ebox(root, mats.steel, 0.026, 0.085, 0.04, 0.05, 0.045, -0.36, 0.005, 0.35, 0, 0);
  } else if (jack) {
    // Boîtier laser sous le canon et bandes d'avertissement.
    ebox(root, mats.darkSteel, 0.062, 0.056, 0.27, 0.0, -0.075, -0.42, 0.008);
    ebox(root, mats.accent, 0.066, 0.016, 0.2, 0.0, -0.046, -0.42, 0.004);
    lathe(
      root,
      mats.darkSteel,
      [
        [0.026, 0],
        [0.03, 0.012],
        [0.03, 0.04],
        [0.022, 0.048],
      ],
      10,
      0,
      -0.075,
      zMuzzle + 0.11,
      'z',
    );
    cyl(root, mats.lens, 0.019, 0.019, 0.01, 12, 0, -0.075, zMuzzle + 0.058, 'z');
    ring(root, mats.accentGlow, 0.023, 0.005, 0, -0.075, zMuzzle + 0.07, 'z', 12, 4);
    ebox(root, mats.accent, 0.106, 0.016, 0.24, 0, 0.086, zRecvFront - 0.25, 0.003);
    box(root, mats.accentGlow, 0.04, 0.008, 0.18, 0.066, 0.02, -0.2);
    box(root, mats.accentGlow, 0.04, 0.008, 0.18, -0.066, 0.02, -0.2);
  }

  addHand(root, mats, new THREE.Vector3(0, -0.132, 0.092));

  return {
    muzzle: new THREE.Vector3(0, yB, zMuzzle - 0.04),
    flashScale: sawed ? 1.0 : jack ? 1.2 : 1.12,
    flashColor: 0xffbf72,
    ejectPort: new THREE.Vector3(-0.052, 0.1, -0.02),
    ejectDelay: sawed ? 0.17 : jack ? 0.045 : 0.16,
    onFire: () => {
      sawVel = Math.min(80, sawVel + (sawed ? 34 : 0));
    },
    update: (s, age) => {
      // Pompe : recul puis retour (armes à pompe uniquement).
      let pumpK = 0;
      if (!jack) {
        const out = Math.min(1, Math.max(0, (age - 0.14) / 0.105));
        const back = Math.min(1, Math.max(0, (age - 0.255) / 0.125));
        pumpK = Math.sin(out * Math.PI * 0.5) * (1 - back * back);
      }
      pump.position.z = pumpBaseZ + pumpK * 0.086;
      // Culasse : va-et-vient rapide à chaque tir.
      const boltKick = age < 0.16 ? Math.max(0, 1 - age / 0.07) * (age > 0.02 ? Math.max(0, 1 - (age - 0.02) / 0.09) : 1) : 0;
      bolt.position.z = -0.022 + (jack || sawed ? boltKick * 0.04 : boltKick * 0.022);
      if (sawSpin) {
        sawVel += (2.2 - sawVel) * Math.min(1, s.dt * 1.6);
        sawSpin.rotation.x -= sawVel * s.dt;
      }
      trigger.rotation.x = -0.26 * Math.min(1, age / 0.03) * (1 - Math.min(1, Math.max(0, (age - 0.11) / 0.08)));
      glow(
        (charge ? 1.05 : 0.95) +
          Math.sin(s.time * 5.6) * 0.1 +
          Math.max(0, 1 - age / 0.1) * 0.9 +
          Math.min(0.5, s.recoil * 0.4) +
          (s.heat > 0 ? 0.25 : 0),
      );
    },
  };
}

// ------------------------------------------------------------------ NAILGUN
function buildNailgun(
  root: THREE.Group,
  mats: Mats,
  variant: number,
  glow: (v: number) => void,
): BuilderImpl {
  const attractor = variant === 0;
  const overheat = variant === 1;
  const jumpstart = variant === 2;
  const sawblade = variant === 3;
  const yC = 0.06;
  const zFront = sawblade ? -0.345 : -0.5;

  // Boîtier compact profilé.
  profile(
    root,
    mats.steel,
    [
      [-0.158, 0.026],
      [-0.162, 0.108],
      [-0.06, 0.126],
      [0.035, 0.128],
      [0.1, 0.102],
      [0.124, 0.052],
      [0.112, -0.012],
      [0.052, -0.052],
      [-0.07, -0.046],
      [-0.158, -0.008],
    ],
    0.106,
    0,
    0,
    0,
    0.011,
  );
  // Plaque latérale, vis, fente lumineuse, porte d'éjection.
  ebox(root, mats.darkSteel, 0.014, 0.066, 0.19, -0.058, 0.032, -0.012, 0.006);
  screw(root, mats.chrome, 0.008, -0.067, 0.05, 0.06);
  screw(root, mats.chrome, 0.007, -0.066, -0.005, 0.048);
  gearStrip(root, mats, -0.066, 0.034, 0.0, 0.12);
  ebox(root, mats.black, 0.014, 0.03, 0.07, -0.06, 0.082, -0.035, 0.004);
  ebox(root, mats.chrome, 0.012, 0.02, 0.036, -0.062, 0.082, -0.035, 0.004);
  // Rail supérieur et poignée de transport ajourée.
  ebox(root, mats.darkSteel, 0.032, 0.012, 0.24, 0, 0.132, -0.02, 0.004);
  ebox(root, mats.steel, 0.036, 0.03, 0.03, 0, 0.152, 0.062, 0.005);
  ebox(root, mats.steel, 0.036, 0.03, 0.03, 0, 0.152, -0.082, 0.005);
  ebox(root, mats.lightSteel, 0.042, 0.028, 0.21, 0, 0.176, -0.01, 0.007);
  ebox(root, mats.black, 0.026, 0.012, 0.15, 0, 0.178, -0.01, 0.003);
  ebox(root, mats.accentGlow, 0.01, 0.008, 0.03, 0, 0.192, 0.07, 0.002);
  ebox(root, mats.accentGlow, 0.012, 0.018, 0.02, 0, 0.152, zFront + 0.085, 0.004);

  // Faisceau de canons tournant.
  const spin = new THREE.Group();
  spin.position.set(0, yC, 0);
  root.add(spin);
  const bl = sawblade ? 0.165 : 0.32;
  const offsets: [number, number][] = [
    [-0.031, 0.03],
    [0.031, 0.03],
    [0, -0.032],
  ];
  for (const [ox, oy] of offsets) {
    lathe(
      spin,
      mats.steel,
      [
        [0.017, 0],
        [0.019, 0.01],
        [0.019, bl - 0.02],
        [0.023, bl - 0.016],
        [0.023, bl - 0.004],
        [0.014, bl - 0.001],
      ],
      10,
      ox,
      oy,
      -0.16,
      'z',
    );
    cyl(spin, mats.black, 0.012, 0.012, 0.005, 10, ox, oy, -0.16 - bl + 0.004, 'z');
    cyl(spin, mats.accentGlow, 0.007, 0.007, 0.004, 8, ox, oy, -0.16 - bl + 0.001, 'z');
    // Collier de guidage à mi-longueur.
    if (!sawblade) {
      cyl(spin, mats.darkSteel, 0.025, 0.025, 0.014, 10, ox, oy, -0.16 - bl * 0.62, 'z');
    }
  }
  // Cage avant du faisceau.
  if (!sawblade) {
    lathe(
      spin,
      mats.darkSteel,
      [
        [0.058, 0],
        [0.062, 0.008],
        [0.062, 0.022],
        [0.058, 0.03],
        [0.045, 0.03],
        [0.042, 0.0],
      ],
      12,
      0,
      0,
      zFront + 0.05,
      'z',
    );
    ring(spin, mats.accent, 0.056, 0.005, 0, 0, zFront + 0.024, 'z', 14, 4);
  }
  // Manchon arrière ajouré.
  ebox(root, mats.darkSteel, 0.112, 0.118, 0.085, 0, yC, -0.195, 0.012);
  for (let i = 0; i < 3; i++) {
    box(root, mats.black, 0.116, 0.018, 0.03, 0, yC + 0.028, -0.175 - i * 0.026);
  }
  ebox(root, mats.lightSteel, 0.12, 0.018, 0.05, 0, 0.116, -0.2, 0.004);
  ebox(root, mats.black, 0.108, 0.012, 0.25, 0, -0.044, -0.03, 0.004);

  // Chargeur tambour latéral (tourne sur l'axe X).
  const drumMount = new THREE.Group();
  drumMount.position.set(0, -0.062, -0.035);
  root.add(drumMount);
  const drumSpin = new THREE.Group();
  drumMount.add(drumSpin);
  lathe(
    drumSpin,
    mats.steel,
    [
      [0.062, 0],
      [0.084, 0.01],
      [0.086, 0.022],
      [0.086, 0.104],
      [0.084, 0.116],
      [0.062, 0.126],
    ],
    14,
    -0.063,
    0,
    0,
    'x',
  );
  cyl(drumSpin, mats.darkSteel, 0.088, 0.088, 0.012, 14, -0.06, 0, 0, 'x');
  cyl(drumSpin, mats.accent, 0.09, 0.09, 0.008, 14, -0.066, 0, 0, 'x');
  ring(drumSpin, mats.accentGlow, 0.064, 0.006, -0.069, 0, 0, 'x', 18, 4);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const cy = Math.cos(a) * 0.056;
    const cz = Math.sin(a) * 0.056;
    cyl(drumSpin, mats.brass, 0.009, 0.009, 0.008, 8, -0.071, cy, cz, 'x');
    cyl(drumSpin, mats.darkSteel, 0.005, 0.005, 0.008, 6, 0.07, cy, cz, 'x');
  }
  cyl(drumSpin, mats.lightSteel, 0.022, 0.022, 0.02, 10, -0.072, 0, 0, 'x');

  // Crosse compacte et plaque de couche.
  profile(
    root,
    mats.polymer,
    [
      [0.1, 0.085],
      [0.235, 0.05],
      [0.252, 0.01],
      [0.24, -0.05],
      [0.115, 0.0],
    ],
    0.076,
    0,
    0,
    0,
    0.012,
  );
  ebox(root, mats.accentDark, 0.08, 0.03, 0.075, 0, 0.058, 0.205, 0.006, 0.18, 0, 0);
  ebox(root, mats.rubber, 0.086, 0.132, 0.022, 0, 0.012, 0.262, 0.006, 0.12, 0, 0);
  ebox(root, mats.steel, 0.05, 0.05, 0.03, 0, 0.062, 0.118, 0.007);

  // Poignée, pontet, détente.
  const trigger = addGrip(root, mats, 0.092, -0.072, 0.066, 0.17);

  // Variantes.
  if (overheat) {
    for (let i = 0; i < 5; i++) {
      ebox(root, mats.lightSteel, 0.132, 0.088, 0.012, 0, yC, -0.205 - i * 0.036, 0.003);
    }
    ebox(root, mats.accentGlow, 0.008, 0.014, 0.24, -0.058, 0.052, -0.13, 0.002);
    ebox(root, mats.accentGlow, 0.04, 0.04, 0.02, 0.0, yC + 0.085, zFront + 0.085, 0.004);
    ebox(root, mats.darkSteel, 0.036, 0.014, 0.06, 0, 0.146, -0.14, 0.004);
    ebox(root, mats.darkSteel, 0.036, 0.014, 0.06, 0, 0.146, -0.24, 0.004);
  } else if (jumpstart) {
    for (let i = 0; i < 3; i++) {
      const z = -0.245 - i * 0.072;
      ring(root, mats.accentGlow, 0.058, 0.008, 0, yC, z, 'z', 16, 5);
      ring(root, mats.steel, 0.065, 0.005, 0, yC, z, 'z', 16, 4);
    }
    if (!sawblade) ebox(root, mats.accentGlow, 0.012, 0.016, 0.2, 0, yC + 0.058, -0.36, 0.003);
    // Batterie latérale visible.
    ebox(root, mats.darkSteel, 0.055, 0.12, 0.2, -0.082, 0.03, -0.02, 0.01);
    ebox(root, mats.accent, 0.058, 0.03, 0.13, -0.084, 0.066, -0.02, 0.005);
    ebox(root, mats.accentGlow, 0.06, 0.014, 0.15, -0.086, -0.004, -0.02, 0.003);
    ebox(root, mats.accentGlow, 0.06, 0.01, 0.11, -0.086, 0.022, -0.02, 0.003);
    ebox(root, mats.steel, 0.062, 0.022, 0.05, -0.07, 0.04, 0.068, 0.005);
    ring(root, mats.accentGlow, 0.036, 0.007, -0.082, 0.11, 0.03, 'x', 12, 4);
    cyl(root, mats.lens, 0.014, 0.014, 0.012, 10, 0, 0.148, -0.15, 'z');
  } else if (sawblade) {
    // Grande lame circulaire frontale.
    ebox(root, mats.darkSteel, 0.134, 0.05, 0.1, 0, 0.12, -0.28, 0.01);
    const sawMount = new THREE.Group();
    sawMount.position.set(0, 0.03, -0.39);
    root.add(sawMount);
    spin.visible = true;
    const sawSpin = new THREE.Group();
    sawMount.add(sawSpin);
    lathe(
      sawSpin,
      mats.chrome,
      [
        [0.0, 0],
        [0.108, 0.0],
        [0.114, 0.004],
        [0.114, 0.014],
        [0.108, 0.018],
        [0.0, 0.018],
      ],
      18,
      -0.009,
      0,
      0,
      'x',
    );
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      box(sawSpin, mats.lightSteel, 0.016, 0.03, 0.042, 0, Math.cos(a) * 0.124, Math.sin(a) * 0.124, a - Math.PI / 2, 0, 0);
    }
    cyl(sawSpin, mats.darkSteel, 0.078, 0.078, 0.026, 14, 0, 0, 0, 'x');
    cyl(sawSpin, mats.accent, 0.038, 0.038, 0.038, 10, 0, 0, 0, 'x');
    ring(sawSpin, mats.accentGlow, 0.068, 0.007, -0.022, 0, 0, 'x', 18, 4);
    box(root, mats.steel, 0.03, 0.115, 0.045, 0.06, 0.07, -0.345, 0.3, 0, 0);
    box(root, mats.steel, 0.03, 0.115, 0.045, -0.06, 0.07, -0.345, 0.3, 0, 0);
    ebox(root, mats.accent, 0.134, 0.018, 0.085, 0, 0.146, -0.28, 0.004);
    // La lame remplace le faisceau de canons.
    spin.visible = false;
    const sawRef = sawSpin;
    spin.userData.saw = sawRef;
  } else {
    // Aimant en U du Attractor sur le flanc gauche.
    ebox(root, mats.accent, 0.032, 0.15, 0.055, -0.088, 0.06, -0.2, 0.008);
    ebox(root, mats.lightSteel, 0.05, 0.032, 0.17, -0.088, 0.132, -0.19, 0.007);
    ebox(root, mats.lightSteel, 0.05, 0.032, 0.17, -0.088, -0.012, -0.19, 0.007);
    ebox(root, mats.accentGlow, 0.056, 0.038, 0.028, -0.088, 0.132, -0.282, 0.004);
    ebox(root, mats.accentGlow, 0.056, 0.038, 0.028, -0.088, -0.012, -0.282, 0.004);
    ring(root, mats.accentGlow, 0.036, 0.009, -0.088, 0.06, -0.16, 'z', 14, 4);
    ebox(root, mats.accentGlow, 0.01, 0.014, 0.17, -0.07, 0.058, -0.13, 0.003);
    ebox(root, mats.steel, 0.056, 0.03, 0.05, -0.066, 0.06, -0.1, 0.005);
  }

  addHand(root, mats, new THREE.Vector3(0, -0.142, 0.096));

  let spinVel = 1.4;
  let drumVel = 0.8;
  let sawVel = 2.4;
  const sawSpin = spin.userData.saw as THREE.Group | undefined;

  return {
    muzzle: new THREE.Vector3(0, yC, zFront - 0.03),
    flashScale: 0.72,
    flashColor: 0xffdc9a,
    ejectPort: new THREE.Vector3(-0.052, 0.1, -0.03),
    ejectDelay: 0.015,
    onFire: () => {
      spinVel = Math.min(85, spinVel + 34);
      drumVel = Math.min(60, drumVel + 16);
      sawVel = Math.min(70, sawVel + 22);
    },
    update: (s, age) => {
      spinVel += (1.4 - spinVel) * Math.min(1, s.dt * 2.6);
      drumVel += (0.8 - drumVel) * Math.min(1, s.dt * 2.2);
      sawVel += (2.4 - sawVel) * Math.min(1, s.dt * 2.2);
      spin.rotation.z += spinVel * s.dt;
      drumSpin.rotation.x += drumVel * s.dt;
      if (sawSpin) sawSpin.rotation.x -= sawVel * s.dt;
      trigger.rotation.x = -0.26 * Math.min(1, age / 0.03) * (1 - Math.min(1, Math.max(0, (age - 0.1) / 0.07)));
      glow(
        0.98 +
          Math.sin(s.time * 7) * 0.1 +
          Math.max(0, 1 - age / 0.08) * 0.8 +
          Math.min(0.45, s.recoil * 0.35) +
          (overheat ? s.heat * 0.7 : 0),
      );
    },
  };
}

function gearStrip(parent: THREE.Object3D, mats: Mats, x: number, y: number, z: number, len: number): void {
  ebox(parent, mats.accentGlow, 0.006, 0.007, len, x, y, z, 0.002);
  for (let i = 0; i < 5; i++) {
    box(parent, mats.darkSteel, 0.008, 0.016, 0.008, x - 0.002, y, z - len / 2 + 0.015 + i * (len - 0.03) / 4);
  }
}

// ---------------------------------------------------------------- RAILCANNON
function buildRailcannon(
  root: THREE.Group,
  mats: Mats,
  variant: number,
  accent: number,
  glow: (v: number) => void,
): BuilderImpl {
  const electric = variant === 0;
  const isScrew = variant === 1;
  const malicious = variant === 2;

  // Crosse, joue et bloc arrière.
  profile(
    root,
    mats.darkSteel,
    [
      [0.02, 0.095],
      [0.2, 0.1],
      [0.252, 0.06],
      [0.258, -0.05],
      [0.2, -0.085],
      [0.06, -0.06],
      [0.02, -0.02],
    ],
    0.132,
    0,
    0,
    0,
    0.012,
  );
  ebox(root, mats.polymer, 0.082, 0.115, 0.2, 0, 0.008, 0.235, 0.02);
  ebox(root, mats.rubber, 0.142, 0.172, 0.026, 0, -0.006, 0.294, 0.008);
  ebox(root, mats.steel, 0.12, 0.032, 0.14, 0, 0.098, 0.09, 0.006);
  ebox(root, mats.accent, 0.138, 0.016, 0.05, 0, 0.08, 0.055, 0.004);
  ebox(root, mats.accent, 0.138, 0.016, 0.05, 0, -0.06, 0.055, 0.004);
  screw(root, mats.chrome, 0.009, -0.069, 0.04, 0.16);
  screw(root, mats.chrome, 0.008, -0.069, -0.04, 0.16);

  // Corps principal.
  ebox(root, mats.steel, 0.132, 0.115, 0.34, 0, 0.03, -0.13, 0.012);
  ebox(root, mats.darkSteel, 0.112, 0.075, 0.29, 0, -0.03, -0.12, 0.01);
  ebox(root, mats.lightSteel, 0.138, 0.03, 0.16, 0, 0.038, -0.13, 0.006);
  ebox(root, mats.darkSteel, 0.054, 0.028, 0.46, 0, 0.1, -0.25, 0.008);
  ebox(root, mats.accentGlow, 0.008, 0.01, 0.14, -0.071, 0.05, -0.13, 0.002);
  for (let i = 0; i < 4; i++) box(root, mats.lightSteel, 0.008, 0.024, 0.014, -0.072, 0.052, -0.09 - i * 0.032);

  // Condensateurs latéraux.
  for (const x of [-0.092, 0.092]) {
    lathe(
      root,
      mats.darkSteel,
      [
        [0.022, 0],
        [0.027, 0.008],
        [0.027, 0.15],
        [0.022, 0.158],
      ],
      10,
      x,
      0.02,
      0.04,
      'z',
    );
    ring(root, mats.accent, 0.028, 0.006, x, 0.02, -0.04, 'z', 12, 4);
    ring(root, mats.accent, 0.028, 0.006, x, 0.02, 0.02, 'z', 12, 4);
    ring(root, mats.accent, 0.028, 0.006, x, 0.02, 0.08, 'z', 12, 4);
    box(root, mats.steel, 0.02, 0.055, 0.09, x * 0.72, 0.02, -0.06);
  }

  // Jauge de charge : 4 barres dédiées.
  const coreMat = std(accent, 0.25, 0.28, accent, 1.1, 0);
  const cellMat = std(accent, 0.25, 0.3, accent, 0.5, 0);
  ebox(root, mats.darkSteel, 0.016, 0.054, 0.125, -0.074, 0.06, -0.015, 0.004);
  for (let i = 0; i < 4; i++) {
    box(root, cellMat, 0.012, 0.026, 0.018, -0.084, 0.06, -0.06 + i * 0.03);
  }

  // Poignée, pontet, détente.
  const trigger = addGrip(root, mats, 0.095, -0.078, 0.068, 0.172);

  // Ensemble avant coulissant (rails, bobines, embout).
  const slide = new THREE.Group();
  root.add(slide);
  let drillSpin: THREE.Group | null = null;
  let orb: THREE.Mesh | null = null;
  let drillCore: THREE.Mesh | null = null;

  if (isScrew) {
    // Foreuse : corps, cône et anneaux hélicoïdaux.
    lathe(
      slide,
      mats.steel,
      [
        [0.072, 0],
        [0.076, 0.02],
        [0.07, 0.06],
        [0.056, 0.13],
      ],
      12,
      0,
      0.032,
      -0.3,
      'z',
    );
    ring(slide, mats.accent, 0.06, 0.009, 0, 0.032, -0.41, 'z', 14, 5);
    drillSpin = new THREE.Group();
    drillSpin.position.set(0, 0.032, -0.43);
    slide.add(drillSpin);
    lathe(
      drillSpin,
      mats.chrome,
      [
        [0.056, 0],
        [0.05, 0.04],
        [0.04, 0.1],
        [0.026, 0.2],
        [0.01, 0.3],
        [0.002, 0.31],
      ],
      12,
      0,
      0,
      0,
      'z',
    );
    for (let i = 0; i < 5; i++) {
      const z = -0.02 - i * 0.055;
      const r = 0.052 - i * 0.0085;
      ring(drillSpin, i % 2 === 0 ? mats.accent : mats.darkSteel, r, 0.007, 0, 0, z, 'z', 14, 4);
    }
    drillCore = lathe(
      drillSpin,
      coreMat,
      [
        [0.012, 0],
        [0.012, 0.26],
        [0.003, 0.3],
      ],
      8,
      0,
      0,
      0,
      'z',
    );
    drillCore.userData.dyn = true;
    // Réservoir de sang sur le flanc gauche.
    lathe(
      slide,
      mats.brass,
      [
        [0.028, 0],
        [0.034, 0.01],
        [0.034, 0.15],
        [0.028, 0.16],
      ],
      12,
      -0.096,
      0.07,
      0.02,
      'z',
    );
    lathe(
      slide,
      mats.accentGlow,
      [
        [0.017, 0],
        [0.021, 0.008],
        [0.021, 0.11],
        [0.017, 0.118],
      ],
      10,
      -0.096,
      0.07,
      0.004,
      'z',
    );
    ring(slide, mats.steel, 0.036, 0.007, -0.096, 0.07, -0.13, 'z', 14, 5);
    ring(slide, mats.steel, 0.036, 0.007, -0.096, 0.07, 0.01, 'z', 14, 5);
    ebox(slide, mats.steel, 0.058, 0.03, 0.06, -0.075, 0.07, -0.07, 0.006);
    ebox(slide, mats.accentGlow, 0.018, 0.024, 0.05, 0.084, 0.08, -0.3, 0.004);
    ebox(slide, mats.lightSteel, 0.12, 0.02, 0.08, 0, 0.108, -0.34, 0.004);
  } else {
    const railLen = malicious ? 0.5 : 0.52;
    const zRail = -0.12;
    // Rails supérieur et inférieur + canal central.
    ebox(slide, mats.steel, 0.06, 0.03, railLen, 0, 0.084, zRail - railLen / 2, 0.008);
    ebox(slide, mats.steel, 0.06, 0.03, railLen, 0, -0.016, zRail - railLen / 2, 0.008);
    ebox(slide, mats.lightSteel, 0.076, 0.022, 0.07, 0, 0.084, zRail - 0.02, 0.006);
    ebox(slide, mats.lightSteel, 0.076, 0.022, 0.07, 0, 0.084, zRail - railLen + 0.06, 0.006);
    ebox(slide, mats.lightSteel, 0.076, 0.022, 0.07, 0, -0.016, zRail - 0.02, 0.006);
    ebox(slide, mats.lightSteel, 0.076, 0.022, 0.07, 0, -0.016, zRail - railLen + 0.06, 0.006);
    ebox(slide, mats.darkSteel, 0.036, 0.075, 0.035, 0, 0.034, zRail - 0.01, 0.006);
    ebox(slide, mats.darkSteel, 0.036, 0.075, 0.035, 0, 0.034, zRail - railLen + 0.02, 0.006);
    for (const x of [-0.043, 0.043]) {
      lathe(
        slide,
        coreMat,
        [
          [0.009, 0],
          [0.009, railLen - 0.08],
        ],
        8,
        x,
        0.034,
        zRail - 0.03,
        'z',
      );
    }
    lathe(
      slide,
      coreMat,
      [
        [0.015, 0],
        [0.015, railLen - 0.1],
      ],
      10,
      0,
      0.034,
      zRail - 0.02,
      'z',
    );
    for (let i = 0; i < 3; i++) {
      const z = zRail - 0.08 - i * 0.115;
      ring(slide, mats.accent, 0.068, 0.011, 0, 0.034, z, 'z', 16, 5);
      ring(slide, mats.lightSteel, 0.076, 0.006, 0, 0.034, z, 'z', 16, 4);
      for (const sx of [-1, 1]) {
        box(slide, mats.darkSteel, 0.014, 0.115, 0.02, sx * 0.062, 0.034, z);
      }
    }
    if (malicious) {
      ring(slide, mats.accentGlow, 0.068, 0.009, 0, 0.034, zRail - railLen - 0.02, 'z', 16, 5);
      for (const sx of [-1, 1]) {
        profile(
          slide,
          mats.steel,
          [
            [-0.32, 0.095],
            [-0.1, 0.095],
            [-0.04, 0.06],
            [-0.04, 0.0],
            [-0.12, -0.035],
            [-0.3, -0.035],
          ],
          0.03,
          sx * 0.09,
          0.03,
          0,
          0.008,
        );
        for (let i = 0; i < 3; i++) {
          ebox(slide, mats.accent, 0.024, 0.08, 0.1, sx * 0.112, 0.055, -0.08 - i * 0.1, 0.005, 0, 0, sx * 0.35);
        }
        ebox(slide, mats.accentGlow, 0.016, 0.03, 0.2, sx * 0.078, 0.064, -0.16, 0.003);
      }
      orb = ball(slide, mats.accentGlow, 0.048, 0, 0.158, 0.03, 2);
      orb.userData.dyn = true;
      ring(slide, mats.lightSteel, 0.062, 0.008, 0, 0.158, 0.03, 'x', 16, 4);
      ring(slide, mats.accent, 0.058, 0.007, 0, 0.158, 0.03, 'y', 16, 4);
      ebox(slide, mats.steel, 0.08, 0.06, 0.12, 0, 0.115, 0.04, 0.008);
    } else if (electric) {
      orb = ball(slide, mats.accentGlow, 0.042, 0, 0.156, 0.035, 2);
      orb.userData.dyn = true;
      ring(slide, mats.lightSteel, 0.056, 0.008, 0, 0.156, 0.035, 'x', 16, 4);
      ring(slide, mats.accent, 0.052, 0.008, 0, 0.156, 0.035, 'y', 16, 4);
      ebox(slide, mats.steel, 0.078, 0.046, 0.1, 0, 0.112, 0.035, 0.008);
      ebox(slide, mats.accentGlow, 0.014, 0.026, 0.16, 0.084, 0.07, -0.16, 0.003);
    }
    // Bloc de bouche à fourche et pointes lumineuses.
    ebox(slide, mats.steel, 0.132, 0.126, 0.064, 0, 0.034, zRail - railLen - 0.055, 0.01);
    ebox(slide, mats.black, 0.07, 0.078, 0.024, 0, 0.034, zRail - railLen - 0.086, 0.005);
    ebox(slide, coreMat, 0.034, 0.048, 0.022, 0, 0.034, zRail - railLen - 0.098, 0.004);
    ebox(slide, mats.accent, 0.05, 0.028, 0.085, 0, 0.104, zRail - railLen - 0.045, 0.005);
    ebox(slide, mats.accent, 0.05, 0.028, 0.085, 0, -0.036, zRail - railLen - 0.045, 0.005);
    for (const sx of [-1, 1]) {
      ebox(slide, mats.steel, 0.034, 0.08, 0.16, sx * 0.062, 0.034, zRail - railLen - 0.08, 0.008);
      ebox(slide, mats.accentGlow, 0.016, 0.022, 0.09, sx * 0.05, 0.034, zRail - railLen - 0.13, 0.004);
    }
    ebox(slide, mats.accentGlow, 0.014, 0.018, 0.022, 0.06, 0.114, zRail - 0.3, 0.003);
  }

  addHand(root, mats, new THREE.Vector3(0, -0.148, 0.1));

  return {
    muzzle: new THREE.Vector3(0, 0.034, isScrew ? -0.75 : -0.73),
    flashScale: 1.4,
    flashColor: electric ? 0x9fe6ff : isScrew ? 0xffa8c8 : 0xff9a60,
    onFire: () => undefined,
    update: (s, age) => {
      const c = Math.max(0, Math.min(1, s.charge));
      const kick = age < 0.32 ? Math.max(0, 1 - age / 0.24) : 0;
      slide.position.z = kick * 0.05;
      coreMat.emissiveIntensity = 0.35 + c * 2.3 + Math.min(0.8, s.recoil * 0.6) + kick * 1.6;
      cellMat.emissiveIntensity = 0.25 + c * 2.6 + kick * 0.8;
      if (drillSpin) drillSpin.rotation.z -= s.dt * (0.7 + s.recoil * 24);
      if (drillCore) drillCore.scale.setScalar(1 + Math.min(0.2, s.recoil * 0.2));
      if (orb) {
        const pulse = 1 + Math.sin(s.time * 5.5) * 0.06 + Math.min(0.25, s.recoil * 0.18);
        orb.scale.setScalar(pulse);
      }
      trigger.rotation.x = -0.26 * Math.min(1, age / 0.03) * (1 - Math.min(1, Math.max(0, (age - 0.12) / 0.08)));
      glow(
        0.98 +
          Math.sin(s.time * 5) * 0.12 +
          Math.max(0, 1 - age / 0.12) * 1.1 +
          Math.min(0.5, s.recoil * 0.4) +
          c * 0.25,
      );
    },
  };
}

// ---------------------------------------------------------- ROCKET LAUNCHER
function buildRocketLauncher(
  root: THREE.Group,
  mats: Mats,
  variant: number,
  glow: (v: number) => void,
): BuilderImpl {
  const freeze = variant === 0;
  const cannonball = variant === 1;
  const firestarter = variant === 2;
  const r = cannonball ? 0.085 : 0.07;
  const len = cannonball ? 0.46 : 0.62;
  const yT = 0.05;
  const zFront = -len - 0.01;

  // Tube principal coulissant (recul au tir).
  const slide = new THREE.Group();
  root.add(slide);
  lathe(
    slide,
    mats.steel,
    [
      [r * 0.9, 0],
      [r, 0.012],
      [r, len - 0.03],
      [r * 1.06, len - 0.02],
      [r * 1.06, len - 0.004],
      [r * 0.95, len],
    ],
    14,
    0,
    yT,
    0.05,
    'z',
  );
  // Bandes de renfort.
  const bands = cannonball ? [-0.34, -0.2, -0.06] : [-0.42, -0.26, -0.08, 0.03];
  for (let i = 0; i < bands.length; i++) {
    const z = bands[i]!;
    cyl(slide, i === 1 ? mats.accent : mats.lightSteel, r + 0.008, r + 0.008, 0.04, 14, 0, yT, z, 'z');
  }
  // Évasement de bouche, âme sombre et lueur interne.
  lathe(
    slide,
    mats.lightSteel,
    [
      [r * 0.96, 0],
      [r * 1.02, 0.01],
      [r * 1.34, 0.085],
      [r * 1.38, 0.1],
      [r * 1.34, 0.108],
      [r * 1.12, 0.108],
      [r * 1.02, 0.02],
    ],
    14,
    0,
    yT,
    zFront + 0.115,
    'z',
  );
  cyl(slide, mats.black, r * 1.1, r * 1.1, 0.014, 14, 0, yT, zFront + 0.012, 'z');
  ring(slide, mats.accentGlow, r * 1.12, 0.007, 0, yT, zFront + 0.002, 'z', 16, 4);
  lathe(
    slide,
    mats.darkSteel,
    [
      [r * 1.04, 0],
      [r * 1.04, 0.05],
      [r * 0.9, 0.075],
    ],
    14,
    0,
    yT,
    0.17,
    'z',
  );

  // Bloc arrière, rail inférieur, poignée avant.
  ebox(root, mats.darkSteel, 0.12, 0.15, 0.2, 0, 0.02, 0.18, 0.014);
  ebox(root, mats.steel, 0.126, 0.03, 0.14, 0, 0.088, 0.16, 0.006);
  ebox(root, mats.darkSteel, 0.07, 0.044, len * 0.62, 0, yT - r - 0.004, -len * 0.28, 0.01);
  ebox(root, mats.lightSteel, 0.032, 0.03, len * 0.5, 0, yT - r - 0.032, -len * 0.28, 0.006);
  ebox(root, mats.accent, 0.076, 0.016, 0.12, 0, yT - r - 0.022, -0.16, 0.004);
  ebox(root, mats.polymer, 0.07, 0.14, 0.088, 0, -0.135, -0.2, 0.016, 0.32, 0, 0);
  ebox(root, mats.accentDark, 0.074, 0.075, 0.062, 0, -0.135, -0.2, 0.008, 0.32, 0, 0);

  // Crosse et plaque de couche.
  profile(
    root,
    mats.polymer,
    [
      [0.2, 0.09],
      [0.33, 0.055],
      [0.36, -0.03],
      [0.32, -0.085],
      [0.2, -0.065],
    ],
    0.108,
    0,
    0,
    0,
    0.014,
  );
  ebox(root, mats.accentDark, 0.112, 0.035, 0.14, 0, 0.032, 0.255, 0.006, 0.1, 0, 0);
  ebox(root, mats.rubber, 0.122, 0.172, 0.026, 0, -0.02, 0.365, 0.008, 0.06, 0, 0);
  ebox(root, mats.steel, 0.038, 0.034, 0.16, 0, yT - r - 0.03, 0.24, 0.006);

  // Poignée, pontet, détente.
  const trigger = addGrip(root, mats, 0.075, -0.085, 0.068, 0.172);

  // Variantes.
  let orb: THREE.Mesh | null = null;
  if (cannonball) {
    ball(root, mats.brass, 0.064, 0, yT, zFront + 0.055, 1);
    ring(root, mats.darkSteel, 0.062, 0.006, 0, yT, zFront + 0.055, 'z', 14, 4);
    ebox(root, mats.brass, 0.032, 0.115, 0.26, 0.1, 0.04, -0.22, 0.008);
    ebox(root, mats.brass, 0.032, 0.115, 0.26, -0.1, 0.04, -0.22, 0.008);
    ebox(root, mats.darkSteel, 0.045, 0.06, 0.045, 0, 0.15, 0.02, 0.008);
    ebox(root, mats.accentGlow, 0.02, 0.03, 0.02, 0, 0.168, -0.35, 0.004);
    lathe(
      root,
      mats.brass,
      [
        [0.016, 0],
        [0.018, 0.01],
        [0.018, 0.44],
        [0.014, 0.46],
      ],
      10,
      0.092,
      -0.07,
      0.02,
      'z',
    );
    ring(root, mats.accent, r + 0.008, 0.007, 0, yT, zFront + 0.13, 'z', 16, 4);
  } else {
    // Lunette de visée sur le dessus.
    ebox(root, mats.steel, 0.036, 0.032, 0.042, 0, yT + r + 0.035, -0.04, 0.006);
    ebox(root, mats.steel, 0.036, 0.032, 0.042, 0, yT + r + 0.035, -0.22, 0.006);
    lathe(
      root,
      mats.darkSteel,
      [
        [0.02, 0],
        [0.026, 0.015],
        [0.026, 0.07],
        [0.036, 0.085],
        [0.036, 0.16],
        [0.028, 0.175],
        [0.02, 0.18],
      ],
      12,
      0,
      yT + r + 0.075,
      0.06,
      'z',
    );
    cyl(root, mats.lens, 0.03, 0.03, 0.006, 12, 0, yT + r + 0.075, -0.125, 'z');
    ring(root, mats.accentGlow, 0.031, 0.004, 0, yT + r + 0.075, -0.127, 'z', 14, 4);
    cyl(root, mats.accentGlow, 0.011, 0.011, 0.006, 10, 0, yT + r + 0.075, 0.064, 'z');
    cyl(root, mats.lightSteel, 0.016, 0.016, 0.024, 8, -0.032, yT + r + 0.075, 0.0, 'x');
  }

  if (freeze) {
    // Bobines de froid et bonbonne cryogénique.
    ring(root, mats.accentGlow, r + 0.016, 0.009, 0, yT, zFront + 0.2, 'z', 16, 5);
    ring(root, mats.accentGlow, r + 0.016, 0.009, 0, yT, zFront + 0.3, 'z', 16, 5);
    ring(root, mats.lightSteel, r + 0.022, 0.006, 0, yT, zFront + 0.2, 'z', 16, 4);
    ring(root, mats.lightSteel, r + 0.022, 0.006, 0, yT, zFront + 0.3, 'z', 16, 4);
    lathe(
      root,
      mats.darkSteel,
      [
        [0.028, 0],
        [0.034, 0.012],
        [0.034, 0.17],
        [0.028, 0.186],
      ],
      12,
      -0.102,
      0.098,
      0.06,
      'z',
    );
    lathe(
      root,
      mats.accentGlow,
      [
        [0.018, 0],
        [0.023, 0.01],
        [0.023, 0.13],
        [0.018, 0.142],
      ],
      10,
      -0.102,
      0.098,
      0.048,
      'z',
    );
    ring(root, mats.chrome, 0.036, 0.007, -0.102, 0.098, -0.12, 'z', 14, 5);
    ring(root, mats.chrome, 0.036, 0.007, -0.102, 0.098, 0.055, 'z', 14, 5);
    ebox(root, mats.darkSteel, 0.06, 0.03, 0.06, -0.08, 0.098, 0.02, 0.005);
    for (let i = 0; i < 4; i++) {
      ebox(root, mats.lightSteel, 0.016, 0.036, 0.06, 0.078, yT + 0.03, -0.08 - i * 0.1, 0.004, 0, 0, 0.35);
    }
    ebox(root, mats.accentGlow, 0.014, 0.014, 0.18, 0.08, yT + 0.008, -0.24, 0.003);
  } else if (firestarter) {
    // Réservoir de carburant et tubes d'allumage.
    lathe(
      root,
      mats.darkSteel,
      [
        [0.036, 0],
        [0.044, 0.014],
        [0.044, 0.2],
        [0.036, 0.214],
      ],
      12,
      -0.108,
      0.035,
      0.09,
      'z',
    );
    cyl(root, mats.accent, 0.047, 0.047, 0.028, 12, -0.108, 0.035, 0.085, 'z');
    cyl(root, mats.accent, 0.047, 0.047, 0.028, 12, -0.108, 0.035, -0.11, 'z');
    ebox(root, mats.accentGlow, 0.022, 0.022, 0.14, -0.108, 0.085, -0.02, 0.004);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.5;
      const x = Math.cos(a) * 0.058;
      const y = yT + Math.sin(a) * 0.058;
      ebox(root, mats.darkSteel, 0.022, 0.022, 0.16, x, y, zFront + 0.18, 0.006);
      ebox(root, mats.accentGlow, 0.016, 0.016, 0.05, x, y, zFront + 0.115, 0.004);
    }
    for (let i = 0; i < 3; i++) {
      box(root, mats.black, 0.146, 0.02, 0.02, 0, yT, -0.18 - i * 0.055);
    }
    ebox(root, mats.accentGlow, 0.016, 0.02, 0.22, -0.074, yT + 0.005, -0.14, 0.003);
    ebox(root, mats.accentGlow, 0.016, 0.02, 0.22, 0.074, yT + 0.005, -0.14, 0.003);
    orb = ball(root, mats.accentGlow, 0.03, 0, 0.148, -0.04, 1);
    orb.userData.dyn = true;
  }

  addHand(root, mats, new THREE.Vector3(0, -0.158, 0.105));

  return {
    muzzle: new THREE.Vector3(0, yT, zFront - 0.12),
    flashScale: 1.55,
    flashColor: 0xff9c58,
    update: (s, age) => {
      const kick = age < 0.4 ? Math.max(0, 1 - age / 0.3) : 0;
      slide.position.z = kick * 0.055;
      if (orb) orb.scale.setScalar(1 + Math.sin(s.time * 16) * 0.12 + kick * 0.3);
      trigger.rotation.x = -0.26 * Math.min(1, age / 0.03) * (1 - Math.min(1, Math.max(0, (age - 0.12) / 0.08)));
      glow(
        0.98 +
          Math.sin(s.time * 6.5) * 0.12 +
          Math.max(0, 1 - age / 0.12) * 1.0 +
          Math.min(0.5, s.recoil * 0.4) +
          (firestarter ? 0.18 + Math.sin(s.time * 17) * 0.06 : 0),
      );
    },
  };
}

// --------------------------------------------------------------------- ARC
// Canon à arcs : carcasse d'acier, tige conductrice, bobines lumineuses et
// fourches qui crachent l'éclair. Orage (variante 1) : canon et bobines plus longs.
function buildArc(
  root: THREE.Group,
  mats: Mats,
  variant: number,
  glow: (v: number) => void,
): BuilderImpl {
  const storm = variant === 1;
  const len = storm ? 0.56 : 0.4;
  const yB = 0.035;
  const slide = new THREE.Group();
  root.add(slide);
  // Carcasse.
  ebox(slide, mats.darkSteel, 0.13, 0.15, 0.34, 0, 0.02, 0.08, 0.014);
  ebox(slide, mats.steel, 0.09, 0.07, 0.3, 0, 0.105, 0.06, 0.012);
  ebox(slide, mats.accentDark, 0.1, 0.1, 0.1, 0, 0.03, 0.21, 0.012);
  // Poignée, pontet et gâchette.
  ebox(slide, mats.polymer, 0.07, 0.17, 0.09, 0, -0.11, 0.16, 0.014, 0.22);
  box(slide, mats.darkSteel, 0.03, 0.09, 0.02, 0, -0.07, 0.09, 0.35);
  // Tige conductrice et bobines.
  cyl(slide, mats.lightSteel, 0.026, 0.032, len, 10, 0, yB, -len / 2 - 0.06, 'z');
  const coils = storm ? 5 : 4;
  for (let i = 0; i < coils; i++) {
    const z = -0.1 - (i * (len - 0.06)) / Math.max(1, coils - 1);
    ring(slide, i % 2 === 0 ? mats.accentGlow : mats.accent, 0.062, 0.013, 0, yB, z, 'z', 14, 6);
  }
  // Fourches avant et cœur luisant.
  const zTip = -len - 0.09;
  box(slide, mats.lightSteel, 0.024, 0.024, 0.18, -0.055, 0.075, zTip + 0.05, 0, 0, 0.2);
  box(slide, mats.lightSteel, 0.024, 0.024, 0.18, 0.055, 0.075, zTip + 0.05, 0, 0, -0.2);
  ball(slide, mats.accentGlow, storm ? 0.042 : 0.034, 0, yB, zTip, 1);
  // Condensateur arrière et câble.
  cyl(slide, mats.accentDark, 0.052, 0.052, 0.07, 12, 0, yB + 0.02, 0.27, 'z');
  ring(slide, mats.accent, 0.058, 0.012, 0, yB + 0.02, 0.295, 'z', 14, 6);
  cyl(slide, mats.black, 0.02, 0.02, 0.3, 8, 0.075, -0.05, 0.08, 'z');
  return {
    muzzle: new THREE.Vector3(0, yB, zTip - 0.04),
    flashScale: storm ? 1.0 : 0.8,
    flashColor: 0x9ae8ff,
    onFire: () => {
      glow(2.4);
    },
    update: (s, age) => {
      const kick = age < 0.4 ? Math.max(0, 1 - age / 0.3) : 0;
      slide.position.z = kick * 0.04;
      glow(
        1.0 +
          Math.sin(s.time * 9.5) * 0.14 +
          Math.max(0, 1 - age / 0.14) * 1.3 +
          Math.min(0.55, s.recoil * 0.45) +
          (storm ? 0.12 + Math.sin(s.time * 21) * 0.05 : 0),
      );
    },
  };
}

// ------------------------------------------------------------- LANCE-CUIVRE
// Lance-cuivre du chapitre 7 (v1.25) : lanceur trapu en cuivre et acier sombre.
// FER CHAUD (0) : canon fin et long, frein de bouche net. COULÉE (1) : canon lourd,
// grosses bobines et chambre incandescente qui enfle avec la charge. MARÉE (2) :
// mortier court et large, gueule évasée, marmite de cuivre fondu sur le flanc.
function buildCopper(
  root: THREE.Group,
  mats: Mats,
  variant: number,
  glow: (v: number) => void,
): BuilderImpl {
  const fer = variant === 0;
  const coulee = variant === 1;
  const maree = variant === 2;
  const r = maree ? 0.078 : coulee ? 0.062 : 0.05;
  const len = maree ? 0.28 : coulee ? 0.6 : 0.46;
  const yB = 0.05;
  const zFront = -len - 0.06;
  const slide = new THREE.Group();
  root.add(slide);
  // Canon de cuivre (profil tourné) : culasse plus large, fût, renfort de bouche.
  lathe(
    slide,
    mats.accent,
    [
      [r * 1.12, 0],
      [r * 1.18, 0.03],
      [r, 0.07],
      [r * 0.96, len - 0.07],
      [r * 1.14, len - 0.04],
      [r * 1.14, len],
      [r * 0.86, len],
    ],
    12,
    0,
    yB,
    zFront + len + 0.06,
    'z',
  );
  // Ame sombre et lueur de fonte à la bouche.
  cyl(slide, mats.black, r * 0.78, r * 0.78, 0.02, 12, 0, yB, zFront + 0.02, 'z');
  ring(slide, mats.accentGlow, r * 0.86, 0.009, 0, yB, zFront + 0.006, 'z', 16, 4);
  // Bandeaux de cuivre clair sur le fût.
  const bands = maree ? [-0.16] : coulee ? [-0.14, -0.3, -0.46] : [-0.12, -0.26];
  for (const bz of bands) {
    cyl(slide, mats.lightSteel, r + 0.008, r + 0.008, 0.035, 12, 0, yB, bz, 'z');
  }
  // Carcasse : boîtier sombre, plaque de cuivre, rail supérieur.
  ebox(root, mats.darkSteel, 0.13, 0.14, 0.3, 0, 0.015, 0.09, 0.016);
  ebox(root, mats.accentDark, 0.134, 0.06, 0.18, 0, 0.06, 0.08, 0.008);
  ebox(root, mats.steel, 0.07, 0.03, 0.34, 0, yB + r + 0.02, -len * 0.3, 0.008);
  ebox(root, mats.darkSteel, 0.06, 0.04, len * 0.62, 0, yB - r - 0.012, -len * 0.34, 0.01);
  ebox(root, mats.accent, 0.074, 0.018, 0.1, 0, yB - r - 0.026, -len * 0.42, 0.004);
  // Levier d'armement et tuyau de trop-plein sur le flanc gauche.
  cyl(root, mats.lightSteel, 0.012, 0.012, 0.16, 6, -0.055, 0.075, 0.04, 'z');
  cyl(root, mats.accentDark, 0.016, 0.016, 0.2, 8, 0.075, -0.035, -0.05, 'z');
  // Poignée, pontet, détente.
  const trigger = addGrip(root, mats, 0.075, -0.085, 0.068, 0.172);
  ebox(root, mats.rubber, 0.11, 0.14, 0.03, 0, -0.02, 0.255, 0.008);

  let orb: THREE.Mesh | null = null;
  let pot: THREE.Mesh | null = null;
  if (fer) {
    // Frein de bouche à deux fentes et guidon de cuivre.
    ebox(slide, mats.accent, 0.085, 0.07, 0.09, 0, yB, zFront - 0.03, 0.01);
    box(slide, mats.black, 0.09, 0.012, 0.024, 0, yB + 0.02, zFront - 0.035);
    box(slide, mats.black, 0.09, 0.012, 0.024, 0, yB - 0.02, zFront - 0.035);
    ebox(slide, mats.lightSteel, 0.018, 0.04, 0.05, 0, yB + r + 0.035, zFront + 0.1, 0.004);
    ebox(root, mats.accentGlow, 0.012, 0.014, 0.16, -0.068, yB + 0.02, -0.14, 0.003);
  } else if (coulee) {
    // Grosses bobines de cuivre le long du canon et chambre incandescente à l'arrière.
    for (let i = 0; i < 5; i++) {
      const z = -0.14 - i * 0.085;
      ring(slide, i % 2 === 0 ? mats.accentGlow : mats.accent, r + 0.022, 0.016, 0, yB, z, 'z', 16, 6);
    }
    cyl(slide, mats.darkSteel, r * 1.5, r * 1.5, 0.12, 12, 0, yB, 0.0, 'z');
    ring(slide, mats.lightSteel, r * 1.52, 0.012, 0, yB, -0.055, 'z', 16, 5);
    orb = ball(slide, mats.accentGlow, 0.046, 0, yB + 0.135, 0.02, 1);
    orb.userData.dyn = true;
    ebox(slide, mats.accentDark, 0.05, 0.07, 0.2, 0, yB + 0.1, -0.08, 0.008);
    ebox(slide, mats.accent, 0.09, 0.08, 0.06, 0, yB, zFront - 0.02, 0.01);
    ebox(root, mats.accentGlow, 0.012, 0.014, 0.26, -0.068, yB + 0.02, -0.2, 0.003);
    ebox(root, mats.accentGlow, 0.012, 0.014, 0.26, 0.068, yB + 0.02, -0.2, 0.003);
  } else {
    // MARÉE DE FONTE : gueule de mortier évasée et marmite de cuivre fondu sur le flanc.
    lathe(
      slide,
      mats.lightSteel,
      [
        [r * 1.02, 0],
        [r * 1.1, 0.012],
        [r * 1.62, 0.085],
        [r * 1.66, 0.1],
        [r * 1.6, 0.108],
        [r * 1.2, 0.108],
        [r * 1.04, 0.02],
      ],
      14,
      0,
      yB,
      zFront + 0.02,
      'z',
    );
    ring(slide, mats.accentGlow, r * 1.42, 0.012, 0, yB, zFront + 0.0, 'z', 18, 5);
    cyl(slide, mats.black, r * 1.24, r * 1.24, 0.016, 14, 0, yB, zFront + 0.03, 'z');
    // Marmite : sphère de cuivre fondu cerclée d'acier, visible côté caméra.
    pot = ball(root, mats.accentGlow, 0.085, -0.105, 0.06, -0.1, 1);
    pot.userData.dyn = true;
    ring(root, mats.darkSteel, 0.087, 0.014, -0.105, 0.06, -0.1, 'x', 14, 5);
    ring(root, mats.steel, 0.087, 0.01, -0.105, 0.06, -0.1, 'y', 14, 4);
    cyl(root, mats.accentDark, 0.022, 0.022, 0.16, 8, -0.1, 0.14, -0.09, 'y');
    ebox(root, mats.accent, 0.05, 0.05, 0.14, -0.07, 0.06, -0.02, 0.008);
    ebox(root, mats.accentGlow, 0.012, 0.014, 0.14, 0.068, 0.02, -0.12, 0.003);
  }

  addHand(root, mats, new THREE.Vector3(0, -0.15, 0.1));

  return {
    muzzle: new THREE.Vector3(0, yB, zFront - 0.06),
    flashScale: maree ? 1.5 : coulee ? 1.75 : 1.2,
    flashColor: 0xffb050,
    onFire: () => {
      glow(2.6);
    },
    update: (s, age) => {
      const kick = age < 0.4 ? Math.max(0, 1 - age / 0.3) : 0;
      slide.position.z = kick * (coulee ? 0.07 : maree ? 0.045 : 0.04);
      trigger.rotation.x = -0.26 * Math.min(1, age / 0.03) * (1 - Math.min(1, Math.max(0, (age - 0.12) / 0.08)));
      const ch = Math.max(0, Math.min(1, s.charge));
      if (orb) {
        orb.scale.setScalar(0.85 + ch * 0.75 + Math.sin(s.time * 18) * 0.06 * (0.4 + ch));
      }
      if (pot) {
        pot.scale.setScalar(1 + Math.sin(s.time * 7) * 0.06 + Math.max(0, 1 - age / 0.12) * 0.2);
      }
      glow(
        0.96 +
          Math.sin(s.time * 7.5) * 0.1 +
          Math.max(0, 1 - age / 0.12) * 1.4 +
          Math.min(0.55, s.recoil * 0.42) +
          (coulee ? ch * 1.9 + (ch > 0.02 ? Math.sin(s.time * 34) * 0.12 * ch : 0) : 0) +
          (maree ? 0.2 + Math.sin(s.time * 11) * 0.08 : 0) +
          (fer ? 0.08 + Math.sin(s.time * 5.2) * 0.04 : 0),
      );
    },
  };
}

// ---------------------------------------------------------------- FABRIQUE
/**
 * v1.26 : fusionne les pièces statiques d'un modèle d'arme par matériau et par groupe rigide (racine ou
 * sous-groupe articulé : crosse mobile, barillet, chien, détente, pompe, foreuse...). Les 128 appels de
 * dessin du LANCE-CUIVRE tombent à une quinzaine ; les pièces dont l'échelle ou la visibilité est animée
 * (userData.dyn : lueur de culasse, culasse, orbe, marmite, foreuse) restent séparées.
 */
function compressWeaponParts(root: THREE.Group): void {
  root.updateMatrixWorld(true);
  const buckets = new Map<string, { parent: THREE.Object3D; mat: THREE.Material; meshes: THREE.Mesh[] }>();
  root.traverse((o) => {
    if (!(o instanceof THREE.Mesh) || (o as THREE.InstancedMesh).isInstancedMesh) return;
    if ((o.userData as { dyn?: boolean }).dyn === true) return;
    let parent: THREE.Object3D | null = o.parent;
    while (parent && parent !== root && !(parent instanceof THREE.Group)) parent = parent.parent;
    if (!parent) parent = root;
    const mat = o.material as THREE.Material;
    const key = `${parent.uuid}|${mat.uuid}`;
    let b = buckets.get(key);
    if (!b) {
      b = { parent, mat, meshes: [] };
      buckets.set(key, b);
    }
    b.meshes.push(o);
  });
  const inv = new THREE.Matrix4();
  for (const b of buckets.values()) {
    if (b.meshes.length < 2) continue;
    inv.copy(b.parent.matrixWorld).invert();
    const geos: THREE.BufferGeometry[] = [];
    for (const m of b.meshes) {
      const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
      g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld));
      for (const name of Object.keys(g.attributes)) {
        if (name !== 'position' && name !== 'normal') g.deleteAttribute(name);
      }
      if (!g.attributes.normal) g.computeVertexNormals();
      geos.push(g);
    }
    const merged = mergeGeometries(geos, false);
    for (const g of geos) g.dispose();
    if (!merged) continue;
    merged.computeBoundingSphere();
    for (const m of b.meshes) m.removeFromParent();
    const mm = new THREE.Mesh(merged, b.mat);
    mm.frustumCulled = false;
    b.parent.add(mm);
  }
}

export function createWeaponModel(family: number, variant: number, accent: number): WeaponModelRig {
  const mats = makeMats(accent);
  const root = new THREE.Group();
  let glowIntensity = 1.0;
  const accentGlow = (v: number): void => {
    glowIntensity = v;
  };
  let impl: BuilderImpl;
  switch (family) {
    case 0:
      impl = buildRevolver(root, mats, variant, accentGlow);
      break;
    case 1:
      impl = buildShotgun(root, mats, variant, accentGlow);
      break;
    case 2:
      impl = buildNailgun(root, mats, variant, accentGlow);
      break;
    case 3:
      impl = buildRailcannon(root, mats, variant, accent, accentGlow);
      break;
    case 4:
      impl = buildRocketLauncher(root, mats, variant, accentGlow);
      break;
    case 5:
      impl = buildArc(root, mats, variant, accentGlow);
      break;
    case 6:
      impl = buildCopper(root, mats, variant, accentGlow);
      break;
    default:
      impl = buildRevolver(root, mats, 0, accentGlow);
      break;
  }
  // v1.26 : fusion des pièces statiques AVANT d'ajouter les effets (flash, fumée, douilles) qui restent animés.
  compressWeaponParts(root);
  const muzzleFx = new MuzzleFx(root, impl.muzzle, impl.flashScale ?? 1, impl.flashColor ?? 0xffcf8a);
  const smoke = new SmokePool(root, impl.muzzle);
  const shells = impl.ejectPort ? new ShellPool(root, mats.brass) : null;
  const ejectDelay = impl.ejectDelay ?? 0;
  let pendingEject = -1;
  let age = 99;

  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) obj.frustumCulled = false;
  });

  return {
    root,
    muzzle: impl.muzzle.clone(),
    fire: (power = 1) => {
      age = 0;
      const p = Math.max(0.35, Math.min(1.6, power));
      muzzleFx.trigger(p, family === 2 ? 0.06 : FLASH_DURATION);
      smoke.emit(impl.muzzle, p);
      if (p > 0.95) smoke.emit(impl.muzzle, p * 0.55);
      if (shells && impl.ejectPort) pendingEject = ejectDelay;
      impl.onFire?.(p);
    },
    update: (state: WeaponModelState) => {
      age += state.dt;
      if (pendingEject >= 0 && age >= pendingEject && shells && impl.ejectPort) {
        shells.spawn(impl.ejectPort);
        pendingEject = -1;
      }
      impl.update(state, age);
      muzzleFx.update(state.dt);
      smoke.update(state.dt);
      shells?.update(state.dt);
      mats.accentGlow.emissiveIntensity = glowIntensity;
      mats.lens.emissiveIntensity = 1.5 + (glowIntensity - 0.95) * 0.9;
    },
  };
}
