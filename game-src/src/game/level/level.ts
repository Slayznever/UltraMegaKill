// Les niveaux : Prelude, Le Coffre et La Fournaise.
// Trois zones séparées dans le même monde, avec des énigmes à interrupteurs.
// Géométrie procédurale low-poly, sans rechargement de scène.

import * as THREE from 'three';
import type { World, Box } from '../engine/physics';
import type { TextureSet } from '../engine/textures';
import type { Fx } from '../fx/fx';
import { clamp, damp, rand } from '../engine/mathx';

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

type SurfaceKind = 'rust' | 'concrete' | 'steel' | 'grate' | 'blood' | 'hazard' | 'ember' | 'tile';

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
  private decoMats: Map<string, THREE.Material> = new Map();
  private signTextures: THREE.CanvasTexture[] = [];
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

  private mat(kind: SurfaceKind): THREE.MeshLambertMaterial {
    const existing = this.mats.get(kind);
    if (existing) return existing;
    const maps: Record<SurfaceKind, THREE.CanvasTexture> = {
      rust: this.tex.rust,
      concrete: this.tex.concrete,
      steel: this.tex.steel,
      grate: this.tex.grate,
      blood: this.tex.blood,
      hazard: this.tex.hazard,
      ember: this.tex.ember,
      tile: this.tex.tile,
    };
    const m = new THREE.MeshLambertMaterial({
      map: maps[kind],
      color:
        kind === 'blood'
          ? 0x8a0a12
          : kind === 'grate'
            ? 0xa0a6aa
            : kind === 'rust'
              ? 0xffe9dc
              : kind === 'concrete'
                ? 0xf5f1e9
                : kind === 'steel'
                  ? 0xe9f1f8
                  : kind === 'tile'
                    ? 0xf0f8ff
                    : 0xffffff,
      emissive:
        kind === 'blood'
          ? 0x240004
          : kind === 'ember'
            ? 0x3a0d03
            : kind === 'hazard'
              ? 0x1b1202
              : kind === 'tile'
                ? 0x07111b
                : 0x0f0c0a,
      emissiveIntensity: kind === 'ember' ? 1.15 : 1,
      flatShading: true,
      transparent: kind === 'grate',
      alphaTest: kind === 'grate' ? 0.35 : 0,
      side: THREE.DoubleSide,
    });
    this.mats.set(kind, m);
    return m;
  }

  // Matériau uni mis en cache pour les objets décoratifs (évite des dizaines de matériaux).
  private decoMat(color: number, basic = false): THREE.Material {
    const key = `${basic ? 'b' : 'l'}:${color}`;
    const cached = this.decoMats.get(key);
    if (cached) return cached;
    const mat = basic
      ? new THREE.MeshBasicMaterial({ color })
      : new THREE.MeshLambertMaterial({ color, emissive: 0x0b0d10, flatShading: true });
    this.decoMats.set(key, mat);
    return mat;
  }

  private glowMat(color: number, opacity: number): THREE.SpriteMaterial {
    return new THREE.SpriteMaterial({
      map: this.tex.glow,
      color,
      transparent: true,
      opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
  }

  // Solide : mesh + collider AABB.
  private solid(
    cx: number,
    baseY: number,
    cz: number,
    sx: number,
    sy: number,
    sz: number,
    kind: SurfaceKind = 'rust',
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

  private wallX(x: number, z0: number, z1: number, y0: number, height: number, kind: SurfaceKind = 'rust'): void {
    const len = Math.abs(z1 - z0);
    this.solid(x, y0, (z0 + z1) / 2, 0.6, height, len, kind);
  }

  private wallZ(z: number, x0: number, x1: number, y0: number, height: number, kind: SurfaceKind = 'rust'): void {
    const len = Math.abs(x1 - x0);
    this.solid((x0 + x1) / 2, y0, z, len, height, 0.6, kind);
  }

  private floor(x0: number, x1: number, z0: number, z1: number, y: number, kind: SurfaceKind = 'concrete'): void {
    this.solid((x0 + x1) / 2, y - 0.6, (z0 + z1) / 2, Math.abs(x1 - x0), 0.6, Math.abs(z1 - z0), kind);
  }

  private ceiling(x0: number, x1: number, z0: number, z1: number, y: number, kind: SurfaceKind = 'concrete'): void {
    this.solid((x0 + x1) / 2, y, (z0 + z1) / 2, Math.abs(x1 - x0), 0.5, Math.abs(z1 - z0), kind);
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

  // ------------------------------------------------------- DÉCOR & LUMIÈRES
  private addGlow(x: number, y: number, z: number, color: number, sx: number, sy = sx, opacity = 0.42): THREE.Sprite {
    const sp = new THREE.Sprite(this.glowMat(color, opacity));
    sp.position.set(x, y, z);
    sp.scale.set(sx, sy, 1);
    this.group.add(sp);
    return sp;
  }

  // Luminaire suspendu : boîtier sombre, dalle émissive et halo additif (faux bloom).
  private ceilLight(
    x: number,
    y: number,
    z: number,
    color: number,
    length = 2.6,
    axis: 'x' | 'z' = 'x',
    glow = 1,
  ): void {
    const sx = axis === 'x' ? length + 0.45 : 0.62;
    const sz = axis === 'x' ? 0.62 : length + 0.45;
    const housing = new THREE.Mesh(new THREE.BoxGeometry(sx, 0.2, sz), this.decoMat(0x181d22));
    housing.position.set(x, y, z);
    this.group.add(housing);
    const lx = axis === 'x' ? length : 0.3;
    const lz = axis === 'x' ? 0.3 : length;
    const panel = new THREE.Mesh(new THREE.BoxGeometry(lx, 0.08, lz), this.decoMat(color, true));
    panel.position.set(x, y - 0.13, z);
    this.group.add(panel);
    // Collerettes aux extrémités.
    for (const s of [-1, 1]) {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(axis === 'x' ? 0.2 : 0.7, 0.26, axis === 'x' ? 0.7 : 0.2), this.decoMat(0x353e46));
      cap.position.set(x + (axis === 'x' ? s * (length / 2 + 0.12) : 0), y - 0.02, z + (axis === 'x' ? 0 : s * (length / 2 + 0.12)));
      this.group.add(cap);
    }
    this.addGlow(x, y - 0.6, z, color, length * 1.9 * glow, 2.1 * glow, 0.34);
  }

  // Barre lumineuse fine (mur, plafond, bord de plateforme).
  private lightBar(x: number, y: number, z: number, sx: number, sy: number, sz: number, color: number, opacity = 1): THREE.Mesh {
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: opacity < 1,
      opacity,
      blending: opacity < 1 ? THREE.AdditiveBlending : THREE.NormalBlending,
      depthWrite: opacity >= 1,
    });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), mat);
    mesh.position.set(x, y, z);
    this.group.add(mesh);
    return mesh;
  }

  // Bande de sol décorative, posée juste au-dessus du sol (aucune collision).
  private floorBand(x0: number, x1: number, z0: number, z1: number, kind: SurfaceKind, y = 0): void {
    this.solid((x0 + x1) / 2, y + 0.012, (z0 + z1) / 2, Math.abs(x1 - x0), 0.024, Math.abs(z1 - z0), kind, false);
  }

  // Nervures verticales sur un mur latéral (x constant).
  private ribsAtX(x: number, z0: number, z1: number, y0: number, height: number, step: number, kind: SurfaceKind = 'steel'): void {
    const a = Math.min(z0, z1);
    const b = Math.max(z0, z1);
    for (let z = a + step * 0.5; z < b; z += step) {
      this.solid(x, y0, z, 0.3, height, 0.62, kind, false);
    }
  }

  // Nervures verticales sur un mur transversal (z constant).
  private ribsAtZ(z: number, x0: number, x1: number, y0: number, height: number, step: number, kind: SurfaceKind = 'steel'): void {
    const a = Math.min(x0, x1);
    const b = Math.max(x0, x1);
    for (let x = a + step * 0.5; x < b; x += step) {
      this.solid(x, y0, z, 0.62, height, 0.3, kind, false);
    }
  }

  // Poutre de plafond (traverse décorative).
  private roofBeam(x: number, y: number, z: number, width: number, kind: SurfaceKind = 'steel'): void {
    this.solid(x, y, z, width, 0.42, 0.46, kind, false);
    // Goussets d'extrémité.
    this.solid(x - width / 2 + 0.5, y - 0.45, z, 0.5, 0.5, 0.62, kind, false);
    this.solid(x + width / 2 - 0.5, y - 0.45, z, 0.5, 0.5, 0.62, kind, false);
  }

  // Enseigne peinte au canvas (texte net, original, français).
  private wallSign(
    text: string,
    x: number,
    y: number,
    z: number,
    color: number,
    width = 4.6,
    rotY = 0,
    sub = '',
  ): void {
    const canvas = document.createElement('canvas');
    canvas.width = 768;
    canvas.height = 192;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const accent = `#${(color & 0xffffff).toString(16).padStart(6, '0')}`;
    ctx.fillStyle = 'rgba(7,9,12,0.92)';
    ctx.fillRect(0, 0, 768, 192);
    ctx.strokeStyle = 'rgba(160,172,184,0.5)';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 752, 176);
    ctx.fillStyle = accent;
    ctx.fillRect(8, 8, 18, 176);
    ctx.fillRect(742, 8, 18, 176);
    ctx.fillStyle = accent;
    ctx.font = '700 74px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 384, sub ? 78 : 96, 690);
    if (sub) {
      ctx.fillStyle = '#9aa6b2';
      ctx.font = '700 26px "Courier New", monospace';
      ctx.fillText(sub, 384, 146, 690);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.needsUpdate = true;
    this.signTextures.push(tex);
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(width, width * 0.25),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }),
    );
    mesh.position.set(x, y, z);
    mesh.rotation.y = rotY;
    mesh.renderOrder = 2;
    this.group.add(mesh);
  }

  // Socle décoratif sous un interrupteur (aucune collision, ne gêne pas les tirs).
  private pedestal(x: number, z: number, color: number, kind: SurfaceKind = 'steel'): void {
    this.solid(x, 0, z, 0.92, 1.32, 0.92, kind, false);
    this.solid(x, 1.32, z, 1.16, 0.14, 1.16, 'steel', false);
    this.solid(x, 0, z, 1.18, 0.14, 1.18, 'steel', false);
    this.lightBar(x, 1.49, z, 0.82, 0.05, 0.82, color);
    this.addGlow(x, 2.15, z, color, 2.3, 2.3, 0.34);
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
    this.decoPipe(-2.3, 4.2, 9, 13.5, 0.05, 'z');
    // Habillage du sas : luminaires, nervures, guides au sol et enseigne.
    this.ceilLight(0, 4.5, 13.2, 0xffd8a8, 2.0, 'x', 1);
    this.ceilLight(0, 4.5, 7, 0xffc890, 1.9, 'x', 0.95);
    this.ceilLight(0, 4.5, 3.2, 0xff5a3a, 1.6, 'x', 0.8);
    this.ribsAtX(-2.85, 2.7, 17, 0, 4.35, 2.6, 'steel');
    this.ribsAtX(2.85, 2.7, 17, 0, 4.35, 2.6, 'steel');
    this.solid(-2.8, 1.05, 9.5, 0.14, 0.22, 11.5, 'steel', false);
    this.solid(2.8, 1.05, 9.5, 0.14, 0.22, 11.5, 'steel', false);
    this.floorBand(-3.2, 3.2, 2.15, 2.6, 'hazard');
    this.floorBand(-2.9, -2.62, 3, 16.4, 'hazard');
    this.floorBand(2.62, 2.9, 3, 16.4, 'hazard');
    this.lightBar(0, 0.036, 9.6, 0.05, 0.02, 11.5, 0xc82018, 0.28);
    this.wallSign('SECTEUR 01', 2.86, 3.05, 9.8, 0xff5a3a, 2.9, -Math.PI / 2, 'PRELUDE // ACCÈS');
    this.addGlow(0, 2.6, 2.4, 0xff4a28, 3.4, 3.4, 0.2);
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
    // Luminaires suspendus, poutres et nervures murales.
    this.ceilLight(0, 8.72, -6, 0xffe0b0, 3.4, 'x', 1.05);
    this.ceilLight(-7, 8.72, -14, 0xffa060, 2.8, 'z', 0.95);
    this.ceilLight(7, 8.72, -12, 0xbcd8ff, 2.8, 'z', 0.95);
    this.ceilLight(0, 8.72, -20, 0xffd2a0, 3.0, 'x', 1);
    for (let z = -4; z >= -20; z -= 4) this.roofBeam(0, 8.55, z, 23.5, 'steel');
    this.ribsAtX(-11.52, -24, 0, 0, 8.5, 4, 'steel');
    this.ribsAtX(11.52, -24, 0, 0, 8.5, 4, 'steel');
    this.solid(-11.45, 1.15, -12, 0.14, 0.24, 22.6, 'steel', false);
    this.solid(11.45, 1.15, -12, 0.14, 0.24, 22.6, 'steel', false);
    this.floorBand(-12, -11.5, -24, 0, 'hazard');
    this.floorBand(11.5, 12, -24, 0, 'hazard');
    this.floorBand(-12, -3.4, -23.95, -23.5, 'hazard');
    this.floorBand(3.4, 12, -23.95, -23.5, 'hazard');
    this.floorBand(-9.5, -5.5, -17, -13, 'grate');
    this.floorBand(4.5, 8, -9, -6, 'grate');
    this.floorBand(-2.2, -1.85, -23.2, -1.2, 'steel');
    this.floorBand(1.85, 2.2, -23.2, -1.2, 'steel');
    this.lightBar(-10.9, 0.036, -12, 0.07, 0.02, 21.5, 0xd0281e, 0.4);
    this.lightBar(10.9, 0.036, -12, 0.07, 0.02, 21.5, 0xd0281e, 0.4);
    this.wallSign('BROYAGE — 01', -11.53, 5.3, -12, 0xffb070, 5.2, Math.PI / 2, 'ZONE INDUSTRIELLE');
    this.wallSign('DANGER', 11.53, 4.6, -16, 0xff4a32, 3.0, -Math.PI / 2, 'LAMES ACTIVES');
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
    this.ceilLight(0, 4.5, -28, 0xffb080, 2.0, 'x', 0.9);
    this.ribsAtX(-2.85, -32, -24, 0, 4.35, 2.6, 'steel');
    this.ribsAtX(2.85, -32, -24, 0, 4.35, 2.6, 'steel');
    this.floorBand(-3.2, 3.2, -32, -24, 'grate');
    this.floorBand(-3.2, 3.2, -32.2, -31.8, 'hazard');
    this.lightBar(0, 0.05, -28, 0.08, 0.02, 7.4, 0xff6a3a, 0.55);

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
    this.decoPipe(12.35, 14, -45, 24, 0.14, 'z');
    // Salle verticale : poutres, nervures, liserés lumineux sur les plateformes.
    for (let z = -36; z >= -56; z -= 5) this.roofBeam(0, 21.55, z, 25.6, 'steel');
    this.ribsAtX(-12.52, -58, -32, 0, 21.2, 4.4, 'steel');
    this.ribsAtX(12.52, -58, -32, 0, 21.2, 4.4, 'steel');
    this.solid(-12.45, 10.2, -45, 0.16, 0.26, 25.6, 'steel', false);
    this.solid(12.45, 10.2, -45, 0.16, 0.26, 25.6, 'steel', false);
    this.ceilLight(-5, 21.72, -40, 0x9ac8ff, 3.6, 'z', 1.1);
    this.ceilLight(5, 21.72, -52, 0xffb070, 3.6, 'z', 1.1);
    this.ceilLight(0, 21.72, -46, 0xd8e8ff, 3.0, 'x', 0.9);
    const ledges: [number, number, number, number, number, number][] = [
      [-5, 4, -36, 6, 4, 0x6ac8ff],
      [5, 8, -40, 6, 4, 0xffb060],
      [-5, 12, -44, 6, 4, 0x6ac8ff],
      [6, 16, -49, 6, 4.5, 0xff8a50],
      [-8, 9, -53, 4, 3, 0x9ad8ff],
    ];
    for (const [lx, ly, lz, lw, ld, col] of ledges) {
      this.lightBar(lx, ly + 0.3, lz + ld / 2 - 0.03, lw - 0.5, 0.08, 0.12, col);
      this.addGlow(lx, ly + 0.5, lz + ld / 2 + 0.1, col, lw * 1.1, 1.5, 0.22);
      this.floorBand(lx - lw / 2, lx + lw / 2, lz - ld / 2, lz - ld / 2 + 0.3, 'hazard', ly);
    }
    this.floorBand(-13, -12.5, -58, -32, 'hazard');
    this.floorBand(12.5, 13, -58, -32, 'hazard');
    this.wallSign('SALLE VERTICALE', -12.53, 8.4, -45, 0x9ac8ff, 5.6, Math.PI / 2, 'SAUT MURAL // ÉTAGE 02');

    // Couloir entre la salle 2 et la salle 3.
    this.floor(-3.2, 3.2, -66, -58, 0, 'rust');
    this.ceiling(-3.2, 3.2, -66, -58, 4.6);
    this.wallX(-3.2, -66, -58, 0, 4.6);
    this.wallX(3.2, -66, -58, 0, 4.6);
    this.light(new THREE.Vector3(0, 3.8, -62), 0xffb080, 16, 10);
    this.ceilLight(0, 4.5, -62, 0xffb080, 2.0, 'x', 0.9);
    this.ribsAtX(-2.85, -66, -58, 0, 4.35, 2.6, 'steel');
    this.ribsAtX(2.85, -66, -58, 0, 4.35, 2.6, 'steel');
    this.floorBand(-3.2, 3.2, -65.8, -65.5, 'hazard');
    this.floorBand(-3.2, 3.2, -58.2, -58, 'hazard');
    this.lightBar(0, 0.036, -62, 0.08, 0.02, 7.4, 0xff6a3a, 0.55);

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
    // Couloir secret : liserés cyan et halo autour du crâne.
    this.lightBar(17.5, 3.22, -45.8, 8.2, 0.08, 0.12, 0x60d0ff);
    this.lightBar(17.5, 3.22, -42.2, 8.2, 0.08, 0.12, 0x60d0ff);
    this.lightBar(17.5, 0.04, -44, 7.2, 0.02, 0.1, 0x60d0ff, 0.55);
    this.addGlow(20, 2.1, -44, 0x60d0ff, 5.2, 5.2, 0.42);
    this.ceilLight(17.5, 3.35, -44, 0x70d8ff, 1.8, 'x', 0.8);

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
    // Arène : charpente, nervures, marquages au sol et halos rougeoyants.
    for (let z = -70; z >= -90; z -= 5) this.roofBeam(0, 11.55, z, 31.6, 'steel');
    this.ribsAtX(-15.52, -94, -66, 0, 11.4, 4.4, 'steel');
    this.ribsAtX(15.52, -94, -66, 0, 11.4, 4.4, 'steel');
    this.ceilLight(-9, 11.72, -72, 0xffb070, 3.4, 'x', 1.05);
    this.ceilLight(9, 11.72, -72, 0xffc890, 3.4, 'x', 1.05);
    this.ceilLight(-9, 11.72, -88, 0xff6a4a, 3.4, 'x', 1.05);
    this.ceilLight(9, 11.72, -88, 0xffb070, 3.4, 'x', 1.05);
    this.ceilLight(0, 11.72, -80, 0xff9a60, 4.0, 'x', 1.1);
    this.floorBand(-16, -15.5, -94, -66, 'hazard');
    this.floorBand(15.5, 16, -94, -66, 'hazard');
    this.floorBand(-16, 16, -67.6, -67.2, 'hazard');
    this.floorBand(-16, -3.4, -93.6, -93.2, 'hazard');
    this.floorBand(3.4, 16, -93.6, -93.2, 'hazard');
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(6.1, 6.45, 56),
      new THREE.MeshBasicMaterial({
        color: 0xc83020,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, 0.045, -80);
    this.group.add(ring);
    this.lightBar(0, 0.042, -80, 12.2, 0.02, 0.12, 0xc83020, 0.42);
    this.lightBar(0, 0.042, -80, 0.12, 0.02, 12.2, 0xc83020, 0.42);
    this.wallSign('ARÈNE — 03', 0, 9.8, -93.58, 0xff5a3a, 6.2, 0, 'TROIS VAGUES // SURVIS');
    this.addGlow(0, 7.4, -80, 0xff4a28, 9, 6, 0.2);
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
    this.addGlow(0, -6, -97, 0xff5030, 10, 10, 0.3);
    this.addGlow(0, -36, -97, 0xff2a12, 12, 12, 0.36);
    this.lightBar(-6.66, -20, -97, 0.07, 33, 0.18, 0xff5a30, 0.55);
    this.lightBar(6.66, -20, -97, 0.07, 33, 0.18, 0xff5a30, 0.55);
    const pitSteps: [number, number, number, number][] = [
      [-3, -8, -96.5, 6],
      [3.4, -16, -99, 5.5],
      [-3.6, -24, -95.5, 5],
      [2.8, -32, -98.5, 5.5],
    ];
    for (const [sx, sy, sz, sw] of pitSteps) {
      this.lightBar(sx, sy + 0.3, sz + 1.4, sw - 0.6, 0.07, 0.12, 0xff7a3a);
      this.addGlow(sx, sy + 0.6, sz + 1.5, 0xff5a28, 3.2, 1.8, 0.24);
    }
    this.floorBand(-7, -6.6, -100, -94, 'hazard', -40);
    this.floorBand(6.6, 7, -100, -94, 'hazard', -40);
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
      this.lightBar(px, -31.06, pz, 1.5, 0.12, 1.5, 0xff5a30);
      this.addGlow(px, -32.3, pz, 0xff4a24, 4.2, 4.2, 0.25);
      this.floorBand(px - 1.2, px + 1.2, pz - 1.2, pz + 1.2, 'hazard', -40);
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
    // Cercle rituel lumineux au sol et halo des grandes lumières.
    for (const [r0, r1, col, op] of [[19.6, 20.0, 0xff3a20, 0.5], [12.6, 12.9, 0xff7a30, 0.42], [5.2, 5.45, 0xffc060, 0.45]] as [number, number, number, number][]) {
      const rune = new THREE.Mesh(
        new THREE.RingGeometry(r0, r1, 64),
        new THREE.MeshBasicMaterial({
          color: col,
          transparent: true,
          opacity: op,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
        }),
      );
      rune.rotation.x = -Math.PI / 2;
      rune.position.set(0, -39.92, -124);
      this.group.add(rune);
    }
    this.lightBar(0, -39.94, -124, 38, 0.02, 0.22, 0xff3a20, 0.38);
    this.lightBar(0, -39.94, -124, 0.22, 0.02, 38, 0xff3a20, 0.38);
    this.addGlow(0, -30, -124, 0xffd090, 24, 20, 0.22);
    this.addGlow(-16, -35, -114, 0xff3a20, 10, 10, 0.28);
    this.addGlow(16, -35, -134, 0xff3a20, 10, 10, 0.28);
    this.lightBar(0, -37.53, -143, 4.5, 0.08, 0.22, 0xff6030);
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
    // Sas du Coffre : métal bleu, liserés froids et enseigne.
    this.ceilLight(x, 4.5, 13, 0xbfe0ff, 2.0, 'x', 1);
    this.ceilLight(x, 4.5, 6.8, 0xffd28a, 1.9, 'x', 0.95);
    this.ceilLight(x, 4.5, 3, 0x5ab8ff, 1.6, 'x', 0.8);
    this.ribsAtX(x - 3.85, 2.7, 17, 0, 4.35, 2.6, 'tile');
    this.ribsAtX(x + 3.85, 2.7, 17, 0, 4.35, 2.6, 'tile');
    this.solid(x - 3.8, 1.05, 9.5, 0.14, 0.22, 11.5, 'steel', false);
    this.solid(x + 3.8, 1.05, 9.5, 0.14, 0.22, 11.5, 'steel', false);
    this.floorBand(x - 4, x + 4, 2.2, 2.65, 'hazard');
    this.floorBand(x - 3.25, x - 2.95, 3, 16.4, 'steel');
    this.floorBand(x + 2.95, x + 3.25, 3, 16.4, 'steel');
    this.lightBar(x, 0.036, 9.5, 0.05, 0.02, 11.5, 0x4ab8ff, 0.32);
    this.wallSign('LE COFFRE', x + 3.86, 3.05, 9.8, 0x6ac8ff, 2.9, -Math.PI / 2, 'SECTEUR 02 // ACCÈS');
    this.addGlow(x, 2.6, 2.4, 0x4ab0ff, 3.4, 3.4, 0.22);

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
    // Salle du coffre : tôles bleues, poutres, dallage central et lunaires.
    for (let z = -4; z >= -24; z -= 5) this.roofBeam(x, 9.55, z, 23.6, 'steel');
    this.ribsAtX(x - 11.52, -26, 0, 0, 9.5, 4, 'tile');
    this.ribsAtX(x + 11.52, -26, 0, 0, 9.5, 4, 'tile');
    this.solid(x - 11.45, 1.15, -13, 0.14, 0.24, 25, 'steel', false);
    this.solid(x + 11.45, 1.15, -13, 0.14, 0.24, 25, 'steel', false);
    this.ceilLight(x, 9.72, -6, 0xffe0b0, 3.6, 'x', 1.05);
    this.ceilLight(x - 7, 9.72, -15, 0x7ac8ff, 3.0, 'z', 0.95);
    this.ceilLight(x + 7, 9.72, -15, 0xffc070, 3.0, 'z', 0.95);
    this.ceilLight(x, 9.72, -22, 0xffd8a0, 3.2, 'x', 1);
    this.floorBand(x - 12, x - 11.5, -26, 0, 'hazard');
    this.floorBand(x + 11.5, x + 12, -26, 0, 'hazard');
    this.floorBand(x - 12, x + 12, -26, -25.55, 'hazard');
    this.floorBand(x - 12, x - 3.4, -0.45, 0, 'hazard');
    this.floorBand(x + 3.4, x + 12, -0.45, 0, 'hazard');
    this.floorBand(x - 7, x + 7, -23.5, -14.5, 'tile');
    this.floorBand(x - 7.25, x + 7.25, -23.75, -23.5, 'hazard');
    this.floorBand(x - 7.25, x + 7.25, -14.5, -14.25, 'hazard');
    this.floorBand(x - 7.25, x - 7, -23.5, -14.5, 'hazard');
    this.floorBand(x + 7, x + 7.25, -23.5, -14.5, 'hazard');
    this.lightBar(x - 10.9, 0.036, -13, 0.07, 0.02, 24.5, 0x3aa8e8, 0.4);
    this.lightBar(x + 10.9, 0.036, -13, 0.07, 0.02, 24.5, 0xe0a040, 0.4);
    this.wallSign('LE COFFRE', x, 7.75, -25.62, 0xffc040, 5.6, 0, 'TROIS SCEAUX // UN PORTAIL');
    this.wallSign('SECTEUR 02', x - 11.53, 5.3, -13, 0x6ac8ff, 4.6, Math.PI / 2, 'CHAMBRE FORTE');
    // Cadre monumental de la porte verrouillée.
    this.solid(x - 3.55, 0, -25.35, 0.9, 6.5, 0.6, 'tile', false);
    this.solid(x + 3.55, 0, -25.35, 0.9, 6.5, 0.6, 'tile', false);
    this.solid(x, 6.25, -25.35, 8, 0.65, 0.6, 'steel', false);
    this.lightBar(x - 3.06, 3.15, -25.03, 0.08, 5.8, 0.08, 0x67d0ff);
    this.lightBar(x + 3.06, 3.15, -25.03, 0.08, 5.8, 0.08, 0x67d0ff);
    this.lightBar(x, 5.9, -25.03, 6.0, 0.08, 0.08, 0xffc040);
    this.addGlow(x, 3.3, -25.2, 0xffb040, 5.4, 4.2, 0.24);

    // Chambre du portail : tôles bleues, liserés cyan.
    this.floor(x - 6, x + 6, -40, -26, 0, 'tile');
    this.ceiling(x - 6, x + 6, -40, -26, 6);
    this.wallX(x - 6, -40, -26, 0, 6, 'tile');
    this.wallX(x + 6, -40, -26, 0, 6, 'tile');
    this.wallZ(-40, x - 6, x + 6, 0, 6, 'tile');
    this.light(new THREE.Vector3(x, 4.5, -33), 0x60d0ff, 30, 18);
    this.ceilLight(x, 5.72, -33, 0x7ad8ff, 3.6, 'z', 1.05);
    this.ribsAtX(x - 5.52, -40, -26, 0, 5.8, 2.8, 'steel');
    this.ribsAtX(x + 5.52, -40, -26, 0, 5.8, 2.8, 'steel');
    this.ribsAtZ(-39.52, x - 6, x + 6, 0, 5.8, 3, 'steel');
    this.floorBand(x - 6, x - 5.55, -40, -26, 'hazard');
    this.floorBand(x + 5.55, x + 6, -40, -26, 'hazard');
    this.floorBand(x - 6, x + 6, -40, -39.55, 'hazard');
    this.floorBand(x - 1.9, x + 1.9, -39.7, -30.6, 'steel');
    this.lightBar(x - 1.92, 0.04, -35.2, 0.08, 0.02, 8.6, 0x66d8ff, 0.55);
    this.lightBar(x + 1.92, 0.04, -35.2, 0.08, 0.02, 8.6, 0x66d8ff, 0.55);
    this.lightBar(x, 0.04, -39.55, 3.8, 0.02, 0.08, 0xffd070, 0.5);
    this.addGlow(x, 3.0, -38.8, 0x4ac8ff, 6.4, 5.2, 0.24);
    const gateArch = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.07, 8, 28),
      new THREE.MeshBasicMaterial({ color: 0x4aa8d8, transparent: true, opacity: 0.55 }),
    );
    gateArch.position.set(x, 2.2, -39.55);
    this.group.add(gateArch);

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
    // Sas de la Fournaise : lumière de braise et plaques chauffées.
    this.ceilLight(x, 4.5, 13, 0xffb070, 2.0, 'x', 1);
    this.ceilLight(x, 4.5, 6.8, 0xff6a30, 1.9, 'x', 1);
    this.ceilLight(x, 4.5, 3, 0xff4a20, 1.6, 'x', 0.85);
    this.ribsAtX(x - 3.85, 2.7, 17, 0, 4.35, 2.6, 'steel');
    this.ribsAtX(x + 3.85, 2.7, 17, 0, 4.35, 2.6, 'steel');
    this.solid(x - 3.8, 1.05, 9.5, 0.14, 0.22, 11.5, 'steel', false);
    this.solid(x + 3.8, 1.05, 9.5, 0.14, 0.22, 11.5, 'steel', false);
    this.floorBand(x - 4, x + 4, 2.2, 2.65, 'hazard');
    this.floorBand(x - 2.9, x - 2.62, 3, 16.4, 'hazard');
    this.floorBand(x + 2.62, x + 2.9, 3, 16.4, 'hazard');
    this.lightBar(x, 0.036, 9.5, 0.05, 0.02, 11.5, 0xff6a20, 0.36);
    this.wallSign('LA FOURNAISE', x + 3.86, 3.05, 9.8, 0xff7030, 3.1, -Math.PI / 2, 'SECTEUR 03 // ACCÈS');
    this.addGlow(x, 2.6, 2.4, 0xff5a20, 3.6, 3.6, 0.25);

    // Arène de la fournaise : basalte, lave et tôles chauffées.
    this.floor(x - 15, x + 15, -30, 0, 0, 'ember');
    this.ceiling(x - 15, x + 15, -30, 0, 14);
    this.wallX(x - 15, -30, 0, 0, 14, 'ember');
    this.wallX(x + 15, -30, 0, 0, 14, 'ember');
    this.wallZ(0, x - 15, x - 2.5, 0, 14, 'ember');
    this.wallZ(0, x + 2.5, x + 15, 0, 14, 'ember');
    this.wallZ(-30, x - 15, x - 3, 0, 14, 'ember');
    this.wallZ(-30, x + 3, x + 15, 0, 14, 'ember');
    this.light(new THREE.Vector3(x, 11, -12), 0xff4020, 80, 38);
    this.light(new THREE.Vector3(x - 10, 6, -22), 0xffc080, 30, 20);
    this.light(new THREE.Vector3(x + 10, 6, -22), 0xffc080, 30, 20);
    this.decoPipe(x - 14.4, 5, -15, 26, 0.18, 'z');
    this.decoPipe(x + 14.4, 8, -15, 26, 0.14, 'z');
    // Charpente et nervures.
    for (let z = -4; z >= -28; z -= 6) this.roofBeam(x, 13.55, z, 29.6, 'steel');
    this.ribsAtX(x - 14.56, -30, 0, 0, 13.5, 4.5, 'steel');
    this.ribsAtX(x + 14.56, -30, 0, 0, 13.5, 4.5, 'steel');
    this.solid(x - 14.5, 1.15, -15, 0.14, 0.24, 28.5, 'steel', false);
    this.solid(x + 14.5, 1.15, -15, 0.14, 0.24, 28.5, 'steel', false);
    this.ceilLight(x, 13.72, -6, 0xffb070, 3.4, 'z', 1.05);
    this.ceilLight(x, 13.72, -15, 0xff5a30, 4.0, 'x', 1.15);
    this.ceilLight(x, 13.72, -25, 0xffc070, 3.4, 'x', 1.05);
    this.ceilLight(x - 10, 13.72, -15, 0xff8a40, 3.0, 'z', 0.95);
    this.ceilLight(x + 10, 13.72, -15, 0xff8a40, 3.0, 'z', 0.95);
    // Sol : passage central en acier, bordures de danger et canaux de lave.
    this.floorBand(x - 3.3, x + 3.3, -29.4, -1.2, 'steel');
    this.floorBand(x - 3.55, x - 3.3, -29.4, -1.2, 'hazard');
    this.floorBand(x + 3.3, x + 3.55, -29.4, -1.2, 'hazard');
    this.floorBand(x - 15, x - 14.55, -30, 0, 'hazard');
    this.floorBand(x + 14.55, x + 15, -30, 0, 'hazard');
    this.floorBand(x - 15, x - 3.4, -0.45, 0, 'hazard');
    this.floorBand(x + 3.4, x + 15, -0.45, 0, 'hazard');
    for (const side of [-1, 1]) {
      const cx = x + side * 11.7;
      this.floorBand(cx - 1.4, cx + 1.4, -27.5, -4.2, 'hazard');
      this.lightBar(cx, 0.045, -15.8, 1.9, 0.02, 22.6, 0xff4a12, 0.78);
      this.lightBar(cx, 0.056, -15.8, 0.85, 0.02, 22.6, 0xffb64a, 0.8);
      this.lightBar(cx, 0.064, -15.8, 0.25, 0.02, 22.6, 0xfff0b0, 0.8);
      for (const gz of [-6, -12, -18, -24]) this.addGlow(cx, 1.1, gz, 0xff5a20, 6.5, 3.4, 0.32);
    }
    this.wallSign('LA FOURNAISE', x, 8.5, -29.62, 0xff7030, 5.8, 0, 'BLEU → ROUGE → JAUNE');
    this.wallSign('SECTEUR 03', x - 14.53, 6.4, -15, 0xff8a50, 5.0, Math.PI / 2, 'FOURNAISE // ARÈNE');

    // Chambre du portail : basalte et or fondu.
    this.floor(x - 6, x + 6, -44, -30, 0, 'ember');
    this.ceiling(x - 6, x + 6, -44, -30, 6);
    this.wallX(x - 6, -44, -30, 0, 6, 'concrete');
    this.wallX(x + 6, -44, -30, 0, 6, 'concrete');
    this.wallZ(-44, x - 6, x + 6, 0, 6, 'concrete');
    this.light(new THREE.Vector3(x, 4.5, -37), 0xffd040, 30, 18);
    this.ceilLight(x, 5.72, -37, 0xffd060, 3.6, 'z', 1.05);
    this.ribsAtX(x - 5.52, -44, -30, 0, 5.8, 2.8, 'ember');
    this.ribsAtX(x + 5.52, -44, -30, 0, 5.8, 2.8, 'ember');
    this.ribsAtZ(-43.52, x - 6, x + 6, 0, 5.8, 3, 'ember');
    this.floorBand(x - 6, x - 5.55, -44, -30, 'hazard');
    this.floorBand(x + 5.55, x + 6, -44, -30, 'hazard');
    this.floorBand(x - 6, x + 6, -44, -43.55, 'hazard');
    this.lightBar(x - 1.92, 0.04, -37, 0.08, 0.02, 11, 0xffb030, 0.55);
    this.lightBar(x + 1.92, 0.04, -37, 0.08, 0.02, 11, 0xffb030, 0.55);
    this.addGlow(x, 3.0, -42.8, 0xffb030, 6.6, 5.4, 0.28);
    const gateArch = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.07, 8, 28),
      new THREE.MeshBasicMaterial({ color: 0xd8a030, transparent: true, opacity: 0.55 }),
    );
    gateArch.position.set(x, 2.2, -43.55);
    this.group.add(gateArch);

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
    // Cadre de la porte scellée.
    this.solid(x - 3.55, 0, -29.35, 0.9, 6.5, 0.6, 'ember', false);
    this.solid(x + 3.55, 0, -29.35, 0.9, 6.5, 0.6, 'ember', false);
    this.solid(x, 6.25, -29.35, 8, 0.65, 0.6, 'steel', false);
    this.lightBar(x - 3.06, 3.15, -29.03, 0.08, 5.8, 0.08, 0xff7a30);
    this.lightBar(x + 3.06, 3.15, -29.03, 0.08, 5.8, 0.08, 0xff7a30);
    this.lightBar(x, 5.9, -29.03, 6.0, 0.08, 0.08, 0xffd040);
    this.addGlow(x, 3.3, -29.1, 0xff7a30, 5.6, 4.4, 0.26);

    // Piliers, barils, caisses et sang.
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      const px = x + Math.cos(a) * 9;
      const pz = -15 + Math.sin(a) * 9;
      this.solid(px, 0, pz, 2, 7, 2, 'concrete');
      this.solid(px, 0, pz, 2.35, 0.45, 2.35, 'steel', false);
      this.solid(px, 6.7, pz, 2.35, 0.4, 2.35, 'steel', false);
      this.lightBar(px, 6.55, pz, 2.05, 0.08, 2.05, 0xff6a28);
      this.addGlow(px, 5.4, pz, 0xff5a24, 4.4, 4.4, 0.24);
      this.floorBand(px - 1.35, px + 1.35, pz - 1.35, pz + 1.35, 'hazard');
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
    this.pedestal(pos.x, pos.z, color, puzzle.level === 2 ? 'ember' : 'tile');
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
      for (const sw of puzzle.switches) {
        if (!puzzle.solved && !sw.active) {
          sw.mesh.rotation.y += dt * 0.55;
          sw.mesh.rotation.x = Math.sin(this.time * 1.4 + sw.index) * 0.12;
        } else {
          sw.mesh.rotation.y += dt * 2.2;
          sw.mesh.rotation.x = damp(sw.mesh.rotation.x, 0, 8, dt);
        }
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
        const mat = obj.material;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else mat.dispose();
      } else if (obj instanceof THREE.Sprite) {
        obj.material.dispose();
      }
    });
    for (const tex of this.signTextures) tex.dispose();
    this.signTextures.length = 0;
    this.decoMats.clear();
    this.mats.clear();
    this.destructibles.length = 0;
    this.checkpoints.length = 0;
    this.bloodZones.length = 0;
    this.bloodPlanes.length = 0;
    this.puzzles.clear();
  }
}
