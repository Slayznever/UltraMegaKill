// Les niveaux : Prelude, Le Coffre et La Fournaise.
// Trois zones séparées dans le même monde, avec des énigmes à interrupteurs.
// Géométrie procédurale low-poly, sans rechargement de scène.

import * as THREE from 'three';
import type { World, Box } from '../engine/physics';
import type { TextureSet } from '../engine/textures';
import type { Fx } from '../fx/fx';
import { clamp, rand } from '../engine/mathx';

export interface LevelHooks {
  onQuote: () => void;
  onRoom1: () => void;
  onRoom2: () => void;
  onArena: () => void;
  onBoss: () => void;
  onCheckpoint: (index: number, pos: THREE.Vector3, yaw: number) => void;
  onSecret: () => void;
  onBarrel: (pos: THREE.Vector3) => void;
  onPuzzleProgress: (level: number, active: number, total: number, reset: boolean) => void;
  onPuzzleSolved: (level: number) => void;
  onLevelComplete: (level: number) => void;
}

export interface Checkpoint {
  pos: THREE.Vector3;
  yaw: number;
  active: boolean;
  mesh: THREE.Mesh;
  ring: THREE.Mesh;
}

interface Destructible {
  box: Box;
  mesh: THREE.Mesh;
  kind: 'grate' | 'barrel' | 'pillar';
  hp: number;
  maxHp: number;
}

interface BloodZone {
  pos: THREE.Vector3;
  radius: number;
  heal: number;
}

interface PuzzleSwitch {
  mesh: THREE.Mesh;
  box: Box;
  index: number;
  active: boolean;
  color: number;
  material: THREE.MeshBasicMaterial;
}

interface PuzzleState {
  level: number;
  switches: PuzzleSwitch[];
  gate: THREE.Mesh;
  gateBox: Box;
  gateClosedY: number;
  gateOpenY: number;
  exit: THREE.Mesh;
  exitPos: THREE.Vector3;
  solved: boolean;
  completed: boolean;
  order: number[] | null;
  next: number;
}

export interface LevelInfo {
  index: number;
  name: string;
  subtitle: string;
  start: THREE.Vector3;
  yaw: number;
  objective: string;
}

export const ARENA_CENTER = new THREE.Vector3(0, 0, -80);
export const BOSS_CENTER = new THREE.Vector3(0, -40, -124);
export const START_POS = new THREE.Vector3(0, 0, 14);

export const LEVELS: LevelInfo[] = [
  {
    index: 0,
    name: 'PRELUDE',
    subtitle: 'THE MOUTH OF HELL',
    start: START_POS.clone(),
    yaw: 0,
    objective: 'TROUVE LA SORTIE. DESCENDS.',
  },
  {
    index: 1,
    name: 'LE COFFRE',
    subtitle: 'GREED / THE VAULT',
    start: new THREE.Vector3(80, 0, 14),
    yaw: 0,
    objective: 'TROUVE ET TIRE SUR LES TROIS INTERRUPTEURS.',
  },
  {
    index: 2,
    name: 'LA FOURNAISE',
    subtitle: 'HERESY / THE FURNACE',
    start: new THREE.Vector3(160, 0, 14),
    yaw: 0,
    objective: 'ACTIVE LES SCEAUX DANS L’ORDRE : BLEU → ROUGE → JAUNE.',
  },
];

export class Level {
  readonly group = new THREE.Group();
  readonly checkpoints: Checkpoint[] = [];
  readonly destructibles: Destructible[] = [];
  arenaClosed = false;
  grateBroken = false;
  private scene: THREE.Scene;
  private world: World;
  private tex: TextureSet;
  private fx: Fx;
  private hooks: LevelHooks;
  private mats: Map<string, THREE.MeshLambertMaterial> = new Map();
  private gate: THREE.Mesh | null = null;
  private gateBox: Box | null = null;
  private secretObject: THREE.Group | null = null;
  private secretFound = false;
  private quoteFired = false;
  private room1Fired = false;
  private room2Fired = false;
  private arenaFired = false;
  private bossFired = false;
  private steamTimer = 0;
  private steamVents: THREE.Vector3[] = [];
  private bloodZones: BloodZone[] = [];
  private bloodPlanes: THREE.Mesh[] = [];
  private conveyorBelts: THREE.Mesh[] = [];
  private time = 0;
  private barrierWall: Box | null = null;
  private bossGateBox: Box | null = null;
  private bossGateMesh: THREE.Mesh | null = null;
  private activeLevel = 0;
  private puzzles = new Map<number, PuzzleState>();

  constructor(scene: THREE.Scene, world: World, tex: TextureSet, fx: Fx, hooks: LevelHooks) {
    this.scene = scene;
    this.world = world;
    this.tex = tex;
    this.fx = fx;
    this.hooks = hooks;
    scene.add(this.group);
    this.build();
  }

  private mat(kind: 'rust' | 'concrete' | 'steel' | 'grate' | 'blood'): THREE.MeshLambertMaterial {
    const existing = this.mats.get(kind);
    if (existing) return existing;
    const map =
      kind === 'rust'
        ? this.tex.rust
        : kind === 'concrete'
          ? this.tex.concrete
          : kind === 'steel'
            ? this.tex.steel
            : kind === 'grate'
              ? this.tex.grate
              : this.tex.blood;
    const m = new THREE.MeshLambertMaterial({
      map,
      color: kind === 'blood' ? 0x7a0a10 : kind === 'grate' ? 0x8a8a86 : 0xffffff,
      emissive: kind === 'blood' ? 0x1a0002 : 0x0d0a08,
      flatShading: true,
      transparent: kind === 'grate',
      alphaTest: kind === 'grate' ? 0.35 : 0,
      side: THREE.DoubleSide,
    });
    this.mats.set(kind, m);
    return m;
  }

