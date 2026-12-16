// Ennemis : neuf types + le boss final. IA lisible, télégraphes francs,
// faiblesses (tête ×2), fenêtres de parry, gibs et cadavres persistants.
// Les corps sont des sprites pixel-art originaux ; les cadavres restent instanciés.

import * as THREE from 'three';
import type { World } from '../engine/physics';
import type { Fx } from '../fx/fx';
import type { AudioEngine } from '../engine/audio';
import type { Player } from '../player/player';
import type { EnemyLike, HitInfo } from '../types';
import { clamp, damp, rand, randInt } from '../engine/mathx';
import { clearEnemySpriteTextures, makeEnemySpriteTexture } from '../engine/enemySprites';

export type EnemyType =
  | 'filth'
  | 'stray'
  | 'schism'
  | 'streetcleaner'
  | 'malicious'
  | 'cerberus'
  | 'soldier'
  | 'drone'
  | 'sentry'
  | 'boss';

interface EnemyCfg {
  hp: number;
  speed: number;
  radius: number;
  height: number;
  headY: number;
  headR: number;
  name: string;
  color: number;
  corpseColor: number;
  heal: number;
  points: number;
  ranged: number;
}

const CFG: Record<EnemyType, EnemyCfg> = {
  filth: {
    hp: 5,
    speed: 8.2,
    radius: 0.48,
    height: 1.55,
    headY: 1.22,
    headR: 0.3,
    name: 'FILTH',
    color: 0xb45a44,
    corpseColor: 0x7d3226,
    heal: 10,
    points: 100,
    ranged: 0,
  },
  stray: {
    hp: 5,
    speed: 4.4,
    radius: 0.44,
    height: 1.95,
    headY: 1.72,
    headR: 0.28,
    name: 'STRAY',
    color: 0x9aa0aa,
    corpseColor: 0x5c6068,
    heal: 12,
    points: 150,
    ranged: 22,
  },
  schism: {
    hp: 10,
    speed: 5.6,
    radius: 0.52,
    height: 1.9,
    headY: 1.68,
    headR: 0.32,
    name: 'SCHISM',
    color: 0xa46a50,
    corpseColor: 0x6c3c2c,
    heal: 14,
    points: 200,
    ranged: 26,
  },
  streetcleaner: {
    hp: 14,
    speed: 6.4,
    radius: 0.62,
    height: 1.85,
    headY: 1.6,
    headR: 0.34,
    name: 'STREETCLEANER',
    color: 0x748a70,
    corpseColor: 0x46523c,
    heal: 16,
    points: 250,
    ranged: 7,
  },
  malicious: {
    hp: 24,
    speed: 4.2,
    radius: 0.9,
    height: 2.2,
    headY: 1.7,
    headR: 0.55,
    name: 'MALICIOUS FACE',
    color: 0xc8bca8,
    corpseColor: 0x847a6c,
    heal: 20,
    points: 350,
    ranged: 24,
  },
  cerberus: {
    hp: 45,
    speed: 5.2,
    radius: 0.95,
    height: 2.6,
    headY: 2.3,
    headR: 0.45,
    name: 'CERBERUS',
    color: 0x966a58,
    corpseColor: 0x5a382c,
    heal: 26,
    points: 500,
    ranged: 0,
  },
  soldier: {
    hp: 12,
    speed: 5.2,
    radius: 0.5,
    height: 1.9,
    headY: 1.65,
    headR: 0.3,
    name: 'SOLDIER',
    color: 0x8a7658,
    corpseColor: 0x5a4a38,
    heal: 14,
    points: 220,
    ranged: 24,
  },
  drone: {
    hp: 4,
    speed: 9,
    radius: 0.35,
    height: 0.9,
    headY: 0.55,
    headR: 0.25,
    name: 'DRONE',
    color: 0x8a9098,
    corpseColor: 0x4a5058,
    heal: 8,
    points: 120,
    ranged: 0,
  },
  sentry: {
    hp: 18,
    speed: 0,
    radius: 0.55,
    height: 2,
    headY: 1.7,
    headR: 0.3,
    name: 'SENTRY',
    color: 0x6a7a88,
    corpseColor: 0x3a4650,
    heal: 15,
    points: 280,
    ranged: 34,
  },
  boss: {
    hp: 300,
    speed: 11,
    radius: 0.75,
    height: 2.9,
    headY: 2.35,
    headR: 0.38,
    name: 'GABRIEL-LIKE — L’ANGE DE LA MINE',
    color: 0xd8cdb4,
    corpseColor: 0x8a7f68,
    heal: 0,
    points: 2000,
    ranged: 0,
  },
};

const MAX_PER_TYPE: Record<EnemyType, number> = {
  filth: 20,
  stray: 10,
  schism: 10,
  streetcleaner: 8,
  malicious: 4,
  cerberus: 4,
  soldier: 8,
  drone: 10,
  sentry: 4,
  boss: 1,
};

