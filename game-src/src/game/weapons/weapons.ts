// Arsenal : 5 familles, variantes multiples, 3 bras.
// Pas de rechargement : des temps de récupération. Seule la railcannon se recharge lentement.
// Chaque arme a un modèle low-poly animé et un recul qui peut propulser le joueur.

import * as THREE from 'three';
import type { World } from '../engine/physics';
import type { Player } from '../player/player';
import type { EnemyManager } from '../enemies/enemies';
import type { Fx } from '../fx/fx';
import type { AudioEngine } from '../engine/audio';
import type { Hud } from '../hud/hud';
import type { Input } from '../engine/input';
import type { DamageSource } from '../types';
import { clamp, damp, rand } from '../engine/mathx';
import { makeWeaponSprite, makeArmSprite } from '../engine/weaponSprites';

type FireFn = (w: Weapons) => void;

interface Weapon {
  family: number;
  familyName: string;
  name: string;
  color: number;
  cooldown: number;
  altCooldown: number;
  desc: string;
  fire: FireFn;
  alt: FireFn;
}

interface PProj {
  active: boolean;
  kind: 'rocket' | 'grenade' | 'saw' | 'cannonball' | 'ricochet' | 'screw';
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  life: number;
  damage: number;
  radius: number;
  bounces: number;
  frozen: boolean;
  freezeTimer: number;
  stuck: boolean;
  stuckEnemy: number;
  spin: number;
  scale: number;
  color: number;
  trail: number;
}

interface Coin {
  active: boolean;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  life: number;
  spin: number;
  mesh: THREE.Mesh;
}

interface FireZone {
  active: boolean;
  pos: THREE.Vector3;
  life: number;
  radius: number;
  mesh: THREE.Mesh;
}

const RAIL_CHARGE_TIME = 16;
const ARM_FAMILY = 5;
const PUNCH_TIME = 0.34;

interface ArmInfo {
  name: string;
  color: number;
  cooldown: number;
  desc: string;
}

const ARMS: ArmInfo[] = [
  {
    name: 'FEEDBACKER',
    color: 0xe33a32,
    cooldown: 0.36,
    desc: 'POING RAPIDE ET PRÉCIS. TOUCHE UN ENNEMI POUR TE SOIGNER. PARRY LES ATTAQUES AU CONTACT.',
  },
  {
    name: 'KNUCKLEBLASTER',
    color: 0xff9a26,
    cooldown: 0.85,
    desc: 'POING LOURD. GROS DÉGÂTS, FORTE POUSSÉE. ÉBRÈCHE AUSSI LES BARILS ET LES GRILLES.',
  },
  {
    name: 'WHIPLASH',
    color: 0x4fd8ff,
    cooldown: 0.42,
    desc: 'POING + GRAPPIN. VISE UN ENNEMI OU UN MUR POUR T’Y TIRER, SINON FRAPPE.',
  },
];

const WEAPONS: Weapon[] = [
  // ------------------------------------------------------------- REVOLVER
  {
    family: 0,
    familyName: 'REVOLVER',
    name: 'PIERCER',
    color: 0x4aa6e0,
    cooldown: 0.26,
    altCooldown: 0.85,
    desc: 'PRÉCIS. ALT : RAYON TRAVERSANT CHARGÉ.',
    fire: (w) => w.revolverShot(5),
    alt: (w) => w.piercerBeam(),
  },
  {
    family: 0,
    familyName: 'REVOLVER',
    name: 'MARKSMAN',
    color: 0x4ac07a,
    cooldown: 0.24,
    altCooldown: 0.5,
    desc: 'ALT : LANCE UNE PIÈCE. TIRE LA PIÈCE POUR RICOCHER VERS LA TÊTE.',
    fire: (w) => w.marksmanShot(),
    alt: (w) => w.throwCoin(),
  },
  {
    family: 0,
    familyName: 'REVOLVER',
    name: 'SHARPSHOOTER',
    color: 0xd85a48,
    cooldown: 0.3,
    altCooldown: 1.1,
    desc: 'ALT : CARREAU QUI REBONDIT SUR LES MURS VERS LES ENNEMIS.',
    fire: (w) => w.revolverShot(4.5),
    alt: (w) => w.sharpRicochet(),
  },
  {
    family: 0,
    familyName: 'REVOLVER',
    name: 'SLAB',
    color: 0xe0d0a0,
    cooldown: 0.85,
    altCooldown: 1.2,
    desc: 'LENT, LOURD, RECUL VIOLENT. BON POUR LE RECUL-JUMP.',
    fire: (w) => w.slabShot(),
    alt: (w) => w.piercerBeam(),
  },
  // -------------------------------------------------------------- SHOTGUN
  {
    family: 1,
    familyName: 'SHOTGUN',
    name: 'CORE EJECT',
    color: 0xd8a048,
    cooldown: 0.72,
    altCooldown: 1.1,
    desc: 'ALT : NOYAU GRENADE. TIRE DESSUS POUR L’EXPLOSION.',
    fire: (w) => w.shotgunBlast(0.9, 10),
    alt: (w) => w.launchCore(),
  },
  {
    family: 1,
    familyName: 'SHOTGUN',
    name: 'PUMP CHARGE',
    color: 0xc08838,
    cooldown: 0.7,
    altCooldown: 0.34,
    desc: 'ALT : POMPE. 4e CRAN = EXPLOSION DANS LA MAIN, MAIS TE PROPULSE.',
    fire: (w) => w.pumpChargeShot(),
    alt: (w) => w.pumpCharge(),
  },
  {
    family: 1,
    familyName: 'SHOTGUN',
    name: 'SAWED-ON',
    color: 0xb06040,
    cooldown: 0.62,
    altCooldown: 0.9,
    desc: 'ALT : SCIE CIRCULAIRE COLLANTE.',
    fire: (w) => w.shotgunBlast(0.85, 9),
    alt: (w) => w.launchSaw(),
  },
  {
    family: 1,
    familyName: 'SHOTGUN',
    name: 'JACKHAMMER',
    color: 0xffc040,
    cooldown: 0.5,
    altCooldown: 0.08,
    desc: 'ALT MAINTENU : LASER CONTINU QUI PERCE.',
    fire: (w) => w.shotgunBlast(1.1, 8),
    alt: (w) => w.jackhammerLaser(),
  },
  // -------------------------------------------------------------- NAILGUN
  {
    family: 2,
    familyName: 'NAILGUN',
    name: 'ATTRACTOR',
    color: 0x60c8d8,
    cooldown: 0.065,
    altCooldown: 2.4,
    desc: 'ALT : AIMANT QUI ATTIRE ET BROIE LES ENNEMIS.',
    fire: (w) => w.nailShot(0.9),
    alt: (w) => w.magnet(),
  },
  {
    family: 2,
    familyName: 'NAILGUN',
    name: 'OVERHEAT',
    color: 0xd86040,
    cooldown: 0.075,
    altCooldown: 0.2,
    desc: 'CADENCE QUI MONTE JUSQU’À LA SURCHAUFFE.',
    fire: (w) => w.overheatShot(),
    alt: (w) => w.nailShot(0.9),
  },
  {
    family: 2,
    familyName: 'NAILGUN',
    name: 'JUMPSTART',
    color: 0x88e0ff,
    cooldown: 0.08,
    altCooldown: 1.6,
    desc: 'ALT : CÂBLE ÉLECTRIQUE QUI ÉLECTROCUTE UNE CHAÎNE.',
    fire: (w) => w.nailShot(0.85),
    alt: (w) => w.jumpstartCable(),
  },
  {
    family: 2,
    familyName: 'NAILGUN',
    name: 'SAWBLADE',
    color: 0xa0c8c0,
    cooldown: 0.3,
    altCooldown: 0.45,
    desc: 'ALT : SCIES REBONDISSANTES.',
    fire: (w) => w.launchSaw(),
    alt: (w) => w.launchSaw(),
  },
  // ----------------------------------------------------------- RAILCANNON
  {
    family: 3,
    familyName: 'RAILCANNON',
    name: 'ELECTRIC',
    color: 0x8ad8ff,
    cooldown: 0.5,
    altCooldown: 0.5,
    desc: 'RAYON TRAVERSANT. RECHARGE 16 S.',
    fire: (w) => w.railShot('electric'),
    alt: (w) => w.railEmpty(),
  },
  {
    family: 3,
    familyName: 'RAILCANNON',
    name: 'SCREWDRIVER',
    color: 0xc8a0e0,
    cooldown: 0.5,
    altCooldown: 0.5,
    desc: 'FOREUSE QUI S’ENFONCE ET FAIT GICLER DU SANG : SOIN AU CONTACT.',
    fire: (w) => w.railShot('screwdriver'),
    alt: (w) => w.railEmpty(),
  },
  {
    family: 3,
    familyName: 'RAILCANNON',
    name: 'MALICIOUS',
    color: 0xff7a48,
    cooldown: 0.5,
    altCooldown: 0.5,
    desc: 'OBUS À TÊTE CHERCHEUSE QUI EXPLOSE EN CERCLE.',
    fire: (w) => w.railShot('malicious'),
    alt: (w) => w.railEmpty(),
  },
  // -------------------------------------------------------- ROCKET LAUNCHER
  {
    family: 4,
    familyName: 'ROCKET LAUNCHER',
    name: 'FREEZEFRAME',
    color: 0x88c8ff,
    cooldown: 0.8,
    altCooldown: 0.3,
    desc: 'ALT : FIGE LA ROQUETTE EN L’AIR. ALT À NOUVEAU : RELÂCHE.',
    fire: (w) => w.launchRocket('freeze'),
    alt: (w) => w.freezeRocket(),
  },
  {
    family: 4,
    familyName: 'ROCKET LAUNCHER',
    name: 'S.R.S. CANNONBALL',
    color: 0xffa040,
    cooldown: 0.9,
    altCooldown: 0.3,
    desc: 'FRAPPE LE BOULET AU CORPS À CORPS POUR LE CHANGER EN BOULE DE FEU.',
    fire: (w) => w.launchRocket('cannonball'),
    alt: () => undefined,
  },
  {
    family: 4,
    familyName: 'ROCKET LAUNCHER',
    name: 'FIRESTARTER',
    color: 0xff6a30,
    cooldown: 0.85,
    altCooldown: 0.3,
    desc: 'LA ROQUETTE ENFLAMME LE SOL À L’IMPACT.',
    fire: (w) => w.launchRocket('firestarter'),
    alt: () => undefined,
  },
];

