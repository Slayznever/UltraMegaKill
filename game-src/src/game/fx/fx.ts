// Effets visuels : sang, gibs, décalques, traçantes, explosions, vapeur, ondes de choc,
// et depuis la v1.16 : lumières dynamiques (explosions, tirs lourds), fumée, douilles de
// laiton en physique, brûlures au sol. Tous les systèmes sont des pools à capacité fixe :
// zéro allocation pendant l'action. Le niveau de qualité (bas / moyen / haut) réduit les
// débits de particules et coupe les lumières dynamiques en mode allégé.

import * as THREE from 'three';
import type { TextureSet } from '../engine/textures';
import type { World } from '../engine/physics';
import { clamp, rand, randInt } from '../engine/mathx';
import type { QualityLevel } from '../engine/post';

const BLOOD_MAX = 1400;
const SPARK_MAX = 400;
const GIB_MAX = 256;
const DECAL_MAX = 128;
const TRACER_MAX = 32;
const FLASH_MAX = 16;
const FLASH_LIFE = 0.09;
const RING_MAX = 8;
const POOL_MAX = 24;
const STEAM_MAX = 220;
const SMOKE_MAX = 180;
const CASING_MAX = 56;
const LIGHT_MAX = 4;
const SCORCH_MAX = 48;
const IMPACT_MAX = 96;

interface Particle {
  life: number;
  maxLife: number;
  vx: number;
  vy: number;
  vz: number;
  gravity: number;
}

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _s = new THREE.Vector3();
const _e = new THREE.Euler();
const _c = new THREE.Color();

export class Fx {
  private scene: THREE.Scene;
  private world: World;
  private tex: TextureSet;

  private bloodGeo: THREE.BufferGeometry;
  private bloodPos: Float32Array;
  private bloodCol: Float32Array;
  private bloodData: Particle[] = [];
  private bloodPoints: THREE.Points;

  private sparkPoints: THREE.Points | null = null;
  private sparkPos: Float32Array | null = null;
  private sparkVel: Float32Array | null = null;
  private sparkLife: Float32Array | null = null;
  private sparkCol: Float32Array | null = null;
  private sparkCursor = 0;

  private gibMesh: THREE.InstancedMesh;
  private gibs: Particle[] = [];
  private gibPos: THREE.Vector3[] = [];
  private gibRot: THREE.Euler[] = [];
  private gibScale: number[] = [];
  private gibCursor = 0;

  private decals: THREE.InstancedMesh;
  private decalCursor = 0;
  private decalCount = 0;

  private tracers: THREE.InstancedMesh;
  private tracerLife: number[] = [];
  private tracerMax: number[] = [];
  private tracerData: { a: THREE.Vector3; b: THREE.Vector3 }[] = [];
  private tracerCursor = 0;

  private flashes: THREE.InstancedMesh;
  private flashLife: number[] = [];
  private flashPos: THREE.Vector3[] = [];
  private flashSize: number[] = [];
  private flashCursor = 0;

  private rings: THREE.Mesh[] = [];
  private ringLife: number[] = [];
  private ringSize: number[] = [];
  private ringCursor = 0;

  private explosions: THREE.Mesh[] = [];
  private explosionLife: number[] = [];
  private explosionMax: number[] = [];
  private explosionSize: number[] = [];
  private explosionCursor = 0;
  // v1.36 : cœur blanc-chaud de l'explosion (couche additive séparée, même géométrie).
  private coreMesh: THREE.Mesh[] = [];
  private coreLife: number[] = [];
  private coreMax: number[] = [];
  private coreSize: number[] = [];
  private coreCursor = 0;

  private pools: THREE.Mesh[] = [];
  private poolCursor = 0;

  private steamGeo: THREE.BufferGeometry;
  private steamPos: Float32Array;
  private steamLife: Float32Array;
  private steamCursor = 0;
  private steamPoints: THREE.Points;

  // --- Fumée (volutes grises / colorées, propres aux explosions et impacts)
  private smokeGeo: THREE.BufferGeometry;
  private smokePos: Float32Array;
  private smokeCol: Float32Array;
  private smokeLife: Float32Array;
  private smokeMax: Float32Array;
  private smokeVel: Float32Array;
  private smokeCursor = 0;
  private smokePoints: THREE.Points;
  private smokeMat: THREE.PointsMaterial;

  // --- Douilles de laiton (InstancedMesh, rebond au sol)
  private casings: THREE.InstancedMesh;
  private casingPos: THREE.Vector3[] = [];
  private casingVel: THREE.Vector3[] = [];
  private casingRot: THREE.Euler[] = [];
  private casingSpin: THREE.Vector3[] = [];
  private casingLife: number[] = [];
  private casingCursor = 0;

  // --- Brûlures au sol (décalques sombres permanents, pool séparé des décalques de sang)
  private scorches: THREE.InstancedMesh;
  private scorchCursor = 0;

  // --- v1.38 : marques d'impact sur les murs et le sol (pool séparé, même texture de brûlure)
  private impacts: THREE.InstancedMesh;
  private impactCursor = 0;

  // --- Lumières dynamiques (explosions, frappes, tirs lourds)
  private lights: THREE.PointLight[] = [];
  private lightLife: number[] = [];
  private lightMax: number[] = [];
  private lightBase: number[] = [];
  private lightCursor = 0;

  /** Qualité graphique courante : réduit les débits de particules et coupe les lumières en « bas ».
   *  Le post-traitement peut élever le plancher de rendu (medium minimum sur « haut »). */
  private quality: QualityLevel = 'medium';
  private qualityFloor: QualityLevel = 'medium';

