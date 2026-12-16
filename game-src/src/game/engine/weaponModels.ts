// Modèles 3D procéduraux des armes (vue première personne).
// Chaque famille a une silhouette, des matériaux métalliques, des parties
// mobiles (barillet, pompe, tambour, foreuse, scie) et des accents lumineux.
// Aucun asset externe : tout est construit avec des primitives Three.js.

import * as THREE from 'three';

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
}

type Axis = 'x' | 'y' | 'z';

// Matériau éclairé en espace caméra : éclairage fixe et lisible pour le viewmodel,
// indépendant des lumières (très fortes) de la scène.
const TOON_VERT = /* glsl */ `
varying vec3 vNormal;
varying vec3 vViewDir;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vViewDir = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}
`;

const TOON_FRAG = /* glsl */ `
uniform vec3 uColor;
uniform vec3 uEmissive;
uniform float uEmissiveIntensity;
uniform float uMetal;
uniform float uRough;
varying vec3 vNormal;
varying vec3 vViewDir;
void main() {
  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(vViewDir);
  vec3 keyDir = normalize(vec3(-0.45, 0.72, 0.55));
  vec3 fillDir = normalize(vec3(0.65, 0.15, 0.55));
  vec3 backDir = normalize(vec3(0.2, 0.5, -0.8));
  float key = max(dot(N, keyDir), 0.0);
  float fill = max(dot(N, fillDir), 0.0);
  float back = max(dot(N, backDir), 0.0);
  float hemi = 0.5 + 0.5 * N.y;
  vec3 sky = vec3(0.38, 0.43, 0.52);
  vec3 ground = vec3(0.14, 0.09, 0.07);
  vec3 light = mix(ground, sky, hemi) * 0.5
    + vec3(1.0, 0.92, 0.82) * key * 0.82
    + vec3(0.5, 0.64, 0.85) * fill * 0.34
    + vec3(0.85, 0.9, 1.0) * back * 0.22;
  vec3 col = uColor * light;
  vec3 H = normalize(keyDir + V);
  float shin = mix(10.0, 84.0, 1.0 - uRough);
  float spec = pow(max(dot(N, H), 0.0), shin) * mix(0.16, 0.85, uMetal) * (1.0 - uRough * 0.45);
  col += vec3(1.0, 0.96, 0.88) * spec;
  float rim = pow(1.0 - max(dot(N, V), 0.0), 2.6);
  col += uColor * rim * 0.6 + vec3(0.3, 0.4, 0.56) * rim * 0.16;
  col += uEmissive * uEmissiveIntensity * 1.25;
  gl_FragColor = vec4(pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2)), 1.0);
}
`;

type ToonMat = THREE.ShaderMaterial & { emissiveIntensity: number };

interface Mats {
  steel: ToonMat;
  lightSteel: ToonMat;
  dark: ToonMat;
  black: ToonMat;
  polymer: ToonMat;
  rubber: ToonMat;
  chrome: ToonMat;
  brass: ToonMat;
  accent: ToonMat;
  accentGlow: ToonMat;
  accentDark: ToonMat;
  lens: ToonMat;
  redGlow: ToonMat;
  glove: ToonMat;
  cuff: ToonMat;
}

function std(
  color: number,
  metalness: number,
  roughness: number,
  emissive = 0x000000,
  emissiveIntensity = 1,
): ToonMat {
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uEmissive: { value: new THREE.Color(emissive) },
      uEmissiveIntensity: { value: emissiveIntensity },
      uMetal: { value: metalness },
      uRough: { value: roughness },
    },
    vertexShader: TOON_VERT,
    fragmentShader: TOON_FRAG,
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

// Normales plates pour un rendu low-poly net sur les cylindres et anneaux.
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