export class Weapons {
  hitstop = 0;
  onExplosion: ((pos: THREE.Vector3, radius: number, damage: number) => void) | null = null;
  onWorldHit: ((box: import('../engine/physics').Box, point: THREE.Vector3, damage: number) => void) | null = null;
  railCharge = RAIL_CHARGE_TIME;
  family = 0;
  variant = [0, 0, 0, 0, 0];
  arm = 0;
  familyNames = ['REVOLVER', 'SHOTGUN', 'NAILGUN', 'RAILCANNON', 'ROCKET LAUNCHER', 'BRAS'];

  private camera: THREE.PerspectiveCamera;
  private scene: THREE.Scene;
  private player: Player;
  private enemies: EnemyManager;
  private world: World;
  private fx: Fx;
  private audio: AudioEngine;
  private hud: Hud;
  private input: Input;

  private fireTimer = 0;
  private altTimer = 0;
  private heat = 0;
  private overheated = false;
  private pumpStage = 0;
  private coinChain = 0;
  private coinChainTimer = 0;
  private armCooldown = 0;
  private armCooldownMax = ARMS[0]!.cooldown;
  private armAnim = 0;
  private punchTimer = 0;
  private switchAnim = 0;
  private time = 0;

  private projectiles: PProj[] = [];
  private projMesh: THREE.InstancedMesh;
  private coins: Coin[] = [];
  private zones: FireZone[] = [];
  private beams: { mesh: THREE.Mesh; life: number; maxLife: number }[] = [];

  private modelRoot: THREE.Group;
  private models: Map<number, THREE.Group> = new Map();
  private armMesh: THREE.Group;
  private weaponSprite: THREE.Sprite | null = null;
  private weaponSpriteTextures: Map<string, THREE.CanvasTexture> = new Map();
  private armSprite: THREE.Sprite | null = null;
  private armSpriteTextures: Map<number, THREE.CanvasTexture> = new Map();
  private readonly spriteHome = new THREE.Vector3(0.34, -0.41, -0.8);
  private readonly armHome = new THREE.Vector3(0.33, -0.4, -0.8);

  private eye = new THREE.Vector3();
  private dir = new THREE.Vector3();
  private tmp = new THREE.Vector3();
  private tmp2 = new THREE.Vector3();
  private tmp3 = new THREE.Vector3();
  private muzzle = new THREE.Vector3();

