// Effets visuels : sang, gibs, décalques, traçantes, explosions, vapeur, ondes de choc.
// Tous les systèmes sont des pools à capacité fixe : zéro allocation pendant l'action.

import * as THREE from 'three';
import type { TextureSet } from '../engine/textures';
import type { World } from '../engine/physics';
import { clamp, rand, randInt } from '../engine/mathx';

const BLOOD_MAX = 1400;
const SPARK_MAX = 400;
const GIB_MAX = 256;
const DECAL_MAX = 128;
const TRACER_MAX = 32;
const FLASH_MAX = 16;
const RING_MAX = 8;
const POOL_MAX = 24;
const STEAM_MAX = 220;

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
  private explosionCursor = 0;

  private pools: THREE.Mesh[] = [];
  private poolCursor = 0;

  private steamGeo: THREE.BufferGeometry;
  private steamPos: Float32Array;
  private steamLife: Float32Array;
  private steamCursor = 0;
  private steamPoints: THREE.Points;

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
      color: 0xffe9c9,
      transparent: true,
      opacity: 0.75,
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
      this.tracerData.push({ a: new THREE.Vector3(), b: new THREE.Vector3() });
    }

    // --- Flash de bouche
    const flashGeo = new THREE.PlaneGeometry(1, 1);
    const flashMat = new THREE.MeshBasicMaterial({
      map: tex.glow,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      color: 0xffd9a0,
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
    }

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
  }

  private buildSparks(scene: THREE.Scene): void {
    this.sparkPos = new Float32Array(SPARK_MAX * 3);
    this.sparkVel = new Float32Array(SPARK_MAX * 3);
    this.sparkLife = new Float32Array(SPARK_MAX);
    for (let i = 0; i < SPARK_MAX; i++) this.sparkPos[i * 3 + 1] = -9999;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.sparkPos, 3).setUsage(THREE.DynamicDrawUsage));
    const mat = new THREE.PointsMaterial({
      size: 0.09,
      map: this.tex.splat,
      color: 0xffb060,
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
    if (!this.sparkPoints || !this.sparkPos || !this.sparkVel || !this.sparkLife) return;
    for (let i = 0; i < count; i++) {
      const idx = this.sparkCursor;
      this.sparkCursor = (this.sparkCursor + 1) % SPARK_MAX;
      this.sparkPos[idx * 3] = pos.x;
      this.sparkPos[idx * 3 + 1] = pos.y;
      this.sparkPos[idx * 3 + 2] = pos.z;
      this.sparkVel[idx * 3] = dir.x * rand(1, 6) + rand(-3, 3);
      this.sparkVel[idx * 3 + 1] = dir.y * rand(1, 6) + rand(0, 4);
      this.sparkVel[idx * 3 + 2] = dir.z * rand(1, 6) + rand(-3, 3);
      this.sparkLife[idx] = rand(0.15, 0.5);
    }
    if (color !== undefined) {
      (this.sparkPoints.material as THREE.PointsMaterial).color.setHex(color);
    }
    (this.sparkPoints.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  }

  // ---------------------------------------------------------------- GIBS
  gib(pos: THREE.Vector3, dir: THREE.Vector3, count = 4, power = 6): void {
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
  tracer(from: THREE.Vector3, to: THREE.Vector3): void {
    const idx = this.tracerCursor;
    this.tracerCursor = (this.tracerCursor + 1) % TRACER_MAX;
    this.tracerLife[idx] = 0.06;
    this.tracerData[idx]!.a.copy(from);
    this.tracerData[idx]!.b.copy(to);
    const scale = from.distanceTo(to);
    _v.copy(from).add(to).multiplyScalar(0.5);
    _v2.subVectors(to, from).normalize();
    _q.setFromUnitVectors(_s.set(1, 0, 0), _v2);
    _m.compose(_v, _q, new THREE.Vector3(scale, 0.022, 0.022));
    this.tracers.setMatrixAt(idx, _m);
    this.tracers.instanceMatrix.needsUpdate = true;
  }

  flash(pos: THREE.Vector3, size = 0.6): void {
    const idx = this.flashCursor;
    this.flashCursor = (this.flashCursor + 1) % FLASH_MAX;
    this.flashLife[idx] = 0.05;
    this.flashPos[idx]!.copy(pos);
    this.flashSize[idx] = size;
  }

  explosion(pos: THREE.Vector3, radius = 4): void {
    const mesh = this.explosions[this.explosionCursor];
    const idx = this.explosionCursor;
    this.explosionCursor = (this.explosionCursor + 1) % this.explosions.length;
    if (!mesh) return;
    mesh.position.copy(pos);
    mesh.scale.setScalar(radius * 0.25);
    mesh.visible = true;
    this.explosionLife[idx] = 0.34;
    this.explosionMax[idx] = 0.34;
    this.ring(pos, radius);
    this.sparks(pos, _v.set(0, 1, 0), 14);
    this.bloodPool(_v.set(pos.x, Math.max(pos.y - 1.6, this.world.groundAt(pos.x, pos.y + 0.5, pos.z)), pos.z), radius * 1.2);
  }

  ring(pos: THREE.Vector3, radius = 4): void {
    const mesh = this.rings[this.ringCursor];
    const idx = this.ringCursor;
    this.ringCursor = (this.ringCursor + 1) % this.rings.length;
    if (!mesh) return;
    mesh.position.set(pos.x, Math.max(pos.y - 1.2, this.world.groundAt(pos.x, pos.y + 0.4, pos.z)) + 0.06, pos.z);
    mesh.scale.setScalar(0.4);
    mesh.visible = true;
    this.ringLife[idx] = 0.32;
    this.ringSize[idx] = radius;
  }

  steam(pos: THREE.Vector3, count = 3): void {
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
    for (const mesh of this.rings) mesh.visible = false;
    for (let i = 0; i < STEAM_MAX; i++) {
      this.steamLife[i] = 0;
      this.steamPos[i * 3 + 1] = -9999;
    }
    (this.steamGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  }

  // -------------------------------------------------------------- UPDATE
  update(dt: number): void {
    // Sang
    for (let i = 0; i < BLOOD_MAX; i++) {
      const p = this.bloodData[i]!;
      if (p.life <= 0) continue;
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
    this.bloodGeo.attributes.position!.needsUpdate = true;

    // Étincelles
    if (this.sparkPoints && this.sparkPos && this.sparkVel && this.sparkLife) {
      const geo = this.sparkPoints.geometry;
      for (let i = 0; i < SPARK_MAX; i++) {
        if (this.sparkLife[i]! <= 0) continue;
        this.sparkLife[i]! -= dt;
        this.sparkVel[i * 3 + 1]! -= 30 * dt;
        this.sparkPos[i * 3]! += this.sparkVel[i * 3]! * dt;
        this.sparkPos[i * 3 + 1]! += this.sparkVel[i * 3 + 1]! * dt;
        this.sparkPos[i * 3 + 2]! += this.sparkVel[i * 3 + 2]! * dt;
        if (this.sparkLife[i]! <= 0) this.sparkPos[i * 3 + 1] = -9999;
      }
      (geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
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

    // Traçantes
    let tracerDirty = false;
    for (let i = 0; i < TRACER_MAX; i++) {
      if (this.tracerLife[i]! <= 0) continue;
      this.tracerLife[i]! -= dt;
      if (this.tracerLife[i]! <= 0) {
        _m.makeScale(0, 0, 0);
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
      const t = clamp(this.flashLife[i]! / 0.05, 0, 1);
      _s.setScalar(this.flashSize[i]! * t);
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
      const t = 1 - clamp(this.ringLife[i]! / 0.32, 0, 1);
      mesh.scale.setScalar(0.4 + t * this.ringSize[i]!);
      (mesh.material as THREE.MeshBasicMaterial).opacity = (1 - t) * 0.8;
      if (this.ringLife[i]! <= 0) mesh.visible = false;
    }

    // Explosions
    for (let i = 0; i < this.explosions.length; i++) {
      if (this.explosionLife[i]! <= 0) continue;
      this.explosionLife[i]! -= dt;
      const mesh = this.explosions[i]!;
      const t = 1 - clamp(this.explosionLife[i]! / this.explosionMax[i]!, 0, 1);
      mesh.scale.setScalar(0.4 + t * 2.6);
      (mesh.material as THREE.MeshBasicMaterial).opacity = (1 - t) * 0.75;
      if (this.explosionLife[i]! <= 0) mesh.visible = false;
    }

    // Vapeur
    for (let i = 0; i < STEAM_MAX; i++) {
      if (this.steamLife[i]! <= 0) continue;
      this.steamLife[i]! -= dt;
      this.steamPos[i * 3 + 1]! += dt * 0.55;
      this.steamPos[i * 3]! += Math.sin(this.steamLife[i]! * 2 + i) * dt * 0.12;
      if (this.steamLife[i]! <= 0) this.steamPos[i * 3 + 1] = -9999;
    }
    (this.steamGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  }

  dispose(): void {
    this.scene.remove(this.bloodPoints, this.gibMesh, this.decals, this.tracers, this.flashes, this.steamPoints);
    if (this.sparkPoints) this.scene.remove(this.sparkPoints);
    for (const m of this.rings) this.scene.remove(m);
    for (const m of this.explosions) this.scene.remove(m);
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
    for (const m of this.pools) {
      (m.material as THREE.Material).dispose();
    }
  }
}

export { randInt };