// ---------------------------------------------------------------- géométrie
function mergeBoxes(parts: number[][]): THREE.BufferGeometry {
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  let offset = 0;
  for (const p of parts) {
    const geo = new THREE.BoxGeometry(p[3]!, p[4]!, p[5]!);
    geo.translate(p[0]!, p[1]!, p[2]!);
    const pos = geo.attributes.position!;
    const nor = geo.attributes.normal!;
    const uv = geo.attributes.uv!;
    for (let i = 0; i < pos.count; i++) {
      positions.push(pos.getX(i), pos.getY(i), pos.getZ(i));
      normals.push(nor.getX(i), nor.getY(i), nor.getZ(i));
      uvs.push(uv.getX(i), uv.getY(i));
    }
    const index = geo.index;
    if (index) {
      for (let i = 0; i < index.count; i++) indices.push(index.getX(i) + offset);
    }
    offset += pos.count;
    geo.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  out.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  out.setIndex(indices);
  return out;
}

function bodyGeometry(type: EnemyType): THREE.BufferGeometry {
  switch (type) {
    case 'filth':
      return mergeBoxes([
        [0, 0.55, 0, 0.62, 0.7, 0.5],
        [0, 1.05, 0.12, 0.5, 0.4, 0.42],
        [-0.36, 0.95, 0.24, 0.18, 0.55, 0.18],
        [0.36, 0.95, 0.24, 0.18, 0.55, 0.18],
        [-0.2, 0.22, 0, 0.2, 0.45, 0.22],
        [0.2, 0.22, 0, 0.2, 0.45, 0.22],
        [0, 1.2, 0.34, 0.26, 0.18, 0.2],
      ]);
    case 'stray':
      return mergeBoxes([
        [0, 0.85, 0, 0.44, 1.05, 0.34],
        [0, 1.5, 0, 0.56, 0.36, 0.4],
        [-0.36, 1.15, 0.05, 0.16, 1, 0.16],
        [0.36, 1.2, 0.25, 0.2, 0.2, 0.6],
        [-0.15, 0.3, 0, 0.16, 0.6, 0.18],
        [0.15, 0.3, 0, 0.16, 0.6, 0.18],
        [0, 1.8, 0, 0.34, 0.3, 0.34],
      ]);
    case 'schism':
      return mergeBoxes([
        [0, 0.9, 0, 0.7, 1.05, 0.44],
        [0, 1.55, 0, 0.8, 0.34, 0.46],
        [-0.55, 1.05, 0.1, 0.22, 0.75, 0.22],
        [0.55, 1.05, 0.1, 0.22, 0.75, 0.22],
        [-0.55, 1.6, 0.18, 0.3, 0.24, 0.4],
        [0.55, 1.6, 0.18, 0.3, 0.24, 0.4],
        [-0.18, 0.32, 0, 0.24, 0.65, 0.24],
        [0.18, 0.32, 0, 0.24, 0.65, 0.24],
        [0, 1.78, 0.02, 0.36, 0.34, 0.36],
      ]);
    case 'streetcleaner':
      return mergeBoxes([
        [0, 0.8, 0, 0.95, 0.9, 0.6],
        [0, 1.35, 0, 0.7, 0.5, 0.5],
        [-0.42, 0.45, 0, 0.26, 0.7, 0.26],
        [0.42, 0.45, 0, 0.26, 0.7, 0.26],
        [0.6, 1.1, 0, 0.35, 0.7, 0.35],
        [-0.62, 1.15, 0.28, 0.2, 0.2, 0.55],
        [0, 1.62, 0.06, 0.44, 0.4, 0.4],
      ]);
    case 'malicious':
      return mergeBoxes([
        [0, 1.15, 0, 1.3, 1.2, 0.7],
        [0, 1.9, 0, 0.9, 0.5, 0.55],
        [-0.85, 1.1, 0, 0.3, 0.9, 0.35],
        [0.85, 1.1, 0, 0.3, 0.9, 0.35],
        [0, 0.5, 0, 0.5, 0.35, 0.4],
      ]);
    case 'cerberus':
      return mergeBoxes([
        [0, 1.1, 0, 1.5, 1.5, 0.95],
        [0, 2, 0, 1.15, 0.45, 0.85],
        [-0.85, 0.6, 0, 0.34, 0.95, 0.34],
        [0.85, 0.6, 0, 0.34, 0.95, 0.34],
        [-0.95, 1.45, 0.25, 0.35, 1, 0.35],
        [0.95, 1.45, 0.25, 0.35, 1, 0.35],
        [0, 1.7, 0.55, 0.5, 0.4, 0.3],
      ]);
    case 'soldier':
      return mergeBoxes([
        [0, 0.95, 0, 0.55, 1.1, 0.38],
        [0, 1.55, 0, 0.6, 0.35, 0.42],
        [-0.38, 1.1, 0.05, 0.16, 0.9, 0.16],
        [0.38, 1.1, 0.05, 0.16, 0.9, 0.16],
        [-0.16, 0.3, 0, 0.18, 0.6, 0.2],
        [0.16, 0.3, 0, 0.18, 0.6, 0.2],
        [0, 1.78, 0, 0.34, 0.3, 0.34],
      ]);
    case 'drone':
      return mergeBoxes([
        [0, 0.5, 0, 0.55, 0.45, 0.45],
        [0, 0.78, 0, 0.9, 0.08, 0.12],
        [-0.4, 0.82, 0, 0.2, 0.08, 0.2],
        [0.4, 0.82, 0, 0.2, 0.08, 0.2],
      ]);
    case 'sentry':
      return mergeBoxes([
        [0, 0.95, 0, 0.7, 0.9, 0.5],
        [0, 1.55, 0, 0.55, 0.35, 0.45],
        [-0.35, 0.35, 0, 0.12, 0.7, 0.12],
        [0.35, 0.35, 0, 0.12, 0.7, 0.12],
        [0, 0.35, 0, 0.12, 0.7, 0.12],
        [0.55, 1.35, 0, 0.5, 0.12, 0.12],
      ]);
    case 'boss':
      return mergeBoxes([[0, 1.4, 0, 0.9, 1.6, 0.6]]);
  }
}

function headGeometry(type: EnemyType): THREE.BufferGeometry {
  switch (type) {
    case 'filth':
      return mergeBoxes([[0, 0, 0, 0.42, 0.34, 0.4]]);
    case 'stray':
      return mergeBoxes([[0, 0, 0, 0.32, 0.4, 0.32]]);
    case 'schism':
      return mergeBoxes([[0, 0, 0, 0.36, 0.36, 0.36]]);
    case 'streetcleaner':
      return mergeBoxes([[0, 0, 0, 0.42, 0.38, 0.4]]);
    case 'malicious':
      return mergeBoxes([
        [0, 0, 0, 0.8, 0.8, 0.2],
        [0, 0.35, 0, 0.2, 0.2, 0.1],
      ]);
    case 'cerberus':
      return mergeBoxes([
        [-0.32, 0, 0, 0.46, 0.45, 0.44],
        [0.32, 0, 0, 0.46, 0.45, 0.44],
      ]);
    case 'soldier':
      return mergeBoxes([[0, 0, 0, 0.34, 0.34, 0.34]]);
    case 'drone':
      return mergeBoxes([[0, 0, 0, 0.3, 0.24, 0.3]]);
    case 'sentry':
      return mergeBoxes([[0, 0, 0, 0.36, 0.32, 0.34]]);
    case 'boss':
      return mergeBoxes([[0, 0, 0, 0.5, 0.5, 0.48]]);
  }
}

// ------------------------------------------------------------- visuels type
class TypeVisuals {
  body: THREE.InstancedMesh;
  head: THREE.InstancedMesh;
  corpses: THREE.InstancedMesh;
  capacity: number;
  used = new Map<number, Enemy>();
  free: number[] = [];
  private corpseCursor = 0;
  private baseColor: THREE.Color;

  constructor(type: EnemyType) {
    const cap = MAX_PER_TYPE[type];
    this.capacity = cap;
    this.baseColor = new THREE.Color(CFG[type].color);
    const bodyGeo = bodyGeometry(type);
    const headGeo = headGeometry(type);
    const mat = new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true });
    this.body = new THREE.InstancedMesh(bodyGeo, mat, cap);
    this.head = new THREE.InstancedMesh(headGeo, mat.clone(), cap);
    const corpseMat = new THREE.MeshLambertMaterial({ color: CFG[type].corpseColor, flatShading: true });
    this.corpses = new THREE.InstancedMesh(bodyGeo.clone(), corpseMat, 10);
    for (let i = 0; i < cap; i++) {
      this.free.push(i);
      this.body.setColorAt(i, this.baseColor);
      this.head.setColorAt(i, this.baseColor);
      const m = new THREE.Matrix4().makeScale(0, 0, 0);
      this.body.setMatrixAt(i, m);
      this.head.setMatrixAt(i, m);
    }
    for (let i = 0; i < 10; i++) {
      this.corpses.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0));
    }
    this.body.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.head.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.corpses.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.body.frustumCulled = false;
    this.head.frustumCulled = false;
    this.corpses.frustumCulled = false;
    // Les sprites remplacent les corps low-poly ; les cadavres restent visibles.
    this.body.visible = false;
    this.head.visible = false;
    if (this.body.instanceColor) this.body.instanceColor.setUsage(THREE.DynamicDrawUsage);
    if (this.head.instanceColor) this.head.instanceColor.setUsage(THREE.DynamicDrawUsage);
  }

  acquire(enemy: Enemy): number {
    const slot = this.free.pop();
    if (slot === undefined) {
      // Pool plein : on écrase le plus ancien.
      const first = this.used.keys().next().value;
      if (first === undefined) return -1;
      this.used.delete(first);
      this.used.set(first, enemy);
      return first;
    }
    this.used.set(slot, enemy);
    return slot;
  }

  release(slot: number): void {
    if (this.free.includes(slot)) return;
    this.free.push(slot);
    this.used.delete(slot);
    const m = new THREE.Matrix4().makeScale(0, 0, 0);
    this.body.setMatrixAt(slot, m);
    this.head.setMatrixAt(slot, m);
    this.body.instanceMatrix.needsUpdate = true;
    this.head.instanceMatrix.needsUpdate = true;
  }

  addCorpse(pos: THREE.Vector3, yaw: number, groundY: number): void {
    const slot = this.corpseCursor;
    this.corpseCursor = (this.corpseCursor + 1) % 10;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, yaw, 0));
    m.compose(new THREE.Vector3(pos.x, groundY + 0.32, pos.z), q, new THREE.Vector3(1, 1, 1));
    this.corpses.setMatrixAt(slot, m);
    this.corpses.instanceMatrix.needsUpdate = true;
  }

  update(): void {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const scale = new THREE.Vector3(1, 1, 1);
    const p = new THREE.Vector3();
    const flash = new THREE.Color(0xffffff);
    for (const [slot, enemy] of this.used) {
      if (!enemy.alive) {
        this.release(slot);
        continue;
      }
      p.copy(enemy.pos);
      p.y += enemy.bobY;
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), enemy.yaw);
      m.compose(p, q, scale);
      this.body.setMatrixAt(slot, m);
      this.head.setMatrixAt(slot, m);
      const alert = enemy.hitFlash > 0 || enemy.parryWindow || enemy.telegraph > 0;
      const color = alert ? flash : this.baseColor;
      this.body.setColorAt(slot, color);
      this.head.setColorAt(slot, color);
    }
    this.body.instanceMatrix.needsUpdate = true;
    this.head.instanceMatrix.needsUpdate = true;
    if (this.body.instanceColor) this.body.instanceColor.needsUpdate = true;
    if (this.head.instanceColor) this.head.instanceColor.needsUpdate = true;
  }

  dispose(scene: THREE.Scene): void {
    scene.remove(this.body, this.head, this.corpses);
    this.body.geometry.dispose();
    this.head.geometry.dispose();
    this.corpses.geometry.dispose();
    (this.body.material as THREE.Material).dispose();
    (this.head.material as THREE.Material).dispose();
    (this.corpses.material as THREE.Material).dispose();
    this.body.dispose();
    this.head.dispose();
    this.corpses.dispose();
  }
}