  constructor(
    camera: THREE.PerspectiveCamera,
    scene: THREE.Scene,
    player: Player,
    enemies: EnemyManager,
    world: World,
    fx: Fx,
    audio: AudioEngine,
    hud: Hud,
    input: Input,
  ) {
    this.camera = camera;
    this.scene = scene;
    this.player = player;
    this.enemies = enemies;
    this.world = world;
    this.fx = fx;
    this.audio = audio;
    this.hud = hud;
    this.input = input;

    this.modelRoot = new THREE.Group();
    this.modelRoot.position.set(0.4, -0.28, -0.95);
    this.modelRoot.scale.setScalar(0.62);
    this.modelRoot.rotation.y = 0.16;
    camera.add(this.modelRoot);
    if (!camera.parent) scene.add(camera);

    this.armMesh = this.buildArm();
    this.armMesh.scale.setScalar(0.62);
    this.armMesh.position.set(0.02, -0.04, 0.02);
    this.modelRoot.add(this.armMesh);
    this.buildModel(0);
    this.weaponSprite = this.buildWeaponSprite();
    this.armSprite = this.buildArmSprite();
    if (this.weaponSprite || this.armSprite) this.modelRoot.visible = false;
    this.refreshViewVisibility();

    const geo = new THREE.IcosahedronGeometry(1, 0);
    const mat = new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true });
    this.projMesh = new THREE.InstancedMesh(geo, mat, 32);
    this.projMesh.frustumCulled = false;
    this.projMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    for (let i = 0; i < 32; i++) {
      this.projectiles.push({
        active: false,
        kind: 'rocket',
        pos: new THREE.Vector3(0, -999, 0),
        vel: new THREE.Vector3(),
        life: 0,
        damage: 0,
        radius: 0.2,
        bounces: 0,
        frozen: false,
        freezeTimer: 0,
        stuck: false,
        stuckEnemy: -1,
        spin: 0,
        scale: 1,
        color: 0xffffff,
        trail: 0,
      });
      this.projMesh.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0));
      this.projMesh.setColorAt(i, new THREE.Color(0xffffff));
    }
    scene.add(this.projMesh);

    // Pièces du Marksman.
    const coinGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.025, 12);
    const coinMat = new THREE.MeshBasicMaterial({ color: 0xffd34a });
    for (let i = 0; i < 4; i++) {
      const mesh = new THREE.Mesh(coinGeo, coinMat);
      mesh.rotation.x = Math.PI / 2;
      mesh.visible = false;
      scene.add(mesh);
      this.coins.push({ active: false, pos: new THREE.Vector3(), vel: new THREE.Vector3(), life: 0, spin: 0, mesh });
    }

    // Zones de feu (Firestarter).
    for (let i = 0; i < 6; i++) {
      const mesh = new THREE.Mesh(
        new THREE.CircleGeometry(1, 16),
        new THREE.MeshBasicMaterial({
          color: 0xff5a1e,
          transparent: true,
          opacity: 0.35,
          depthWrite: false,
          side: THREE.DoubleSide,
        }),
      );
      mesh.rotation.x = -Math.PI / 2;
      mesh.visible = false;
      scene.add(mesh);
      this.zones.push({ active: false, pos: new THREE.Vector3(), life: 0, radius: 3, mesh });
    }

    // Rayons (railcannon, jackhammer).
    for (let i = 0; i < 6; i++) {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.07, 0.07, 1),
        new THREE.MeshBasicMaterial({
          color: 0xfff0d0,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      mesh.visible = false;
      this.scene.add(mesh);
      this.beams.push({ mesh, life: 0, maxLife: 0.2 });
    }
  }

  // ------------------------------------------------------------------ HUD
  private get weapon(): Weapon {
    const family = WEAPONS.filter((w) => w.family === this.family);
    return family[this.variant[this.family] ?? 0] ?? family[0] ?? WEAPONS[0]!;
  }

  hudInfo(): {
    familyName: string;
    name: string;
    color: number;
    cooldown: number;
    rail: number;
    ammo: number;
    desc: string;
  } {
    if (this.family === ARM_FAMILY) {
      const a = ARMS[this.arm] ?? ARMS[0]!;
      return {
        familyName: 'BRAS',
        name: a.name,
        color: a.color,
        cooldown: clamp(this.armCooldown / Math.max(0.01, this.armCooldownMax), 0, 1),
        rail: 1,
        ammo: 1,
        desc: a.desc,
      };
    }
    const w = this.weapon;
    return {
      familyName: w.familyName,
      name: w.name,
      color: w.color,
      cooldown: this.fireTimer <= 0 ? 0 : clamp(this.fireTimer / w.cooldown, 0, 1),
      rail: this.family === 3 ? clamp(this.railCharge / RAIL_CHARGE_TIME, 0, 1) : 1,
      ammo: this.family === 2 ? clamp(1 - this.heat / 100, 0, 1) : this.family === 4 ? 1 : 1,
      desc: w.desc,
    };
  }

  setFamily(family: number): void {
    if (family < 0 || family > ARM_FAMILY || family === this.family) return;
    this.family = family;
    this.switchAnim = 1;
    this.punchTimer = 0;
    if (family === ARM_FAMILY) {
      this.fireTimer = 0;
      this.altTimer = 0;
    } else {
      this.buildModel(family);
      this.fireTimer = Math.max(this.fireTimer, 0.15);
    }
    this.refreshViewVisibility();
    this.audio.play('click', { volume: 0.7, pitch: family === ARM_FAMILY ? 0.9 : 1 });
    if (family === ARM_FAMILY) {
      this.hud.toast(`BRAS ÉQUIPÉ : ${this.armName()} — CLIC G. OU F POUR FRAPPER`);
    }
  }

  cycleVariant(dir: number): void {
    if (this.family === ARM_FAMILY) {
      this.setArm(this.arm + dir);
      return;
    }
    const famWeapons = WEAPONS.filter((w) => w.family === this.family);
    const cur = this.variant[this.family] ?? 0;
    const next = (cur + dir + famWeapons.length) % famWeapons.length;
    this.variant[this.family] = next;
    this.switchAnim = 1;
    this.buildModel(this.family);
    this.audio.play('click', { volume: 0.5, pitch: 1.2 });
  }

  setArm(arm: number): void {
    this.arm = ((arm % ARMS.length) + ARMS.length) % ARMS.length;
    this.armCooldownMax = ARMS[this.arm]!.cooldown;
    this.armCooldown = Math.min(this.armCooldown, this.armCooldownMax);
    this.updateArmSprite();
    this.refreshViewVisibility();
    this.audio.play('click', { volume: 0.6, pitch: 1.4 });
    this.hud.toast(`BRAS ${this.arm + 1}/3 : ${this.armName()}`);
  }

  armName(): string {
    return ARMS[this.arm]?.name ?? 'FEEDBACKER';
  }

  reset(): void {
    this.railCharge = RAIL_CHARGE_TIME;
    this.fireTimer = 0;
    this.altTimer = 0;
    this.heat = 0;
    this.overheated = false;
    this.pumpStage = 0;
    this.coinChain = 0;
    this.coinChainTimer = 0;
    this.armCooldown = 0;
    this.armCooldownMax = ARMS[this.arm]!.cooldown;
    this.armAnim = 0;
    this.punchTimer = 0;
    this.switchAnim = 0;
    if (this.weaponSprite) {
      this.weaponSprite.position.copy(this.spriteHome);
      (this.weaponSprite.material as THREE.SpriteMaterial).rotation = 0;
    }
    if (this.armSprite) {
      this.armSprite.position.copy(this.armHome);
      this.armSprite.scale.set(0.56, 0.42, 1);
      (this.armSprite.material as THREE.SpriteMaterial).rotation = 0;
    }
    for (const p of this.projectiles) {
      p.active = false;
      p.pos.set(0, -999, 0);
    }
    for (const c of this.coins) {
      c.active = false;
      c.mesh.visible = false;
    }
    for (const z of this.zones) {
      z.active = false;
      z.mesh.visible = false;
    }
    this.refreshViewVisibility();
  }

  // ------------------------------------------------------------- VIEW MODEL
  private weaponTexture(family: number, variant: number): THREE.CanvasTexture {
    const key = `${family}:${variant}`;
    const cached = this.weaponSpriteTextures.get(key);
    if (cached) return cached;
    const famWeapons = WEAPONS.filter((w) => w.family === family);
    const w = famWeapons[variant] ?? famWeapons[0] ?? WEAPONS[0]!;
    const tex = makeWeaponSprite(family, w.color, variant);
    this.weaponSpriteTextures.set(key, tex);
    return tex;
  }

  private buildWeaponSprite(): THREE.Sprite | null {
    try {
      const tex = this.weaponTexture(this.family, this.variant[this.family] ?? 0);
      const mat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        alphaTest: 0.05,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.position.copy(this.spriteHome);
      sprite.scale.set(0.56, 0.42, 1);
      sprite.renderOrder = 1000;
      sprite.frustumCulled = false;
      this.camera.add(sprite);
      return sprite;
    } catch {
      // Si le canvas échoue, le modèle low-poly reste visible en secours.
      return null;
    }
  }

  private armTexture(arm: number): THREE.CanvasTexture {
    const idx = ((arm % ARMS.length) + ARMS.length) % ARMS.length;
    const cached = this.armSpriteTextures.get(idx);
    if (cached) return cached;
    const tex = makeArmSprite(idx);
    this.armSpriteTextures.set(idx, tex);
    return tex;
  }

  private buildArmSprite(): THREE.Sprite | null {
    try {
      const tex = this.armTexture(this.arm);
      const mat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        alphaTest: 0.05,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.position.copy(this.armHome);
      sprite.scale.set(0.56, 0.42, 1);
      sprite.renderOrder = 1001;
      sprite.frustumCulled = false;
      sprite.visible = false;
      this.camera.add(sprite);
      return sprite;
    } catch {
      return null;
    }
  }

  private updateArmSprite(): void {
    if (!this.armSprite) return;
    const tex = this.armTexture(this.arm);
    const mat = this.armSprite.material as THREE.SpriteMaterial;
    if (mat.map !== tex) {
      mat.map = tex;
      mat.needsUpdate = true;
    }
    this.armSprite.visible = this.family === ARM_FAMILY || this.punchTimer > 0;
  }

  private refreshViewVisibility(): void {
    if (this.weaponSprite) {
      if (this.family === ARM_FAMILY) {
        this.weaponSprite.visible = false;
      } else {
        const tex = this.weaponTexture(this.family, this.variant[this.family] ?? 0);
        const mat = this.weaponSprite.material as THREE.SpriteMaterial;
        if (mat.map !== tex) {
          mat.map = tex;
          mat.needsUpdate = true;
        }
        this.weaponSprite.visible = true;
      }
    }
    if (this.armSprite) {
      const showArm = this.family === ARM_FAMILY || this.punchTimer > 0;
      this.armSprite.visible = showArm;
      if (showArm) this.updateArmSprite();
    }
    // Le modèle low-poly ne sert que de secours si le canvas n’est pas disponible.
    this.modelRoot.visible = !this.weaponSprite && !this.armSprite;
  }

  private updateWeaponSprite(): void {
    if (!this.weaponSprite) return;
    if (this.family === ARM_FAMILY) {
      this.weaponSprite.visible = false;
      return;
    }
    const variant = this.variant[this.family] ?? 0;
    const tex = this.weaponTexture(this.family, variant);
    const mat = this.weaponSprite.material as THREE.SpriteMaterial;
    if (mat.map !== tex) {
      mat.map = tex;
      mat.needsUpdate = true;
    }
    this.weaponSprite.visible = true;
  }

  private buildArm(): THREE.Group {
    const g = new THREE.Group();
    const metal = new THREE.MeshLambertMaterial({ color: 0x5a6068, flatShading: true });
    const dark = new THREE.MeshLambertMaterial({ color: 0x2e3238, flatShading: true });
    const forearm = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.26), metal);
    forearm.position.set(0.1, -0.22, 0.14);
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.09, 0.12), dark);
    hand.position.set(0.07, -0.12, 0.06);
    const fingerA = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, 0.1), metal);
    fingerA.position.set(0.03, -0.09, -0.02);
    const fingerB = fingerA.clone();
    fingerB.position.x = 0.08;
    g.add(forearm, hand, fingerA, fingerB);
    return g;
  }

  private mat(color: number): THREE.MeshLambertMaterial {
    // Légère émission : le modèle reste lisible même dans une salle sombre.
    return new THREE.MeshLambertMaterial({ color, emissive: 0x0b0d10, flatShading: true });
  }

  private buildModel(family: number): void {
    if (family < 0 || family > 4) return;
    let model = this.models.get(family);
    if (!model) {
      model = new THREE.Group();
      const famWeapons = WEAPONS.filter((w) => w.family === family);
      const idx = famWeapons[this.variant[family] ?? 0] ?? famWeapons[0];
      const accent = idx ? idx.color : 0x888888;
      const dark = this.mat(0x4c525a);
      const metal = this.mat(0x8a929a);
      const accentMat = this.mat(accent);
      switch (family) {
        case 0: {
          const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.05, 0.52, 6), metal);
          barrel.rotation.x = Math.PI / 2;
          barrel.position.set(0, 0.04, -0.26);
          const body = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.28), dark);
          body.position.set(0, 0.02, 0.02);
          const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.1, 6), accentMat);
          cyl.rotation.x = Math.PI / 2;
          cyl.position.set(0, 0.04, 0.02);
          const grip = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.26, 0.12), dark);
          grip.position.set(0, -0.16, 0.15);
          grip.rotation.x = 0.3;
          const sight = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.035, 0.04), accentMat);
          sight.position.set(0, 0.13, -0.4);
          model.add(barrel, body, cyl, grip, sight);
          break;
        }
        case 1: {
          const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.72, 6), metal);
          b1.rotation.x = Math.PI / 2;
          b1.position.set(-0.03, 0.04, -0.34);
          const b2 = b1.clone();
          b2.position.x = 0.05;
          const stock = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.15, 0.26), dark);
          stock.position.set(0, 0.01, 0.08);
          const pump = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.09, 0.2), accentMat);
          pump.position.set(0, -0.02, -0.28);
          const grip = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.2, 0.1), dark);
          grip.position.set(0, -0.14, 0.18);
          grip.rotation.x = 0.3;
          model.add(b1, b2, stock, pump, grip);
          break;
        }
        case 2: {
          const body = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.2, 0.34), dark);
          body.position.set(0, 0.02, 0.02);
          for (let i = -1; i <= 1; i++) {
            const b = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.34, 5), accentMat);
            b.rotation.x = Math.PI / 2;
            b.position.set(i * 0.045, 0.03, -0.26);
            model.add(b);
          }
          const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.1, 8), metal);
          drum.rotation.z = Math.PI / 2;
          drum.position.set(0, -0.09, 0.02);
          model.add(body, drum);
          break;
        }
        case 3: {
          const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.62, 8), metal);
          tube.rotation.x = Math.PI / 2;
          tube.position.set(0, 0.02, -0.22);
          for (let i = 0; i < 3; i++) {
            const coil = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.017, 5, 10), accentMat);
            coil.position.set(0, 0.02, -0.1 - i * 0.14);
          }
          const stock = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.22), dark);
          stock.position.set(0, 0, 0.18);
          model.add(tube, stock);
          for (let i = 0; i < 3; i++) {
            const coil = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.018, 5, 10), accentMat);
            coil.position.set(0, 0.02, -0.05 - i * 0.15);
            model.add(coil);
          }
          break;
        }
        case 4: {
          const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.56, 8), metal);
          tube.rotation.x = Math.PI / 2;
          tube.position.set(0, 0.02, -0.2);
          const mouth = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.09, 0.12, 8), accentMat);
          mouth.rotation.x = Math.PI / 2;
          mouth.position.set(0, 0.02, -0.5);
          const body = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.3), dark);
          body.position.set(0, 0.01, 0.14);
          model.add(tube, mouth, body);
          break;
        }
      }
      model.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.frustumCulled = false;
        }
      });
      this.models.set(family, model);
      this.modelRoot.add(model);
    }
    // Un seul modèle visible.
    for (const [fam, m] of this.models) m.visible = fam === family;
    this.armMesh.visible = true;
    this.updateWeaponSprite();
    this.modelRoot.visible = !this.weaponSprite;
    void model;
  }

  // ---------------------------------------------------------------- UPDATE
  update(dt: number): void {
    this.time += dt;
    this.fireTimer = Math.max(0, this.fireTimer - dt);
    this.altTimer = Math.max(0, this.altTimer - dt);
    this.armCooldown = Math.max(0, this.armCooldown - dt);
    this.armAnim = Math.max(0, this.armAnim - dt * 6);
    this.punchTimer = Math.max(0, this.punchTimer - dt);
    this.switchAnim = Math.max(0, this.switchAnim - dt * 5);
    this.coinChainTimer = Math.max(0, this.coinChainTimer - dt);
    if (this.coinChainTimer <= 0) this.coinChain = 0;
    if (this.family === 3) this.railCharge = Math.min(RAIL_CHARGE_TIME, this.railCharge + dt);
    if (this.heat > 0 && !this.overheated) this.heat = Math.max(0, this.heat - dt * 26);
    if (this.overheated) {
      this.heat -= dt * 40;
      if (this.heat <= 0) {
        this.heat = 0;
        this.overheated = false;
      }
    }

    // Entrées armes et bras.
    if (this.input.isCodeDown('Digit1')) this.setFamily(0);
    if (this.input.isCodeDown('Digit2')) this.setFamily(1);
    if (this.input.isCodeDown('Digit3')) this.setFamily(2);
    if (this.input.isCodeDown('Digit4')) this.setFamily(3);
    if (this.input.isCodeDown('Digit5')) this.setFamily(4);
    if (this.input.pressedCode('Digit6')) this.setFamily(ARM_FAMILY);
    if (this.input.wheel !== 0 && !this.input.isDown('wheel')) this.cycleVariant(this.input.wheel > 0 ? 1 : -1);
    if (this.input.pressed('variant')) this.cycleVariant(1);
    if (this.input.pressedCode('KeyX')) this.setArm(this.arm + 1);

    if (this.family === ARM_FAMILY) {
      // En mode bras, clic gauche / droit : coups de poing (maintien = coups répétés).
      if (this.input.firePressed || this.input.altPressed) this.useArm();
      else if ((this.input.fireDown || this.input.altDown) && this.armCooldown <= 0) this.useArm();
    } else {
      if (this.input.firePressed || (this.input.fireDown && this.weapon.cooldown < 0.09)) this.tryFire(false);
      if (this.input.altPressed || (this.input.altDown && this.weapon.altCooldown < 0.1)) this.tryFire(true);
    }
    // F (ou la touche remappée « Bras / parry ») frappe toujours, quelle que soit l’arme tenue.
    if (this.input.isDown('arm')) this.useArm();
    if (this.input.pressed('whiplash')) {
      // Le whiplash est aussi un bras : la touche dédiée le déclenche toujours.
      this.player.tryWhiplashExternal();
    }

    this.updateProjectiles(dt);
    this.updateCoins(dt);
    this.updateZones(dt);
    this.updateBeams(dt);
    this.refreshViewVisibility();
    this.animateModel(dt);
    void this.eye;
    void this.muzzle;
  }

  private tryFire(isAlt: boolean): void {
    if (this.family === ARM_FAMILY) return;
    const w = this.weapon;
    if (isAlt) {
      if (this.altTimer > 0) return;
      this.altTimer = w.altCooldown;
      w.alt(this);
      return;
    }
    if (this.fireTimer > 0) return;
    if (this.family === 3) {
      if (this.railCharge < RAIL_CHARGE_TIME) {
        this.audio.play('click', { volume: 0.5, pitch: 0.7 });
        this.hud.toast('RAILCANNON EN CHARGE');
        return;
      }
    }
    this.fireTimer = w.cooldown;
    w.fire(this);
  }

  private get punchProgress(): number {
    return this.punchTimer <= 0 ? 0 : clamp(1 - this.punchTimer / PUNCH_TIME, 0, 1);
  }

  // 0 → 1 → 0 : sortie rapide du poing, retour plus lent.
  private punchThrust(): number {
    const p = this.punchProgress;
    if (p <= 0) return 0;
    if (p < 0.3) return Math.sin((p / 0.3) * Math.PI * 0.5);
    return Math.max(0, 1 - (p - 0.3) / 0.7);
  }

  private animateModel(dt: number): void {
    const sway = Math.sin(this.time * 2.2) * 0.008 + this.player.speed * 0.0015;
    const bob = Math.sin(this.time * 4.4) * 0.006 * this.player.speed * 0.08;
    const kick = this.player.kickback;
    const switchOffset = this.switchAnim * 0.35;
    const punch = this.punchThrust();
    const isArmMode = this.family === ARM_FAMILY;
    if (this.weaponSprite) {
      this.weaponSprite.position.x = damp(this.weaponSprite.position.x, this.spriteHome.x + sway, 10, dt);
      this.weaponSprite.position.y = damp(
        this.weaponSprite.position.y,
        this.spriteHome.y + bob - switchOffset - punch * (isArmMode ? 0 : 0.2),
        14,
        dt,
      );
      this.weaponSprite.position.z = damp(this.weaponSprite.position.z, this.spriteHome.z + kick, 18, dt);
      const mat = this.weaponSprite.material as THREE.SpriteMaterial;
      mat.rotation = damp(mat.rotation, -sway * 0.8 + punch * 0.16, 12, dt);
    }
    if (this.armSprite) {
      // Le bras sort du coin inférieur droit et vient frapper au centre de l’écran.
      const tx = this.armHome.x + sway * 0.7 - punch * (isArmMode ? 0.31 : 0.25);
      const ty = this.armHome.y + bob * 0.8 - switchOffset * 0.6 + punch * 0.1;
      const tz = this.armHome.z + kick + punch * 0.3;
      this.armSprite.position.x = damp(this.armSprite.position.x, tx, 26, dt);
      this.armSprite.position.y = damp(this.armSprite.position.y, ty, 26, dt);
      this.armSprite.position.z = damp(this.armSprite.position.z, tz, 30, dt);
      const sc = 1 + punch * 0.12;
      this.armSprite.scale.set(0.56 * sc, 0.42 * sc, 1);
      const armMat = this.armSprite.material as THREE.SpriteMaterial;
      armMat.rotation = damp(armMat.rotation, -sway * 0.7 + punch * 0.16, 18, dt);
      this.armSprite.visible = isArmMode || this.punchTimer > 0;
    }
    const familyModel = this.models.get(this.family);
    if (familyModel && !this.weaponSprite) {
      this.modelRoot.position.x = damp(this.modelRoot.position.x, 0.4 + sway, 10, dt);
      this.modelRoot.position.y = damp(this.modelRoot.position.y, -0.28 + bob - switchOffset, 12, dt);
      this.modelRoot.position.z = damp(this.modelRoot.position.z, -0.95 + kick, 18, dt);
      familyModel.rotation.x = damp(familyModel.rotation.x, kick * 1.5, 14, dt);
      familyModel.rotation.z = damp(familyModel.rotation.z, -sway * 2, 10, dt);
    }
    // Le bras low-poly accompagne le recul (modèle de secours).
    this.armMesh.position.z = -kick * 1.4;
    this.armMesh.rotation.x = -this.armAnim * 0.9;
  }

  // -------------------------------------------------------------- TIR DE BASE
  private aim(origin: THREE.Vector3, dir: THREE.Vector3, spread: number): void {
    origin.copy(this.player.eyePosition(this.eye));
    this.player.forward(dir);
    if (spread > 0) {
      dir.x += rand(-spread, spread);
      dir.y += rand(-spread, spread);
      dir.z += rand(-spread, spread);
      dir.normalize();
    }
    // Léger offset pour que la traçante parte du canon, pas de l'œil.
    this.muzzle.copy(origin).addScaledVector(dir, 0.55);
    this.muzzle.y -= 0.16;
  }

  private damageAt(point: THREE.Vector3, amount: number, headshot: boolean, source: DamageSource): void {
    this.hud.damageNumber(point, amount * (headshot ? 2 : 1), headshot);
    this.hud.hitmarker(headshot);
  }

  private hitscan(
    damage: number,
    spread: number,
    range: number,
    source: DamageSource,
    opts: { pierce?: boolean; knockback?: number; healOnHit?: number; tracer?: boolean } = {},
  ): void {
    const origin = this.eye;
    const dir = this.dir;
    this.aim(origin, dir, spread);
    const wall = this.world.raycast(origin, dir, range);
    let maxDist = wall ? wall.t : range;
    const exclude = new Set<number>();
    let hits = 0;
    for (let i = 0; i < 12; i++) {
      const hit = this.enemies.raycastEnemy(origin, dir, maxDist, exclude);
      if (!hit) break;
      hit.enemy.takeDamage(damage, {
        point: hit.point,
        dir: dir.clone(),
        headshot: hit.headshot,
        source,
        healOnHit: opts.healOnHit,
      });
      this.damageAt(hit.point, damage, hit.headshot, source);
      if (opts.knockback) hit.enemy.applyKnockback(dir, opts.knockback);
      this.fx.blood(hit.point, dir, 7, 5);
      exclude.add(hit.enemy.id);
      hits++;
      if (!opts.pierce) break;
      maxDist = hit.dist - 0.01;
      if (maxDist <= 0.05) break;
    }
    const end = wall && hits === 0 ? wall.point : origin.clone().addScaledVector(dir, hits > 0 ? Math.min(wall ? wall.t : range, range) : range);
    if (opts.tracer !== false) this.fx.tracer(this.muzzle, end);
    if (wall) {
      this.fx.sparks(wall.point, wall.normal, 3, 0xffd0a0);
      if (wall.box.hp > 0) this.onWorldHit?.(wall.box, wall.point, damage);
    }
    this.hud.hitmarker(false);
    this.player.addRecoil(0.006 + damage * 0.0008, rand(-0.002, 0.002), 0.01);
  }

  // -------------------------------------------------------------- REVOLVER
  revolverShot(damage: number): void {
    this.audio.play('revolver', { volume: 0.85, pitch: rand(0.97, 1.04) });
    this.fx.flash(this.muzzle, 0.35);
    this.player.addRecoil(0.012, rand(-0.003, 0.003), 0.035);
    this.player.addShake(0.05);
    this.hitscan(damage, 0.003, 80, 'revolver');
  }

  marksmanShot(): void {
    this.audio.play('revolver', { volume: 0.8 });
    this.fx.flash(this.muzzle, 0.32);
    this.player.addRecoil(0.012, 0, 0.03);
    const coin = this.pickCoin();
    if (coin) {
      this.ricochetToHead(coin);
      return;
    }
    this.hitscan(4, 0.004, 80, 'revolver');
  }

  private pickCoin(): Coin | null {
    const origin = this.player.eyePosition(this.tmp);
    const dir = this.player.forward(this.tmp2);
    let best: Coin | null = null;
    let bestT = 1e9;
    for (const coin of this.coins) {
      if (!coin.active) continue;
      const to = this.tmp3.copy(coin.pos).sub(origin);
      const t = to.dot(dir);
      if (t < 0.4 || t > 70) continue;
      const closest = origin.clone().addScaledVector(dir, t);
      if (closest.distanceTo(coin.pos) < 0.45 && t < bestT) {
        best = coin;
        bestT = t;
      }
    }
    return best;
  }

  private ricochetToHead(coin: Coin): void {
    // Trouve l'ennemi le plus proche de la pièce.
    let best: import('../enemies/enemies').Enemy | null = null;
    let bestD = 1e9;
    for (const e of this.enemies.list) {
      if (!e.alive) continue;
      const d = e.pos.distanceToSquared(coin.pos);
      if (d < bestD) {
        bestD = d;
        best = e;
      }
    }
    this.coinChain = Math.min(4, this.coinChain + 1);
    this.coinChainTimer = 1.6;
    const dmg = 6 * this.coinChain;
    coin.active = false;
    coin.mesh.visible = false;
    this.audio.play('coin', { volume: 1, pitch: 1 + this.coinChain * 0.05 });
    this.fx.sparks(coin.pos, new THREE.Vector3(0, 1, 0), 10, 0xffe080);
    const dir = this.player.forward(this.tmp);
    this.fx.tracer(coin.pos, best ? best.headPos : coin.pos.clone().addScaledVector(dir, 20));
    if (best) {
      best.takeDamage(dmg, {
        point: best.headPos.clone(),
        dir: best.headPos.clone().sub(coin.pos).normalize(),
        headshot: true,
        source: 'coin',
      });
      this.hud.damageNumber(best.headPos, dmg * 2, true);
      this.hud.hitmarker(true);
      this.fx.blood(best.headPos, dir, 12, 6);
      this.hud.stylePopup(`RICOCHET ×${this.coinChain}`, 20 * this.coinChain);
      this.player.addRecoil(0.02, 0, 0.02);
    }
    this.hud.toast(`PIÈCE ×${this.coinChain}`);
  }

