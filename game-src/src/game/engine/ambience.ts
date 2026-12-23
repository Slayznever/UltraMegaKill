// Ambiances par chapitre (v1.16) : éclairage, brouillard, dôme céleste, étalonnage et
// environnement PBR (PMREM). Chaque chapitre a sa palette ; le dôme est visible par les
// oculus des plafonds et donne un vrai ciel à la mine.
// Les données pures (ChapterAmbience, CHAPTER_AMBIENCE, ambienceForChapter) vivent dans renderData.ts.

import * as THREE from 'three';
import { CHAPTER_AMBIENCE, ambienceForChapter, type ChapterAmbience } from './renderData';

export { CHAPTER_AMBIENCE, ambienceForChapter };
export type { ChapterAmbience };

// ------------------------------------------------------------------ dôme céleste
const SKY_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const SKY_FRAG = /* glsl */ `
precision highp float;
uniform vec3 uTop;
uniform vec3 uHorizon;
uniform vec3 uBottom;
uniform vec3 uSunColor;
uniform vec3 uSunDir;
uniform float uStars;
uniform float uTime;
varying vec3 vDir;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col = mix(uHorizon, uTop, smoothstep(0.0, 0.6, h));
  col = mix(col, uBottom, smoothstep(0.0, -0.45, h));
  // Halo de l'œil / soleil du chapitre.
  float s = max(dot(d, normalize(uSunDir)), 0.0);
  col += uSunColor * (pow(s, 20.0) * 0.42 + pow(s, 180.0) * 1.3);
  // Étoiles scintillantes (linéaires, avant tone mapping).
  if (uStars > 0.01 && h > -0.04) {
    vec2 uv = d.xz / (0.35 + abs(d.y)) * 26.0;
    vec2 cell = floor(uv);
    float n = hash(cell);
    float tw = 0.55 + 0.45 * sin(uTime * 1.8 + n * 50.0);
    float star = step(0.984, n) * tw * smoothstep(-0.04, 0.22, h);
    col += vec3(0.75, 0.82, 1.0) * star * uStars * 0.9;
  }
  gl_FragColor = vec4(col, 1.0);
}
`;

export class SkyDome {
  readonly mesh: THREE.Mesh;
  private readonly mat: THREE.ShaderMaterial;

  constructor() {
    this.mat = new THREE.ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      uniforms: {
        uTop: { value: new THREE.Color(0x1b2440) },
        uHorizon: { value: new THREE.Color(0xd8663a) },
        uBottom: { value: new THREE.Color(0x1a0d0a) },
        uSunColor: { value: new THREE.Color(0xffa050) },
        uSunDir: { value: new THREE.Vector3(-0.5, 0.14, -0.85).normalize() },
        uStars: { value: 0.55 },
        uTime: { value: 0 },
      },
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      toneMapped: false,
    });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), this.mat);
    this.mesh.frustumCulled = false;
    // v1.26 : le dôme passe APRÈS le décor opaque (depthTest actif, depthWrite coupé) : seuls les pixels
    // de ciel sont calculés (étoiles, dégradé) au lieu de recouvrir tout l'écran puis être écrasés.
    this.mesh.renderOrder = 10;
  }

  setAmbience(amb: ChapterAmbience): void {
    const u = this.mat.uniforms;
    (u.uTop!.value as THREE.Color).set(amb.domeTop);
    (u.uHorizon!.value as THREE.Color).set(amb.domeHorizon);
    (u.uBottom!.value as THREE.Color).set(amb.domeBottom);
    (u.uSunColor!.value as THREE.Color).set(amb.domeSun);
    (u.uSunDir!.value as THREE.Vector3).set(amb.domeSunDir[0], amb.domeSunDir[1], amb.domeSunDir[2]).normalize();
    u.uStars!.value = amb.domeStars;
  }

  update(time: number): void {
    this.mat.uniforms.uTime!.value = time;
  }

  dispose(): void {
    this.mesh.geometry.dispose();
    this.mat.dispose();
  }
}

// ------------------------------------------------------- environnement PBR (PMREM)
/** Construit un environnement réfléchi (équirectangulaire de dégradé + accents) pour les métaux. */
export function makeEnvironment(renderer: THREE.WebGLRenderer, amb: ChapterAmbience): THREE.WebGLRenderTarget {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const css = (hex: number): string => `#${(hex & 0xffffff).toString(16).padStart(6, '0')}`;
    const g = ctx.createLinearGradient(0, 0, 0, 64);
    g.addColorStop(0, css(amb.envSky));
    g.addColorStop(0.46, css(amb.envAccent));
    g.addColorStop(0.56, css(amb.envGround));
    g.addColorStop(1, css(amb.envGround));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 64);
    // Deux sources chaudes/froides pour des reflets lisibles sur l'acier.
    const blob = (x: number, y: number, r: number, color: string, a: number): void => {
      const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, color);
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = a;
      ctx.fillStyle = rg;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
      ctx.globalAlpha = 1;
    };
    blob(34, 24, 22, css(amb.domeSun), 0.95);
    blob(96, 30, 16, css(amb.envAccent), 0.6);
    blob(64, 50, 30, css(amb.fog), 0.35);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromEquirectangular(tex);
  pmrem.dispose();
  tex.dispose();
  return rt;
}