function makeMats(accent: number): Mats {
  const darkAccent = new THREE.Color(accent).multiplyScalar(0.34).getHex();
  return {
    steel: std(0x697683, 0.55, 0.34),
    lightSteel: std(0x95a2af, 0.65, 0.26),
    dark: std(0x242b33, 0.45, 0.46),
    black: std(0x0d1014, 0.3, 0.55),
    polymer: std(0x151a20, 0.12, 0.8),
    rubber: std(0x090b0d, 0.05, 0.94),
    chrome: std(0xb9c6d2, 0.75, 0.18),
    brass: std(0xb98636, 0.64, 0.3),
    accent: std(accent, 0.38, 0.36, accent, 0.06),
    accentGlow: std(accent, 0.18, 0.3, accent, 1.15),
    accentDark: std(darkAccent, 0.3, 0.58, accent, 0.02),
    lens: std(0x0b161d, 0.15, 0.08, accent, 1.6),
    redGlow: std(0xff2e22, 0.15, 0.3, 0xff2218, 1.5),
    glove: std(0x1c1918, 0.08, 0.88),
    cuff: std(0x7c1a15, 0.1, 0.72),
  };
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

function ring(
  parent: THREE.Object3D,
  mat: THREE.Material,
  radius: number,
  tube: number,
  x: number,
  y: number,
  z: number,
  axis: Axis = 'z',
  tubularSeg = 12,
  radialSeg = 5,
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
  seg = 8,
): THREE.Mesh {
  const mesh = new THREE.Mesh(flatGeo(new THREE.IcosahedronGeometry(r, 1)), mat);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

// Gant et avant-bras blindés partagés par toutes les armes.
function addHand(root: THREE.Group, mats: Mats): void {
  const hand = new THREE.Group();
  hand.position.set(0.018, -0.115, 0.075);

  // Paume et dos de la main.
  box(hand, mats.glove, 0.072, 0.09, 0.09, 0.045, -0.018, 0.006, -0.12, 0, 0);
  box(hand, mats.dark, 0.068, 0.03, 0.075, 0.058, 0.012, 0.0, -0.12, 0, 0);
  // Quatre doigts enroulés devant la poignée.
  for (let i = 0; i < 4; i++) {
    const y = -0.062 + i * 0.027;
    box(hand, mats.glove, 0.076, 0.023, 0.034, 0.008, y, -0.032, 0, 0, -0.08 + i * 0.025);
    box(hand, mats.dark, 0.018, 0.021, 0.03, 0.046, y, -0.035, 0, 0, 0);
  }
  // Plaques de knuckles et pouce.
  box(hand, mats.steel, 0.058, 0.016, 0.012, 0.012, 0.006, -0.052, 0, 0, 0);
  box(hand, mats.glove, 0.028, 0.064, 0.038, -0.022, 0.028, 0.018, 0.25, 0, -0.3);
  // Poignet : bande rouge et liseré métallique.
  box(hand, mats.cuff, 0.078, 0.028, 0.094, 0.048, -0.062, 0.012, -0.12, 0, 0);
  box(hand, mats.steel, 0.022, 0.016, 0.07, 0.07, -0.038, 0.012, -0.12, 0, 0);

  // Avant-bras plus fin, qui sort vers le coin inférieur droit.
  box(hand, mats.glove, 0.078, 0.078, 0.3, 0.155, -0.155, 0.16, 0.62, 0.4, 0);
  box(hand, mats.cuff, 0.086, 0.086, 0.04, 0.112, -0.115, 0.112, 0.62, 0.4, 0);
  box(hand, mats.dark, 0.058, 0.018, 0.14, 0.152, -0.135, 0.16, 0.62, 0.4, 0);
  box(hand, mats.steel, 0.044, 0.016, 0.09, 0.11, -0.098, 0.09, 0.62, 0.4, 0);

  root.add(hand);
}

// ------------------------------------------------------------------- REVOLVER
function buildRevolver(root: THREE.Group, mats: Mats, variant: number, accentGlow: (intensity: number) => void) {
  const heavy = variant === 3; // SLAB
  const long = variant === 2; // SHARPSHOOTER
  const marksman = variant === 1; // MARKSMAN
  const bl = heavy ? 0.34 : long ? 0.44 : marksman ? 0.31 : 0.4;
  const br = heavy ? 0.046 : 0.03;
  const yB = 0.05;
  const zBack = -0.06;
  const zMid = zBack - bl / 2;
  const zMuzzle = zBack - bl;

  // Cadre, culasse et plaques latérales.
  box(root, mats.dark, heavy ? 0.105 : 0.086, heavy ? 0.092 : 0.078, 0.24, 0, 0.006, -0.025);
  box(root, mats.steel, heavy ? 0.096 : 0.078, 0.04, 0.22, 0, 0.066, -0.05);
  box(root, mats.lightSteel, 0.012, 0.046, 0.15, heavy ? 0.055 : 0.046, 0.03, -0.028);
  box(root, mats.lightSteel, 0.012, 0.046, 0.15, heavy ? -0.055 : -0.046, 0.03, -0.028);
  box(root, mats.steel, 0.052, 0.018, 0.255, 0, 0.094, -0.075);

  // Canon, guidon et frein de bouche.
  cyl(root, mats.steel, br * 0.94, br, bl, 8, 0, yB, zMid, 'z');
  box(root, mats.steel, heavy ? 0.042 : 0.03, 0.02, bl * 0.9, 0, yB + br * 0.9, zMid);
  cyl(root, mats.dark, 0.018, 0.018, bl * 0.76, 6, 0, yB - br - 0.02, zMid + 0.015, 'z');
  box(root, mats.steel, 0.038, 0.032, 0.16, 0, yB - br - 0.036, zMid + 0.075);
  box(root, mats.accentGlow, 0.008, 0.012, bl * 0.55, br * 0.82, yB + 0.008, zMid + 0.02);
  box(root, mats.accentGlow, 0.008, 0.012, bl * 0.55, -br * 0.82, yB + 0.008, zMid + 0.02);
  ring(root, mats.accent, br + 0.006, 0.006, 0, yB, zMuzzle + 0.07, 'z');
  cyl(root, mats.black, br * 1.35, br * 1.35, 0.062, 8, 0, yB, zMuzzle - 0.026, 'z');
  if (heavy) {
    box(root, mats.steel, 0.12, 0.105, 0.095, 0, yB, zMuzzle - 0.028);
    for (let i = -1; i <= 1; i++) {
      box(root, mats.black, 0.124, 0.014, 0.014, 0, yB + i * 0.026, zMuzzle - 0.072);
    }
    box(root, mats.brass, 0.13, 0.02, 0.05, 0, yB + 0.058, zMuzzle - 0.02);
    box(root, mats.brass, 0.13, 0.02, 0.05, 0, yB - 0.058, zMuzzle - 0.02);
  } else {
    box(root, mats.black, 0.074, 0.018, 0.04, 0, yB + br + 0.004, zMuzzle - 0.025);
    // Fentes lumineuses du frein.
    box(root, mats.accentGlow, 0.032, 0.01, 0.012, 0, yB + 0.052, zMuzzle - 0.05);
    box(root, mats.accentGlow, 0.032, 0.01, 0.012, 0, yB + 0.034, zMuzzle - 0.05);
  }
  cyl(root, mats.black, br * 0.62, br * 0.62, 0.012, 10, 0, yB, zMuzzle - 0.056, 'z');
  cyl(root, mats.accentGlow, br * 0.32, br * 0.32, 0.008, 8, 0, yB, zMuzzle - 0.062, 'z');

  // Barillet pivotant.
  const drumMount = new THREE.Group();
  drumMount.position.set(0, 0.04, -0.03);
  drumMount.rotation.x = Math.PI / 2;
  root.add(drumMount);
  const drumSpin = new THREE.Group();
  drumMount.add(drumSpin);
  cyl(drumSpin, mats.steel, heavy ? 0.062 : 0.055, heavy ? 0.062 : 0.055, 0.105, 8, 0, 0, 0, 'y');
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    cyl(drumSpin, mats.dark, 0.013, 0.013, 0.112, 6, Math.cos(a) * 0.034, 0, Math.sin(a) * 0.034, 'y');
  }
  cyl(drumSpin, mats.accent, heavy ? 0.064 : 0.057, heavy ? 0.064 : 0.057, 0.014, 8, 0, 0.045, 0, 'y');
  cyl(drumSpin, mats.accent, heavy ? 0.064 : 0.057, heavy ? 0.064 : 0.057, 0.014, 8, 0, -0.045, 0, 'y');

  // Chien mobile.
  const hammer = new THREE.Group();
  hammer.position.set(0, 0.084, 0.062);
  root.add(hammer);
  box(hammer, mats.steel, 0.028, 0.042, 0.018, 0, 0.012, 0, 0.18, 0, 0);
  box(hammer, mats.dark, 0.034, 0.012, 0.022, 0, 0.034, 0.006, 0.18, 0, 0);

  // Détente et pontet.
  ring(root, mats.dark, 0.03, 0.006, 0, -0.042, 0.015, 'x', 10, 5);
  box(root, mats.accent, 0.009, 0.03, 0.012, 0, -0.036, 0.006, 0.28, 0, 0);

  // Poignée et plaquettes.
  const grip = new THREE.Group();
  grip.position.set(0, -0.07, 0.086);
  grip.rotation.x = 0.27;
  root.add(grip);
  box(grip, mats.polymer, heavy ? 0.08 : 0.068, heavy ? 0.19 : 0.17, heavy ? 0.1 : 0.088, 0, -0.065, 0);
  box(grip, mats.accentDark, heavy ? 0.086 : 0.073, 0.105, 0.064, 0, -0.066, 0);
  box(grip, mats.steel, heavy ? 0.088 : 0.074, 0.016, 0.096, 0, heavy ? -0.162 : -0.15, 0);
  box(grip, mats.lightSteel, 0.02, 0.02, 0.074, 0.03, -0.14, 0.012);

  // Visées.
  box(root, mats.steel, 0.044, 0.02, 0.03, 0, 0.108, 0.04);
  box(root, mats.black, 0.014, 0.02, 0.034, 0.013, 0.118, 0.04);
  box(root, mats.black, 0.014, 0.02, 0.034, -0.013, 0.118, 0.04);
  box(root, mats.accentGlow, 0.012, 0.028, 0.02, 0, yB + br + 0.022, zMuzzle + 0.06);
  box(root, mats.steel, 0.036, 0.03, 0.04, 0, yB + 0.03, zMuzzle + 0.075);

  if (marksman) {
    // Lunette de visée et médaille.
    cyl(root, mats.dark, 0.028, 0.028, 0.2, 8, 0, 0.158, -0.05, 'z');
    cyl(root, mats.steel, 0.035, 0.035, 0.03, 8, 0, 0.158, -0.145, 'z');
    cyl(root, mats.steel, 0.033, 0.033, 0.026, 8, 0, 0.158, 0.042, 'z');
    cyl(root, mats.lens, 0.026, 0.026, 0.008, 10, 0, 0.158, -0.162, 'z');
    cyl(root, mats.accentGlow, 0.022, 0.022, 0.008, 10, 0, 0.158, 0.056, 'z');
    box(root, mats.steel, 0.04, 0.03, 0.03, 0, 0.118, -0.04);
    box(root, mats.steel, 0.04, 0.03, 0.03, 0, 0.118, -0.11);
    cyl(root, mats.brass, 0.023, 0.023, 0.01, 10, 0.056, 0.032, -0.03, 'x');
    box(root, mats.accentGlow, 0.012, 0.014, 0.014, 0.064, 0.032, -0.03);
  } else if (long) {
    // Long rail et lame sous le canon.
    box(root, mats.chrome, 0.014, 0.022, 0.3, 0, yB + br + 0.022, zMid - 0.02);
    for (let i = 0; i < 4; i++) {
      box(root, mats.black, 0.022, 0.008, 0.03, 0, yB + br + 0.036, zBack - 0.1 - i * 0.075);
    }
    box(root, mats.chrome, 0.012, 0.036, 0.24, 0, yB - br - 0.034, zMid - 0.08, 0, 0, 0.2);
    box(root, mats.accent, 0.086, 0.03, 0.08, 0, yB - br - 0.028, zMuzzle + 0.11);
  } else if (heavy) {
    // Blindage massif et plaque dorée.
    box(root, mats.steel, 0.122, 0.085, 0.22, 0, 0.026, -0.025);
    box(root, mats.brass, 0.126, 0.018, 0.15, 0, 0.072, -0.04);
    cyl(root, mats.accentGlow, 0.012, 0.012, 0.2, 8, 0.066, 0.03, -0.04, 'z');
    cyl(root, mats.accentGlow, 0.012, 0.012, 0.2, 8, -0.066, 0.03, -0.04, 'z');
  } else {
    // Module rail sous le canon du Piercer.
    box(root, mats.dark, 0.054, 0.048, 0.27, 0, yB - br - 0.06, zMid - 0.02);
    box(root, mats.accentGlow, 0.01, 0.014, 0.2, 0.03, yB - br - 0.06, zMid - 0.03);
    box(root, mats.accentGlow, 0.01, 0.014, 0.2, -0.03, yB - br - 0.06, zMid - 0.03);
    cyl(root, mats.lens, 0.016, 0.016, 0.012, 8, 0, yB - br - 0.06, zMuzzle + 0.1, 'z');
    box(root, mats.accent, 0.022, 0.02, 0.09, 0, 0.112, -0.02);
  }

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const x = Math.cos(a) * 0.068;
    const z = -0.16 + Math.sin(a) * 0.068;
    box(root, mats.steel, 0.018, 0.02, 0.022, x, 0.035, z);
  }

  return {
    muzzle: new THREE.Vector3(0, yB, zMuzzle - 0.06),
    update: (s: WeaponModelState) => {
      drumSpin.rotation.y += s.dt * (1.1 + s.recoil * 16);
      hammer.rotation.x = -0.55 * Math.min(1, s.recoil);
      accentGlow(1.05 + Math.sin(s.time * 5) * 0.12 + Math.min(0.5, s.recoil * 0.4));
    },
  };
}