// ------------------------------------------------------------------- entité
export class Enemy implements EnemyLike {
  readonly id: number;
  readonly type: EnemyType;
  readonly boss: boolean;
  alive = true;
  pos: THREE.Vector3;
  vel = new THREE.Vector3();
  yaw = 0;
  hp: number;
  maxHp: number;
  radius: number;
  height: number;
  stunned = false;
  parryWindow = false;
  velocityY = 0;
  grounded = false;
  slot = -1;
  sprite: THREE.Sprite | null = null;
  bobY = 0;
  anim = 0;
  hitFlash = 0;
  telegraph = 0;
  state: 'spawn' | 'idle' | 'chase' | 'windup' | 'attack' | 'recover' | 'stunned' | 'dead' | 'entrance' =
    'spawn';
  stateTime = 0;
  attackCd = rand(0.4, 1.6);
  phase = 1;
  phaseTwoDone = false;
  hoverSeed = rand(0, Math.PI * 2);
  spawnPoint: THREE.Vector3;
  lastSource: HitInfo['source'] = 'revolver';
  lastHeadshot = false;
  private manager: EnemyManager;

  constructor(id: number, type: EnemyType, pos: THREE.Vector3, manager: EnemyManager) {
    this.id = id;
    this.type = type;
    this.boss = type === 'boss';
    this.manager = manager;
    this.pos = pos.clone();
    this.spawnPoint = pos.clone();
    this.hp = CFG[type].hp;
    this.maxHp = CFG[type].hp;
    this.radius = CFG[type].radius;
    this.height = CFG[type].height;
    this.yaw = rand(0, Math.PI * 2);
  }

  get headPos(): THREE.Vector3 {
    const cfg = CFG[this.type];
    return new THREE.Vector3(this.pos.x, this.pos.y + cfg.headY + this.bobY, this.pos.z);
  }

  get headRadius(): number {
    return CFG[this.type].headR;
  }

  get name(): string {
    return CFG[this.type].name;
  }

  get healValue(): number {
    return CFG[this.type].heal;
  }

  get points(): number {
    return CFG[this.type].points;
  }

  takeDamage(amount: number, info: HitInfo): void {
    if (!this.alive) return;
    if (this.boss && this.state === 'entrance') return;
    let dmg = amount;
    if (info.headshot) dmg *= 2;
    // Faiblesse de la Malicious Face : uniquement sa face.
    if (this.type === 'malicious' && !info.headshot) {
      if (info.source !== 'explosion' && info.source !== 'rail') dmg *= 0.35;
    }
    this.hp -= dmg;
    this.hitFlash = 0.09;
    this.lastSource = info.source;
    this.lastHeadshot = info.headshot;
    if (info.healOnHit) this.manager.healPlayer(info.healOnHit);
    if (info.headshot) {
      this.manager.audio.play('headPop', { volume: 0.55, pan: 0 });
      this.manager.fx.gib(info.point, info.dir, 2, 4);
    }
    this.manager.fx.blood(info.point, info.dir, info.headshot ? 14 : 7, 6);
    if (this.hp <= 0) this.die(info);
  }

  applyKnockback(dir: THREE.Vector3, force: number): void {
    if (this.boss) return;
    const resist = this.type === 'cerberus' ? 0.3 : 1;
    this.vel.x += dir.x * force * resist;
    this.vel.z += dir.z * force * resist;
    if (this.type !== 'malicious') this.velocityY = Math.max(this.velocityY, force * 0.25 * resist);
  }

  die(info: HitInfo): void {
    if (!this.alive) return;
    this.alive = false;
    this.state = 'dead';
    const ground = this.manager.world.groundAt(this.pos.x, this.pos.y + 0.5, this.pos.z);
    this.manager.fx.blood(this.headPos, info.dir, 34, 9);
    this.manager.fx.gib(this.pos.clone().setY(this.pos.y + 0.9), info.dir, this.boss ? 18 : 6, 8);
    this.manager.fx.bloodPool(new THREE.Vector3(this.pos.x, ground, this.pos.z), this.boss ? 6 : 2.6);
    this.manager.fx.decal(new THREE.Vector3(this.pos.x, ground + 0.01, this.pos.z), new THREE.Vector3(0, 1, 0), 1.6);
    this.manager.audio.play('enemyDie', { volume: this.boss ? 1.4 : 0.7, pitch: this.boss ? 0.6 : rand(0.85, 1.15) });
    if (this.slot >= 0) this.manager.visuals[this.type].addCorpse(this.pos, this.yaw, ground);
    this.manager.onEnemyKilled(this, info);
  }
}

interface Projectile {
  active: boolean;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  life: number;
  radius: number;
  damage: number;
  parryable: boolean;
  reflected: boolean;
  kind: 'orb' | 'sword' | 'rocket';
  delay: number;
  homing: number;
  scale: number;
}

export interface EnemyRayHit {
  enemy: Enemy;
  point: THREE.Vector3;
  dist: number;
  headshot: boolean;
}

export interface ParryResult {
  kind: 'melee' | 'projectile';
  enemy: Enemy | null;
}

export interface EnemyHooks {
  onKill: (enemy: Enemy, info: HitInfo) => void;
  onBossPhase: (phase: number) => void;
  onBossDead: () => void;
  onPlayerKilled: () => void;
}

export class EnemyManager {
  readonly list: Enemy[] = [];
  readonly world: World;
  readonly fx: Fx;
  readonly audio: AudioEngine;
  readonly scene: THREE.Scene;
  readonly visuals: Record<EnemyType, TypeVisuals>;
  private player: Player;
  private hooks: EnemyHooks;
  private nextId = 1;
  private projectiles: Projectile[] = [];
  private projMesh: THREE.InstancedMesh;
  private projColors: THREE.Color[] = [];
  private bossMesh: THREE.Group | null = null;
  private bossSword: THREE.Mesh | null = null;
  private bossHalo: THREE.Mesh | null = null;
  private bossWings: THREE.Mesh[] = [];
  private rainTimer = 0;
  private teleportTimer = 2;
  private growlTimer = 2;
  private laser: { active: boolean; x: number; z: number; timer: number; fired: boolean; mesh: THREE.Mesh } | null =
    null;
  private tmp = new THREE.Vector3();
  private tmp2 = new THREE.Vector3();
  private playerHeight = 1.78;