  // Solide : mesh + collider AABB.
  private solid(
    cx: number,
    baseY: number,
    cz: number,
    sx: number,
    sy: number,
    sz: number,
    kind: 'rust' | 'concrete' | 'steel' | 'grate' | 'blood' = 'rust',
    collide = true,
    tag = 'world',
  ): { mesh: THREE.Mesh; box: Box | null } {
    const geo = new THREE.BoxGeometry(sx, sy, sz);
    // Densitée de texture homogène sur toutes les faces.
    const uv = geo.attributes.uv;
    const dims: [number, number][] = [
      [sz, sy],
      [sz, sy],
      [sx, sz],
      [sx, sz],
      [sx, sy],
      [sx, sy],
    ];
    for (let f = 0; f < 6; f++) {
      const d = dims[f]!;
      for (let k = 0; k < 4; k++) {
        const i = f * 4 + k;
        uv.setXY(i, uv.getX(i) * Math.max(1, d[0] / 3), uv.getY(i) * Math.max(1, d[1] / 3));
      }
    }
    uv.needsUpdate = true;
    const mesh = new THREE.Mesh(geo, this.mat(kind));
    mesh.position.set(cx, baseY + sy / 2, cz);
    mesh.receiveShadow = false;
    mesh.castShadow = false;
    this.group.add(mesh);
    let box: Box | null = null;
    if (collide) {
      box = this.world.addBox(
        new THREE.Vector3(cx - sx / 2, baseY, cz - sz / 2),
        new THREE.Vector3(cx + sx / 2, baseY + sy, cz + sz / 2),
        tag,
      );
    }
    return { mesh, box };
  }

  private wallX(x: number, z0: number, z1: number, y0: number, height: number, kind: 'rust' | 'concrete' = 'rust'): void {
    const len = Math.abs(z1 - z0);
    this.solid(x, y0, (z0 + z1) / 2, 0.6, height, len, kind);
  }

  private wallZ(z: number, x0: number, x1: number, y0: number, height: number, kind: 'rust' | 'concrete' = 'rust'): void {
    const len = Math.abs(x1 - x0);
    this.solid((x0 + x1) / 2, y0, z, len, height, 0.6, kind);
  }

  private floor(x0: number, x1: number, z0: number, z1: number, y: number, kind: 'rust' | 'concrete' | 'steel' = 'concrete'): void {
    this.solid((x0 + x1) / 2, y - 0.6, (z0 + z1) / 2, Math.abs(x1 - x0), 0.6, Math.abs(z1 - z0), kind);
  }

  private ceiling(x0: number, x1: number, z0: number, z1: number, y: number): void {
    this.solid((x0 + x1) / 2, y, (z0 + z1) / 2, Math.abs(x1 - x0), 0.5, Math.abs(z1 - z0), 'concrete');
  }

  private light(pos: THREE.Vector3, color: number, intensity: number, distance: number): void {
    const l = new THREE.PointLight(color, intensity, distance, 1.8);
    l.position.copy(pos);
    this.group.add(l);
  }

  private decoPipe(x: number, y: number, z: number, length: number, radius: number, axis: 'x' | 'y' | 'z'): void {
    const geo = new THREE.CylinderGeometry(radius, radius, length, 6);
    const mesh = new THREE.Mesh(geo, this.mat('steel'));
    if (axis === 'x') mesh.rotation.z = Math.PI / 2;
    if (axis === 'z') mesh.rotation.x = Math.PI / 2;
    mesh.position.set(x, y, z);
    this.group.add(mesh);
  }