throwCoin(): void {
    const slot = this.coins.find((c) => !c.active);
    if (!slot) {
      this.audio.play('click', { volume: 0.4 });
      return;
    }
    const origin = this.player.eyePosition(this.tmp);
    const dir = this.player.forward(this.tmp2);
    slot.active = true;
    slot.pos.copy(origin).addScaledVector(dir, 0.5);
    slot.vel.copy(dir).multiplyScalar(9).add(new THREE.Vector3(0, 3.5, 0));
    slot.life = 8;
    slot.spin = 0;
    slot.mesh.visible = true;
    slot.mesh.position.copy(slot.pos);
    this.audio.play('coin', { volume: 0.5, pitch: 0.9 });
    this.player.addRecoil(0.004, 0, 0.01);
    this.hud.toast('PIÈCE LANCÉE — TIRE DESSUS');
  }

piercerBeam(): void {
    this.audio.play('railCharge', { volume: 0.4 });
    const origin = this.player.eyePosition(this.tmp);
    const dir = this.player.forward(this.tmp2);
    const wall = this.world.raycast(origin, dir, 90);
    const exclude = new Set<number>();
    let maxDist = wall ? wall.t : 90;
    const end = origin.clone().addScaledVector(dir, maxDist);
    let hitAny = false;
    for (let i = 0; i < 10; i++) {
      const hit = this.enemies.raycastEnemy(origin, dir, maxDist, exclude);
      if (!hit) break;
      hit.enemy.takeDamage(14, { point: hit.point, dir: dir.clone(), headshot: hit.headshot, source: 'revolver' });
      this.fx.blood(hit.point, dir, 12, 7);
      this.hud.damageNumber(hit.point, hit.headshot ? 28 : 14, hit.headshot);
      exclude.add(hit.enemy.id);
      hitAny = true;
      maxDist = hit.dist - 0.02;
    }
    this.beam(origin, end, 0x7ad8ff, 0.24, 0.09);
    this.fx.sparks(end, dir.clone().negate(), 6, 0x7ad8ff);
    this.audio.play('railFire', { volume: 0.55, pitch: 1.3 });
    this.player.addRecoil(0.03, 0, 0.1);
    this.player.addShake(0.2);
    if (hitAny) this.hud.hitmarker(true);
  }