// -------------------------------------------------------------------- SHOTGUN
function buildShotgun(root: THREE.Group, mats: Mats, variant: number, accentGlow: (intensity: number) => void) {
  const core = variant === 0; // CORE EJECT
  const charge = variant === 1; // PUMP CHARGE
  const sawed = variant === 2; // SAWED-ON
  const jack = variant === 3; // JACKHAMMER
  const yB = 0.052;
  const frontZ = sawed ? -0.39 : -0.63;

  // Boîtier.
  box(root, mats.dark, 0.112, 0.135, sawed ? 0.26 : 0.31, 0, 0.012, -0.02);
  box(root, mats.steel, 0.098, 0.038, sawed ? 0.22 : 0.26, 0, 0.088, -0.03);
  box(root, mats.lightSteel, 0.116, 0.046, 0.15, 0, 0.034, -0.015);
  box(root, mats.black, 0.118, 0.016, 0.2, 0, -0.04, -0.01);
  box(root, mats.accent, 0.014, 0.024, 0.12, 0.058, 0.05, -0.03);
  box(root, mats.accent, 0.014, 0.024, 0.12, -0.058, 0.05, -0.03);

  if (!sawed) {
    // Crosse et plaque de couche.
    const stockLen = jack ? 0.24 : 0.23;
    box(root, mats.polymer, 0.086, 0.128, stockLen, 0, -0.032, 0.115 + stockLen / 2, 0.16, 0, 0);
    box(root, mats.accentDark, 0.09, 0.036, stockLen * 0.55, 0, 0.022, 0.115 + stockLen * 0.5, 0.16, 0, 0);
    box(root, mats.rubber, 0.098, 0.15, 0.022, 0, -0.072, 0.105 + stockLen, 0.16, 0, 0);
    box(root, mats.steel, 0.02, 0.02, 0.05, 0.046, 0.0, 0.14);
  }

  // Canons.
  if (sawed) {
    for (const x of [-0.028, 0.028]) {
      cyl(root, mats.steel, 0.03, 0.03, 0.35, 8, x, yB, -0.2, 'z');
      cyl(root, mats.black, 0.022, 0.022, 0.016, 10, x, yB, -0.372, 'z');
      cyl(root, mats.accentGlow, 0.011, 0.011, 0.01, 8, x, yB, -0.381, 'z');
      ring(root, mats.accent, 0.035, 0.005, x, yB, -0.31, 'z');
    }
    box(root, mats.steel, 0.084, 0.022, 0.25, 0, yB + 0.03, -0.19);
  } else {
    const br = jack ? 0.038 : 0.034;
    cyl(root, mats.steel, br * 0.94, br, 0.6, 8, 0, yB, -0.32, 'z');
    cyl(root, mats.dark, 0.026, 0.026, 0.46, 8, 0, -0.004, -0.27, 'z');
    box(root, mats.steel, 0.086, 0.076, jack ? 0.32 : 0.27, 0, yB, -0.38);
    // Ouïes du bouclier thermique.
    for (let i = 0; i < 5; i++) {
      const z = -0.27 - i * 0.052;
      box(root, mats.black, 0.09, 0.014, 0.026, 0, yB + 0.038, z);
      box(root, mats.black, 0.01, 0.032, 0.026, 0.046, yB, z);
      box(root, mats.black, 0.01, 0.032, 0.026, -0.046, yB, z);
    }
    cyl(root, mats.accent, 0.039, 0.039, 0.024, 8, 0, yB, -0.53, 'z');
    cyl(root, mats.black, br * 1.45, br * 1.45, 0.062, 8, 0, yB, frontZ + 0.025, 'z');
    ring(root, mats.accentGlow, br * 1.25, 0.007, 0, yB, frontZ - 0.008, 'z');
    cyl(root, mats.black, br * 0.72, br * 0.72, 0.016, 10, 0, yB, frontZ - 0.004, 'z');
    cyl(root, mats.accentGlow, br * 0.44, br * 0.44, 0.008, 8, 0, yB, frontZ - 0.012, 'z');
    // Porte-cartouches latéral.
    for (let i = 0; i < 3; i++) {
      cyl(root, mats.brass, 0.013, 0.013, 0.055, 6, -0.07, -0.012, -0.12 + i * 0.055, 'z');
      cyl(root, mats.accent, 0.014, 0.014, 0.016, 6, -0.07, -0.012, -0.152 + i * 0.055, 'z');
    }
  }

  // Pommeau coulissant.
  const pumpBaseZ = sawed ? -0.23 : -0.275;
  const pump = new THREE.Group();
  pump.position.set(0, sawed ? -0.055 : -0.04, pumpBaseZ);
  root.add(pump);
  box(pump, mats.polymer, 0.128, 0.098, 0.2, 0, 0, 0);
  for (let i = 0; i < 4; i++) {
    box(pump, jack ? mats.accent : mats.steel, 0.136, 0.012, 0.018, 0, 0.05, -0.06 + i * 0.04);
  }
  box(pump, mats.accent, 0.132, 0.016, jack ? 0.15 : 0.12, 0, -0.006, 0);
  box(pump, mats.black, 0.136, 0.018, 0.12, 0, -0.052, 0);

  // Poignée pistolet, détente et pontet.
  const grip = new THREE.Group();
  grip.position.set(0, -0.075, 0.075);
  grip.rotation.x = 0.34;
  root.add(grip);
  box(grip, mats.polymer, 0.068, 0.17, 0.09, 0, -0.06, 0);
  box(grip, mats.accentDark, 0.072, 0.1, 0.062, 0, -0.06, 0);
  box(grip, mats.steel, 0.074, 0.014, 0.096, 0, -0.15, 0);
  ring(root, mats.dark, 0.031, 0.006, 0, -0.045, 0.012, 'x', 10, 5);
  box(root, mats.accent, 0.01, 0.03, 0.012, 0, -0.038, 0.006, 0.25, 0, 0);

  // Guidon et hausse.
  box(root, mats.steel, 0.03, 0.016, 0.03, 0, 0.118, 0.03);
  box(root, mats.accentGlow, 0.012, 0.024, 0.018, 0, 0.118, sawed ? -0.31 : -0.535);
  if (jack) {
    // Rail supérieur et boîtier de laser.
    box(root, mats.steel, 0.044, 0.022, 0.34, 0, 0.112, -0.17);
    for (let i = 0; i < 5; i++) box(root, mats.black, 0.048, 0.014, 0.024, 0, 0.116, -0.05 - i * 0.06);
  }

  if (core) {
    // Noyau grenade fixé sur le flanc du fusil.
    const can = new THREE.Group();
    can.position.set(-0.086, 0.04, -0.13);
    root.add(can);
    cyl(can, mats.dark, 0.038, 0.038, 0.17, 8, 0, 0, 0, 'z');
    cyl(can, mats.accentGlow, 0.027, 0.027, 0.13, 8, 0, 0, -0.01, 'z');
    ring(can, mats.steel, 0.04, 0.008, 0, 0, -0.062, 'z');
    ring(can, mats.steel, 0.04, 0.008, 0, 0, 0.062, 'z');
    cyl(can, mats.lens, 0.024, 0.024, 0.012, 8, 0, 0, -0.09, 'z');
    box(root, mats.steel, 0.05, 0.03, 0.06, -0.06, 0.05, -0.05);
    box(root, mats.steel, 0.05, 0.03, 0.06, -0.06, 0.05, -0.2);
  } else if (charge) {
    // Cellules de charge alignées sous le canon.
    for (let i = 0; i < 3; i++) {
      const z = -0.34 - i * 0.075;
      cyl(root, mats.dark, 0.032, 0.032, 0.062, 8, 0, -0.062, z, 'z');
      cyl(root, mats.accentGlow, 0.023, 0.023, 0.052, 8, 0, -0.062, z, 'z');
      ring(root, mats.steel, 0.034, 0.006, 0, -0.062, z - 0.03, 'z');
      ring(root, mats.steel, 0.034, 0.006, 0, -0.062, z + 0.03, 'z');
    }
    box(root, mats.steel, 0.058, 0.03, 0.24, 0, -0.03, -0.42);
    box(root, mats.accent, 0.04, 0.03, 0.2, 0, 0.12, -0.34);
  } else if (sawed) {
    // Scie circulaire sous le canon.
    box(root, mats.dark, 0.096, 0.115, 0.11, 0, 0.026, -0.37);
    box(root, mats.steel, 0.076, 0.035, 0.18, 0, 0.118, -0.42, -0.12, 0, 0);
    box(root, mats.steel, 0.026, 0.08, 0.04, 0.04, 0.075, -0.355, 0.4, 0, 0);
    const sawMount = new THREE.Group();
    sawMount.position.set(0, 0.04, -0.455);
    root.add(sawMount);
    const sawSpin = new THREE.Group();
    sawMount.add(sawSpin);
    cyl(sawSpin, mats.chrome, 0.088, 0.088, 0.018, 16, 0, 0, 0, 'x');
    cyl(sawSpin, mats.dark, 0.06, 0.06, 0.024, 12, 0, 0, 0, 'x');
    cyl(sawSpin, mats.accent, 0.03, 0.03, 0.032, 8, 0, 0, 0, 'x');
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      box(sawSpin, mats.chrome, 0.019, 0.03, 0.026, 0, Math.cos(a) * 0.096, Math.sin(a) * 0.096, a, 0, 0);
    }
    return {
      muzzle: new THREE.Vector3(0, yB, frontZ - 0.03),
      update: (s: WeaponModelState) => {
        sawSpin.rotation.x -= s.dt * (3 + s.recoil * 30);
        pump.position.z = pumpBaseZ + Math.min(1, s.recoil * 1.4) * 0.055;
        accentGlow(1.05 + Math.sin(s.time * 5) * 0.12 + Math.min(0.5, s.recoil * 0.4));
      },
    };
  } else if (jack) {
    // Boîtier laser sous le canon et bandes jaunes.
    box(root, mats.dark, 0.062, 0.056, 0.27, 0.045, -0.05, -0.4);
    box(root, mats.accent, 0.068, 0.02, 0.2, 0.045, -0.026, -0.4);
    cyl(root, mats.lens, 0.02, 0.02, 0.014, 10, 0.045, -0.05, frontZ + 0.045, 'z');
    ring(root, mats.accentGlow, 0.023, 0.006, 0.045, -0.05, frontZ + 0.035, 'z');
    box(root, mats.accent, 0.016, 0.03, 0.2, 0.058, 0.03, -0.42);
    box(root, mats.accent, 0.016, 0.03, 0.2, -0.058, 0.03, -0.42);
  }

  return {
    muzzle: new THREE.Vector3(0, yB, frontZ - 0.04),
    update: (s: WeaponModelState) => {
      const slide = Math.min(1, s.recoil * 1.45);
      pump.position.z = pumpBaseZ + slide * 0.09;
      accentGlow(
        (charge ? 1.15 : 1.05) + Math.sin(s.time * 6) * 0.14 + Math.min(0.6, s.recoil * 0.5) + (s.heat > 0 ? 0.25 : 0),
      );
    },
  };
}