  constructor(scene: THREE.Scene, world: World, fx: Fx, audio: AudioEngine, player: Player, hooks: EnemyHooks) {
    this.scene = scene;
    this.world = world;
    this.fx = fx;
    this.audio = audio;
    this.player = player;
    this.hooks = hooks;
    const types: EnemyType[] = [
      'filth',
      'stray',
      'schism',
      'streetcleaner',
      'malicious',
      'cerberus',
      'soldier',
      'drone',
      'sentry',
      'boss',
    ];
    this.visuals = {} as Record<EnemyType, TypeVisuals>;
    for (const type of types) {
      const v = new TypeVisuals(type);
      this.visuals[type] = v;
      if (type !== 'boss') {
        scene.add(v.body, v.head, v.corpses);
      }
    }

    // Projectiles ennemis (orbes et lames).
    const geo = new THREE.IcosahedronGeometry(0.28, 0);
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95 });
    this.projMesh = new THREE.InstancedMesh(geo, mat, 64);
    this.projMesh.frustumCulled = false;
    this.projMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    for (let i = 0; i < 64; i++) {
      this.projectiles.push({
        active: false,
        pos: new THREE.Vector3(0, -999, 0),
        vel: new THREE.Vector3(),
        life: 0,
        radius: 0.25,
        damage: 8,
        parryable: true,
        reflected: false,
        kind: 'orb',
        delay: 0,
        homing: 0,
        scale: 1,
      });
      this.projColors.push(new THREE.Color(0xff5a3a));
      this.projMesh.setColorAt(i, this.projColors[i]!);
      this.projMesh.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0));
    }
    scene.add(this.projMesh);
  }

  setPlayer(player: Player): void {
    this.player = player;
  }

  healPlayer(amount: number): void {
    this.player.heal(amount);
  }

  getBoss(): Enemy | null {
    return this.list.find((e) => e.boss && e.alive) ?? null;
  }

  onEnemyKilled(enemy: Enemy, info: HitInfo): void {
    this.hooks.onKill(enemy, info);
    if (enemy.boss) this.hooks.onBossDead();
  }

  getAliveCount(): number {
    let n = 0;
    for (const e of this.list) if (e.alive) n++;
    return n;
  }

  spawn(type: EnemyType, pos: THREE.Vector3, entrance = false): Enemy {
    const enemy = new Enemy(this.nextId++, type, pos, this);
    enemy.state = entrance ? 'entrance' : 'spawn';
    enemy.stateTime = 0;
    if (type === 'boss') {
      this.bossMesh = this.buildBossMesh();
      this.scene.add(this.bossMesh);
      enemy.state = 'entrance';
      enemy.stateTime = 0;
    } else {
      const slot = this.visuals[type].acquire(enemy);
      enemy.slot = slot;
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: makeEnemySpriteTexture(type),
          transparent: true,
          alphaTest: 0.08,
          depthWrite: false,
        }),
      );
      sprite.center.set(0.5, 0);
      sprite.scale.set(CFG[type].height * 0.62, CFG[type].height, 1);
      sprite.position.copy(pos);
      sprite.renderOrder = 2;
      this.scene.add(sprite);
      enemy.sprite = sprite;
    }
    this.list.push(enemy);
    this.fx.ring(pos.clone(), 1.8);
    this.fx.steam(pos.clone(), 6);
    this.audio.play('steam', { volume: 0.35, pan: this.panFor(pos) });
    return enemy;
  }

  private panFor(pos: THREE.Vector3): number {
    const dx = pos.x - this.player.pos.x;
    const dz = pos.z - this.player.pos.z;
    const len = Math.hypot(dx, dz) || 1;
    const rx = Math.cos(this.player.yaw);
    const rz = -Math.sin(this.player.yaw);
    return clamp((dx / len) * rx + (dz / len) * rz, -1, 1);
  }

  // ------------------------------------------------------------- raycast
  raycastEnemy(origin: THREE.Vector3, dir: THREE.Vector3, maxDist: number, exclude?: Set<number>): EnemyRayHit | null {
    let bestDist = maxDist;
    let best: Enemy | null = null;
    let bestHead = false;
    let bestPoint: THREE.Vector3 | null = null;

    for (const enemy of this.list) {
      if (!enemy.alive) continue;
      if (exclude?.has(enemy.id)) continue;
      const r = enemy.radius;
      const rx = origin.x - enemy.pos.x;
      const rz = origin.z - enemy.pos.z;
      const a = dir.x * dir.x + dir.z * dir.z;
      const b = 2 * (rx * dir.x + rz * dir.z);
      const c = rx * rx + rz * rz - r * r;
      let t = -1;
      if (a < 1e-6) {
        if (c < 0) t = 0;
      } else {
        const disc = b * b - 4 * a * c;
        if (disc >= 0) {
          const sq = Math.sqrt(disc);
          const t0 = (-b - sq) / (2 * a);
          const t1 = (-b + sq) / (2 * a);
          t = t0 > 0 ? t0 : t1;
        }
      }
      if (t < 0 || t > bestDist) continue;
      const y = origin.y + dir.y * t;
      const base = enemy.pos.y;
      const top = base + enemy.height + enemy.bobY;
      if (y < base - 0.2 || y > top + 0.1) {
        // Le rayon passe au-dessus/en dessous : on teste quand même la sphère de tête.
        const toHead = this.tmp.copy(enemy.headPos).sub(origin);
        const th = toHead.dot(dir);
        if (th < 0 || th > bestDist) continue;
        const closest = this.tmp2.copy(origin).addScaledVector(dir, th);
        if (closest.distanceTo(enemy.headPos) > enemy.headRadius + 0.12) continue;
        t = th;
      }
      if (t < bestDist) {
        bestDist = t;
        best = enemy;
        bestPoint = origin.clone().addScaledVector(dir, t);
        // Tête : sphère autour de headPos.
        const toHead = this.tmp.copy(enemy.headPos).sub(origin);
        const th = clamp(toHead.dot(dir), 0, maxDist);
        const closest = this.tmp2.copy(origin).addScaledVector(dir, th);
        bestHead = closest.distanceTo(enemy.headPos) <= enemy.headRadius;
        if (enemy.type === 'cerberus' && y > enemy.pos.y + 1.9) bestHead = true;
        if (enemy.type === 'malicious' && y > enemy.pos.y + 1.2) bestHead = true;
        if (enemy.boss && y > enemy.pos.y + 1.9) bestHead = true;
      }
    }
    if (!best || !bestPoint) return null;
    return { enemy: best, point: bestPoint, dist: bestDist, headshot: bestHead };
  }

  damageArea(pos: THREE.Vector3, radius: number, damage: number, info: HitInfo): number {
    let hits = 0;
    for (const enemy of this.list) {
      if (!enemy.alive) continue;
      const d = this.tmp.set(enemy.pos.x, enemy.pos.y + enemy.height * 0.5, enemy.pos.z).distanceTo(pos);
      if (d > radius + enemy.radius) continue;
      const dir = this.tmp2.set(enemy.pos.x - pos.x, 0.4, enemy.pos.z - pos.z).normalize();
      const point = enemy.pos.clone().setY(enemy.pos.y + enemy.height * 0.55);
      enemy.takeDamage(damage, { ...info, point, dir });
      enemy.applyKnockback(dir, 10 * (1 - d / (radius + 1)));
      hits++;
    }
    return hits;
  }

  /** Parry : mêlée (ennemi télégraphié devant) ou projectile renvoyé. */
  parry(forward: THREE.Vector3): ParryResult | null {
    const eye = this.player.eyePosition(new THREE.Vector3());
    let bestEnemy: Enemy | null = null;
    let bestDist = 3.6;
    for (const enemy of this.list) {
      if (!enemy.alive || !enemy.parryWindow) continue;
      const to = this.tmp.set(enemy.pos.x - eye.x, 0, enemy.pos.z - eye.z);
      const dist = to.length();
      if (dist > bestDist) continue;
      to.normalize();
      if (to.dot(forward) < 0.45) continue;
      bestEnemy = enemy;
      bestDist = dist;
    }
    if (bestEnemy) {
      bestEnemy.stunned = true;
      bestEnemy.state = 'stunned';
      bestEnemy.stateTime = 0;
      bestEnemy.parryWindow = false;
      bestEnemy.telegraph = 0;
      bestEnemy.hp = Math.max(1, bestEnemy.hp);
      bestEnemy.takeDamage(8, {
        point: bestEnemy.headPos,
        dir: forward.clone(),
        headshot: true,
        source: 'melee',
      });
      this.audio.play('parry', { volume: 1 });
      this.player.heal(18);
      this.fx.ring(bestEnemy.pos.clone(), 3.5);
      this.fx.gib(bestEnemy.headPos, forward.clone(), 4, 5);
      if (bestEnemy.type === 'streetcleaner') {
        this.fx.explosion(bestEnemy.pos.clone().setY(bestEnemy.pos.y + 1), 3);
        bestEnemy.hp -= 999;
        if (bestEnemy.alive) bestEnemy.die({ point: bestEnemy.pos.clone(), dir: forward.clone(), headshot: true, source: 'environment' });
      }
      return { kind: 'melee', enemy: bestEnemy };
    }

    // Projectile : renvoyé vers l'ennemi le plus proche.
    for (const proj of this.projectiles) {
      if (!proj.active || !proj.parryable || proj.reflected || proj.delay > 0) continue;
      const d = proj.pos.distanceTo(eye);
      if (d > 4.2) continue;
      const dir = this.tmp.copy(proj.pos).sub(eye).normalize();
      if (dir.dot(forward) < 0.5) continue;
      proj.reflected = true;
      proj.parryable = false;
      proj.damage = 12;
      // Cible : le plus proche ennemi vivant.
      let target: Enemy | null = null;
      let td = 1e9;
      for (const e of this.list) {
        if (!e.alive) continue;
        const dd = e.pos.distanceToSquared(proj.pos);
        if (dd < td) {
          td = dd;
          target = e;
        }
      }
      if (target) {
        proj.vel.copy(target.headPos).sub(proj.pos).normalize().multiplyScalar(52);
      } else {
        proj.vel.multiplyScalar(-1.4);
      }
      proj.life = 3;
      this.audio.play('parry', { volume: 1, pitch: 1.05 });
      this.player.heal(6);
      this.fx.sparks(proj.pos, forward, 10, 0xffffff);
      return { kind: 'projectile', enemy: null };
    }
    return null;
  }

  // --------------------------------------------------------------- update
  update(dt: number): void {
    for (const enemy of this.list) {
      if (!enemy.alive) continue;
      this.updateEnemy(enemy, dt);
    }
    this.updateEnemySprites();
    // Nettoyage des morts (on garde le boss pour l'écran de fin).
    for (let i = this.list.length - 1; i >= 0; i--) {
      const e = this.list[i]!;
      if (!e.alive && !e.boss) {
        this.removeEnemySprite(e);
        this.list.splice(i, 1);
        if (e.slot >= 0) this.visuals[e.type].release(e.slot);
      }
    }
    this.updateProjectiles(dt);
    this.updateLaser(dt);
    for (const type of Object.keys(this.visuals) as EnemyType[]) {
      if (type !== 'boss') this.visuals[type].update();
    }
    this.updateBossVisual(dt);

    if (this.bossMesh) {
      const boss = this.getBoss();
      if (!boss) {
        this.bossMesh.visible = false;
      }
    }

    // Ambiance : grognements pannés pour entendre les ennemis dans le dos.
    this.growlTimer -= dt;
    if (this.growlTimer <= 0) {
      this.growlTimer = rand(2.2, 4.2);
      let nearest: Enemy | null = null;
      let nd = 26;
      for (const e of this.list) {
        if (!e.alive || e.boss) continue;
        const d = e.pos.distanceTo(this.player.pos);
        if (d < nd) {
          nd = d;
          nearest = e;
        }
      }
      if (nearest) {
        const vol = clamp(1 - nd / 28, 0.05, 0.5);
        this.audio.play('hurt', { volume: vol, pan: this.panFor(nearest.pos), pitch: nearest.type === 'cerberus' ? 0.5 : 0.75 });
      }
    }
    void this.playerHeight;
  }

  private updateEnemySprites(): void {
    for (const enemy of this.list) {
      if (!enemy.alive || !enemy.sprite) continue;
      enemy.sprite.position.set(enemy.pos.x, enemy.pos.y + enemy.bobY, enemy.pos.z);
      const mat = enemy.sprite.material as THREE.SpriteMaterial;
      const flash = enemy.hitFlash > 0 || enemy.parryWindow || enemy.telegraph > 0;
      mat.color.setRGB(flash ? 1.8 : 1, flash ? 1.25 : 1, flash ? 1.15 : 1);
    }
  }

  private removeEnemySprite(enemy: Enemy): void {
    if (!enemy.sprite) return;
    this.scene.remove(enemy.sprite);
    (enemy.sprite.material as THREE.SpriteMaterial).dispose();
    enemy.sprite = null;
  }

  private moveGround(enemy: Enemy, dirX: number, dirZ: number, speed: number, dt: number): void {
    const accel = enemy.grounded ? 14 : 4;
    enemy.vel.x = damp(enemy.vel.x, dirX * speed, accel, dt);
    enemy.vel.z = damp(enemy.vel.z, dirZ * speed, accel, dt);
    enemy.velocityY -= 26 * dt;
    const res = { grounded: false, ceiling: false, wallX: 0, wallZ: 0 };
    this.tmp.set(enemy.vel.x * dt, enemy.velocityY * dt, enemy.vel.z * dt);
    this.world.moveBox(enemy.pos, enemy.radius, enemy.height, this.tmp, res);
    enemy.grounded = res.grounded;
    if (res.grounded && enemy.velocityY < 0) enemy.velocityY = 0;
    if (res.ceiling && enemy.velocityY > 0) enemy.velocityY = 0;
    if (res.wallX !== 0) enemy.vel.x = 0;
    if (res.wallZ !== 0) enemy.vel.z = 0;
    const ground = this.world.groundAt(enemy.pos.x, enemy.pos.y + 0.3, enemy.pos.z);
    if (enemy.pos.y < ground - 0.2) enemy.pos.y = ground;
  }

  private facePlayer(enemy: Enemy, dt: number, rate = 8): void {
    const dx = this.player.pos.x - enemy.pos.x;
    const dz = this.player.pos.z - enemy.pos.z;
    const target = Math.atan2(dx, dz);
    let diff = target - enemy.yaw;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    enemy.yaw += diff * Math.min(1, rate * dt);
  }

  private separation(enemy: Enemy): THREE.Vector3 {
    const push = this.tmp2.set(0, 0, 0);
    for (const other of this.list) {
      if (other === enemy || !other.alive) continue;
      const dx = enemy.pos.x - other.pos.x;
      const dz = enemy.pos.z - other.pos.z;
      const d = Math.hypot(dx, dz);
      const min = enemy.radius + other.radius + 0.15;
      if (d > 0.001 && d < min) {
        push.x += (dx / d) * (min - d);
        push.z += (dz / d) * (min - d);
      }
    }
    return push;
  }

  private playerDist(enemy: Enemy): number {
    return Math.hypot(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);
  }

  private canSee(enemy: Enemy): boolean {
    const from = this.tmp.set(enemy.pos.x, enemy.pos.y + enemy.height * 0.7, enemy.pos.z);
    const to = this.tmp2
      .set(this.player.pos.x, this.player.pos.y + 1.2, this.player.pos.z)
      .sub(from);
    const dist = to.length();
    if (dist < 0.001) return true;
    to.normalize();
    const hit = this.world.raycast(from, to, dist - 0.4);
    return hit === null;
  }

  private updateEnemy(enemy: Enemy, dt: number): void {
    enemy.stateTime += dt;
    enemy.anim += dt;
    enemy.hitFlash = Math.max(0, enemy.hitFlash - dt);
    enemy.telegraph = Math.max(0, enemy.telegraph - dt);
    enemy.attackCd -= dt;
    if (enemy.stunned) {
      if (enemy.stateTime > 2.4) {
        enemy.stunned = false;
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }

    const dist = this.playerDist(enemy);

    switch (enemy.type) {
      case 'filth':
        this.aiFilth(enemy, dt, dist);
        break;
      case 'stray':
        this.aiStray(enemy, dt, dist);
        break;
      case 'schism':
        this.aiSchism(enemy, dt, dist);
        break;
      case 'streetcleaner':
        this.aiStreetcleaner(enemy, dt, dist);
        break;
      case 'malicious':
        this.aiMalicious(enemy, dt, dist);
        break;
      case 'cerberus':
        this.aiCerberus(enemy, dt, dist);
        break;
      case 'soldier':
        this.aiSoldier(enemy, dt, dist);
        break;
      case 'drone':
        this.aiDrone(enemy, dt, dist);
        break;
      case 'sentry':
        this.aiSentry(enemy, dt, dist);
        break;
      case 'boss':
        this.aiBoss(enemy, dt, dist);
        break;
    }
  }

  private aiFilth(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.parryWindow = true;
      enemy.telegraph = 0.4;
      if (dist < 2.8 && enemy.stateTime > 0.34) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.parryWindow = false;
        this.damagePlayer(10, enemy);
        this.audio.play('bone', { volume: 0.7, pan: this.panFor(enemy.pos) });
        this.fx.blood(this.player.pos.clone().setY(this.player.pos.y + 1.2), new THREE.Vector3(0, 0.6, 0).normalize(), 8, 4);
      } else if (enemy.stateTime > 0.7) {
        enemy.state = 'chase';
        enemy.parryWindow = false;
      }
      this.moveGround(enemy, 0, 0, 2, dt);
      return;
    }
    if (enemy.state === 'attack') {
      if (enemy.stateTime > 0.25) {
        enemy.state = 'chase';
        enemy.attackCd = 0.7;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }

    this.facePlayer(enemy, dt, 12);
    const dir = this.tmp.set(this.player.pos.x - enemy.pos.x, 0, this.player.pos.z - enemy.pos.z);
    const sep = this.separation(enemy);
    if (dist > 0.001) {
      dir.x /= dist;
      dir.z /= dist;
    }
    dir.x += sep.x * 1.4;
    dir.z += sep.z * 1.4;
    this.moveGround(enemy, dir.x, dir.z, CFG.filth.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 11)) * 0.06;
    if (dist < 2.3 && enemy.attackCd <= 0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('bone', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.3 });
    }
  }

  private aiStray(enemy: Enemy, dt: number, dist: number): void {
    this.rangeAi(enemy, dt, dist, {
      keepMin: 7,
      keepMax: 15,
      windup: 0.65,
      cd: 1.9,
      projectileSpeed: 17,
      damage: 9,
      predict: 0,
      color: 0xff7a3a,
      kind: 'orb',
    });
  }

  private aiSchism(enemy: Enemy, dt: number, dist: number): void {
    this.rangeAi(enemy, dt, dist, {
      keepMin: 6,
      keepMax: 13,
      windup: 0.45,
      cd: 1.4,
      projectileSpeed: 32,
      damage: 11,
      predict: 0.35,
      color: 0xffe27a,
      kind: 'orb',
    });
  }

  private aiSoldier(enemy: Enemy, dt: number, dist: number): void {
    this.rangeAi(enemy, dt, dist, {
      keepMin: 8,
      keepMax: 18,
      windup: 0.38,
      cd: 1.5,
      projectileSpeed: 40,
      damage: 8,
      predict: 0.25,
      color: 0xffb060,
      kind: 'orb',
      burst: 3,
    });
  }

  private aiSentry(enemy: Enemy, dt: number, dist: number): void {
    this.rangeAi(enemy, dt, dist, {
      keepMin: 10,
      keepMax: 30,
      windup: 1.05,
      cd: 2.8,
      projectileSpeed: 72,
      damage: 16,
      predict: 0.35,
      color: 0x8ad8ff,
      kind: 'orb',
      fireRange: 34,
    });
  }

  private aiDrone(enemy: Enemy, dt: number, dist: number): void {
    const ground = this.world.groundAt(enemy.pos.x, enemy.pos.y + 0.5, enemy.pos.z);
    const desiredY = ground + 2.2 + Math.sin(enemy.anim * 5 + enemy.hoverSeed) * 0.18;
    enemy.pos.y = damp(enemy.pos.y, desiredY, 6, dt);
    enemy.bobY = Math.sin(enemy.anim * 8) * 0.04;
    enemy.yaw = Math.atan2(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);

    if (enemy.state === 'windup') {
      enemy.telegraph = 0.5;
      enemy.parryWindow = false;
      if (enemy.stateTime > 0.38) {
        this.damageAreaPlayer(enemy.pos, 4, 26);
        this.fx.explosion(enemy.pos.clone(), 4);
        this.audio.play('explosion', { volume: 0.9, pan: this.panFor(enemy.pos) });
        enemy.die({
          point: enemy.pos.clone(),
          dir: new THREE.Vector3(0, 1, 0),
          headshot: false,
          source: 'environment',
        });
      }
      return;
    }

    const inv = 1 / Math.max(dist, 0.001);
    const speed = CFG.drone.speed;
    const mx = (this.player.pos.x - enemy.pos.x) * inv * speed;
    const mz = (this.player.pos.z - enemy.pos.z) * inv * speed;
    enemy.pos.x += mx * dt;
    enemy.pos.z += mz * dt;
    const wall = this.world.pointSolid(enemy.pos.x, enemy.pos.y, enemy.pos.z, enemy.radius);
    if (wall) {
      enemy.pos.x -= mx * dt * 2;
      enemy.pos.z -= mz * dt * 2;
    }
    if (dist < 2.8 && enemy.attackCd <= 0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('charge', { volume: 0.7, pan: this.panFor(enemy.pos), pitch: 1.5 });
    }
  }

  private rangeAi(
    enemy: Enemy,
    dt: number,
    dist: number,
    opts: {
      keepMin: number;
      keepMax: number;
      windup: number;
      cd: number;
      projectileSpeed: number;
      damage: number;
      predict: number;
      color: number;
      kind: Projectile['kind'];
      burst?: number;
      fireRange?: number;
    },
  ): void {
    this.facePlayer(enemy, dt, 7);
    if (enemy.state === 'windup') {
      enemy.parryWindow = enemy.stateTime > opts.windup * 0.55;
      enemy.telegraph = 0.6;
      this.moveGround(enemy, 0, 0, Math.min(0.6, CFG[enemy.type].speed), dt);
      if (enemy.stateTime >= opts.windup) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.parryWindow = false;
        const burst = opts.burst ?? 1;
        for (let i = 0; i < burst; i++) {
          const spread = (i - (burst - 1) / 2) * 0.08;
          this.shootAtPlayer(enemy, opts.projectileSpeed, opts.damage, opts.predict, opts.color, opts.kind, true, spread);
        }
      }
      return;
    }
    if (enemy.state === 'recover') {
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.attackCd = opts.cd;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }

    let dirX = 0;
    let dirZ = 0;
    if (dist > 0.001 && this.canSee(enemy)) {
      const nx = (this.player.pos.x - enemy.pos.x) / dist;
      const nz = (this.player.pos.z - enemy.pos.z) / dist;
      if (dist > opts.keepMax) {
        dirX = nx;
        dirZ = nz;
      } else if (dist < opts.keepMin) {
        dirX = -nx;
        dirZ = -nz;
      } else {
        dirX = -nz * 0.6;
        dirZ = nx * 0.6;
      }
    }
    const sep = this.separation(enemy);
    this.moveGround(enemy, dirX + sep.x, dirZ + sep.z, CFG[enemy.type].speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3) * 0.03;
    if (dist < (opts.fireRange ?? 24) && enemy.attackCd <= 0 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('charge', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.4 });
    }
  }

  private aiStreetcleaner(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 8);
    if (enemy.state === 'windup') {
      enemy.parryWindow = enemy.stateTime > 0.25;
      enemy.telegraph = 0.5;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 1.0) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.parryWindow = false;
      }
      return;
    }
    if (enemy.state === 'attack') {
      // Jet de flamme court, parryable pendant le jet.
      enemy.parryWindow = enemy.stateTime < 0.5;
      enemy.telegraph = 0.4;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (dist < 6.5) {
        this.damagePlayer(16 * dt, enemy);
      }
      this.fx.sparks(
        enemy.pos.clone().setY(enemy.pos.y + 1.1),
        this.tmp.set(this.player.pos.x - enemy.pos.x, 0.1, this.player.pos.z - enemy.pos.z).normalize(),
        2,
        0xff8a30,
      );
      if (enemy.stateTime > 0.8) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = 1.6;
      }
      return;
    }

    let dirX = 0;
    let dirZ = 0;
    if (dist > 3.6 && dist > 0.001) {
      dirX = (this.player.pos.x - enemy.pos.x) / dist;
      dirZ = (this.player.pos.z - enemy.pos.z) / dist;
    }
    const sep = this.separation(enemy);
    this.moveGround(enemy, dirX + sep.x, dirZ + sep.z, CFG.streetcleaner.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 6)) * 0.03;
    if (dist < 7 && enemy.attackCd <= 0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('steam', { volume: 0.7, pan: this.panFor(enemy.pos) });
    }
  }

  private aiMalicious(enemy: Enemy, dt: number, dist: number): void {
    // Créature flottante : elle ne touche pas le sol, faible au visage.
    const desiredY = this.world.groundAt(enemy.pos.x, enemy.pos.y + 0.5, enemy.pos.z) + 3.4;
    enemy.pos.y = damp(enemy.pos.y, desiredY + Math.sin(enemy.anim * 1.4 + enemy.hoverSeed) * 0.25, 4, dt);
    enemy.bobY = Math.sin(enemy.anim * 2) * 0.08;
    enemy.yaw = Math.atan2(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);

    let mx = 0;
    let mz = 0;
    if (dist > 9) {
      const inv = 1 / Math.max(dist, 0.001);
      mx = (this.player.pos.x - enemy.pos.x) * inv * CFG.malicious.speed;
      mz = (this.player.pos.z - enemy.pos.z) * inv * CFG.malicious.speed;
    } else if (dist < 5) {
      const inv = 1 / Math.max(dist, 0.001);
      mx = -(this.player.pos.x - enemy.pos.x) * inv * CFG.malicious.speed * 0.7;
      mz = -(this.player.pos.z - enemy.pos.z) * inv * CFG.malicious.speed * 0.7;
    }
    enemy.pos.x += mx * dt;
    enemy.pos.z += mz * dt;
    // Collision simple avec les murs.
    const wall = this.world.pointSolid(enemy.pos.x, enemy.pos.y, enemy.pos.z, enemy.radius);
    if (wall) {
      enemy.pos.x -= mx * dt * 2;
      enemy.pos.z -= mz * dt * 2;
    }

    if (enemy.attackCd <= 0 && dist < 30) {
      const roll = Math.random();
      if (roll < 0.4) {
        this.startLaser(enemy);
        enemy.attackCd = 4.2;
      } else {
        this.shootAtPlayer(enemy, 15, 8, 0.15, 0xff9a4a, 'orb', true);
        enemy.attackCd = 2.2;
      }
    }
  }

  private aiCerberus(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 4);
    if (enemy.state === 'windup') {
      enemy.parryWindow = enemy.stateTime > 0.35;
      enemy.telegraph = 0.7;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.85) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.parryWindow = false;
        enemy.velocityY = 13;
        const inv = 1 / Math.max(dist, 0.001);
        enemy.vel.x = (this.player.pos.x - enemy.pos.x) * inv * 8;
        enemy.vel.z = (this.player.pos.z - enemy.pos.z) * inv * 8;
        this.audio.play('sword', { volume: 0.6, pan: this.panFor(enemy.pos) });
      }
      return;
    }
    if (enemy.state === 'attack') {
      // Retombée : AoE au sol.
      if (enemy.grounded && enemy.stateTime > 0.15) {
        this.damageAreaPlayer(enemy.pos, 6.5, 22);
        this.fx.ring(enemy.pos.clone(), 6.5);
        this.fx.explosion(enemy.pos.clone().setY(enemy.pos.y + 0.4), 3);
        this.audio.play('slam', { volume: 0.9, pan: this.panFor(enemy.pos) });
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'recover') {
      if (enemy.stateTime > 0.8) {
        enemy.state = 'chase';
        enemy.attackCd = 2.4;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    let dirX = 0;
    let dirZ = 0;
    if (dist > 3.2 && dist > 0.001) {
      dirX = (this.player.pos.x - enemy.pos.x) / dist;
      dirZ = (this.player.pos.z - enemy.pos.z) / dist;
    }
    this.moveGround(enemy, dirX, dirZ, CFG.cerberus.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 4)) * 0.04;
    if (dist < 7.5 && enemy.attackCd <= 0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('charge', { volume: 0.8, pan: this.panFor(enemy.pos), pitch: 0.7 });
    }
  }

  // ------------------------------------------------------------------ boss
  private aiBoss(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'entrance') {
      const t = enemy.stateTime;
      const ground = this.world.groundAt(enemy.pos.x, enemy.pos.y + 1, enemy.pos.z);
      enemy.pos.y = damp(enemy.pos.y, ground, 3, dt);
      enemy.pos.z = damp(enemy.pos.z, -112, 2, dt);
      enemy.pos.x = damp(enemy.pos.x, 0, 2, dt);
      enemy.yaw = Math.PI;
      if (t > 3.2) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }

    if (!enemy.phaseTwoDone && enemy.hp <= enemy.maxHp * 0.5) {
      enemy.phaseTwoDone = true;
      enemy.phase = 2;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.hooks.onBossPhase(2);
      this.audio.play('bossRoar', { volume: 1.2 });
      this.player.addShake(0.6);
      this.rainTimer = 1.2;
    }

    if (enemy.state === 'windup') {
      enemy.parryWindow = enemy.stateTime < 0.55;
      enemy.telegraph = 0.7;
      if (enemy.stateTime > 0.8) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.parryWindow = false;
        // Dash tranchant vers le joueur.
        const inv = 1 / Math.max(dist, 0.001);
        enemy.vel.x = (this.player.pos.x - enemy.pos.x) * inv * 34;
        enemy.vel.z = (this.player.pos.z - enemy.pos.z) * inv * 34;
        this.audio.play('sword', { volume: 1, pan: this.panFor(enemy.pos) });
      }
      return;
    }
    if (enemy.state === 'attack') {
      if (dist < 3.4) this.damagePlayer(20, enemy);
      enemy.pos.x += enemy.vel.x * dt;
      enemy.pos.z += enemy.vel.z * dt;
      enemy.vel.x *= 0.9;
      enemy.vel.z *= 0.9;
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = enemy.phase === 2 ? 0.7 : 1.4;
      }
      return;
    }

    // Hover et déplacement.
    const ground = this.world.groundAt(enemy.pos.x, enemy.pos.y + 0.5, enemy.pos.z);
    enemy.pos.y = damp(enemy.pos.y, ground + 1.2 + Math.sin(enemy.anim * 1.8) * 0.2, 5, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.2) * 0.06;
    const inv = 1 / Math.max(dist, 0.001);
    const orbit = dist > 12 ? 1 : -0.4;
    enemy.pos.x += (this.player.pos.x - enemy.pos.x) * inv * 4 * orbit * dt;
    enemy.pos.z += (this.player.pos.z - enemy.pos.z) * inv * 4 * orbit * dt;
    // Orbite lente.
    enemy.pos.x += Math.cos(enemy.anim * 0.6) * 1.6 * dt;
    enemy.pos.z += Math.sin(enemy.anim * 0.6) * 1.6 * dt;
    enemy.yaw = Math.atan2(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);

    if (enemy.attackCd <= 0) {
      const roll = Math.random();
      if (roll < 0.45) {
        // Volée de lames parables.
        for (let i = -1; i <= 1; i++) {
          this.shootAtPlayer(enemy, 20, 12, 0, 0xffe08a, 'sword', true, i * 0.16);
        }
        this.audio.play('sword', { volume: 0.8 });
        enemy.attackCd = enemy.phase === 2 ? 2.1 : 3.2;
      } else if (roll < 0.75 && dist < 9) {
        enemy.state = 'windup';
        enemy.stateTime = 0;
      } else {
        // Téléportation.
        this.teleportTimer -= dt;
        const angle = Math.random() * Math.PI * 2;
        const r = 14;
        const px = this.player.pos.x + Math.cos(angle) * r;
        const pz = this.player.pos.z + Math.sin(angle) * r;
        this.fx.ring(enemy.pos.clone(), 2);
        this.fx.steam(enemy.pos.clone(), 8);
        enemy.pos.set(px, ground + 1.2, pz);
        this.fx.ring(enemy.pos.clone(), 2);
        this.audio.play('whiplash', { volume: 0.6 });
        enemy.attackCd = enemy.phase === 2 ? 0.8 : 1.6;
      }
    }

    if (enemy.phase === 2) {
      this.rainTimer -= dt;
      if (this.rainTimer <= 0) {
        this.rainTimer = rand(2.6, 4);
        // Pluie de lames : plusieurs épées tombent autour du joueur.
        for (let i = 0; i < 5; i++) {
          const angle = Math.random() * Math.PI * 2;
          const radius = rand(1, 6);
          this.spawnProjectile(
            new THREE.Vector3(
              this.player.pos.x + Math.cos(angle) * radius,
              this.player.pos.y + 16,
              this.player.pos.z + Math.sin(angle) * radius,
            ),
            new THREE.Vector3(0, -1, 0),
            10,
            26,
            true,
            'sword',
            0.9,
          );
        }
        this.audio.play('sword', { volume: 0.8, pitch: 0.7 });
      }
    }
  }

  // ---------------------------------------------------------------- helpers
  private damagePlayer(amount: number, enemy: Enemy): void {
    if (!this.player.isAlive()) return;
    this.player.takeDamage(amount, enemy.pos);
  }

  private damageAreaPlayer(pos: THREE.Vector3, radius: number, damage: number): void {
    const d = Math.hypot(this.player.pos.x - pos.x, this.player.pos.z - pos.z);
    if (d <= radius) {
      this.player.takeDamage(damage * (1 - d / (radius * 1.4)), pos);
    }
  }

  private shootAtPlayer(
    enemy: Enemy,
    speed: number,
    damage: number,
    predict: number,
    color: number,
    kind: Projectile['kind'],
    parryable: boolean,
    yOffset = 0,
  ): void {
    const origin = new THREE.Vector3(enemy.pos.x, enemy.pos.y + CFG[enemy.type].headY, enemy.pos.z);
    const target = this.player.pos.clone().setY(this.player.pos.y + 1);
    if (predict > 0) {
      target.x += this.player.vel.x * predict;
      target.z += this.player.vel.z * predict;
    }
    const dir = target.sub(origin).normalize();
    if (yOffset !== 0) {
      dir.x += yOffset;
      dir.normalize();
    }
    this.spawnProjectile(origin, dir, damage, speed, parryable, kind, 0, color);
    this.audio.play('revolver', { volume: 0.3, pan: this.panFor(enemy.pos), pitch: 1.6 });
  }

  private spawnProjectile(
    pos: THREE.Vector3,
    dir: THREE.Vector3,
    damage: number,
    speed: number,
    parryable: boolean,
    kind: Projectile['kind'],
    delay = 0,
    color = 0xff6a3a,
  ): void {
    let slot = this.projectiles.findIndex((p) => !p.active);
    if (slot < 0) slot = 0;
    const p = this.projectiles[slot];
    if (!p) return;
    p.active = true;
    p.pos.copy(pos);
    p.vel.copy(dir).multiplyScalar(speed);
    p.life = 6;
    p.damage = damage;
    p.radius = kind === 'sword' ? 0.4 : 0.28;
    p.parryable = parryable;
    p.reflected = false;
    p.kind = kind;
    p.delay = delay;
    p.homing = 0;
    p.scale = kind === 'sword' ? 1.8 : 1;
    this.projColors[slot]!.setHex(color);
    this.projMesh.setColorAt(slot, this.projColors[slot]!);
    if (this.projMesh.instanceColor) this.projMesh.instanceColor.needsUpdate = true;
  }

  private startLaser(enemy: Enemy): void {
    if (!this.laser) {
      const geo = new THREE.BoxGeometry(0.4, 30, 0.4);
      const mat = new THREE.MeshBasicMaterial({ color: 0xff1020, transparent: true, opacity: 0.4 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.visible = false;
      this.scene.add(mesh);
      this.laser = { active: false, x: 0, z: 0, timer: 0, fired: false, mesh };
    }
    this.laser.active = true;
    this.laser.x = this.player.pos.x;
    this.laser.z = this.player.pos.z;
    this.laser.timer = 1.4;
    this.laser.fired = false;
    this.laser.mesh.position.set(this.laser.x, enemy.pos.y - 4, this.laser.z);
    this.laser.mesh.visible = true;
    (this.laser.mesh.material as THREE.MeshBasicMaterial).opacity = 0.3;
  }

  private updateLaser(dt: number): void {
    if (!this.laser || !this.laser.active) return;
    this.laser.timer -= dt;
    const mat = this.laser.mesh.material as THREE.MeshBasicMaterial;
    if (!this.laser.fired) {
      mat.opacity = 0.25 + Math.sin(performance.now() * 0.03) * 0.15;
      this.laser.mesh.scale.x = 0.6 + Math.sin(performance.now() * 0.02) * 0.2;
      if (this.laser.timer <= 0) {
        this.laser.fired = true;
        this.laser.timer = 0.28;
        mat.opacity = 1;
        this.laser.mesh.scale.x = 1;
        this.laser.mesh.scale.z = 1;
        const d = Math.hypot(this.player.pos.x - this.laser.x, this.player.pos.z - this.laser.z);
        if (d < 1.6) this.player.takeDamage(26, new THREE.Vector3(this.laser.x, this.player.pos.y, this.laser.z));
        this.audio.play('railFire', { volume: 0.9, pitch: 1.2 });
        this.player.addShake(0.4);
        this.fx.sparks(new THREE.Vector3(this.laser.x, this.player.pos.y, this.laser.z), new THREE.Vector3(0, 1, 0), 16, 0xff3040);
      }
    } else if (this.laser.timer <= 0) {
      this.laser.active = false;
      this.laser.mesh.visible = false;
    }
  }

  private updateProjectiles(dt: number): void {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const scale = new THREE.Vector3();
    let dirty = false;
    for (let i = 0; i < this.projectiles.length; i++) {
      const p = this.projectiles[i]!;
      if (!p.active) continue;
      if (p.delay > 0) {
        p.delay -= dt;
        p.pos.y -= dt * 2;
      } else {
        p.life -= dt;
        p.pos.addScaledVector(p.vel, dt);
        // Collision monde.
        const dir = this.tmp.copy(p.vel).normalize();
        const hit = this.world.raycast(p.pos, dir, p.vel.length() * dt + 0.3);
        if (hit) {
          this.fx.sparks(hit.point, hit.normal, 5, 0xffc080);
          p.active = false;
          this.projMesh.setMatrixAt(i, m.makeScale(0, 0, 0));
          continue;
        }
        // Collision joueur.
        if (!p.reflected) {
          const px = this.player.pos.x;
          const pz = this.player.pos.z;
          const py = this.player.pos.y + 0.9;
          if (
            Math.hypot(p.pos.x - px, p.pos.z - pz) < 0.75 + p.radius &&
            p.pos.y > this.player.pos.y - 0.3 &&
            p.pos.y < this.player.pos.y + 1.9
          ) {
            this.player.takeDamage(p.damage, p.pos);
            this.fx.blood(p.pos.clone(), dir.clone().negate(), 8, 4);
            p.active = false;
            this.projMesh.setMatrixAt(i, m.makeScale(0, 0, 0));
            continue;
          }
        } else {
          // Projectile renvoyé : il blesse les ennemis.
          const hitEnemy = this.raycastEnemy(p.pos, dir, p.vel.length() * dt + 0.6);
          if (hitEnemy) {
            this.fx.explosion(hitEnemy.point, 1.4);
            this.damageArea(hitEnemy.point, 3, p.damage, {
              point: hitEnemy.point,
              dir: dir.clone(),
              headshot: false,
              source: 'reflect',
            });
            p.active = false;
            this.projMesh.setMatrixAt(i, m.makeScale(0, 0, 0));
            continue;
          }
        }
        if (p.pos.y < -200) p.active = false;
      }
      if (p.life <= 0 || p.pos.distanceToSquared(this.player.pos) > 120 * 120) p.active = false;
      if (!p.active) {
        this.projMesh.setMatrixAt(i, m.makeScale(0, 0, 0));
        continue;
      }
      q.setFromAxisAngle(this.tmp.set(1, 1, 1).normalize(), performance.now() * 0.004);
      scale.setScalar(p.scale * (p.delay > 0 ? 0.4 : 1));
      m.compose(p.pos, q, scale);
      this.projMesh.setMatrixAt(i, m);
      dirty = true;
    }
    if (dirty) {
      this.projMesh.instanceMatrix.needsUpdate = true;
      this.projMesh.count = this.projectiles.length;
    }
    void m;
  }

  private buildBossMesh(): THREE.Group {
    const group = new THREE.Group();
    const armor = new THREE.MeshLambertMaterial({ color: 0xcabf9f, flatShading: true });
    const dark = new THREE.MeshLambertMaterial({ color: 0x4a4438, flatShading: true });
    const glow = new THREE.MeshBasicMaterial({ color: 0xffe9a0 });

    const torso = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.4, 0.7), armor);
    torso.position.y = 1.9;
    const skirt = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1, 5), armor);
    skirt.position.y = 1.1;
    skirt.rotation.y = 0.4;
    const legs = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.9, 0.5), dark);
    legs.position.y = 0.55;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.48), armor);
    head.position.y = 2.75;
    const mask = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.16, 0.1), dark);
    mask.position.set(0, 2.7, 0.27);
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.045, 5, 18), glow);
    halo.position.set(0, 3.1, -0.15);
    halo.rotation.x = Math.PI / 2.1;
    const sword = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.2, 0.16), glow);
    sword.position.set(0.85, 1.9, 0.2);
    sword.rotation.z = -0.35;
    const wingL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.5, 0.9), dark);
    wingL.position.set(-0.62, 2.2, -0.25);
    wingL.rotation.z = 0.35;
    const wingR = wingL.clone();
    wingR.position.x = 0.62;
    wingR.rotation.z = -0.35;
    this.bossWings = [wingL, wingR];
    this.bossSword = sword;
    this.bossHalo = halo;
    group.add(torso, skirt, legs, head, mask, halo, sword, wingL, wingR);
    // Lumière portée : le boss reste lisible dans la pénombre de l'arène.
    const aura = new THREE.PointLight(0xffd28a, 26, 16, 1.4);
    aura.position.set(0, 2.2, 0);
    group.add(aura);
    group.position.set(0, 0, -112);
    return group;
  }

  private updateBossVisual(dt: number): void {
    const boss = this.getBoss();
    if (!this.bossMesh) return;
    if (!boss) {
      this.bossMesh.visible = false;
      return;
    }
    this.bossMesh.visible = true;
    this.bossMesh.position.set(boss.pos.x, boss.pos.y + boss.bobY, boss.pos.z);
    this.bossMesh.rotation.y = boss.yaw + Math.PI;
    const t = performance.now() / 1000;
    if (this.bossHalo) {
      this.bossHalo.rotation.z += dt * (boss.phase === 2 ? 4 : 1.4);
      (this.bossHalo.material as THREE.MeshBasicMaterial).color.setHex(boss.phase === 2 ? 0xff4030 : 0xffe9a0);
    }
    for (let i = 0; i < this.bossWings.length; i++) {
      const w = this.bossWings[i];
      if (w) w.rotation.z = (i === 0 ? 1 : -1) * (0.35 + Math.sin(t * 3) * 0.12);
    }
    if (this.bossSword) {
      const mat = this.bossSword.material as THREE.MeshBasicMaterial;
      mat.color.setHex(boss.parryWindow ? 0xffffff : boss.phase === 2 ? 0xff3020 : 0xffe9a0);
    }
    if (boss.alive && boss.hp < boss.maxHp * 0.5) {
      this.bossMesh.position.y += Math.sin(t * 9) * 0.02;
    }
  }

  clear(): void {
    for (const enemy of this.list) {
      this.removeEnemySprite(enemy);
      if (enemy.slot >= 0 && enemy.type !== 'boss') this.visuals[enemy.type].release(enemy.slot);
    }
    this.list.length = 0;
    for (let i = 0; i < this.projectiles.length; i++) {
      const p = this.projectiles[i]!;
      p.active = false;
      p.pos.set(0, -999, 0);
      this.projMesh.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0));
    }
    this.projMesh.instanceMatrix.needsUpdate = true;
    if (this.bossMesh) {
      this.scene.remove(this.bossMesh);
      this.bossMesh.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mat = obj.material;
          if (Array.isArray(mat)) mat.forEach((mm) => mm.dispose());
          else mat.dispose();
        }
      });
      this.bossMesh = null;
      this.bossSword = null;
      this.bossHalo = null;
      this.bossWings = [];
    }
    if (this.laser) {
      this.scene.remove(this.laser.mesh);
      this.laser.mesh.geometry.dispose();
      (this.laser.mesh.material as THREE.Material).dispose();
      this.laser = null;
    }
  }

  dispose(): void {
    this.clear();
    clearEnemySpriteTextures();
    for (const type of Object.keys(this.visuals) as EnemyType[]) {
      this.visuals[type].dispose(this.scene);
    }
    this.scene.remove(this.projMesh);
    this.projMesh.geometry.dispose();
    (this.projMesh.material as THREE.Material).dispose();
    this.projMesh.dispose();
  }
}

export { CFG as ENEMY_CFG };
export const BOSS_ARENA_CENTER = new THREE.Vector3(0, 0, -112);
export const isBossAlive = (manager: EnemyManager): boolean => manager.getBoss() !== null;
export const randomEnemyType = (): EnemyType => {
  const pool: EnemyType[] = ['filth', 'stray', 'schism', 'streetcleaner', 'soldier', 'drone', 'sentry', 'cerberus'];
  return pool[randInt(0, pool.length - 1)]!;
};