slabShot(): void {
    this.audio.play('revolver', { volume: 1, pitch: 0.75 });
    this.fx.flash(this.muzzle, 0.55);
    const dir = this.player.forward(this.tmp);
    this.player.addRecoil(0.075, rand(-0.01, 0.01), 0.06);
    this.player.addShake(0.28);
    // Recul violent : propulse le joueur (utile pour le rocket jump de fortune).
    this.player.vel.addScaledVector(dir, -7.5);
    this.player.vel.y += 2.5;
    this.hitscan(9, 0.002, 90, 'revolver', { pierce: true, knockback: 5 });
  }

sharpRicochet(): void {
    const origin = this.player.eyePosition(this.tmp);
    const dir = this.player.forward(this.tmp2);
    this.spawnProjectile('ricochet', origin.clone().addScaledVector(dir, 0.6), dir.clone().multiplyScalar(48), 7, 7, 4);
    this.audio.play('revolver', { volume: 0.75, pitch: 0.9 });
    this.player.addRecoil(0.02, 0, 0.03);
  }

  // --------------------------------------------------------------- SHOTGUN
shotgunBlast(pelletDamage: number, pellets: number): void {
    this.audio.play('shotgun', { volume: 1, pitch: rand(0.95, 1.05) });
    this.fx.flash(this.muzzle, 0.6);
    this.player.addRecoil(0.04, 0, 0.07);
    this.player.addShake(0.18);
    for (let i = 0; i < pellets; i++) {
      this.hitscan(pelletDamage, 0.055, 26, 'shotgun', { knockback: 1.2 });
    }
  }

pumpChargeShot(): void {
    const boost = this.pumpStage;
    this.pumpStage = 0;
    this.shotgunBlast(0.9 + boost * 0.35, 10);
    if (boost > 0) this.audio.play('coinBounce', { volume: 0.5, pitch: 0.6 });
  }

pumpCharge(): void {
    this.pumpStage = Math.min(4, this.pumpStage + 1);
    this.audio.play('click', { volume: 0.9, pitch: 0.7 + this.pumpStage * 0.12 });
    this.armAnim = 0.6;
    if (this.pumpStage >= 4) {
      this.pumpStage = 0;
      this.player.takeDamage(12, this.player.pos.clone());
      const dir = this.player.forward(this.tmp);
      this.player.vel.addScaledVector(dir, -6);
      this.player.vel.y = 13;
      this.player.addShake(0.4);
      this.fx.explosion(this.player.pos.clone().setY(this.player.pos.y + 1), 2.4);
      this.audio.play('explosion', { volume: 0.9 });
      this.hud.toast('POMPE SURCHARGÉE — TU T’ES PROPULSÉ');
      this.hud.stylePopup('PUMP CHARGE JUMP', 15);
    } else {
      this.hud.toast(`POMPE ${this.pumpStage}/4`);
    }
  }

launchCore(): void {
    const dir = this.player.forward(this.tmp);
    const origin = this.player.eyePosition(this.tmp2).addScaledVector(dir, 0.6);
    this.spawnProjectile('grenade', origin, dir.clone().multiplyScalar(26).add(new THREE.Vector3(0, 1.2, 0)), 12, 15, 2);
    this.audio.play('shotgun', { volume: 0.5, pitch: 1.4 });
    this.hud.toast('NOYAU LANCÉ — TIRE DESSUS');
    this.player.addRecoil(0.015, 0, 0.02);
  }

launchSaw(): void {
    const dir = this.player.forward(this.tmp);
    const origin = this.player.eyePosition(this.tmp2).addScaledVector(dir, 0.7);
    this.spawnProjectile('saw', origin, dir.clone().multiplyScalar(30), 2.5, 24, 6);
    this.audio.play('nail', { volume: 0.8, pitch: 0.6 });
    this.player.addRecoil(0.012, 0, 0.02);
  }