// -------------------------------------------------------------------- NAILGUN
function buildNailgun(root: THREE.Group, mats: Mats, variant: number, accentGlow: (intensity: number) => void) {
  const attractor = variant === 0;
  const overheat = variant === 1;
  const jumpstart = variant === 2;
  const sawblade = variant === 3;

  // Boîtier et crosse compacte.
  box(root, mats.dark, 0.12, 0.145, 0.33, 0, 0.018, -0.025);
  box(root, mats.steel, 0.098, 0.032, 0.25, 0, 0.1, -0.035);
  box(root, mats.lightSteel, 0.124, 0.04, 0.16, 0, 0.05, -0.015);
  box(root, mats.polymer, 0.082, 0.12, 0.16, 0, 0.005, 0.208);
  box(root, mats.rubber, 0.092, 0.135, 0.022, 0, 0.005, 0.295);
  box(root, mats.accent, 0.086, 0.02, 0.05, 0, 0.035, 0.235);
  box(root, mats.accent, 0.016, 0.026, 0.14, 0.062, 0.05, -0.03);
  box(root, mats.accent, 0.016, 0.026, 0.14, -0.062, 0.05, -0.03);

  // Faisceau de canons.
  const bl = sawblade ? 0.17 : 0.34;
  const frontZ = -0.19 - bl;
  const barrels: [number, number][] = [
    [-0.034, 0.066],
    [0.034, 0.066],
    [0, 0.015],
  ];
  for (const [x, y] of barrels) {
    cyl(root, mats.steel, 0.02, 0.02, bl, 7, x, y, -0.19 - bl / 2, 'z');
    cyl(root, mats.black, 0.014, 0.014, 0.016, 8, x, y, frontZ - 0.004, 'z');
    cyl(root, mats.accentGlow, 0.008, 0.008, 0.008, 6, x, y, frontZ - 0.012, 'z');
  }
  box(root, mats.dark, 0.112, 0.108, 0.13, 0, 0.047, -0.24);
  ring(root, mats.accent, 0.064, 0.01, 0, 0.047, frontZ + 0.035, 'z');
  box(root, mats.steel, 0.124, 0.02, 0.055, 0, 0.11, -0.25);
  box(root, mats.black, 0.126, 0.012, 0.26, 0, -0.045, -0.03);

  // Tambour rotatif latéral.
  const drumMount = new THREE.Group();
  drumMount.position.set(0, -0.09, -0.03);
  drumMount.rotation.z = Math.PI / 2;
  root.add(drumMount);
  const drumSpin = new THREE.Group();
  drumMount.add(drumSpin);
  cyl(drumSpin, mats.steel, 0.086, 0.086, 0.125, 10, 0, 0, 0, 'y');
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    cyl(drumSpin, mats.dark, 0.016, 0.016, 0.136, 6, Math.cos(a) * 0.052, 0, Math.sin(a) * 0.052, 'y');
    cyl(drumSpin, mats.brass, 0.009, 0.009, 0.143, 6, Math.cos(a) * 0.052, 0, Math.sin(a) * 0.052, 'y');
  }
  cyl(drumSpin, mats.accent, 0.089, 0.089, 0.018, 10, 0, 0.05, 0, 'y');
  cyl(drumSpin, mats.accent, 0.089, 0.089, 0.018, 10, 0, -0.05, 0, 'y');
  cyl(drumSpin, mats.lightSteel, 0.026, 0.026, 0.14, 8, 0, 0, 0, 'y');

  // Poignée, détente, pontet.
  const grip = new THREE.Group();
  grip.position.set(0, -0.075, 0.082);
  grip.rotation.x = 0.32;
  root.add(grip);
  box(grip, mats.polymer, 0.068, 0.17, 0.09, 0, -0.06, 0);
  box(grip, mats.accentDark, 0.073, 0.1, 0.062, 0, -0.06, 0);
  box(grip, mats.steel, 0.075, 0.014, 0.096, 0, -0.15, 0);
  ring(root, mats.dark, 0.031, 0.006, 0, -0.045, 0.014, 'x', 10, 5);
  box(root, mats.accent, 0.01, 0.03, 0.012, 0, -0.038, 0.008, 0.25, 0, 0);

  // Poignée de transport et visée.
  box(root, mats.steel, 0.04, 0.044, 0.25, 0, 0.135, -0.04);
  box(root, mats.dark, 0.026, 0.034, 0.18, 0, 0.14, -0.04);
  box(root, mats.accentGlow, 0.012, 0.02, 0.02, 0, 0.118, -0.14);
  box(root, mats.accentGlow, 0.012, 0.028, 0.018, 0, 0.128, frontZ + 0.03);

  let sawSpin: THREE.Group | null = null;
  const sawMount = new THREE.Group();

  if (overheat) {
    // Ailettes de refroidissement et veine incandescente.
    for (let i = 0; i < 6; i++) {
      box(root, mats.steel, 0.152, 0.085, 0.014, 0, 0.045, -0.22 - i * 0.043);
    }
    cyl(root, mats.accentGlow, 0.02, 0.02, 0.3, 8, 0.077, 0.06, -0.2, 'z');
    box(root, mats.dark, 0.032, 0.012, 0.05, 0.077, 0.082, -0.15);
    box(root, mats.dark, 0.032, 0.012, 0.05, 0.077, 0.082, -0.25);
    ring(root, mats.accentGlow, 0.054, 0.009, 0, 0.047, frontZ + 0.055, 'z');
    box(root, mats.accentGlow, 0.012, 0.02, 0.18, -0.063, 0.06, -0.24);
  } else if (jumpstart) {
    // Bobines Tesla autour du canon et batterie latérale.
    for (let i = 0; i < 3; i++) {
      ring(root, mats.accentGlow, 0.076, 0.011, 0, 0.047, -0.29 - i * 0.085, 'z');
      ring(root, mats.steel, 0.082, 0.006, 0, 0.047, -0.29 - i * 0.085, 'z');
    }
    box(root, mats.dark, 0.07, 0.13, 0.2, 0.092, 0.022, -0.035);
    box(root, mats.accent, 0.074, 0.028, 0.12, 0.092, 0.055, -0.035);
    box(root, mats.accentGlow, 0.076, 0.016, 0.16, 0.094, -0.012, -0.035);
    ring(root, mats.accentGlow, 0.036, 0.006, 0.092, 0.12, 0.03, 'x', 10, 4);
    box(root, mats.steel, 0.05, 0.02, 0.06, 0.07, 0.04, 0.065);
    cyl(root, mats.lens, 0.016, 0.016, 0.012, 8, 0, 0.135, -0.16, 'z');
  } else if (sawblade) {
    // Grande lame circulaire à l'avant.
    box(root, mats.dark, 0.132, 0.045, 0.1, 0, 0.105, -0.3);
    sawMount.position.set(0, 0.028, -0.405);
    root.add(sawMount);
    sawSpin = new THREE.Group();
    sawMount.add(sawSpin);
    cyl(sawSpin, mats.chrome, 0.115, 0.115, 0.02, 18, 0, 0, 0, 'x');
    cyl(sawSpin, mats.dark, 0.08, 0.08, 0.026, 14, 0, 0, 0, 'x');
    cyl(sawSpin, mats.accent, 0.036, 0.036, 0.036, 8, 0, 0, 0, 'x');
    ring(sawSpin, mats.accentGlow, 0.07, 0.008, 0, 0, 0, 'x', 16, 4);
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      box(sawSpin, mats.chrome, 0.021, 0.036, 0.028, 0, Math.cos(a) * 0.125, Math.sin(a) * 0.125, a, 0, 0);
    }
    box(root, mats.steel, 0.03, 0.1, 0.04, 0.055, 0.08, -0.33, 0.35, 0, 0);
    box(root, mats.steel, 0.03, 0.1, 0.04, -0.055, 0.08, -0.33, 0.35, 0, 0);
    box(root, mats.accent, 0.13, 0.02, 0.085, 0, 0.125, -0.3);
  } else {
    // Aimant en U du Attractor.
    box(root, mats.accent, 0.03, 0.15, 0.05, -0.088, 0.06, -0.23);
    box(root, mats.lightSteel, 0.046, 0.032, 0.17, -0.088, 0.128, -0.22);
    box(root, mats.lightSteel, 0.046, 0.032, 0.17, -0.088, -0.006, -0.22);
    box(root, mats.accentGlow, 0.052, 0.038, 0.026, -0.088, 0.128, -0.31);
    box(root, mats.accentGlow, 0.052, 0.038, 0.026, -0.088, -0.006, -0.31);
    ring(root, mats.accentGlow, 0.036, 0.009, -0.088, 0.06, -0.12, 'z');
    cyl(root, mats.accentGlow, 0.012, 0.012, 0.2, 8, 0.052, 0.12, -0.1, 'z');
  }

  return {
    muzzle: new THREE.Vector3(0, 0.047, frontZ - 0.04),
    update: (s: WeaponModelState) => {
      drumSpin.rotation.y += s.dt * (0.8 + s.recoil * 24);
      if (sawSpin) sawSpin.rotation.x -= s.dt * (2 + s.recoil * 34);
      accentGlow(
        1.05 + Math.sin(s.time * 7) * 0.12 + Math.min(0.5, s.recoil * 0.4) + (overheat ? s.heat * 0.6 : 0),
      );
    },
  };
}