  private build(): void {
    // ---------------------------------------------------------- SAS D’ENTRÉE
    this.floor(-3.2, 3.2, 0, 17, 0, 'steel');
    this.ceiling(-3.2, 3.2, 0, 17, 4.6);
    this.wallX(-3.2, 0, 17, 0, 4.6);
    this.wallX(3.2, 0, 17, 0, 4.6);
    this.wallZ(17, -3.2, 3.2, 0, 4.6);
    this.wallZ(2, -3.2, -2.4, 0, 4.6);
    this.wallZ(2, 2.4, 3.2, 0, 4.6);
    // Porte encadrée (le passage reste ouvert).
    this.solid(0, 4, 2, 5.4, 0.6, 0.7, 'steel');
    this.solid(-2.85, 0, 2, 0.7, 4, 0.7, 'steel');
    this.solid(2.85, 0, 2, 0.7, 4, 0.7, 'steel');
    this.light(new THREE.Vector3(0, 3.8, 8), 0xffd8a8, 26, 18);
    this.light(new THREE.Vector3(0, 3.2, 2), 0xff3020, 10, 8);
    this.light(new THREE.Vector3(0, 3.9, 13), 0xffc090, 14, 10);
    this.light(new THREE.Vector3(0, 3.4, -3.5), 0xffa060, 18, 12);
    this.decoPipe(-2.7, 3.6, 9, 12, 0.12, 'z');
    this.decoPipe(2.7, 3.9, 9, 12, 0.08, 'z');
    for (let i = 0; i < 5; i++) {
      this.steamVents.push(new THREE.Vector3(-2.6, 0.1, 5 + i * 2.4));
    }
    // Convoyeur décoratif.
    const belt = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.18, 6), this.mat('steel'));
    belt.position.set(1.9, 0.9, 7.5);
    this.group.add(belt);
    this.conveyorBelts.push(belt);
    for (let i = 0; i < 6; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.06, 0.6), this.mat('rust'));
      slat.position.set(1.9, 1.0, 5 + i * 1);
      this.group.add(slat);
    }

    // --------------------------------------------------------------- SALLE 1
    this.floor(-12, 12, -24, 0, 0);
    this.ceiling(-12, 12, -24, 0, 9);
    this.wallX(-12, -24, 0, 0, 9);
    this.wallX(12, -24, 0, 0, 9);
    this.wallZ(0, -12, -3, 0, 9);
    this.wallZ(0, 3, 12, 0, 9);
    this.wallZ(-24, -12, -2.5, 0, 9);
    this.wallZ(-24, 2.5, 12, 0, 9);
    this.light(new THREE.Vector3(0, 7.5, -6), 0xffd0a0, 60, 26);
    this.light(new THREE.Vector3(-7, 6, -18), 0xa0c8ff, 26, 18);
    this.light(new THREE.Vector3(7, 5, -12), 0xff5030, 18, 14);
    this.light(new THREE.Vector3(0, 8.2, -18), 0xffc890, 40, 22);
    this.light(new THREE.Vector3(-9, 8.2, -8), 0xffb070, 26, 18);
    // Luminaires visibles au plafond.
    for (const [lx, lz] of [[0, -6], [-9, -8], [0, -18]] as [number, number][]) {
      const fixture = new THREE.Mesh(
        new THREE.BoxGeometry(1.6, 0.12, 0.4),
        new THREE.MeshBasicMaterial({ color: 0xffe0b0 }),
      );
      fixture.position.set(lx, 8.85, lz);
      this.group.add(fixture);
    }
    // Broyeur décoratif (cylindre à dents).
    const grinder = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 4, 8), this.mat('steel'));
    grinder.rotation.z = Math.PI / 2;
    grinder.position.set(-8.5, 2.2, -10);
    this.group.add(grinder);
    for (let i = 0; i < 8; i++) {
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.25, 0.25), this.mat('rust'));
      tooth.position.set(-8.5, 2.2, -10);
      tooth.rotation.x = (i / 8) * Math.PI * 2;
      tooth.rotation.y = (i / 8) * Math.PI;
      this.group.add(tooth);
    }
    // Caisses.
    for (let i = 0; i < 5; i++) {
      const s = rand(0.8, 1.4);
      this.solid(
        rand(4, 9),
        0,
        rand(-21, -15),
        s,
        s,
        s,
        'rust',
        true,
        'crate',
      );
    }
    for (let i = 0; i < 4; i++) this.steamVents.push(new THREE.Vector3(rand(-10, 10), 0.1, rand(-22, -2)));

    // Couloir entre la salle 1 et la salle 2 (le sol ne doit jamais manquer).
    this.floor(-3.2, 3.2, -32, -24, 0, 'rust');
    this.ceiling(-3.2, 3.2, -32, -24, 4.6);
    this.wallX(-3.2, -32, -24, 0, 4.6);
    this.wallX(3.2, -32, -24, 0, 4.6);
    this.light(new THREE.Vector3(0, 3.8, -28), 0xffb080, 18, 11);

    // --------------------------------------------------------------- SALLE 2
    this.floor(-13, 13, -58, -32, 0);
    this.ceiling(-13, 13, -58, -32, 22);
    this.wallX(-13, -58, -45.5, 0, 22);
    this.wallX(-13, -41.5, -32, 0, 22);
    this.wallX(13, -58, -45, 0, 22);
    this.wallX(13, -42, -32, 0, 22);
    this.wallZ(-32, -13, -2.5, 0, 22);
    this.wallZ(-32, 2.5, 13, 0, 22);
    this.wallZ(-58, -13, -2.5, 0, 22);
    this.wallZ(-58, 2.5, 13, 0, 22);
    // Plateformes pour le saut mural / la visée verticale.
    this.solid(-5, 4, -36, 6, 0.5, 4, 'steel');
    this.solid(5, 8, -40, 6, 0.5, 4, 'steel');
    this.solid(-5, 12, -44, 6, 0.5, 4, 'steel');
    this.solid(6, 16, -49, 6, 0.5, 4.5, 'steel');
    this.solid(-8, 9, -53, 4, 0.5, 3, 'steel');
    // Piliers de soutien.
    this.solid(-10.6, 0, -48, 1.4, 22, 1.4, 'concrete');
    this.solid(10.6, 0, -36, 1.4, 22, 1.4, 'concrete');
    this.light(new THREE.Vector3(0, 16, -45), 0xffe0b0, 80, 34);
    this.light(new THREE.Vector3(-7, 5, -50), 0xff4020, 26, 16);
    this.light(new THREE.Vector3(7, 10, -36), 0x90c0ff, 26, 18);
    for (let i = 0; i < 5; i++) this.steamVents.push(new THREE.Vector3(rand(-11, 11), 0.1, rand(-56, -34)));
    this.decoPipe(-12.4, 3, -45, 26, 0.16, 'z');

    // Couloir entre la salle 2 et la salle 3.
    this.floor(-3.2, 3.2, -66, -58, 0, 'rust');
    this.ceiling(-3.2, 3.2, -66, -58, 4.6);
    this.wallX(-3.2, -66, -58, 0, 4.6);
    this.wallX(3.2, -66, -58, 0, 4.6);
    this.light(new THREE.Vector3(0, 3.8, -62), 0xffb080, 16, 10);

    // ---------------------------------------------------------- COULOIR SECRET
    this.floor(13, 22, -46, -42, 0, 'steel');
    this.ceiling(13, 22, -46, -42, 3.4);
    this.wallZ(-46, 13, 22, 0, 3.4);
    this.wallZ(-42, 13, 22, 0, 3.4);
    this.wallX(22, -46, -42, 0, 3.4);
    // Grille cassable.
    const grate = this.solid(13, 0, -44, 0.35, 3.4, 4, 'grate', true, 'grate');
    if (grate.box) {
      grate.box.hp = 2;
      grate.box.maxHp = 2;
      this.destructibles.push({ box: grate.box, mesh: grate.mesh, kind: 'grate', hp: 2, maxHp: 2 });
    }
    this.light(new THREE.Vector3(18, 2.6, -44), 0x60d0ff, 20, 12);
    // Objet de lore : un crâne de machine sur un socle.
    const lore = new THREE.Group();
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.7, 1, 6), this.mat('steel'));
    base.position.y = 0.5;
    const skull = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, 0.7), this.mat('concrete'));
    skull.position.y = 1.55;
    const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.1), new THREE.MeshBasicMaterial({ color: 0xff2010 }));
    eyeL.position.set(-0.18, 1.62, 0.37);
    const eyeR = eyeL.clone();
    eyeR.position.x = 0.18;
    lore.add(base, skull, eyeL, eyeR);
    lore.position.set(20, 0, -44);
    this.group.add(lore);
    this.secretObject = lore;

    // ---------------------------------------------------------------- SALLE 3
    this.floor(-16, 16, -94, -66, 0);
    this.ceiling(-16, 16, -94, -66, 12);
    this.wallX(-16, -94, -66, 0, 12);
    this.wallX(16, -94, -66, 0, 12);
    this.wallZ(-66, -16, -2.5, 0, 12);
    this.wallZ(-66, 2.5, 16, 0, 12);
    this.wallZ(-94, -16, -2.5, 0, 12);
    this.wallZ(-94, 2.5, 16, 0, 12);
    this.light(new THREE.Vector3(0, 10, -80), 0xff4030, 70, 34);
    this.light(new THREE.Vector3(-11, 6, -72), 0xffc080, 30, 20);
    this.light(new THREE.Vector3(11, 6, -88), 0xffc080, 30, 20);
    // Barils explosifs.
    const barrelSpots: [number, number][] = [
      [-12, -72],
      [12, -72],
      [-12, -88],
      [12, -88],
      [0, -90],
      [-6, -76],
      [7, -85],
    ];
    for (const [bx, bz] of barrelSpots) {
      const b = this.solid(bx, 0, bz, 1.1, 1.4, 1.1, 'rust', true, 'barrel');
      if (b.box) {
        b.box.hp = 2;
        b.box.maxHp = 2;
        this.destructibles.push({ box: b.box, mesh: b.mesh, kind: 'barrel', hp: 2, maxHp: 2 });
      }
    }
    // Porte d'arène qui se ferme pendant les vagues.
    const gate = this.solid(0, 0, -66, 5.4, 6.5, 0.5, 'steel', true, 'gate');
    gate.mesh.visible = false;
    if (gate.box) gate.box.alive = false;
    this.gate = gate.mesh;
    this.gateBox = gate.box;
    // Barrière invisible de l'autre côté (le passage vers le puits reste fermé pendant les vagues).
    const barrier = this.world.addBox(
      new THREE.Vector3(-3, 0, -93.6),
      new THREE.Vector3(3, 8, -93.0),
      'barrier',
    );
    barrier.alive = false;
    this.barrierWall = barrier;

    // ------------------------------------------------------- PUITS DE DESCENTE
    this.floor(-7, 7, -100, -94, -40, 'steel');
    this.wallX(-7, -100, -94, -40, 40);
    this.wallX(7, -100, -94, -40, 40);
    this.wallZ(-94, -7, -2.5, -40, 40);
    this.wallZ(-94, 2.5, 7, -40, 40);
    // Plateformes en spirale.
    this.solid(-3, -8, -96.5, 6, 0.5, 3.4, 'steel');
    this.solid(3.4, -16, -99, 5.5, 0.5, 3.2, 'steel');
    this.solid(-3.6, -24, -95.5, 5, 0.5, 3, 'steel');
    this.solid(2.8, -32, -98.5, 5.5, 0.5, 3.4, 'steel');
    this.light(new THREE.Vector3(0, -6, -97), 0xff5030, 26, 22);
    this.light(new THREE.Vector3(0, -36, -97), 0xff1a10, 40, 20);
    for (let i = 0; i < 6; i++) this.steamVents.push(new THREE.Vector3(rand(-5, 5), rand(-30, -5), rand(-99, -95)));
    // Sang au fond.
    const blood = new THREE.Mesh(new THREE.CircleGeometry(6.5, 20), new THREE.MeshBasicMaterial({
      color: 0x8a050c,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    }));
    blood.rotation.x = -Math.PI / 2;
    blood.position.set(0, -39.9, -97);
    this.group.add(blood);
    this.bloodPlanes.push(blood);
    this.bloodZones.push({ pos: new THREE.Vector3(0, -40, -97), radius: 6.5, heal: 8 });
    this.fx.bloodPool(new THREE.Vector3(0, -40, -97), 12);

    // --------------------------------------------------------- ARÈNE DU BOSS
    const arenaFloor = new THREE.Mesh(
      new THREE.CylinderGeometry(24, 24, 1.2, 28),
      this.mat('concrete'),
    );
    arenaFloor.position.set(0, -40.6, -124);
    this.group.add(arenaFloor);
    // Collider du sol : boîte large.
    this.world.addBox(new THREE.Vector3(-24, -41.2, -148), new THREE.Vector3(24, -39.98, -100), 'world');
    // Litage du sol en cercle (approximation par segments).
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const x = Math.cos(a) * 23.6;
      const z = -124 + Math.sin(a) * 23.6;
      // Laisse béante l’entrée nord (le puits débouche ici).
      if (Math.abs(x) < 6.5 && z > -106) continue;
      const w = 7.2;
      const d = 1.8;
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, 14, d), this.mat('rust'));
      mesh.position.set(x, -33, z);
      mesh.rotation.y = -a;
      this.group.add(mesh);
      // Collider AABB recouvrant, sans trous.
      const halfX = Math.abs(Math.cos(a)) * (w / 2) + Math.abs(Math.sin(a)) * (d / 2) + 0.6;
      const halfZ = Math.abs(Math.sin(a)) * (w / 2) + Math.abs(Math.cos(a)) * (d / 2) + 0.6;
      this.world.addBox(
        new THREE.Vector3(x - halfX, -40, z - halfZ),
        new THREE.Vector3(x + halfX, -26, z + halfZ),
        'world',
      );
    }
    // Piliers destructibles.
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.4;
      const px = Math.cos(a) * 13;
      const pz = -124 + Math.sin(a) * 13;
      const p = this.solid(px, -40, pz, 2, 9, 2, 'concrete', true, 'pillar');
      if (p.box) {
        p.box.hp = 24;
        p.box.maxHp = 24;
        this.destructibles.push({ box: p.box, mesh: p.mesh, kind: 'pillar', hp: 24, maxHp: 24 });
      }
    }
    // Sang au sol, qui bouge.
    const arenaBlood = new THREE.Mesh(
      new THREE.CircleGeometry(22, 26),
      new THREE.MeshBasicMaterial({ color: 0x8c050c, transparent: true, opacity: 0.5, depthWrite: false }),
    );
    arenaBlood.rotation.x = -Math.PI / 2;
    arenaBlood.position.set(0, -39.97, -124);
    this.group.add(arenaBlood);
    this.bloodPlanes.push(arenaBlood);
    this.bloodZones.push({ pos: BOSS_CENTER.clone(), radius: 21, heal: 6 });
    this.light(new THREE.Vector3(0, -26, -124), 0xffdfa0, 120, 50);
    this.light(new THREE.Vector3(-16, -34, -114), 0xff2a20, 50, 24);
    this.light(new THREE.Vector3(16, -34, -134), 0xff2a20, 50, 24);
    this.light(new THREE.Vector3(-14, -33, -136), 0xffb070, 40, 26);
    this.light(new THREE.Vector3(14, -33, -112), 0xffb070, 40, 26);
    this.light(new THREE.Vector3(0, -34, -146), 0xff5030, 45, 28);
    // Trône brisé / autel.
    this.solid(0, -40, -143, 5, 2.4, 3, 'steel');
    this.solid(-2, -40, -144, 0.8, 5, 0.8, 'steel');
    this.solid(2, -40, -144, 0.8, 5, 0.8, 'steel');
    // Porte du boss (se referme pendant le combat).
    const bg = this.solid(0, -40, -100, 6, 9, 0.6, 'steel', true, 'gate');
    bg.mesh.visible = false;
    if (bg.box) bg.box.alive = false;
    this.bossGateMesh = bg.mesh;
    this.bossGateBox = bg.box;

    // ------------------------------------------------------------ CHECKPOINTS
    this.addCheckpoint(new THREE.Vector3(0, 0, -3), Math.PI, 0);
    this.addCheckpoint(new THREE.Vector3(0, 0, -63), Math.PI, 1);
    this.addCheckpoint(new THREE.Vector3(0, -40, -99), Math.PI, 2);

    // Détails supplémentaires dans Prelude : tuyaux et caisses près du sas.
    this.decoPipe(2.8, 2.4, 8, 10, 0.1, 'z');
    this.solid(-2.2, 0, 6, 1.1, 1.1, 1.1, 'rust', true, 'crate');
    this.solid(2.4, 0, 11, 0.9, 0.9, 0.9, 'rust', true, 'crate');

    this.buildVault();
    this.buildFurnace();
  }

  // ------------------------------------------------------------- LE COFFRE
  private buildVault(): void {
    const x = 80;
    // Sas d'entrée.
    this.floor(x - 4, x + 4, 0, 17, 0, 'steel');
    this.ceiling(x - 4, x + 4, 0, 17, 4.6);
    this.wallX(x - 4, 0, 17, 0, 4.6);
    this.wallX(x + 4, 0, 17, 0, 4.6);
    this.wallZ(17, x - 4, x + 4, 0, 4.6);
    this.wallZ(0, x - 4, x - 2.5, 0, 4.6);
    this.wallZ(0, x + 2.5, x + 4, 0, 4.6);
    this.light(new THREE.Vector3(x, 3.8, 8), 0xffd8a8, 24, 16);
    this.decoPipe(x - 3.5, 3.6, 8, 12, 0.12, 'z');
    this.decoPipe(x + 3.5, 3.9, 8, 12, 0.08, 'z');

    // Salle du coffre.
    this.floor(x - 12, x + 12, -26, 0, 0);
    this.ceiling(x - 12, x + 12, -26, 0, 10);
    this.wallX(x - 12, -26, 0, 0, 10);
    this.wallX(x + 12, -26, 0, 0, 10);
    this.wallZ(0, x - 12, x - 2.5, 0, 10);
    this.wallZ(0, x + 2.5, x + 12, 0, 10);
    this.wallZ(-26, x - 12, x - 3, 0, 10);
    this.wallZ(-26, x + 3, x + 12, 0, 10);
    this.light(new THREE.Vector3(x, 8, -8), 0xffc890, 50, 26);
    this.light(new THREE.Vector3(x - 8, 4, -20), 0xff4020, 20, 14);
    this.light(new THREE.Vector3(x + 8, 4, -20), 0x60a0ff, 20, 14);
    this.decoPipe(x - 11.4, 4, -13, 22, 0.16, 'z');
    this.decoPipe(x + 11.4, 6, -13, 22, 0.12, 'z');

    // Chambre du portail.
    this.floor(x - 6, x + 6, -40, -26, 0, 'steel');
    this.ceiling(x - 6, x + 6, -40, -26, 6);
    this.wallX(x - 6, -40, -26, 0, 6);
    this.wallX(x + 6, -40, -26, 0, 6);
    this.wallZ(-40, x - 6, x + 6, 0, 6);
    this.light(new THREE.Vector3(x, 4.5, -33), 0x60d0ff, 30, 18);

    // Porte verrouillée et portail de sortie.
    const gate = this.solid(x, 0, -26, 6, 6, 0.6, 'steel', true, 'puzzle-gate');
    const exit = new THREE.Mesh(
      new THREE.TorusGeometry(1.6, 0.18, 8, 24),
      new THREE.MeshBasicMaterial({ color: 0x60d0ff, transparent: true, opacity: 0.9 }),
    );
    exit.position.set(x, 2.2, -35);
    exit.visible = false;
    this.group.add(exit);
    const puzzle: PuzzleState = {
      level: 1,
      switches: [],
      gate: gate.mesh,
      gateBox: gate.box!,
      gateClosedY: gate.mesh.position.y,
      gateOpenY: gate.mesh.position.y + 5,
      exit,
      exitPos: new THREE.Vector3(x, 0, -35),
      solved: false,
      completed: false,
      order: null,
      next: 0,
    };
    this.puzzles.set(1, puzzle);
    this.addPuzzleSwitch(puzzle, 0, new THREE.Vector3(x - 11.6, 2.2, -8), 0xff3020);
    this.addPuzzleSwitch(puzzle, 1, new THREE.Vector3(x + 11.6, 2.2, -8), 0x40a0ff);
    this.addPuzzleSwitch(puzzle, 2, new THREE.Vector3(x, 2.2, -24.8), 0xffd040);

    // Caisses, plateformes et sang.
    for (let i = 0; i < 6; i++) {
      const s = rand(0.8, 1.5);
      this.solid(x + rand(-9, 9), 0, rand(-22, -4), s, s, s, 'rust', true, 'crate');
    }
    this.solid(x - 6, 0, -14, 3, 1.2, 3, 'steel');
    this.solid(x + 6, 0, -18, 3, 1.2, 3, 'steel');
    const blood = new THREE.Mesh(
      new THREE.CircleGeometry(4, 18),
      new THREE.MeshBasicMaterial({ color: 0x8a050c, transparent: true, opacity: 0.7, depthWrite: false }),
    );
    blood.rotation.x = -Math.PI / 2;
    blood.position.set(x, 0.02, -12);
    this.group.add(blood);
    this.bloodPlanes.push(blood);
    this.bloodZones.push({ pos: new THREE.Vector3(x, 0, -12), radius: 4, heal: 5 });
  }

  // ----------------------------------------------------------- LA FOURNAISE
  private buildFurnace(): void {
    const x = 160;
    // Sas d'entrée.
    this.floor(x - 4, x + 4, 0, 17, 0, 'steel');
    this.ceiling(x - 4, x + 4, 0, 17, 4.6);
    this.wallX(x - 4, 0, 17, 0, 4.6);
    this.wallX(x + 4, 0, 17, 0, 4.6);
    this.wallZ(17, x - 4, x + 4, 0, 4.6);
    this.wallZ(0, x - 4, x - 2.5, 0, 4.6);
    this.wallZ(0, x + 2.5, x + 4, 0, 4.6);
    this.light(new THREE.Vector3(x, 3.8, 8), 0xffb080, 24, 16);
    this.decoPipe(x - 3.5, 3.6, 8, 12, 0.12, 'z');

    // Arène de la fournaise.
    this.floor(x - 15, x + 15, -30, 0, 0, 'rust');
    this.ceiling(x - 15, x + 15, -30, 0, 14);
    this.wallX(x - 15, -30, 0, 0, 14);
    this.wallX(x + 15, -30, 0, 0, 14);
    this.wallZ(0, x - 15, x - 2.5, 0, 14);
    this.wallZ(0, x + 2.5, x + 15, 0, 14);
    this.wallZ(-30, x - 15, x - 3, 0, 14);
    this.wallZ(-30, x + 3, x + 15, 0, 14);
    this.light(new THREE.Vector3(x, 11, -12), 0xff4020, 80, 38);
    this.light(new THREE.Vector3(x - 10, 6, -22), 0xffc080, 30, 20);
    this.light(new THREE.Vector3(x + 10, 6, -22), 0xffc080, 30, 20);
    this.decoPipe(x - 14.4, 5, -15, 26, 0.18, 'z');
    this.decoPipe(x + 14.4, 8, -15, 26, 0.14, 'z');

    // Chambre du portail.
    this.floor(x - 6, x + 6, -44, -30, 0, 'steel');
    this.ceiling(x - 6, x + 6, -44, -30, 6);
    this.wallX(x - 6, -44, -30, 0, 6);
    this.wallX(x + 6, -44, -30, 0, 6);
    this.wallZ(-44, x - 6, x + 6, 0, 6);
    this.light(new THREE.Vector3(x, 4.5, -37), 0xffd040, 30, 18);

    const gate = this.solid(x, 0, -30, 6, 6, 0.6, 'steel', true, 'puzzle-gate');
    const exit = new THREE.Mesh(
      new THREE.TorusGeometry(1.6, 0.18, 8, 24),
      new THREE.MeshBasicMaterial({ color: 0xffd040, transparent: true, opacity: 0.9 }),
    );
    exit.position.set(x, 2.2, -39);
    exit.visible = false;
    this.group.add(exit);
    const puzzle: PuzzleState = {
      level: 2,
      switches: [],
      gate: gate.mesh,
      gateBox: gate.box!,
      gateClosedY: gate.mesh.position.y,
      gateOpenY: gate.mesh.position.y + 5,
      exit,
      exitPos: new THREE.Vector3(x, 0, -39),
      solved: false,
      completed: false,
      order: [1, 0, 2],
      next: 0,
    };
    this.puzzles.set(2, puzzle);
    this.addPuzzleSwitch(puzzle, 0, new THREE.Vector3(x - 14.6, 2.2, -8), 0xff3020);
    this.addPuzzleSwitch(puzzle, 1, new THREE.Vector3(x + 14.6, 2.2, -8), 0x40a0ff);
    this.addPuzzleSwitch(puzzle, 2, new THREE.Vector3(x, 2.2, -28.8), 0xffd040);

    // Piliers, barils, caisses et sang.
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      this.solid(x + Math.cos(a) * 9, 0, -15 + Math.sin(a) * 9, 2, 7, 2, 'concrete');
    }
    for (const [bx, bz] of [[x - 11, -6], [x + 11, -6], [x - 11, -24], [x + 11, -24]] as [number, number][]) {
      const b = this.solid(bx, 0, bz, 1.1, 1.4, 1.1, 'rust', true, 'barrel');
      if (b.box) {
        b.box.hp = 2;
        b.box.maxHp = 2;
        this.destructibles.push({ box: b.box, mesh: b.mesh, kind: 'barrel', hp: 2, maxHp: 2 });
      }
    }
    for (let i = 0; i < 5; i++) {
      const s = rand(0.8, 1.4);
      this.solid(x + rand(-12, 12), 0, rand(-27, -3), s, s, s, 'rust', true, 'crate');
    }
    const blood = new THREE.Mesh(
      new THREE.CircleGeometry(6, 22),
      new THREE.MeshBasicMaterial({ color: 0x8c050c, transparent: true, opacity: 0.55, depthWrite: false }),
    );
    blood.rotation.x = -Math.PI / 2;
    blood.position.set(x, 0.02, -15);
    this.group.add(blood);
    this.bloodPlanes.push(blood);
    this.bloodZones.push({ pos: new THREE.Vector3(x, 0, -15), radius: 6, heal: 6 });
    for (let i = 0; i < 6; i++) this.steamVents.push(new THREE.Vector3(x + rand(-12, 12), 0.1, rand(-28, -2)));
  }

  private addPuzzleSwitch(puzzle: PuzzleState, index: number, pos: THREE.Vector3, color: number): void {
    const material = new THREE.MeshBasicMaterial({ color });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), material);
    mesh.position.copy(pos);
    this.group.add(mesh);
    // hp non nul : les tirs ne déclenchent onWorldHit que sur les boîtes avec hp > 0.
    // damageBox intercepte les interrupteurs avant toute déduction de PV.
    const box = this.world.addBox(
      new THREE.Vector3(pos.x - 0.45, pos.y - 0.45, pos.z - 0.45),
      new THREE.Vector3(pos.x + 0.45, pos.y + 0.45, pos.z + 0.45),
      'switch',
      9999,
    );
    this.light(pos.clone(), color, 8, 6);
    puzzle.switches.push({ mesh, box, index, active: false, color, material });
  }

  private resetPuzzle(puzzle: PuzzleState): void {
    puzzle.solved = false;
    puzzle.completed = false;
    puzzle.next = 0;
    for (const sw of puzzle.switches) {
      sw.active = false;
      sw.material.color.setHex(sw.color);
    }
    puzzle.gateBox.alive = true;
    puzzle.gate.position.y = puzzle.gateClosedY;
    puzzle.gate.visible = true;
    puzzle.exit.visible = false;
  }

  setActiveLevel(level: number): void {
    this.activeLevel = level;
    this.quoteFired = false;
    this.room1Fired = false;
    this.room2Fired = false;
    this.arenaFired = false;
    this.bossFired = false;
    this.secretFound = false;
    this.arenaClosed = false;
    for (const cp of this.checkpoints) cp.active = false;
    if (this.gate && this.gateBox) {
      this.gate.visible = false;
      this.gateBox.alive = false;
    }
    if (this.barrierWall) this.barrierWall.alive = false;
    if (this.bossGateMesh && this.bossGateBox) {
      this.bossGateMesh.visible = false;
      this.bossGateBox.alive = false;
    }
    const puzzle = this.puzzles.get(level);
    if (puzzle) this.resetPuzzle(puzzle);
  }

  private addCheckpoint(pos: THREE.Vector3, yaw: number, index: number): void {
    const mesh = new THREE.Mesh(
      new THREE.CircleGeometry(1.3, 16),
      new THREE.MeshBasicMaterial({ color: 0xff2020, transparent: true, opacity: 0.55, depthWrite: false }),
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(pos.x, pos.y + 0.02, pos.z);
    this.group.add(mesh);
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.3, 1.45, 16),
      new THREE.MeshBasicMaterial({ color: 0xff5050, side: THREE.DoubleSide, transparent: true, opacity: 0.8 }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(pos.x, pos.y + 0.04, pos.z);
    this.group.add(ring);
    this.checkpoints.push({ pos: pos.clone(), yaw, active: false, mesh, ring });
    this.light(pos.clone().setY(pos.y + 1.4), 0xff2010, 8, 7);
    // Colonne de lumière : le checkpoint se lit de loin.
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.35, 7, 12, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xff2a20,
        transparent: true,
        opacity: 0.07,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    beam.position.set(pos.x, pos.y + 3.5, pos.z);
    this.group.add(beam);
  }

  // ---------------------------------------------------------------- update
  update(dt: number, playerPos: THREE.Vector3): void {
    this.time += dt;
    this.steamTimer -= dt;
    if (this.steamTimer <= 0) {
      this.steamTimer = 0.22;
      const vent = this.steamVents[Math.floor(Math.random() * this.steamVents.length)];
      if (vent) this.fx.steam(vent, 1);
    }
    for (const belt of this.conveyorBelts) {
      belt.position.z = 7.5 + Math.sin(this.time * 0.7) * 0.06;
    }
    // Sang : teinte et soin lent quand on marche dedans.
    for (const plane of this.bloodPlanes) {
      plane.rotation.z = Math.sin(this.time * 0.25) * 0.05;
      (plane.material as THREE.MeshBasicMaterial).opacity = 0.42 + Math.sin(this.time * 0.9) * 0.06;
    }
    for (const cp of this.checkpoints) {
      const pulse = 0.45 + Math.sin(this.time * 3) * 0.15;
      (cp.mesh.material as THREE.MeshBasicMaterial).opacity = cp.active ? pulse + 0.25 : pulse;
      (cp.ring.material as THREE.MeshBasicMaterial).opacity = cp.active ? 0.95 : 0.4;
      cp.ring.rotation.z += dt * 0.8;
    }
    if (this.secretObject) {
      this.secretObject.rotation.y += dt * 0.6;
      this.secretObject.position.y = Math.sin(this.time * 1.4) * 0.08;
    }
    if (this.gate) this.gate.position.y = clamp(this.gate.position.y, 0, 6.5);
    if (this.bossGateMesh) this.bossGateMesh.position.y += 0;

    // Portails d'énigme : rotation et détection de sortie.
    const activePuzzle = this.puzzles.get(this.activeLevel);
    for (const puzzle of this.puzzles.values()) {
      if (puzzle.exit.visible) {
        puzzle.exit.rotation.z += dt * 1.2;
        puzzle.exit.rotation.y += dt * 0.4;
      }
    }
    if (activePuzzle?.solved && !activePuzzle.completed && playerPos.distanceTo(activePuzzle.exitPos) < 2.4) {
      activePuzzle.completed = true;
      this.hooks.onLevelComplete(activePuzzle.level);
    }

    // Déclencheurs de Prelude uniquement.
    if (this.activeLevel === 0 && !this.quoteFired && playerPos.z < 1.4) {
      this.quoteFired = true;
      this.hooks.onQuote();
    }
    if (this.activeLevel === 0 && !this.room1Fired && playerPos.z < -1.5) {
      this.room1Fired = true;
      this.hooks.onRoom1();
    }
    if (this.activeLevel === 0 && !this.room2Fired && playerPos.z < -33) {
      this.room2Fired = true;
      this.hooks.onRoom2();
    }
    if (this.activeLevel === 0 && !this.arenaFired && playerPos.z < -67) {
      this.arenaFired = true;
      this.hooks.onArena();
    }
    if (this.activeLevel === 0 && !this.bossFired && playerPos.distanceTo(BOSS_CENTER) < 21) {
      this.bossFired = true;
      this.hooks.onBoss();
    }
    if (this.activeLevel === 0 && !this.secretFound && playerPos.x > 14.2 && playerPos.z > -46.5 && playerPos.z < -41.5) {
      this.secretFound = true;
      this.hooks.onSecret();
    }
    for (const cp of this.checkpoints) {
      if (cp.active) continue;
      const dx = playerPos.x - cp.pos.x;
      const dz = playerPos.z - cp.pos.z;
      if (Math.hypot(dx, dz) < 1.6 && Math.abs(playerPos.y - cp.pos.y) < 2) {
        cp.active = true;
        const idx = this.checkpoints.indexOf(cp);
        this.hooks.onCheckpoint(idx, cp.pos, cp.yaw);
        this.fx.ring(cp.pos.clone(), 2.2);
      }
    }
  }

  inBlood(pos: THREE.Vector3): boolean {
    for (const zone of this.bloodZones) {
      if (Math.hypot(pos.x - zone.pos.x, pos.z - zone.pos.z) < zone.radius && Math.abs(pos.y - zone.pos.y) < 1.6) {
        return true;
      }
    }
    return false;
  }

  bloodHeal(pos: THREE.Vector3): number {
    for (const zone of this.bloodZones) {
      if (Math.hypot(pos.x - zone.pos.x, pos.z - zone.pos.z) < zone.radius && Math.abs(pos.y - zone.pos.y) < 1.6) {
        return zone.heal;
      }
    }
    return 0;
  }

  setArenaClosed(closed: boolean): void {
    this.arenaClosed = closed;
    if (this.gate && this.gateBox) {
      this.gate.visible = true;
      this.gate.position.y = closed ? 3.25 : 9;
      this.gateBox.alive = closed;
      this.gateMeshSync();
    }
    if (this.barrierWall) this.barrierWall.alive = closed;
    if (this.bossGateMesh && this.bossGateBox) {
      // La porte du boss ne se ferme qu'à l'entrée du boss (gérée séparément).
      void this.bossGateMesh;
      void this.bossGateBox;
    }
  }

  private gateMeshSync(): void {
    if (!this.gate || !this.gateBox) return;
    if (this.gateBox.alive) {
      this.gate.position.y = 3.25;
    } else {
      this.gate.position.y = 6.6;
    }
  }

  setBossGateClosed(closed: boolean): void {
    if (this.bossGateMesh && this.bossGateBox) {
      this.bossGateMesh.visible = true;
      this.bossGateBox.alive = closed;
      this.bossGateMesh.position.y = closed ? -35.5 : -31;
    }
  }

  damageBox(box: Box, damage: number, hitPoint?: THREE.Vector3): boolean {
    for (const puzzle of this.puzzles.values()) {
      const sw = puzzle.switches.find((s) => s.box === box);
      if (!sw) continue;
      if (puzzle.solved || sw.active) return true;
      if (puzzle.order && puzzle.order[puzzle.next] !== sw.index) {
        for (const s of puzzle.switches) {
          s.active = false;
          s.material.color.setHex(s.color);
        }
        puzzle.next = 0;
        this.hooks.onPuzzleProgress(puzzle.level, 0, puzzle.switches.length, true);
        this.fx.sparks(hitPoint ?? sw.mesh.position.clone(), new THREE.Vector3(0, 1, 0), 10, 0xff3020);
        return true;
      }
      sw.active = true;
      sw.material.color.setHex(0xffffff);
      puzzle.next++;
      this.fx.sparks(hitPoint ?? sw.mesh.position.clone(), new THREE.Vector3(0, 1, 0), 10, sw.color);
      const active = puzzle.switches.filter((s) => s.active).length;
      this.hooks.onPuzzleProgress(puzzle.level, active, puzzle.switches.length, false);
      if (active === puzzle.switches.length) {
        puzzle.solved = true;
        puzzle.gateBox.alive = false;
        puzzle.gate.position.y = puzzle.gateOpenY;
        puzzle.exit.visible = true;
        this.hooks.onPuzzleSolved(puzzle.level);
      }
      return true;
    }
    const dest = this.destructibles.find((d) => d.box === box);
    if (!dest) return false;
    dest.hp -= damage;
    if (dest.hp > 0) {
      this.fx.sparks(hitPoint ?? dest.mesh.position.clone(), new THREE.Vector3(0, 1, 0), 4, 0xffc080);
      return true;
    }
    box.alive = false;
    dest.mesh.visible = false;
    const pos = dest.mesh.position.clone();
    if (dest.kind === 'barrel') {
      this.fx.explosion(pos, 5);
      this.fx.ring(pos.clone().setY(this.world.groundAt(pos.x, pos.y + 1, pos.z)), 6);
      this.hooks.onBarrel(pos);
    } else if (dest.kind === 'grate') {
      this.grateBroken = true;
      dest.mesh.visible = false;
      this.fx.gib(pos, new THREE.Vector3(1, 0.4, 0), 10, 5);
      this.fx.sparks(pos, new THREE.Vector3(1, 0, 0), 12, 0xffe0a0);
    } else {
      this.fx.gib(pos, new THREE.Vector3(0, 1, 0), 16, 6);
      this.fx.explosion(pos, 4);
    }
    this.fx.bloodPool(pos.clone().setY(this.world.groundAt(pos.x, pos.y + 1, pos.z)), 3);
    return true;
  }

  damageArea(pos: THREE.Vector3, radius: number, damage: number): void {
    for (const dest of [...this.destructibles]) {
      if (!dest.box.alive) continue;
      const d = dest.mesh.position.distanceTo(pos);
      if (d < radius + 2) {
        this.damageBox(dest.box, damage * clamp(1 - d / (radius + 2), 0.25, 1), pos);
      }
    }
  }

  getSecretObject(): THREE.Group | null {
    return this.secretObject;
  }

  dispose(): void {
    this.scene.remove(this.group);
    this.group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
      }
    });
    this.mats.clear();
    this.destructibles.length = 0;
    this.checkpoints.length = 0;
    this.bloodZones.length = 0;
    this.bloodPlanes.length = 0;
    this.puzzles.clear();
  }
}