jackhammerLaser(): void {
    if (this.fireTimer > 0.03) return;
    this.fireTimer = 0.08;
    const origin = this.player.eyePosition(this.tmp);
    const dir = this.player.forward(this.tmp2);
    const wall = this.world.raycast(origin, dir, 40);
    const end = wall ? wall.point : origin.clone().addScaledVector(dir, 40);
    this.hitscan(2.2, 0.01, 40, 'shotgun', { pierce: false });
    this.beam(origin, end, 0xffc040, 0.09, 0.04);
    this.fx.sparks(end, dir.clone().negate(), 2, 0xffc040);
    this.audio.play('nail', { volume: 0.25, pitch: 0.7 });
    this.player.addShake(0.03);
  }

  // --------------------------------------------------------------- NAILGUN
nailShot(damage: number): void {
    this.audio.play('nail', { volume: 0.55, pitch: rand(0.95, 1.08) });
    this.hitscan(damage, 0.014, 55, 'nail', { tracer: true });
    this.fx.flash(this.muzzle, 0.14);
    this.player.addRecoil(0.0035, rand(-0.002, 0.002), 0.008);
    this.heat = Math.min(100, this.heat + 3.2);
  }

overheatShot(): void {
    if (this.overheated) {
      this.audio.play('click', { volume: 0.2 });
      return;
    }
    const rateBoost = clamp(1 - this.heat / 220, 0.45, 1);
    this.fireTimer = this.weapon.cooldown * rateBoost;
    this.nailShot(0.85);
    if (this.heat >= 100) {
      this.overheated = true;
      this.audio.play('steam', { volume: 0.9 });
      this.hud.toast('SURCHAUFFE — REFROIDISSEMENT');
      this.fx.steam(this.player.pos.clone(), 6);
    }
  }

jumpstartCable(): void {
    const origin = this.player.eyePosition(this.tmp);
    const dir = this.player.forward(this.tmp2);
    const hit = this.enemies.raycastEnemy(origin, dir, 40);
    if (!hit) {
      this.audio.play('nail', { volume: 0.4, pitch: 0.4 });
      this.hud.toast('AUCUNE CIBLE');
      return;
    }
    const first = hit.enemy;
    this.beam(origin, first.pos.clone().setY(first.pos.y + 1), 0x8ae8ff, 0.35, 0.06);
    const chain: number[] = [first.id];
    let damage = 4;
    first.takeDamage(damage, { point: hit.point, dir: dir.clone(), headshot: hit.headshot, source: 'nail' });
    this.fx.sparks(hit.point, dir, 12, 0x8ae8ff);
    this.audio.play('railFire', { volume: 0.45, pitch: 1.7 });
    let prev = first;
    for (let i = 0; i < 3; i++) {
      let next: import('../enemies/enemies').Enemy | null = null;
      let nd = 14;
      for (const e of this.enemies.list) {
        if (!e.alive || chain.includes(e.id)) continue;
        const d = e.pos.distanceTo(prev.pos);
        if (d < nd) {
          nd = d;
          next = e;
        }
      }
      if (!next) break;
      this.beam(prev.pos.clone().setY(prev.pos.y + 1), next.pos.clone().setY(next.pos.y + 1), 0x8ae8ff, 0.3, 0.05);
      damage *= 0.8;
      next.takeDamage(damage, {
        point: next.pos.clone().setY(next.pos.y + 1),
        dir: next.pos.clone().sub(prev.pos).normalize(),
        headshot: false,
        source: 'nail',
      });
      this.fx.sparks(next.pos.clone().setY(next.pos.y + 1), new THREE.Vector3(0, 1, 0), 10, 0x8ae8ff);
      chain.push(next.id);
      prev = next;
    }
    this.hud.stylePopup('CHAÎNE ÉLECTRIQUE', 25);
  }

magnet(): void {
    const origin = this.player.eyePosition(this.tmp);
    const dir = this.player.forward(this.tmp2);
    const hit = this.enemies.raycastEnemy(origin, dir, 45);
    const center = hit ? hit.point.clone() : origin.clone().addScaledVector(dir, 12);
    const affected: import('../enemies/enemies').Enemy[] = [];
    for (const e of this.enemies.list) {
      if (!e.alive) continue;
      if (e.pos.distanceTo(center) < 9) affected.push(e);
    }
    const damage = 3;
    for (const e of affected) {
      e.takeDamage(damage, {
        point: e.pos.clone().setY(e.pos.y + 1),
        dir: e.pos.clone().sub(center).normalize(),
        headshot: false,
        source: 'nail',
      });
      e.applyKnockback(center.clone().sub(e.pos).normalize(), 9);
    }
    this.fx.ring(center, 9);
    this.fx.sparks(center, new THREE.Vector3(0, 1, 0), 20, 0x7ae8ff);
    this.audio.play('railCharge', { volume: 0.7, pitch: 1.6 });
    this.hud.stylePopup('AIMANT', 15);
  }

  // ------------------------------------------------------------ RAILCANNON
railShot(kind: 'electric' | 'screwdriver' | 'malicious'): void {
    if (this.railCharge < RAIL_CHARGE_TIME) {
      this.audio.play('click', { volume: 0.4, pitch: 0.6 });
      return;
    }
    this.railCharge = 0;
    this.audio.play('railCharge', { volume: 1, pitch: 0.9 });
    const origin = this.player.eyePosition(this.tmp);
    const dir = this.player.forward(this.tmp2);
    this.player.addRecoil(0.09, 0, 0.24);
    this.player.addShake(0.65);
    this.player.addRecoil(0.02, 0, 0.1);
    this.hud.toast('RAILCANNON — RECHARGE 16 S');

    if (kind === 'malicious') {
      this.spawnProjectile('rocket', origin.clone().addScaledVector(dir, 0.8), dir.clone().multiplyScalar(34), 38, 42, 0);
      this.audio.play('railFire', { volume: 0.9, pitch: 0.8 });
      this.fx.explosion(origin.clone().addScaledVector(dir, 2), 2);
      return;
    }

    const wall = this.world.raycast(origin, dir, 120);
    const maxDist = wall ? wall.t : 120;
    const exclude = new Set<number>();
    let remaining = maxDist;
    let lastPoint = origin.clone().addScaledVector(dir, maxDist);
    for (let i = 0; i < 8; i++) {
      const hit = this.enemies.raycastEnemy(origin, dir, remaining, exclude);
      if (!hit) break;
      const dmg = kind === 'electric' ? 40 : 34;
      hit.enemy.takeDamage(dmg, {
        point: hit.point,
        dir: dir.clone(),
        headshot: hit.headshot,
        source: 'rail',
        healOnHit: kind === 'screwdriver' ? 6 : 0,
      });
      this.hud.damageNumber(hit.point, hit.headshot ? dmg * 2 : dmg, hit.headshot);
      this.fx.blood(hit.point, dir, 24, 10);
      this.fx.gib(hit.point, dir, 3, 6);
      exclude.add(hit.enemy.id);
      remaining = hit.dist + 0.1;
      lastPoint = hit.point.clone();
      if (kind === 'screwdriver') {
        this.player.heal(10);
        this.fx.blood(this.player.pos.clone().setY(this.player.pos.y + 1.2), new THREE.Vector3(0, 1, 0), 6, 3);
      }
    }
    this.beam(origin, lastPoint, kind === 'electric' ? 0xa0e8ff : 0xffd0e8, 0.5, 0.16);
    this.audio.play('railFire', { volume: 1.1, pitch: 0.85 });
    this.fx.explosion(lastPoint, 2.5);
    this.fx.sparks(lastPoint, dir.clone().negate(), 16, 0xfff0d0);
    this.hud.hitmarker(true);
  }

railEmpty(): void {
    if (this.railCharge < RAIL_CHARGE_TIME) {
      this.hud.toast(`RAILCANNON : ${Math.ceil(RAIL_CHARGE_TIME - this.railCharge)} S`);
      this.audio.play('click', { volume: 0.5, pitch: 0.8 });
    } else {
      this.railShot('electric');
    }
  }

  // -------------------------------------------------------- ROCKET LAUNCHER
launchRocket(kind: 'freeze' | 'cannonball' | 'firestarter'): void {
    const dir = this.player.forward(this.tmp);
    const origin = this.player.eyePosition(this.tmp2).addScaledVector(dir, 0.7);
    const speed = kind === 'cannonball' ? 24 : 32;
    const damage = kind === 'cannonball' ? 26 : kind === 'firestarter' ? 18 : 20;
    this.spawnProjectile('rocket', origin, dir.clone().multiplyScalar(speed), damage, 20, kind === 'cannonball' ? 2 : 0, kind);
    this.audio.play('shotgun', { volume: 0.8, pitch: 0.7 });
    this.fx.flash(this.muzzle, 0.5);
    this.player.addRecoil(0.035, 0, 0.06);
    this.player.addShake(0.15);
    if (kind === 'firestarter') this.hud.toast('FIRESTARTER : LE SOL BRÛLE');
  }