// ----------------------------------------------------------------- RAILCANNON
function buildRailcannon(root: THREE.Group, mats: Mats, variant: number, accent: number, accentGlow: (intensity: number) => void) {
  const electric = variant === 0;
  const screw = variant === 1;
  const malicious = variant === 2;

  // Bloc arrière, batterie et crosse.
  box(root, mats.dark, 0.14, 0.17, 0.25, 0, 0.012, 0.12);
  box(root, mats.steel, 0.122, 0.05, 0.15, 0, 0.1, 0.1);
  box(root, mats.rubber, 0.148, 0.16, 0.026, 0, -0.01, 0.252);
  box(root, mats.polymer, 0.075, 0.13, 0.22, 0, -0.004, 0.215);
  box(root, mats.accent, 0.142, 0.018, 0.05, 0, 0.08, 0.06);
  box(root, mats.accent, 0.142, 0.018, 0.05, 0, -0.06, 0.06);

  // Corps principal.
  box(root, mats.steel, 0.13, 0.11, 0.34, 0, 0.03, -0.13);
  box(root, mats.dark, 0.11, 0.07, 0.28, 0, -0.025, -0.12);
  box(root, mats.lightSteel, 0.138, 0.032, 0.16, 0, 0.03, -0.13);
  box(root, mats.dark, 0.052, 0.025, 0.44, 0, 0.096, -0.24);

  // Condensateurs latéraux.
  for (const x of [-0.088, 0.088]) {
    cyl(root, mats.dark, 0.026, 0.026, 0.17, 8, x, 0.02, -0.04, 'z');
    cyl(root, mats.accent, 0.028, 0.028, 0.028, 8, x, 0.02, -0.105, 'z');
    cyl(root, mats.accent, 0.028, 0.028, 0.028, 8, x, 0.02, 0.02, 'z');
    box(root, mats.steel, 0.02, 0.06, 0.1, x * 0.7, 0.02, -0.05);
  }

  // Jauge de charge : 4 barres dédiées.
  const coreMat = std(accent, 0.2, 0.28, accent, 1.1);
  const cellMat = std(accent, 0.2, 0.3, accent, 0.5);
  box(root, mats.dark, 0.014, 0.05, 0.115, -0.073, 0.058, -0.02);
  for (let i = 0; i < 4; i++) {
    box(root, cellMat, 0.012, 0.026, 0.018, -0.082, 0.058, -0.062 + i * 0.028);
  }

  // Poignée / détente.
  const grip = new THREE.Group();
  grip.position.set(0, -0.075, 0.085);
  grip.rotation.x = 0.32;
  root.add(grip);
  box(grip, mats.polymer, 0.07, 0.17, 0.09, 0, -0.06, 0);
  box(grip, mats.accentDark, 0.075, 0.1, 0.062, 0, -0.06, 0);
  box(grip, mats.steel, 0.076, 0.014, 0.098, 0, -0.152, 0);
  ring(root, mats.dark, 0.031, 0.006, 0, -0.046, 0.02, 'x', 10, 5);
  box(root, mats.accent, 0.01, 0.03, 0.012, 0, -0.039, 0.014, 0.25, 0, 0);

  let coreMesh: THREE.Mesh | null = null;
  let drillSpin: THREE.Group | null = null;
  let sphereOrb: THREE.Mesh | null = null;

  if (screw) {
    // Foreuse : corps, cône et anneaux hélicoïdaux.
    cyl(root, mats.steel, 0.072, 0.056, 0.13, 10, 0, 0.032, -0.36, 'z');
    ring(root, mats.accent, 0.058, 0.009, 0, 0.032, -0.42, 'z');
    drillSpin = new THREE.Group();
    drillSpin.position.set(0, 0.032, -0.45);
    root.add(drillSpin);
    const cone = new THREE.Mesh(flatGeo(new THREE.CylinderGeometry(0.055, 0.008, 0.32, 8, 1)), mats.chrome);
    cone.rotation.x = Math.PI / 2;
    cone.position.set(0, 0, -0.1);
    drillSpin.add(cone);
    for (let i = 0; i < 4; i++) {
      const z = -0.015 - i * 0.06;
      const r = 0.049 - i * 0.012;
      ring(drillSpin, i % 2 === 0 ? mats.accent : mats.dark, r, 0.007, 0, 0, z, 'z', 12, 4);
    }
    coreMesh = cyl(drillSpin, coreMat, 0.012, 0.012, 0.25, 6, 0, 0, -0.07, 'z');
    // Réservoir de sang sur le flanc.
    cyl(root, mats.brass, 0.034, 0.034, 0.16, 8, -0.094, 0.07, -0.08, 'z');
    cyl(root, mats.accentGlow, 0.02, 0.02, 0.11, 8, -0.094, 0.07, -0.08, 'z');
    ring(root, mats.steel, 0.036, 0.007, -0.094, 0.07, -0.155, 'z');
    ring(root, mats.steel, 0.036, 0.007, -0.094, 0.07, -0.005, 'z');
    box(root, mats.steel, 0.055, 0.03, 0.06, -0.07, 0.068, -0.09);
    box(root, mats.accentGlow, 0.018, 0.024, 0.04, 0.082, 0.08, -0.3);
  } else {
    // Rails supérieur et inférieur, canal central.
    const railLen = malicious ? 0.5 : 0.52;
    box(root, mats.steel, 0.056, 0.024, railLen, 0, 0.082, -0.37);
    box(root, mats.steel, 0.056, 0.024, railLen, 0, -0.016, -0.37);
    box(root, mats.lightSteel, 0.072, 0.02, 0.07, 0, 0.082, -0.14);
    box(root, mats.lightSteel, 0.072, 0.02, 0.07, 0, 0.082, -0.48);
    box(root, mats.lightSteel, 0.072, 0.02, 0.07, 0, -0.016, -0.14);
    box(root, mats.lightSteel, 0.072, 0.02, 0.07, 0, -0.016, -0.48);
    box(root, mats.dark, 0.03, 0.07, 0.03, 0, 0.032, -0.12);
    box(root, mats.dark, 0.03, 0.07, 0.03, 0, 0.032, -0.5);
    for (const x of [-0.042, 0.042]) {
      cyl(root, coreMat, 0.009, 0.009, railLen - 0.06, 6, x, 0.033, -0.37, 'z');
    }
    coreMesh = cyl(root, coreMat, 0.016, 0.016, railLen - 0.08, 8, 0, 0.033, -0.37, 'z');
    for (let i = 0; i < 3; i++) {
      ring(root, mats.accent, 0.066, 0.011, 0, 0.033, -0.19 - i * 0.12, 'z');
      ring(root, mats.steel, 0.074, 0.006, 0, 0.033, -0.19 - i * 0.12, 'z');
    }
    if (malicious) {
      ring(root, mats.accentGlow, 0.066, 0.009, 0, 0.033, -0.55, 'z');
      for (const sx of [-1, 1]) {
        box(root, mats.steel, 0.03, 0.13, 0.28, sx * 0.085, 0.03, -0.12);
        for (let i = 0; i < 3; i++) {
          box(root, mats.accent, 0.022, 0.085, 0.1, sx * 0.104, 0.055, -0.02 - i * 0.11, 0, 0, sx * 0.4);
        }
      }
      sphereOrb = ball(root, mats.accentGlow, 0.046, 0, 0.14, -0.015, 2);
      ring(root, mats.steel, 0.06, 0.008, 0, 0.14, -0.015, 'x', 12, 4);
    } else if (electric) {
      sphereOrb = ball(root, mats.accentGlow, 0.04, 0, 0.14, 0.03, 2);
      ring(root, mats.steel, 0.054, 0.008, 0, 0.14, 0.03, 'x', 12, 4);
      ring(root, mats.accent, 0.05, 0.009, 0, 0.14, 0.03, 'y', 12, 4);
      box(root, mats.accentGlow, 0.014, 0.03, 0.15, 0.082, 0.065, -0.16);
    }
    // Bloc de bouche et fourche.
    box(root, mats.steel, 0.128, 0.12, 0.06, 0, 0.033, -0.645);
    box(root, mats.black, 0.068, 0.075, 0.024, 0, 0.033, -0.674);
    box(root, coreMat, 0.032, 0.045, 0.02, 0, 0.033, -0.686);
    box(root, mats.accent, 0.044, 0.026, 0.08, 0, 0.1, -0.635);
    box(root, mats.accent, 0.044, 0.026, 0.08, 0, -0.034, -0.635);
    if (malicious) {
      for (const sx of [-1, 1]) {
        box(root, mats.steel, 0.03, 0.07, 0.08, sx * 0.078, 0.033, -0.635);
        box(root, mats.accentGlow, 0.014, 0.06, 0.016, sx * 0.063, 0.033, -0.675);
      }
    }
    box(root, mats.accentGlow, 0.012, 0.018, 0.02, 0.06, 0.108, -0.56);
    box(root, mats.dark, 0.042, 0.02, 0.03, 0, 0.112, 0.01);
  }

  return {
    muzzle: new THREE.Vector3(0, 0.033, screw ? -0.72 : -0.7),
    update: (s: WeaponModelState) => {
      const c = Math.max(0, Math.min(1, s.charge));
      coreMat.emissiveIntensity = 0.35 + c * 2.3 + Math.min(0.5, s.recoil * 0.5);
      cellMat.emissiveIntensity = 0.25 + c * 2.6;
      if (drillSpin) drillSpin.rotation.z -= s.dt * (0.6 + s.recoil * 22);
      if (coreMesh) coreMesh.rotation.z += s.dt * 0.4;
      if (sphereOrb) {
        const pulse = 1 + Math.sin(s.time * 5.5) * 0.06 + Math.min(0.22, s.recoil * 0.16);
        sphereOrb.scale.setScalar(pulse);
      }
      accentGlow(1.05 + Math.sin(s.time * 5) * 0.14 + Math.min(0.5, s.recoil * 0.4) + c * 0.25);
    },
  };
}