  constructor(scene: THREE.Scene, world: World, tex: TextureSet) {
    this.scene = scene;
    this.world = world;
    this.tex = tex;

    // --- Sang : Points avec couleurs par particule
    this.bloodPos = new Float32Array(BLOOD_MAX * 3);
    this.bloodCol = new Float32Array(BLOOD_MAX * 3);
    for (let i = 0; i < BLOOD_MAX; i++) {
      this.bloodData.push({ life: 0, maxLife: 1, vx: 0, vy: 0, vz: 0, gravity: 22 });
      this.bloodPos[i * 3 + 1] = -9999;
    }
    this.bloodGeo = new THREE.BufferGeometry();
    this.bloodGeo.setAttribute('position', new THREE.BufferAttribute(this.bloodPos, 3).setUsage(THREE.DynamicDrawUsage));
    this.bloodGeo.setAttribute('color', new THREE.BufferAttribute(this.bloodCol, 3).setUsage(THREE.DynamicDrawUsage));
    const bloodMat = new THREE.PointsMaterial({
      size: 0.13,
      map: tex.splat,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      sizeAttenuation: true,
      color: 0xffffff,
    });
    this.bloodPoints = new THREE.Points(this.bloodGeo, bloodMat);
    this.bloodPoints.frustumCulled = false;
    this.bloodPoints.renderOrder = 3;
    scene.add(this.bloodPoints);

    // --- Étincelles (metal, feu)
    this.buildSparks(scene);

    // --- Gibs
    const gibGeo = new THREE.BoxGeometry(0.16, 0.12, 0.14);
    const gibMat = new THREE.MeshLambertMaterial({ color: 0x8c1016 });
    this.gibMesh = new THREE.InstancedMesh(gibGeo, gibMat, GIB_MAX);
    this.gibMesh.frustumCulled = false;
    this.gibMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    for (let i = 0; i < GIB_MAX; i++) {
      this.gibs.push({ life: 0, maxLife: 1, vx: 0, vy: 0, vz: 0, gravity: 26 });
      this.gibPos.push(new THREE.Vector3(0, -999, 0));
      this.gibRot.push(new THREE.Euler());
      this.gibScale.push(0);
      _m.makeScale(0, 0, 0);
      this.gibMesh.setMatrixAt(i, _m);
    }
    scene.add(this.gibMesh);

    // --- Décalques de sang
    const decalGeo = new THREE.PlaneGeometry(1, 1);
    const decalMat = new THREE.MeshBasicMaterial({
      map: tex.blood,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      color: 0xa8101a,
      opacity: 0.95,
    });
    this.decals = new THREE.InstancedMesh(decalGeo, decalMat, DECAL_MAX);
    this.decals.frustumCulled = false;
    this.decals.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    _m.makeScale(0, 0, 0);
    for (let i = 0; i < DECAL_MAX; i++) this.decals.setMatrixAt(i, _m);
    scene.add(this.decals);

    // --- Traçantes
    const tracerGeo = new THREE.BoxGeometry(1, 1, 1);
    const tracerMat = new THREE.MeshBasicMaterial({
      color: 0xfff0d8,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.tracers = new THREE.InstancedMesh(tracerGeo, tracerMat, TRACER_MAX);
    this.tracers.frustumCulled = false;
    this.tracers.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    _m.makeScale(0, 0, 0);
    for (let i = 0; i < TRACER_MAX; i++) this.tracers.setMatrixAt(i, _m);
    this.tracers.renderOrder = 4;
    scene.add(this.tracers);
    for (let i = 0; i < TRACER_MAX; i++) {
      this.tracerLife.push(0);
      this.tracerMax.push(0);
      this.tracerData.push({ a: new THREE.Vector3(), b: new THREE.Vector3() });
    }

    // --- Flash de bouche
    const flashGeo = new THREE.PlaneGeometry(1, 1);
    const flashMat = new THREE.MeshBasicMaterial({
      map: tex.glow,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      color: 0xffffff,
    });
    this.flashes = new THREE.InstancedMesh(flashGeo, flashMat, FLASH_MAX);
    this.flashes.frustumCulled = false;
    this.flashes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    _m.makeScale(0, 0, 0);
    for (let i = 0; i < FLASH_MAX; i++) this.flashes.setMatrixAt(i, _m);
    this.flashes.renderOrder = 5;
    scene.add(this.flashes);
    for (let i = 0; i < FLASH_MAX; i++) {
      this.flashLife.push(0);
      this.flashPos.push(new THREE.Vector3(0, -999, 0));
      this.flashSize.push(0);
      this.flashes.setColorAt(i, _c.setRGB(1, 1, 1));
    }
    if (this.flashes.instanceColor) this.flashes.instanceColor.needsUpdate = true;

    // --- Ondes de choc
    const ringGeo = new THREE.RingGeometry(0.85, 1, 24, 1);
    for (let i = 0; i < RING_MAX; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xd8d0c0,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(ringGeo, mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.visible = false;
      scene.add(mesh);
      this.rings.push(mesh);
      this.ringLife.push(0);
      this.ringSize.push(0);
    }

    // --- Explosions
    const expGeo = new THREE.IcosahedronGeometry(1, 1);
    for (let i = 0; i < 10; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xff5a1e,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(expGeo, mat);
      mesh.visible = false;
      scene.add(mesh);
      this.explosions.push(mesh);
      this.explosionLife.push(0);
      this.explosionMax.push(0.4);
      this.explosionSize.push(1);
    }
    // v1.36 : cœur d'explosion blanc-chaud.
    for (let i = 0; i < 10; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xfff0c0,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(expGeo, mat);
      mesh.visible = false;
      scene.add(mesh);
      this.coreMesh.push(mesh);
      this.coreLife.push(0);
      this.coreMax.push(0.22);
      this.coreSize.push(1);
    }

    // --- Flaques de sang permanentes (pool)
    const poolGeo = new THREE.CircleGeometry(1, 12);
    for (let i = 0; i < POOL_MAX; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: tex.blood,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        color: 0x98080e,
        polygonOffset: true,
        polygonOffsetFactor: -1,
      });
      const mesh = new THREE.Mesh(poolGeo, mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.visible = false;
      scene.add(mesh);
      this.pools.push(mesh);
    }

    // --- Vapeur
    this.steamPos = new Float32Array(STEAM_MAX * 3);
    this.steamLife = new Float32Array(STEAM_MAX);
    for (let i = 0; i < STEAM_MAX; i++) this.steamPos[i * 3 + 1] = -9999;
    this.steamGeo = new THREE.BufferGeometry();
    this.steamGeo.setAttribute('position', new THREE.BufferAttribute(this.steamPos, 3).setUsage(THREE.DynamicDrawUsage));
    const steamMat = new THREE.PointsMaterial({
      size: 1.5,
      map: tex.glow,
      color: 0x9aa0a4,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
      sizeAttenuation: true,
    });
    this.steamPoints = new THREE.Points(this.steamGeo, steamMat);
    this.steamPoints.frustumCulled = false;
    scene.add(this.steamPoints);

    // --- Fumée
    this.smokePos = new Float32Array(SMOKE_MAX * 3);
    this.smokeCol = new Float32Array(SMOKE_MAX * 3);
    this.smokeLife = new Float32Array(SMOKE_MAX);
    this.smokeMax = new Float32Array(SMOKE_MAX);
    this.smokeVel = new Float32Array(SMOKE_MAX * 3);
    for (let i = 0; i < SMOKE_MAX; i++) this.smokePos[i * 3 + 1] = -9999;
    this.smokeGeo = new THREE.BufferGeometry();
    this.smokeGeo.setAttribute('position', new THREE.BufferAttribute(this.smokePos, 3).setUsage(THREE.DynamicDrawUsage));
    this.smokeGeo.setAttribute('color', new THREE.BufferAttribute(this.smokeCol, 3).setUsage(THREE.DynamicDrawUsage));
    this.smokeMat = new THREE.PointsMaterial({
      size: 2.1,
      map: tex.glow,
      vertexColors: true,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      sizeAttenuation: true,
    });
    this.smokePoints = new THREE.Points(this.smokeGeo, this.smokeMat);
    this.smokePoints.frustumCulled = false;
    this.smokePoints.renderOrder = 2;
    scene.add(this.smokePoints);

    // --- Douilles de laiton
    const casingGeo = new THREE.CylinderGeometry(0.026, 0.03, 0.095, 5);
    const casingMat = new THREE.MeshLambertMaterial({ color: 0xd8a838, emissive: 0x3a2606, flatShading: true });
    this.casings = new THREE.InstancedMesh(casingGeo, casingMat, CASING_MAX);
    this.casings.frustumCulled = false;
    this.casings.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    _m.makeScale(0, 0, 0);
    for (let i = 0; i < CASING_MAX; i++) {
      this.casings.setMatrixAt(i, _m);
      this.casingPos.push(new THREE.Vector3(0, -999, 0));
      this.casingVel.push(new THREE.Vector3());
      this.casingRot.push(new THREE.Euler());
      this.casingSpin.push(new THREE.Vector3());
      this.casingLife.push(0);
    }
    scene.add(this.casings);

    // --- Brûlures au sol
    const scorchGeo = new THREE.PlaneGeometry(1, 1);
    const scorchMat = new THREE.MeshBasicMaterial({
      map: tex.scorch,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      color: 0x1c1612,
      opacity: 0.82,
    });
    this.scorches = new THREE.InstancedMesh(scorchGeo, scorchMat, SCORCH_MAX);
    this.scorches.frustumCulled = false;
    this.scorches.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    _m.makeScale(0, 0, 0);
    for (let i = 0; i < SCORCH_MAX; i++) this.scorches.setMatrixAt(i, _m);
    scene.add(this.scorches);

    // --- v1.38 : marques d'impact (trous d'impact sombres sur murs et sol)
    const impactGeo = new THREE.PlaneGeometry(1, 1);
    const impactMat = new THREE.MeshBasicMaterial({
      map: tex.scorch,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      color: 0x14100e,
      opacity: 0.78,
    });
    this.impacts = new THREE.InstancedMesh(impactGeo, impactMat, IMPACT_MAX);
    this.impacts.frustumCulled = false;
    this.impacts.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    _m.makeScale(0, 0, 0);
    for (let i = 0; i < IMPACT_MAX; i++) this.impacts.setMatrixAt(i, _m);
    // v1.38 : aucun appel de dessin tant qu'aucun impact n'a été marqué (la 6-06 reste à 277 appels au repos).
    this.impacts.count = 0;
    scene.add(this.impacts);

    // --- Lumières dynamiques
    for (let i = 0; i < LIGHT_MAX; i++) {
      const l = new THREE.PointLight(0xff8a3a, 0, 16, 1.6);
      l.position.set(0, -999, 0);
      scene.add(l);
      this.lights.push(l);
      this.lightLife.push(0);
      this.lightMax.push(1);
      this.lightBase.push(0);
    }
  }

  /** Qualité graphique : cadence les particules et active/coupe les lumières dynamiques.
   *  `floor` est imposé par le post-traitement (mode « haut » = plancher moyen, « bas » = bas). */
  setQuality(q: QualityLevel, floor?: QualityLevel): void {
    this.quality = q;
    if (floor) this.qualityFloor = floor;
    if (this.effective() === 'low') {
      for (let i = 0; i < this.lights.length; i++) {
        this.lightLife[i] = 0;
        this.lights[i]!.intensity = 0;
      }
    }
  }

  private effective(): QualityLevel {
    const rank = { low: 0, medium: 1, high: 2 } as const;
    return rank[this.quality] < rank[this.qualityFloor] ? this.qualityFloor : this.quality;
  }

  /** Échelle des débits de particules selon la qualité (bas 0,5 — moyen 0,8 — haut 1). */
  private qScale(): number {
    const q = this.effective();
    return q === 'low' ? 0.5 : q === 'medium' ? 0.8 : 1;
  }

  private buildSparks(scene: THREE.Scene): void {
    this.sparkPos = new Float32Array(SPARK_MAX * 3);
    this.sparkVel = new Float32Array(SPARK_MAX * 3);
    this.sparkLife = new Float32Array(SPARK_MAX);
    this.sparkCol = new Float32Array(SPARK_MAX * 3);
    for (let i = 0; i < SPARK_MAX; i++) {
      this.sparkPos[i * 3 + 1] = -9999;
      this.sparkCol[i * 3] = 1;
      this.sparkCol[i * 3 + 1] = 0.7;
      this.sparkCol[i * 3 + 2] = 0.4;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.sparkPos, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('color', new THREE.BufferAttribute(this.sparkCol, 3).setUsage(THREE.DynamicDrawUsage));
    const mat = new THREE.PointsMaterial({
      size: 0.125,
      map: this.tex.splat,
      color: 0xffffff,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    this.sparkPoints = new THREE.Points(geo, mat);
    this.sparkPoints.frustumCulled = false;
    scene.add(this.sparkPoints);
  }

  // ---------------------------------------------------------------- SANG
  blood(pos: THREE.Vector3, dir: THREE.Vector3, count = 8, power = 5): void {
    count = Math.max(1, Math.round(count * this.qScale()));
    let spawned = 0;
    for (let i = 0; i < BLOOD_MAX && spawned < count; i++) {
      const idx = (this.bloodCursor = (this.bloodCursor + 1) % BLOOD_MAX);
      const p = this.bloodData[idx]!;
      if (p.life > 0) continue;
      spawned++;
      const spread = 0.9;
      const vx = dir.x * power * rand(0.3, 1.1) + rand(-spread, spread) * power * 0.6;
      const vy = dir.y * power * rand(0.2, 0.8) + rand(0.2, 1) * power * 0.7;
      const vz = dir.z * power * rand(0.3, 1.1) + rand(-spread, spread) * power * 0.6;
      p.vx = vx;
      p.vy = vy;
      p.vz = vz;
      p.maxLife = rand(0.5, 1.4);
      p.life = p.maxLife;
      p.gravity = 26;
      this.bloodPos[idx * 3] = pos.x + rand(-0.12, 0.12);
      this.bloodPos[idx * 3 + 1] = pos.y + rand(-0.12, 0.12);
      this.bloodPos[idx * 3 + 2] = pos.z + rand(-0.12, 0.12);
      const shade = rand(0.55, 1);
      this.bloodCol[idx * 3] = 0.72 * shade;
      this.bloodCol[idx * 3 + 1] = 0.02 * shade;
      this.bloodCol[idx * 3 + 2] = 0.04 * shade;
    }
    this.bloodGeo.attributes.position!.needsUpdate = true;
    this.bloodGeo.attributes.color!.needsUpdate = true;
  }

  private bloodCursor = 0;

  sparks(pos: THREE.Vector3, dir: THREE.Vector3, count = 6, color?: number): void {
    if (!this.sparkPoints || !this.sparkPos || !this.sparkVel || !this.sparkLife || !this.sparkCol) return;
    count = Math.max(1, Math.round(count * this.qScale()));
    // v1.36 : couleur par particule (mélange des teintes possibles avec la teinte demandée).
    const mix = color === undefined ? 0.4 : 0.18;
    _c.setHex(color ?? 0xffb060);
    for (let i = 0; i < count; i++) {
      const idx = this.sparkCursor;
      this.sparkCursor = (this.sparkCursor + 1) % SPARK_MAX;
      this.sparkPos[idx * 3] = pos.x;
      this.sparkPos[idx * 3 + 1] = pos.y;
      this.sparkPos[idx * 3 + 2] = pos.z;
      this.sparkVel[idx * 3] = dir.x * rand(1, 6) + rand(-3.2, 3.2);
      this.sparkVel[idx * 3 + 1] = dir.y * rand(1, 6) + rand(0, 4.2);
      this.sparkVel[idx * 3 + 2] = dir.z * rand(1, 6) + rand(-3.2, 3.2);
      this.sparkLife[idx] = rand(0.2, 0.62);
      const hot = rand(0.8, 1.25);
      const warm = rand(0, mix);
      const cr = Math.min(1, (_c.r * (1 - warm) + 1 * warm) * hot);
      const cg = Math.min(1, (_c.g * (1 - warm) + 0.88 * warm) * hot);
      const cb = Math.min(1, (_c.b * (1 - warm) + 0.62 * warm) * hot);
      this.sparkCol[idx * 3] = cr;
      this.sparkCol[idx * 3 + 1] = cg;
      this.sparkCol[idx * 3 + 2] = cb;
    }
    (this.sparkPoints.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (this.sparkPoints.geometry.attributes.color as THREE.BufferAttribute).needsUpdate = true;
  }

  /** Impact de balle sur le décor (v1.36) : gerbe d'étincelles colorée, éclat court et onde pour les tirs lourds.
   *  v1.38 : marque d'impact sur la surface et petite volute de fumée. */
  impact(pos: THREE.Vector3, normal: THREE.Vector3, color = 0xffd0a0, power = 1): void {
    this.sparks(pos, normal, Math.round(6 * power), color);
    _v.copy(pos).addScaledVector(normal, 0.06);
    this.flash(_v, Math.min(2.3, 0.24 * power), color);
    // v1.77 — petite lueur d'impact : la gerbe éclaire brièvement le mur ou le sol touché (pool de lumières existant).
    this.light(_v, color, 9 + 7 * power, 0.09, 5 + 2 * power);
    if (power >= 1.4) this.ring(pos, 0.7 * power);
    this.impactMark(pos, normal, 0.26 + 0.16 * power);
    this.smoke(_v.copy(pos).addScaledVector(normal, 0.12), power >= 1.4 ? 2 : 1, 0.5, 0x4a4038);
  }

  /** v1.38 : marque d'impact sombre plaquée sur un mur ou le sol (pool tournant, jamais effacée avant son tour). */
  impactMark(point: THREE.Vector3, normal: THREE.Vector3, size = 0.4): void {
    const n = _v2.copy(normal).normalize();
    if (this.impacts.count === 0) this.impacts.count = IMPACT_MAX;
    const idx = this.impactCursor;
    this.impactCursor = (this.impactCursor + 1) % IMPACT_MAX;
    _q.setFromUnitVectors(_s.set(0, 0, 1), n);
    const spin = new THREE.Quaternion().setFromAxisAngle(n, rand(0, Math.PI * 2));
    _q.premultiply(spin);
    _s.set(size * rand(0.8, 1.25), size * rand(0.8, 1.25), 1);
    _v.copy(point).addScaledVector(n, 0.03);
    _m.compose(_v, _q, _s);
    this.impacts.setMatrixAt(idx, _m);
    this.impacts.instanceMatrix.needsUpdate = true;
  }

  // ---------------------------------------------------------------- GIBS
  gib(pos: THREE.Vector3, dir: THREE.Vector3, count = 4, power = 6): void {
    count = Math.max(1, Math.round(count * this.qScale()));
    for (let i = 0; i < count; i++) {
      const idx = this.gibCursor;
      this.gibCursor = (this.gibCursor + 1) % GIB_MAX;
      const p = this.gibs[idx]!;
      p.life = 999;
      p.maxLife = 999;
      p.vx = dir.x * power * rand(0.2, 1) + rand(-2.5, 2.5);
      p.vy = rand(1.5, 5.5);
      p.vz = dir.z * power * rand(0.2, 1) + rand(-2.5, 2.5);
      this.gibPos[idx]!.set(pos.x, pos.y, pos.z);
      this.gibRot[idx]!.set(rand(0, 3), rand(0, 3), rand(0, 3));
      this.gibScale[idx] = rand(0.6, 1.6);
    }
  }

  decal(point: THREE.Vector3, normal: THREE.Vector3, size = 1): void {
    const idx = this.decalCursor;
    this.decalCursor = (this.decalCursor + 1) % DECAL_MAX;
    this.decalCount = Math.min(DECAL_MAX, this.decalCount + 1);
    _q.setFromUnitVectors(_v.set(0, 0, 1), _v2.copy(normal).normalize());
    const spin = new THREE.Quaternion().setFromAxisAngle(normal, rand(0, Math.PI * 2));
    _q.premultiply(spin);
    _s.set(size * rand(0.7, 1.3), size * rand(0.7, 1.3), 1);
    _v.copy(point).addScaledVector(normal, 0.02);
    _m.compose(_v, _q, _s);
    this.decals.setMatrixAt(idx, _m);
    this.decals.instanceMatrix.needsUpdate = true;
  }

  bloodPool(pos: THREE.Vector3, size = 2.4): void {
    const mesh = this.pools[this.poolCursor];
    this.poolCursor = (this.poolCursor + 1) % POOL_MAX;
    if (!mesh) return;
    mesh.position.set(pos.x, pos.y + 0.015, pos.z);
    mesh.scale.set(size * 0.5, size * 0.5, 1);
    mesh.rotation.z = rand(0, Math.PI * 2);
    mesh.visible = true;
  }

  // ------------------------------------------------------------ TRACERS
  /** Traçante (life 0,06 s par défaut). Couleur, durée et épaisseur optionnelles (tirs de la Baliste, rayons). */
  tracer(from: THREE.Vector3, to: THREE.Vector3, color?: number, life = 0.085, thickness = 0.03): void {
    const idx = this.tracerCursor;
    this.tracerCursor = (this.tracerCursor + 1) % TRACER_MAX;
    this.tracerLife[idx] = life;
    this.tracerMax[idx] = life;
    this.tracerData[idx]!.a.copy(from);
    this.tracerData[idx]!.b.copy(to);
    const scale = from.distanceTo(to);
    _v.copy(from).add(to).multiplyScalar(0.5);
    _v2.subVectors(to, from).normalize();
    _q.setFromUnitVectors(_s.set(1, 0, 0), _v2);
    _m.compose(_v, _q, new THREE.Vector3(scale, thickness, thickness));
    this.tracers.setMatrixAt(idx, _m);
    if (color !== undefined) {
      this.tracers.setColorAt(idx, _c.setHex(color));
      if (this.tracers.instanceColor) this.tracers.instanceColor.needsUpdate = true;
    }
    this.tracers.instanceMatrix.needsUpdate = true;
  }

  flash(pos: THREE.Vector3, size = 0.6, color?: number): void {
    const idx = this.flashCursor;
    this.flashCursor = (this.flashCursor + 1) % FLASH_MAX;
    this.flashLife[idx] = FLASH_LIFE;
    this.flashPos[idx]!.copy(pos);
    this.flashSize[idx] = size;
    // v1.36 : éclat coloré par instance (bouche d'arme, impact, explosion).
    this.flashes.setColorAt(idx, _c.setHex(color ?? 0xffe2b0));
    if (this.flashes.instanceColor) this.flashes.instanceColor.needsUpdate = true;
    // Grosse flamme (explosion, frappe sismique) : elle projette aussi une lumière dynamique.
    if (size >= 2.4) this.light(pos, color ?? 0xff9a4a, 60 + size * 14, 0.42, 10 + size * 2.4);
  }

  // ------------------------------------------------- LUMIÈRES DYNAMIQUES
  /** Éclat de lumière court (explosion, frappe, tir lourd). Coupé en qualité « bas ». */
  light(pos: THREE.Vector3, color: number, intensity: number, duration = 0.35, distance = 18): void {
    if (this.effective() === 'low' || this.lights.length === 0) return;
    const idx = this.lightCursor;
    this.lightCursor = (this.lightCursor + 1) % this.lights.length;
    const l = this.lights[idx]!;
    l.position.copy(pos);
    l.color.setHex(color);
    l.distance = distance;
    l.intensity = intensity;
    this.lightLife[idx] = duration;
    this.lightMax[idx] = duration;
    this.lightBase[idx] = intensity;
  }

  // ---------------------------------------------------------------- FUMÉE
  /** Volutes de fumée (explosions, impacts, tirs). `color` hex optionnel, sinon gris sombre. */
  smoke(pos: THREE.Vector3, count = 4, power = 1, color = 0x3a3632): void {
    count = Math.max(1, Math.round(count * this.qScale()));
    _c.setHex(color);
    for (let i = 0; i < count; i++) {
      const idx = this.smokeCursor;
      this.smokeCursor = (this.smokeCursor + 1) % SMOKE_MAX;
      this.smokePos[idx * 3] = pos.x + rand(-0.3, 0.3);
      this.smokePos[idx * 3 + 1] = pos.y + rand(-0.2, 0.3);
      this.smokePos[idx * 3 + 2] = pos.z + rand(-0.3, 0.3);
      this.smokeVel[idx * 3] = rand(-1.1, 1.1) * power;
      this.smokeVel[idx * 3 + 1] = rand(0.5, 1.9) * power;
      this.smokeVel[idx * 3 + 2] = rand(-1.1, 1.1) * power;
      this.smokeLife[idx] = rand(0.9, 1.9);
      this.smokeMax[idx] = this.smokeLife[idx]!;
      const shade = rand(0.7, 1.15);
      this.smokeCol[idx * 3] = _c.r * shade;
      this.smokeCol[idx * 3 + 1] = _c.g * shade;
      this.smokeCol[idx * 3 + 2] = _c.b * shade;
    }
    (this.smokeGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (this.smokeGeo.attributes.color as THREE.BufferAttribute).needsUpdate = true;
  }

  // -------------------------------------------------------------- DOUILLES
  /** Éjecte une douille de laiton depuis la bouche de l'arme (droite + haut, rebond au sol). */
  casing(pos: THREE.Vector3, dir: THREE.Vector3, up = 1): void {
    const idx = this.casingCursor;
    this.casingCursor = (this.casingCursor + 1) % CASING_MAX;
    // Vecteur droit de l'arme : dir × y.
    _v.set(-dir.z, 0, dir.x).normalize();
    this.casingPos[idx]!.set(pos.x - dir.x * 0.25, pos.y - 0.08, pos.z - dir.z * 0.25);
    this.casingVel[idx]!.set(
      _v.x * rand(1.6, 3.2) + dir.x * rand(-0.4, 0.4),
      rand(1.6, 3.0) * up,
      _v.z * rand(1.6, 3.2) + dir.z * rand(-0.4, 0.4),
    );
    this.casingRot[idx]!.set(rand(0, 3), rand(0, 3), rand(0, 3));
    this.casingSpin[idx]!.set(rand(-18, 18), rand(-18, 18), rand(-18, 18));
    this.casingLife[idx] = 5;
  }

  // -------------------------------------------------------------- BRÛLURES
  /** Marque de brûlure sombre au sol (explosions, frappes sismiques). */
  scorch(point: THREE.Vector3, normal: THREE.Vector3, size = 2): void {
    const idx = this.scorchCursor;
    this.scorchCursor = (this.scorchCursor + 1) % SCORCH_MAX;
    _q.setFromUnitVectors(_v.set(0, 0, 1), _v2.copy(normal).normalize());
    const spin = new THREE.Quaternion().setFromAxisAngle(normal, rand(0, Math.PI * 2));
    _q.premultiply(spin);
    _s.set(size * rand(0.8, 1.2), size * rand(0.8, 1.2), 1);
    _v.copy(point).addScaledVector(normal, 0.025);
    _m.compose(_v, _q, _s);
    this.scorches.setMatrixAt(idx, _m);
    this.scorches.instanceMatrix.needsUpdate = true;
  }

  explosion(pos: THREE.Vector3, radius = 4): void {
    const idx = this.explosionCursor;
    this.explosionCursor = (this.explosionCursor + 1) % this.explosions.length;
    const mesh = this.explosions[idx];
    if (!mesh) return;
    const size = Math.max(0.5, radius * 0.25);
    mesh.position.copy(pos);
    mesh.scale.setScalar(size * 0.5);
    mesh.visible = true;
    this.explosionLife[idx] = 0.36;
    this.explosionMax[idx] = 0.36;
    this.explosionSize[idx] = size;
    // v1.36 : cœur blanc-chaud, gerbe d'étincelles et éclat plus généreux, lumière plus large.
    const ci = this.coreCursor;
    this.coreCursor = (this.coreCursor + 1) % this.coreMesh.length;
    const core = this.coreMesh[ci];
    if (core) {
      core.position.copy(pos);
      core.scale.setScalar(size * 0.3);
      core.visible = true;
      this.coreLife[ci] = 0.2;
      this.coreMax[ci] = 0.2;
      this.coreSize[ci] = size;
    }
    this.ring(pos, radius);
    this.sparks(pos, _v.set(0, 1, 0), Math.round(20 + radius));
    this.flash(pos, Math.min(1.8, radius * 0.65), 0xffb060);
    const groundY = Math.max(pos.y - 1.6, this.world.groundAt(pos.x, pos.y + 0.5, pos.z));
    this.bloodPool(_v.set(pos.x, groundY, pos.z), radius * 1.2);
    // v1.16 : lumière d'explosion, volutes de fumée, brûlure au sol.
    this.light(pos, 0xff7a30, 55 + radius * 12, 0.46, 13 + radius * 2.4);
    this.smoke(pos, 4 + Math.round(radius * 1.1), 1.2, 0x4a4038);
    if (pos.y - groundY < 2.2) this.scorch(_v.set(pos.x, groundY, pos.z), _v2.set(0, 1, 0), radius * 0.95);
  }

  ring(pos: THREE.Vector3, radius = 4): void {
    const mesh = this.rings[this.ringCursor];
    const idx = this.ringCursor;
    this.ringCursor = (this.ringCursor + 1) % this.rings.length;
    if (!mesh) return;
    mesh.position.set(pos.x, Math.max(pos.y - 1.2, this.world.groundAt(pos.x, pos.y + 0.4, pos.z)) + 0.06, pos.z);
    mesh.scale.setScalar(0.4);
    mesh.visible = true;
    this.ringLife[idx] = 0.38;
    this.ringSize[idx] = radius;
  }

  steam(pos: THREE.Vector3, count = 3): void {
    count = Math.max(1, Math.round(count * this.qScale()));
    for (let i = 0; i < count; i++) {
      const idx = this.steamCursor;
      this.steamCursor = (this.steamCursor + 1) % STEAM_MAX;
      this.steamPos[idx * 3] = pos.x + rand(-0.4, 0.4);
      this.steamPos[idx * 3 + 1] = pos.y + rand(-0.2, 0.2);
      this.steamPos[idx * 3 + 2] = pos.z + rand(-0.4, 0.4);
      this.steamLife[idx] = rand(0.8, 2.2);
    }
    (this.steamGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  }

  clear(): void {
    for (let i = 0; i < BLOOD_MAX; i++) {
      this.bloodData[i]!.life = 0;
      this.bloodPos[i * 3 + 1] = -9999;
    }
    this.bloodGeo.attributes.position!.needsUpdate = true;
    for (let i = 0; i < GIB_MAX; i++) {
      this.gibScale[i] = 0;
      _m.makeScale(0, 0, 0);
      this.gibMesh.setMatrixAt(i, _m);
    }
    this.gibMesh.instanceMatrix.needsUpdate = true;
    _m.makeScale(0, 0, 0);
    for (let i = 0; i < DECAL_MAX; i++) this.decals.setMatrixAt(i, _m);
    this.decals.instanceMatrix.needsUpdate = true;
    this.decalCount = 0;
    for (const mesh of this.pools) mesh.visible = false;
    for (const mesh of this.explosions) mesh.visible = false;
    for (const mesh of this.coreMesh) mesh.visible = false;
    for (let i = 0; i < this.coreLife.length; i++) this.coreLife[i] = 0;
    for (const mesh of this.rings) mesh.visible = false;
    for (let i = 0; i < STEAM_MAX; i++) {
      this.steamLife[i] = 0;
      this.steamPos[i * 3 + 1] = -9999;
    }
    (this.steamGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    for (let i = 0; i < TRACER_MAX; i++) {
      this.tracerLife[i] = 0;
      _m.makeScale(0, 0, 0);
      this.tracers.setMatrixAt(i, _m);
    }
    this.tracers.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < SMOKE_MAX; i++) {
      this.smokeLife[i] = 0;
      this.smokePos[i * 3 + 1] = -9999;
    }
    (this.smokeGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    for (let i = 0; i < CASING_MAX; i++) {
      this.casingLife[i] = 0;
      _m.makeScale(0, 0, 0);
      this.casings.setMatrixAt(i, _m);
    }
    this.casings.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < SCORCH_MAX; i++) {
      _m.makeScale(0, 0, 0);
      this.scorches.setMatrixAt(i, _m);
    }
    this.scorches.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < IMPACT_MAX; i++) {
      _m.makeScale(0, 0, 0);
      this.impacts.setMatrixAt(i, _m);
    }
    this.impacts.instanceMatrix.needsUpdate = true;
    this.impacts.count = 0;
    for (let i = 0; i < this.lights.length; i++) {
      this.lightLife[i] = 0;
      this.lights[i]!.intensity = 0;
    }
  }

  // -------------------------------------------------------------- UPDATE
  update(dt: number): void {
    // Sang (v1.56 : le tampon GPU n'est transmis que si une goutte a bougé)
    let bloodDirty = false;
    for (let i = 0; i < BLOOD_MAX; i++) {
      const p = this.bloodData[i]!;
      if (p.life <= 0) continue;
      bloodDirty = true;
      p.life -= dt;
      p.vy -= p.gravity * dt;
      let x = this.bloodPos[i * 3]! + p.vx * dt;
      let y = this.bloodPos[i * 3 + 1]! + p.vy * dt;
      let z = this.bloodPos[i * 3 + 2]! + p.vz * dt;
      if (y < 0.02 && p.vy < 0) {
        const ground = this.world.groundAt(x, y + 0.4, z);
        if (y <= ground + 0.03) {
          y = ground + 0.02;
          p.vy = 0;
          p.vx *= 0.5;
          p.vz *= 0.5;
          if (p.life > 0.25) p.life = 0.25;
        }
      }
      this.bloodPos[i * 3] = x;
      this.bloodPos[i * 3 + 1] = y;
      this.bloodPos[i * 3 + 2] = z;
      if (p.life <= 0) {
        this.bloodPos[i * 3 + 1] = -9999;
      }
    }
    if (bloodDirty) this.bloodGeo.attributes.position!.needsUpdate = true;

    // Étincelles
    if (this.sparkPoints && this.sparkPos && this.sparkVel && this.sparkLife) {
      const geo = this.sparkPoints.geometry;
      let sparkDirty = false;
      for (let i = 0; i < SPARK_MAX; i++) {
        if (this.sparkLife[i]! <= 0) continue;
        sparkDirty = true;
        this.sparkLife[i]! -= dt;
        this.sparkVel[i * 3 + 1]! -= 30 * dt;
        this.sparkPos[i * 3]! += this.sparkVel[i * 3]! * dt;
        this.sparkPos[i * 3 + 1]! += this.sparkVel[i * 3 + 1]! * dt;
        this.sparkPos[i * 3 + 2]! += this.sparkVel[i * 3 + 2]! * dt;
        if (this.sparkLife[i]! <= 0) this.sparkPos[i * 3 + 1] = -9999;
      }
      if (sparkDirty) (geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }

    // Gibs
    let gibDirty = false;
    for (let i = 0; i < GIB_MAX; i++) {
      if (this.gibScale[i]! <= 0) continue;
      const p = this.gibs[i]!;
      const pos = this.gibPos[i]!;
      p.vy -= p.gravity * dt;
      pos.x += p.vx * dt;
      pos.y += p.vy * dt;
      pos.z += p.vz * dt;
      const ground = this.world.groundAt(pos.x, pos.y + 0.3, pos.z);
      if (pos.y <= ground + 0.06) {
        pos.y = ground + 0.06;
        if (Math.abs(p.vy) > 1.2) {
          p.vy *= -0.34;
          p.vx *= 0.62;
          p.vz *= 0.62;
          this.gibRot[i]!.x += p.vx * dt * 8;
        } else {
          p.vy = 0;
          p.vx *= 0.8;
          p.vz *= 0.8;
        }
      }
      this.gibRot[i]!.x += p.vx * dt * 3;
      this.gibRot[i]!.z += p.vz * dt * 3;
      _q.setFromEuler(this.gibRot[i]!);
      _s.setScalar(this.gibScale[i]!);
      _m.compose(pos, _q, _s);
      this.gibMesh.setMatrixAt(i, _m);
      gibDirty = true;
    }
    if (gibDirty) this.gibMesh.instanceMatrix.needsUpdate = true;

    // Traçantes (l'épaisseur s'amincit avec la durée de vie)
    let tracerDirty = false;
    for (let i = 0; i < TRACER_MAX; i++) {
      if (this.tracerLife[i]! <= 0) continue;
      this.tracerLife[i]! -= dt;
      if (this.tracerLife[i]! <= 0) {
        _m.makeScale(0, 0, 0);
        this.tracers.setMatrixAt(i, _m);
        tracerDirty = true;
      } else {
        const d = this.tracerData[i]!;
        const k = clamp(this.tracerLife[i]! / this.tracerMax[i]!, 0, 1);
        const thick = 0.03 + (this.tracerMax[i]! > 0.15 ? 0.06 : 0.035) * k;
        _v.copy(d.a).add(d.b).multiplyScalar(0.5);
        _v2.subVectors(d.b, d.a).normalize();
        _q.setFromUnitVectors(_s.set(1, 0, 0), _v2);
        _m.compose(_v, _q, _s.set(d.a.distanceTo(d.b), thick, thick));
        this.tracers.setMatrixAt(i, _m);
        tracerDirty = true;
      }
    }
    if (tracerDirty) this.tracers.instanceMatrix.needsUpdate = true;

    // Flash de bouche
    let flashDirty = false;
    for (let i = 0; i < FLASH_MAX; i++) {
      if (this.flashLife[i]! <= 0) continue;
      this.flashLife[i]! -= dt;
      const t = clamp(this.flashLife[i]! / FLASH_LIFE, 0, 1);
      _s.setScalar(this.flashSize[i]! * (0.35 + 0.65 * Math.pow(t, 0.6)));
      _m.compose(this.flashPos[i]!, _q.identity(), _s);
      this.flashes.setMatrixAt(i, _m);
      flashDirty = true;
      if (this.flashLife[i]! <= 0) {
        _m.makeScale(0, 0, 0);
        this.flashes.setMatrixAt(i, _m);
      }
    }
    if (flashDirty) this.flashes.instanceMatrix.needsUpdate = true;

    // Ondes de choc
    for (let i = 0; i < this.rings.length; i++) {
      if (this.ringLife[i]! <= 0) continue;
      this.ringLife[i]! -= dt;
      const mesh = this.rings[i]!;
      const t = 1 - clamp(this.ringLife[i]! / 0.38, 0, 1);
      mesh.scale.setScalar(0.4 + t * this.ringSize[i]!);
      (mesh.material as THREE.MeshBasicMaterial).opacity = (1 - t) * 0.95;
      if (this.ringLife[i]! <= 0) mesh.visible = false;
    }

    // Explosions
    for (let i = 0; i < this.explosions.length; i++) {
      if (this.explosionLife[i]! <= 0) continue;
      this.explosionLife[i]! -= dt;
      const mesh = this.explosions[i]!;
      const t = 1 - clamp(this.explosionLife[i]! / this.explosionMax[i]!, 0, 1);
      const size = this.explosionSize[i] ?? 1;
      mesh.scale.setScalar(size * (0.5 + t * 2.8));
      (mesh.material as THREE.MeshBasicMaterial).opacity = (1 - t) * 0.62;
      if (this.explosionLife[i]! <= 0) mesh.visible = false;
    }
    // Cœurs d'explosion (v1.36)
    for (let i = 0; i < this.coreMesh.length; i++) {
      if (this.coreLife[i]! <= 0) continue;
      this.coreLife[i]! -= dt;
      const cm = this.coreMesh[i]!;
      const t = 1 - clamp(this.coreLife[i]! / this.coreMax[i]!, 0, 1);
      cm.scale.setScalar((this.coreSize[i] ?? 1) * (0.25 + t * 1.15));
      (cm.material as THREE.MeshBasicMaterial).opacity = (1 - t) * 0.8;
      if (this.coreLife[i]! <= 0) cm.visible = false;
    }

    // Vapeur (v1.56 : tampon transmis seulement si une volute a bougé)
    let steamDirty = false;
    for (let i = 0; i < STEAM_MAX; i++) {
      if (this.steamLife[i]! <= 0) continue;
      steamDirty = true;
      this.steamLife[i]! -= dt;
      this.steamPos[i * 3 + 1]! += dt * 0.55;
      this.steamPos[i * 3]! += Math.sin(this.steamLife[i]! * 2 + i) * dt * 0.12;
      if (this.steamLife[i]! <= 0) this.steamPos[i * 3 + 1] = -9999;
    }
    if (steamDirty) (this.steamGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;

    // Fumée : monte, ralentit et s'estompe (assombrie vers la fin de vie).
    let smokeDirty = false;
    for (let i = 0; i < SMOKE_MAX; i++) {
      if (this.smokeLife[i]! <= 0) continue;
      smokeDirty = true;
      this.smokeLife[i]! -= dt;
      if (this.smokeLife[i]! <= 0) {
        this.smokePos[i * 3 + 1] = -9999;
        this.smokeLife[i] = 0;
        continue;
      }
      const drag = Math.max(0, 1 - dt * 1.6);
      this.smokeVel[i * 3]! *= drag;
      this.smokeVel[i * 3 + 1]! *= drag;
      this.smokeVel[i * 3 + 2]! *= drag;
      this.smokePos[i * 3]! += this.smokeVel[i * 3]! * dt;
      this.smokePos[i * 3 + 1]! += this.smokeVel[i * 3 + 1]! * dt;
      this.smokePos[i * 3 + 2]! += this.smokeVel[i * 3 + 2]! * dt;
    }
    if (smokeDirty) {
      (this.smokeGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }
    if (this.smokeMat.opacity < 0.34) {
      // (la couleur par particule est fixée à la naissance ; l'opacité globale reste constante)
      this.smokeMat.opacity = 0.34;
    }

    // Douilles : gravité, rebond au sol, roulement puis disparition.
    let casingDirty = false;
    for (let i = 0; i < CASING_MAX; i++) {
      if (this.casingLife[i]! <= 0) continue;
      casingDirty = true;
      this.casingLife[i]! -= dt;
      const pos = this.casingPos[i]!;
      const vel = this.casingVel[i]!;
      if (this.casingLife[i]! <= 0) {
        _m.makeScale(0, 0, 0);
        this.casings.setMatrixAt(i, _m);
        continue;
      }
      vel.y -= 19 * dt;
      pos.x += vel.x * dt;
      pos.y += vel.y * dt;
      pos.z += vel.z * dt;
      const ground = this.world.groundAt(pos.x, pos.y + 0.2, pos.z);
      if (pos.y <= ground + 0.03) {
        pos.y = ground + 0.03;
        if (Math.abs(vel.y) > 0.7) {
          vel.y *= -0.36;
          vel.x *= 0.55;
          vel.z *= 0.55;
          this.casingSpin[i]!.multiplyScalar(0.6);
        } else {
          vel.set(0, 0, 0);
          this.casingSpin[i]!.set(0, 0, 0);
        }
      }
      const rot = this.casingRot[i]!;
      const spin = this.casingSpin[i]!;
      rot.x += spin.x * dt;
      rot.y += spin.y * dt;
      rot.z += spin.z * dt;
      if (vel.lengthSq() < 0.01 && this.casingLife[i]! > 1.4) this.casingLife[i] = 1.4;
      _q.setFromEuler(rot);
      _s.setScalar(1);
      _m.compose(pos, _q, _s);
      this.casings.setMatrixAt(i, _m);
    }
    if (casingDirty) this.casings.instanceMatrix.needsUpdate = true;

    // Lumières dynamiques : décroissance rapide, éteintes à 0.
    for (let i = 0; i < this.lights.length; i++) {
      if (this.lightLife[i]! <= 0) continue;
      this.lightLife[i]! -= dt;
      const l = this.lights[i]!;
      if (this.lightLife[i]! <= 0) {
        l.intensity = 0;
        l.position.y = -999;
      } else {
        const k = this.lightLife[i]! / this.lightMax[i]!;
        l.intensity = this.lightBase[i]! * k * k;
      }
    }
  }

  dispose(): void {
    this.scene.remove(this.bloodPoints, this.gibMesh, this.decals, this.tracers, this.flashes, this.steamPoints);
    this.scene.remove(this.smokePoints, this.casings, this.scorches, this.impacts);
    for (const l of this.lights) this.scene.remove(l);
    this.smokeGeo.dispose();
    this.smokeMat.dispose();
    this.casings.geometry.dispose();
    (this.casings.material as THREE.Material).dispose();
    this.casings.dispose();
    this.scorches.geometry.dispose();
    (this.scorches.material as THREE.Material).dispose();
    this.scorches.dispose();
    this.impacts.geometry.dispose();
    (this.impacts.material as THREE.Material).dispose();
    this.impacts.dispose();
    if (this.sparkPoints) this.scene.remove(this.sparkPoints);
    for (const m of this.rings) this.scene.remove(m);
    for (const m of this.explosions) this.scene.remove(m);
    for (const m of this.coreMesh) this.scene.remove(m);
    for (const m of this.pools) this.scene.remove(m);
    this.bloodGeo.dispose();
    (this.bloodPoints.material as THREE.Material).dispose();
    this.gibMesh.geometry.dispose();
    (this.gibMesh.material as THREE.Material).dispose();
    this.decals.geometry.dispose();
    (this.decals.material as THREE.Material).dispose();
    this.tracers.geometry.dispose();
    (this.tracers.material as THREE.Material).dispose();
    this.flashes.geometry.dispose();
    (this.flashes.material as THREE.Material).dispose();
    this.steamGeo.dispose();
    (this.steamPoints.material as THREE.Material).dispose();
    if (this.sparkPoints) {
      this.sparkPoints.geometry.dispose();
      (this.sparkPoints.material as THREE.Material).dispose();
    }
    for (const m of this.rings) {
      (m.material as THREE.Material).dispose();
    }
    for (const m of this.explosions) {
      (m.material as THREE.Material).dispose();
    }
    for (const m of this.coreMesh) {
      (m.material as THREE.Material).dispose();
    }
    for (const m of this.pools) {
      (m.material as THREE.Material).dispose();
    }
  }
}

export { randInt };