freezeRocket(): void {
    const frozen = this.projectiles.filter((p) => p.active && p.kind === 'rocket' && p.frozen);
    if (frozen.length > 0) {
      for (const p of frozen) {
        p.frozen = false;
        p.vel.x = 0;
        p.vel.z = 0;
        p.vel.y = -2;
        p.life = 3;
      }
      this.audio.play('charge', { volume: 0.6, pitch: 1.5 });
      this.hud.toast('ROQUETTE RELÂCHÉE');
      return;
    }
    const rocket = this.projectiles.find((p) => p.active && p.kind === 'rocket');
    if (!rocket) {
      this.audio.play('click', { volume: 0.4 });
      return;
    }
    rocket.frozen = true;
    rocket.freezeTimer = 6;
    rocket.vel.set(0, 0, 0);
    this.audio.play('parry', { volume: 0.5, pitch: 1.6 });
    this.hud.toast('ROQUETTE FIGÉE');
  }

  // --------------------------------------------------------------- FACTORY
  private spawnProjectile(
    kind: PProj['kind'],
    pos: THREE.Vector3,
    vel: THREE.Vector3,
    damage: number,
    radius: number,
    bounces: number,
    variant?: 'freeze' | 'cannonball' | 'firestarter',
  ): void {
    let slot = this.projectiles.find((p) => !p.active);
    if (!slot) {
      slot = this.projectiles[0]!;
      slot.active = false;
    }
    slot.active = true;
    slot.kind = kind === 'rocket' && variant === 'cannonball' ? 'cannonball' : kind;
    slot.pos.copy(pos);
    slot.vel.copy(vel);
    slot.damage = damage;
    slot.radius = radius;
    slot.bounces = bounces;
    slot.life = 6;
    slot.frozen = false;
    slot.freezeTimer = 0;
    slot.stuck = false;
    slot.stuckEnemy = -1;
    slot.spin = 0;
    slot.scale = kind === 'saw' ? 0.55 : variant === 'cannonball' ? 0.32 : 0.22;
    slot.color = variant === 'firestarter' ? 0xff5a20 : variant === 'cannonball' ? 0xc8c0b0 : kind === 'saw' ? 0xb0c8c8 : 0xd8d0c0;
    slot.trail = 0;
    if (variant === 'firestarter') slot.kind = 'rocket';
    // Marqueur de variante via couleur.
    if (variant === 'freeze') slot.color = 0x9ad8ff;
    if (variant === 'cannonball') slot.color = 0xffb050;
  }

  // -------------------------------------------------------------- PROJECTILES
  private updateProjectiles(dt: number): void {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    let dirty = false;

    for (let i = 0; i < this.projectiles.length; i++) {
      const p = this.projectiles[i]!;
      if (!p.active) {
        this.projMesh.setMatrixAt(i, m.makeScale(0, 0, 0));
        dirty = true;
        continue;
      }
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        this.projMesh.setMatrixAt(i, m.makeScale(0, 0, 0));
        dirty = true;
        continue;
      }
      if (p.frozen) {
        p.freezeTimer -= dt;
        if (p.freezeTimer <= 0) {
          p.frozen = false;
          p.vel.y = -4;
        }
      } else if (p.stuck) {
        if (p.stuckEnemy >= 0) {
          const enemy = this.enemies.list.find((e) => e.id === p.stuckEnemy);
          if (enemy && enemy.alive) {
            p.pos.copy(enemy.pos).setY(enemy.pos.y + 1.1);
            enemy.takeDamage(3.2 * dt * 8, {
              point: p.pos.clone(),
              dir: new THREE.Vector3(0, 1, 0),
              headshot: false,
              source: 'saw',
            });
            if (Math.random() < dt * 8) this.fx.blood(p.pos, new THREE.Vector3(0, 1, 0), 2, 3);
          } else {
            p.active = false;
          }
        }
        p.life -= dt * 0.1;
      } else {
        p.pos.addScaledVector(p.vel, dt);
        if (p.kind === 'rocket' || p.kind === 'cannonball') {
          p.vel.y += (p.kind === 'cannonball' ? -22 : 0) * dt;
          p.trail += dt;
          if (p.trail > 0.05) {
            p.trail = 0;
            this.fx.steam(p.pos.clone(), 1);
          }
          // Tête chercheuse malicieuse.
          if (p.damage >= 38) {
            let target: import('../enemies/enemies').Enemy | null = null;
            let best = 26;
            for (const e of this.enemies.list) {
              if (!e.alive) continue;
              const d = e.pos.distanceTo(p.pos);
              if (d < best) {
                best = d;
                target = e;
              }
            }
            if (target) {
              const desired = target.pos.clone().setY(target.pos.y + 1.1).sub(p.pos).normalize().multiplyScalar(34);
              p.vel.lerp(desired, 1 - Math.exp(-4 * dt));
            }
          }
        }
        if (p.kind === 'ricochet') {
          // Cherche l'ennemi le plus proche à chaque frame.
          let target: import('../enemies/enemies').Enemy | null = null;
          let best = 22;
          for (const e of this.enemies.list) {
            if (!e.alive) continue;
            const d = e.pos.distanceTo(p.pos);
            if (d < best) {
              best = d;
              target = e;
            }
          }
          if (target) {
            const desired = target.headPos.clone().sub(p.pos).normalize().multiplyScalar(48);
            p.vel.lerp(desired, 1 - Math.exp(-6 * dt));
          }
        }
        // Collision murs.
        const step = this.tmp.copy(p.vel).multiplyScalar(dt);
        const dist = step.length();
        if (dist > 0.0001) {
          const dir = this.tmp2.copy(step).normalize();
          const wall = this.world.raycast(p.pos, dir, dist + p.radius);
          if (wall) {
            this.onProjectileImpact(p, wall.point, wall.normal, i);
            this.projMesh.setMatrixAt(i, m.makeScale(0, 0, 0));
            dirty = true;
            continue;
          }
          const hit = this.enemies.raycastEnemy(p.pos, dir, dist + p.radius);
          if (hit) {
            if (p.kind === 'saw') {
              p.stuck = true;
              p.stuckEnemy = hit.enemy.id;
              p.pos.copy(hit.point);
              hit.enemy.takeDamage(4, {
                point: hit.point,
                dir: dir.clone(),
                headshot: hit.headshot,
                source: 'saw',
              });
            } else {
              this.onProjectileImpact(p, hit.point, dir.clone().negate(), i, hit.enemy.id);
              this.projMesh.setMatrixAt(i, m.makeScale(0, 0, 0));
              dirty = true;
              continue;
            }
          }
        }
      }
      p.spin += dt * (p.kind === 'saw' ? 30 : 6);
      q.setFromAxisAngle(this.tmp3.set(0, 1, 0), p.spin);
      s.setScalar(p.scale * (p.kind === 'saw' ? 1.4 : 1));
      if (p.kind === 'saw') s.y = p.scale * 0.2;
      if (p.frozen) s.multiplyScalar(1.25);
      m.compose(p.pos, q, s);
      this.projMesh.setMatrixAt(i, m);
      this.projMesh.setColorAt(i, this.tmpColor.setHex(p.color));
      dirty = true;
    }
    if (dirty) {
      this.projMesh.instanceMatrix.needsUpdate = true;
      if (this.projMesh.instanceColor) this.projMesh.instanceColor.needsUpdate = true;
    }
  }

  private tmpColor = new THREE.Color();

  private onProjectileImpact(
    p: PProj,
    point: THREE.Vector3,
    normal: THREE.Vector3,
    index: number,
    enemyId = -1,
  ): void {
    if (p.kind === 'saw') {
      p.bounces--;
      if (p.bounces < 0) {
        p.active = false;
        return;
      }
      p.vel.reflect(normal).multiplyScalar(0.75);
      this.fx.sparks(point, normal, 4, 0xb0c8c8);
      this.audio.play('nail', { volume: 0.3, pitch: 1.4 });
      return;
    }
    if (p.kind === 'grenade') {
      this.explode(point, 6, p.damage, 'explosion', 0.8);
      p.active = false;
      return;
    }
    if (p.kind === 'cannonball') {
      // Le boulet rebondit ; il ne devient boule de feu qu'au corps à corps.
      p.bounces--;
      if (p.bounces < 0) {
        this.explode(point, 4.5, p.damage, 'explosion', 0.5);
        p.active = false;
      } else {
        p.vel.reflect(normal).multiplyScalar(0.62);
        this.fx.sparks(point, normal, 6, 0xffb050);
        this.audio.play('bone', { volume: 0.6 });
      }
      return;
    }
    if (p.kind === 'ricochet') {
      p.bounces--;
      if (p.bounces < 0) {
        this.explode(point, 2, 4, 'explosion', 0.2);
        p.active = false;
      } else {
        p.vel.reflect(normal).multiplyScalar(0.9);
        this.fx.sparks(point, normal, 5, 0x7ad8ff);
        this.audio.play('coinBounce', { volume: 0.4 });
      }
      return;
    }
    // Roquettes / obus.
    this.explode(point, p.damage >= 38 ? 8 : 5.5, p.damage, 'explosion', 0.55, p.color === 0xff5a20);
    p.active = false;
    void index;
    void enemyId;
  }

  explode(pos: THREE.Vector3, radius: number, damage: number, source: DamageSource, selfScale = 0.5, fire = false): void {
    this.onExplosion?.(pos, radius, damage);
    this.fx.explosion(pos, radius);
    this.fx.ring(pos, radius);
    this.fx.steam(pos, 8);
    this.audio.play('explosion', { volume: 1, pitch: rand(0.9, 1.1) });
    this.player.addShake(0.35);
    const hits = this.enemies.damageArea(pos, radius, damage, {
      point: pos.clone(),
      dir: new THREE.Vector3(0, 1, 0),
      headshot: false,
      source,
    });
    if (hits > 1) this.hud.stylePopup('EXPLOSION MULTIPLE', 30 * hits);
    // Recul du joueur : rocket jump.
    const toPlayer = this.player.pos.clone().setY(this.player.pos.y + 0.9).sub(pos);
    const d = toPlayer.length();
    if (d < radius + 1.5) {
      const falloff = clamp(1 - d / (radius + 1.5), 0, 1);
      toPlayer.normalize();
      this.player.vel.addScaledVector(toPlayer, 22 * falloff * selfScale + 4);
      this.player.vel.y += 6 * falloff * selfScale;
      this.player.addShake(0.3 * falloff);
      if (selfScale > 0) this.player.takeDamage(4 * falloff * selfScale, pos);
    }
    if (fire) this.spawnFireZone(pos, radius * 0.8);
  }

  private spawnFireZone(pos: THREE.Vector3, radius: number): void {
    const zone = this.zones.find((z) => !z.active) ?? this.zones[0]!;
    zone.active = true;
    zone.life = 5;
    zone.radius = radius;
    const ground = this.world.groundAt(pos.x, pos.y + 0.5, pos.z);
    zone.pos.set(pos.x, ground + 0.03, pos.z);
    zone.mesh.position.copy(zone.pos);
    zone.mesh.scale.setScalar(radius);
    zone.mesh.visible = true;
  }

  private updateZones(dt: number): void {
    for (const z of this.zones) {
      if (!z.active) continue;
      z.life -= dt;
      if (z.life <= 0) {
        z.active = false;
        z.mesh.visible = false;
        continue;
      }
      (z.mesh.material as THREE.MeshBasicMaterial).opacity = 0.25 + Math.sin(this.time * 12) * 0.1;
      this.enemies.damageArea(z.pos, z.radius, 3.2 * dt, {
        point: z.pos.clone().setY(z.pos.y + 0.4),
        dir: new THREE.Vector3(0, 1, 0),
        headshot: false,
        source: 'fire',
      });
      if (Math.random() < dt * 20) this.fx.sparks(z.pos.clone(), new THREE.Vector3(0, 1, 0), 1, 0xff6a20);
    }
  }

  private updateCoins(dt: number): void {
    for (const coin of this.coins) {
      if (!coin.active) continue;
      coin.life -= dt;
      coin.vel.y -= 24 * dt;
      coin.pos.addScaledVector(coin.vel, dt);
      const ground = this.world.groundAt(coin.pos.x, coin.pos.y + 0.3, coin.pos.z);
      if (coin.pos.y < ground + 0.1) {
        coin.pos.y = ground + 0.1;
        coin.vel.y *= -0.35;
        coin.vel.x *= 0.6;
        coin.vel.z *= 0.6;
        if (Math.abs(coin.vel.y) > 1.2) this.audio.play('coinBounce', { volume: 0.5, pan: 0, pitch: rand(0.9, 1.2) });
      }
      if (coin.life <= 0) {
        coin.active = false;
        coin.mesh.visible = false;
        continue;
      }
      coin.spin += dt * 22;
      coin.mesh.position.copy(coin.pos);
      coin.mesh.rotation.z = coin.spin;
    }
    // Chaîne de pièces : elle se réinitialise si on traîne.
    if (this.coinChainTimer > 0) this.coinChainTimer -= dt;
    if (this.coinChainTimer <= 0) this.coinChain = 0;
  }

  // ------------------------------------------------------------------ BEAMS
  beam(from: THREE.Vector3, to: THREE.Vector3, color: number, life: number, thickness: number): void {
    const slot = this.beams.find((b) => b.life <= 0) ?? this.beams[0]!;
    const mesh = slot.mesh;
    mesh.visible = true;
    (mesh.material as THREE.MeshBasicMaterial).color.setHex(color);
    (mesh.material as THREE.MeshBasicMaterial).opacity = 1;
    const len = from.distanceTo(to);
    mesh.scale.set(thickness / 0.07, thickness / 0.07, len);
    mesh.position.copy(from).add(to).multiplyScalar(0.5);
    mesh.lookAt(to);
    slot.life = life;
    slot.maxLife = life;
  }

  private updateBeams(dt: number): void {
    for (const b of this.beams) {
      if (b.life <= 0) continue;
      b.life -= dt;
      (b.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, b.life / b.maxLife);
      if (b.life <= 0) b.mesh.visible = false;
    }
  }

  // -------------------------------------------------------------------- ARM
  private useArm(): void {
    if (this.armCooldown > 0) return;
    const forward = this.player.forward(this.tmp);
    const arm = ARMS[this.arm] ?? ARMS[0]!;
    const heavy = this.arm === 1;
    const whip = this.arm === 2;
    this.armAnim = 1;
    this.punchTimer = PUNCH_TIME;
    this.armCooldownMax = arm.cooldown;

    // Bras Whiplash : le grappin part d'abord s'il accroche quelque chose,
    // sinon le bras frappe normalement au corps à corps.
    if (whip && this.player.tryWhiplashExternal()) {
      this.armCooldown = arm.cooldown;
      this.audio.play('whiplash', { volume: 0.7, pitch: 1.2 });
      this.player.addShake(0.08);
      this.hud.toast('WHIPLASH — GRAPPIN');
      return;
    }

    // Le parry est toujours tenté : c'est la fenêtre avant le coup.
    const parry = this.enemies.parry(forward);
    if (parry) {
      this.hitstop = 0.06;
      this.hud.parryFlash();
      this.hud.stylePopup(parry.kind === 'melee' ? 'PARRY' : 'PARRY + REFLECT', 45);
      this.player.addShake(0.2);
      this.armCooldown = heavy ? arm.cooldown : 0.4;
      return;
    }

    // Coup de poing : détecte d'abord l'ennemi, sinon le décor.
    const reach = heavy ? 3.7 : 3.15;
    const origin = this.player.eyePosition(this.tmp2);
    const hit = this.enemies.raycastEnemy(origin, forward, reach);
    const wall = this.world.raycast(origin, forward, reach + 0.25);
    const wallFirst = wall !== null && (!hit || wall.t <= hit.dist);
    const baseDamage = heavy ? 3.5 : whip ? 2.0 : 2.4;
    if (hit) {
      const dmg = baseDamage;
      hit.enemy.takeDamage(dmg, {
        point: hit.point,
        dir: forward.clone(),
        headshot: hit.headshot,
        source: 'melee',
      });
      hit.enemy.applyKnockback(forward, heavy ? 26 : whip ? 11 : 7);
      const dir = forward.clone();
      this.fx.blood(hit.point, dir, heavy ? 13 : 7, heavy ? 7 : 5);
      this.fx.ring(hit.point, heavy ? 1.9 : 1.1);
      this.fx.sparks(hit.point, dir.clone().negate(), heavy ? 10 : 5, arm.color);
      this.hud.damageNumber(hit.point, dmg * (hit.headshot ? 2 : 1), hit.headshot);
      this.hud.hitmarker(hit.headshot);
      this.audio.play(heavy ? 'slam' : 'bone', { volume: heavy ? 0.6 : 0.75, pitch: heavy ? 1.4 : 1.1 });
      if (!heavy) this.player.heal(4);
      this.player.addShake(heavy ? 0.22 : 0.1);
      if (heavy) this.hud.stylePopup('KNUCKLEBLASTER', 15);
    } else if (wallFirst && wall) {
      // Impact sur le décor : ça ébrèche les caisses, barils et grilles.
      const dmg = heavy ? 2.2 : 1.1;
      this.fx.sparks(wall.point, wall.normal, heavy ? 14 : 7, arm.color);
      this.fx.ring(wall.point, heavy ? 1.5 : 0.85);
      if (wall.box.hp > 0) this.onWorldHit?.(wall.box, wall.point, dmg);
      this.audio.play('bone', { volume: 0.45, pitch: heavy ? 0.7 : 0.9 });
      this.player.addShake(heavy ? 0.16 : 0.06);
    } else {
      this.audio.play('nail', { volume: 0.22, pitch: 0.55 });
    }
    this.player.addRecoil(-0.012 - (heavy ? 0.012 : 0), 0, heavy ? 0.03 : 0.012);
    this.checkCannonballPunch();
    this.armCooldown = arm.cooldown;
  }

  private checkCannonballPunch(): void {
    const origin = this.player.eyePosition(this.tmp);
    const forward = this.player.forward(this.tmp2);
    for (const p of this.projectiles) {
      if (!p.active || p.kind !== 'cannonball') continue;
      const to = p.pos.clone().sub(origin);
      const t = to.dot(forward);
      if (t > 0 && t < 4 && to.clone().addScaledVector(forward, -t).length() < 1.4) {
        this.explode(p.pos.clone(), 7, 30, 'explosion', 0);
        p.active = false;
        this.hud.stylePopup('BOULE DE FEU', 40);
        this.audio.play('explosion', { volume: 1.2, pitch: 0.7 });
      }
    }
  }

  getFireZoneCount(): number {
    return this.zones.filter((z) => z.active).length;
  }

  dispose(): void {
    this.camera.remove(this.modelRoot);
    if (this.weaponSprite) {
      this.camera.remove(this.weaponSprite);
      (this.weaponSprite.material as THREE.SpriteMaterial).dispose();
      this.weaponSprite = null;
    }
    if (this.armSprite) {
      this.camera.remove(this.armSprite);
      (this.armSprite.material as THREE.SpriteMaterial).dispose();
      this.armSprite = null;
    }
    for (const tex of this.weaponSpriteTextures.values()) tex.dispose();
    this.weaponSpriteTextures.clear();
    for (const tex of this.armSpriteTextures.values()) tex.dispose();
    this.armSpriteTextures.clear();
    this.scene.remove(this.projMesh);
    this.projMesh.geometry.dispose();
    (this.projMesh.material as THREE.Material).dispose();
    this.projMesh.dispose();
    for (const coin of this.coins) {
      this.scene.remove(coin.mesh);
      coin.mesh.geometry.dispose();
      (coin.mesh.material as THREE.Material).dispose();
    }
    for (const z of this.zones) {
      this.scene.remove(z.mesh);
      z.mesh.geometry.dispose();
      (z.mesh.material as THREE.Material).dispose();
    }
    for (const b of this.beams) {
      this.scene.remove(b.mesh);
      b.mesh.geometry.dispose();
      (b.mesh.material as THREE.Material).dispose();
    }
    for (const m of this.models.values()) {
      m.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mat = obj.material;
          if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
          else mat.dispose();
        }
      });
    }
    this.models.clear();
    this.armMesh.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        const mat = obj.material;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat.dispose();
      }
    });
  }
}

export { WEAPONS, ARMS, ARM_FAMILY };
export const WEAPON_FAMILY_COUNT = 6;