// ------------------------------------------------------------- ROCKET LAUNCHER
function buildRocketLauncher(root: THREE.Group, mats: Mats, variant: number, accentGlow: (intensity: number) => void) {
  const freeze = variant === 0;
  const cannonball = variant === 1;
  const firestarter = variant === 2;
  const r = cannonball ? 0.085 : 0.07;
  const len = cannonball ? 0.46 : 0.62;
  const yT = 0.045;
  const zFront = -len - 0.01;
  const zCenter = -len / 2 + 0.045;

  // Tube principal.
  cyl(root, mats.steel, r, r, len, 10, 0, yT, zCenter, 'z');
  cyl(root, mats.dark, r * 1.04, r * 1.04, 0.07, 10, 0, yT, 0.05, 'z');
  // Bandes de renfort.
  const bands = cannonball ? [-0.34, -0.2, -0.06] : [-0.42, -0.26, -0.08, 0.055];
  for (let i = 0; i < bands.length; i++) {
    const z = bands[i]!;
    cyl(root, i === 1 ? mats.accent : mats.lightSteel, r + 0.008, r + 0.008, 0.04, 10, 0, yT, z, 'z');
  }
  // Évasement de bouche et lueur interne.
  cyl(root, mats.steel, r * 0.95, r * 1.34, 0.105, 10, 0, yT, zFront - 0.04, 'z');
  cyl(root, mats.lightSteel, r * 1.36, r * 1.36, 0.03, 10, 0, yT, zFront - 0.085, 'z');
  cyl(root, mats.black, r * 1.14, r * 1.14, 0.02, 10, 0, yT, zFront - 0.095, 'z');
  ring(root, mats.accentGlow, r * 1.16, 0.008, 0, yT, zFront - 0.103, 'z');
  cyl(root, mats.dark, r * 1.02, r * 0.9, 0.07, 10, 0, yT, 0.1, 'z');

  // Rail inférieur, poignée avant et crosse.
  box(root, mats.dark, 0.068, 0.042, len * 0.62, 0, yT - r - 0.004, zCenter - 0.02);
  box(root, mats.steel, 0.03, 0.03, len * 0.5, 0, yT - r - 0.03, zCenter - 0.02);
  box(root, mats.accent, 0.074, 0.016, 0.12, 0, yT - r - 0.022, -0.16);
  box(root, mats.polymer, 0.07, 0.13, 0.085, 0, -0.13, -0.19, 0.32, 0, 0);
  box(root, mats.accentDark, 0.074, 0.075, 0.06, 0, -0.13, -0.19, 0.32, 0, 0);

  // Crosse et plaque de couche.
  box(root, mats.polymer, 0.11, 0.14, 0.19, 0, -0.035, 0.22, 0.08, 0, 0);
  box(root, mats.accentDark, 0.114, 0.04, 0.14, 0, 0.012, 0.225, 0.08, 0, 0);
  box(root, mats.rubber, 0.125, 0.165, 0.024, 0, -0.05, 0.325, 0.08, 0, 0);
  box(root, mats.steel, 0.035, 0.035, 0.2, 0, yT - r - 0.03, 0.18);

  // Poignée pistolet, détente, pontet.
  const grip = new THREE.Group();
  grip.position.set(0, -0.075, 0.06);
  grip.rotation.x = 0.3;
  root.add(grip);
  box(grip, mats.polymer, 0.07, 0.17, 0.09, 0, -0.06, 0);
  box(grip, mats.accentDark, 0.075, 0.1, 0.062, 0, -0.06, 0);
  box(grip, mats.steel, 0.076, 0.014, 0.098, 0, -0.152, 0);
  ring(root, mats.dark, 0.032, 0.006, 0, -0.06, 0.015, 'x', 10, 5);
  box(root, mats.accent, 0.01, 0.03, 0.012, 0, -0.053, 0.008, 0.25, 0, 0);

  if (cannonball) {
    // Boulet de canon visible dans la bouche et organes en laiton.
    ball(root, mats.steel, 0.058, 0, yT, zFront - 0.072, 1);
    box(root, mats.brass, 0.03, 0.11, 0.26, 0.1, 0.04, -0.22);
    box(root, mats.brass, 0.03, 0.11, 0.26, -0.1, 0.04, -0.22);
    box(root, mats.dark, 0.045, 0.06, 0.045, 0, 0.145, 0.02);
    box(root, mats.accentGlow, 0.02, 0.03, 0.02, 0, 0.16, -0.35);
    cyl(root, mats.brass, 0.018, 0.018, 0.46, 8, 0.09, -0.07, -0.2, 'z');
    ring(root, mats.accent, r + 0.008, 0.008, 0, yT, zFront + 0.12, 'z');
  } else {
    // Lunette de visée.
    box(root, mats.steel, 0.035, 0.03, 0.04, 0, yT + r + 0.03, -0.04);
    box(root, mats.steel, 0.035, 0.03, 0.04, 0, yT + r + 0.03, -0.22);
    cyl(root, mats.dark, 0.028, 0.028, 0.24, 8, 0, yT + r + 0.07, -0.11, 'z');
    cyl(root, mats.steel, 0.036, 0.036, 0.03, 8, 0, yT + r + 0.07, -0.235, 'z');
    cyl(root, mats.lens, 0.028, 0.028, 0.008, 10, 0, yT + r + 0.07, -0.252, 'z');
    cyl(root, mats.steel, 0.034, 0.034, 0.028, 8, 0, yT + r + 0.07, 0.015, 'z');
    cyl(root, mats.accentGlow, 0.024, 0.024, 0.006, 10, 0, yT + r + 0.07, 0.03, 'z');
    box(root, mats.steel, 0.028, 0.028, 0.28, 0, yT + r + 0.015, -0.12);
  }

  if (freeze) {
    // Bobines de froid et bonbonne cryogénique.
    ring(root, mats.accentGlow, r + 0.016, 0.009, 0, yT, zFront + 0.16, 'z');
    ring(root, mats.accentGlow, r + 0.016, 0.009, 0, yT, zFront + 0.26, 'z');
    ring(root, mats.steel, r + 0.022, 0.006, 0, yT, zFront + 0.16, 'z');
    ring(root, mats.steel, r + 0.022, 0.006, 0, yT, zFront + 0.26, 'z');
    cyl(root, mats.dark, 0.034, 0.034, 0.19, 8, -0.09, 0.1, -0.13, 'z');
    cyl(root, mats.accentGlow, 0.023, 0.023, 0.15, 8, -0.09, 0.1, -0.13, 'z');
    ring(root, mats.chrome, 0.036, 0.007, -0.09, 0.1, -0.22, 'z');
    ring(root, mats.chrome, 0.036, 0.007, -0.09, 0.1, -0.04, 'z');
    for (let i = 0; i < 4; i++) {
      box(root, mats.lightSteel, 0.016, 0.036, 0.06, 0.075, yT + 0.03, -0.08 - i * 0.1, 0, 0, 0.35);
    }
    cyl(root, mats.accentGlow, 0.014, 0.014, 0.18, 6, 0.078, yT + 0.01, -0.24, 'z');
  } else if (firestarter) {
    // Réservoir de carburant, veines et tubes d'allumage.
    cyl(root, mats.dark, 0.044, 0.044, 0.22, 8, -0.1, 0.03, -0.08, 'z');
    cyl(root, mats.accent, 0.047, 0.047, 0.03, 8, -0.1, 0.03, -0.15, 'z');
    cyl(root, mats.accent, 0.047, 0.047, 0.03, 8, -0.1, 0.03, -0.01, 'z');
    box(root, mats.accentGlow, 0.022, 0.024, 0.14, -0.1, 0.075, -0.08);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.5;
      const x = Math.cos(a) * 0.055;
      const y = yT + Math.sin(a) * 0.055;
      cyl(root, mats.dark, 0.014, 0.014, 0.17, 6, x, y, zFront + 0.16, 'z');
      cyl(root, mats.accentGlow, 0.008, 0.008, 0.05, 6, x, y, zFront + 0.11, 'z');
    }
    for (let i = 0; i < 3; i++) {
      box(root, mats.black, 0.14, 0.02, 0.022, 0, yT, -0.18 - i * 0.055);
    }
    box(root, mats.accentGlow, 0.016, 0.022, 0.24, 0.073, yT + 0.01, -0.14);
    box(root, mats.accentGlow, 0.016, 0.022, 0.24, -0.073, yT + 0.01, -0.14);
  }

  return {
    muzzle: new THREE.Vector3(0, yT, zFront - 0.11),
    update: (s: WeaponModelState) => {
      accentGlow(
        1.05 +
          Math.sin(s.time * 6.5) * 0.14 +
          Math.min(0.55, s.recoil * 0.45) +
          (firestarter ? 0.18 + Math.sin(s.time * 17) * 0.06 : 0),
      );
    },
  };
}

export function createWeaponModel(family: number, variant: number, accent: number): WeaponModelRig {
  const mats = makeMats(accent);
  const root = new THREE.Group();
  let glowIntensity = 1.2;
  const accentGlow = (v: number): void => {
    glowIntensity = v;
  };
  let impl: { muzzle: THREE.Vector3; update(state: WeaponModelState): void };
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
    default:
      impl = buildRevolver(root, mats, 0, accentGlow);
      break;
  }
  addHand(root, mats);
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.frustumCulled = false;
    }
  });
  return {
    root,
    muzzle: impl.muzzle,
    update: (state: WeaponModelState) => {
      impl.update(state);
      mats.accentGlow.emissiveIntensity = glowIntensity;
      mats.lens.emissiveIntensity = 1.35 + (glowIntensity - 1.05) * 0.8;
    },
  };
}
