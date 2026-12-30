// Arsenal : 6 familles (dont l'ARC, canon à éclairs), variantes multiples, 3 bras.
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
import { STYLE_GAIN } from '../style/styleData';
import { clamp, damp, rand } from '../engine/mathx';
import { makeArmSprite } from '../engine/weaponSprites';
import { createWeaponModel, setWeaponTime, type WeaponModelRig } from '../engine/weaponModels';

import {
  ARC_FAMILY,
  ARM_DIRECT_CODES,
  ARM_FAMILY,
  ARM_NEXT_CODE,
  ARMS,
  COPPER_AMMO_MAX,
  COPPER_CHARGE_TIME,
  COPPER_COULEE_COOLDOWN,
  COPPER_COULEE_COST,
  COPPER_COULEE_DAMAGE,
  COPPER_COULEE_PIERCE,
  COPPER_COULEE_RANGE,
  COPPER_DOUBLE_DAMAGE,
  COPPER_FAMILY,
  COPPER_FER_DAMAGE,
  COPPER_FER_RANGE,
  COPPER_FROID_DAMAGE,
  COPPER_MAREE_BURST_DAMAGE,
  COPPER_MAREE_BURST_RADIUS,
  COPPER_MAREE_SPEED,
  COPPER_MAREE_ZONE_DPS,
  COPPER_MAREE_ZONE_RADIUS,
  COPPER_MAREE_ZONE_TIME,
  COPPER_RELOAD_TIME,
  FAMILIES,
  FAMILY_NAMES,
  PUNCH_TIME,
  RAIL_CHARGE_TIME,
  WEAPONS,
  WEAPON_FAMILY_COUNT,
  WEAPON_FAMILY_NAMES,
  weaponFamilyName,
  type WeaponDef,
} from './catalog';

interface PProj {
  active: boolean;
  kind: 'rocket' | 'grenade' | 'saw' | 'cannonball' | 'ricochet' | 'screw' | 'copper';
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  life: number;
  damage: number;
  /** Famille d'arme qui a tiré ce projectile (sert au bonus de dégâts du sanctuaire). */
  family: number;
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
  /** 'fire' = flaque du Firestarter ; 'copper' = flaque de cuivre fondu du LANCE-CUIVRE (MARÉE DE FONTE). */
  kind: 'fire' | 'copper';
  mesh: THREE.Mesh;
}

export class Weapons {
  hitstop = 0;
  onExplosion: ((pos: THREE.Vector3, radius: number, damage: number) => void) | null = null;
  onWorldHit: ((box: import('../engine/physics').Box, point: THREE.Vector3, damage: number) => void) | null = null;
  /** Appelé à chaque parade réussie (carnet de chasse, objectif « boss sans parade »). */
  onParry: (() => void) | null = null;
  /** Popup de style qui compte dans la jauge : prévient le jeu (StyleSystem.add). */
  onStyleGain: ((points: number) => void) | null = null;
  /** Compteur de tirs et de coups de bras (actions enregistrées par le mode MIROIR). */
  shotPulse = 0;
  /** v1.89 — LE CALQUE : dernière famille d'arme réellement utilisée par le joueur (0..6 armes à feu et LANCE-CUIVRE,
   *  7 = bras ; -1 = aucun tir ni coup depuis le début de la partie ou le dernier reset()). Lue par enemies.ts (hooks.lastWeapon). */
  lastFiredFamily = -1;
  railCharge = RAIL_CHARGE_TIME;
  family = 0;
  variant = [0, 0, 0, 0, 0, 0, 0];
  arm = 0;
  familyNames = [...FAMILY_NAMES];
  /** Salle d'entraînement : arme libre (railcannon toujours prête, pas de surchauffe). */
  freeMode = false;
  /** LANCE-CUIVRE débloqué (ramassé en 7-01, ou offert d'office en Arène, Survie, FAILLE, Rush, défi et coop). */
  copperUnlocked = false;
  /** Réserve de fers du LANCE-CUIVRE (0..COPPER_AMMO_MAX), rechargée automatiquement. */
  copperAmmo = COPPER_AMMO_MAX;

  /** v1.26 — Récompense du boss de salle de l'ŒIL : recharge complète des armes à feu et refroidissement. */
  refillAmmo(): void {
    this.copperAmmo = COPPER_AMMO_MAX;
    this.copperReload = 0;
    this.heat = 0;
  }
  /** Temps écoulé vers le prochain fer rechargé. */
  private copperReload = 0;
  /** COULÉE : canon en train de chauffer (clic maintenu). */
  copperCharging = false;
  /** COULÉE : charge accumulée, de 0 à COPPER_CHARGE_TIME. */
  copperCharge = 0;
  /** Sanctuaire : multiplicateur de dégâts par famille d'arme (0..6 ; 7 = bras, toujours 1). */
  private familyDamage: number[] = [1, 1, 1, 1, 1, 1, 1, 1];
  /** Sanctuaire : multiplicateur de recharge de la parade et des bras (1 = base). */
  private parryCdMul = 1;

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
  /** v1.81 — L’ÉTOUPE : message « ARME ENRAYÉE » déjà affiché pour l’enrayement en cours. */
  private jamToast = false;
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
  private models: Map<string, WeaponModelRig> = new Map();
  private activeRig: WeaponModelRig | null = null;
  private armSprite: THREE.Sprite | null = null;
  private armSpriteTextures: Map<number, THREE.CanvasTexture> = new Map();
  private readonly viewHome = new THREE.Vector3(0.27, -0.235, -0.58);
  // Le bras sort du coin inférieur GAUCHE (miroir du sprite + position négative en X).
  private readonly armBase = new THREE.Vector3(-0.33, -0.4, -0.8);
  private readonly armBaseScale = new THREE.Vector2(0.56, 0.42);
  private viewScale = 1;
  private recoilAnim = 0;
  private cinematic = false;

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
    this.modelRoot.position.copy(this.viewHome);
    camera.add(this.modelRoot);
    if (!camera.parent) scene.add(camera);

    this.buildModel(0);
    this.armSprite = this.buildArmSprite();
    this.setViewport(16, 9);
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
        family: 0,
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
      this.zones.push({ active: false, pos: new THREE.Vector3(), life: 0, radius: 3, kind: 'fire', mesh });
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
  private get weapon(): WeaponDef {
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
    ammoCount?: number;
    ammoDots?: number;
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
      ammo:
        this.family === COPPER_FAMILY
          ? clamp(this.copperAmmo / COPPER_AMMO_MAX, 0, 1)
          : this.family === 2
            ? clamp(1 - this.heat / 100, 0, 1)
            : 1,
      ammoCount: this.family === COPPER_FAMILY ? Math.floor(this.copperAmmo + 1e-6) : undefined,
      ammoDots: this.family === COPPER_FAMILY ? COPPER_AMMO_MAX : undefined,
      desc: w.desc,
    };
  }

  /** Débloque le LANCE-CUIVRE pour la partie en cours (ramassage en 7-01 ; la sauvegarde est gérée par Game). */
  unlockCopper(equip = false): void {
    this.copperUnlocked = true;
    if (equip) {
      this.variant[COPPER_FAMILY] = 0;
      this.setFamily(COPPER_FAMILY);
    }
  }

  /** Vrai si la famille peut être équipée (le LANCE-CUIVRE exige d'être débloqué). */
  familyAllowed(family: number): boolean {
    return family !== COPPER_FAMILY || this.copperUnlocked;
  }

  /** Arme verrouillée pour la partie (mutateur « arme imposée » ou épreuve « corps à corps ») ; null = libre. */
  lockedFamily: number | null = null;

  // Verrouille l'arme du run : équipe immédiatement la famille imposée, les autres touches/molette sont ignorées.
  lockFamily(family: number | null): void {
    this.lockedFamily = family;
    if (family === null) return;
    // Arme imposée sur le LANCE-CUIVRE : le tirage au sort vaut déblocage pour la partie.
    if (family === COPPER_FAMILY) this.copperUnlocked = true;
    this.setFamily(family);
  }

  /** Applique les bonus permanents du sanctuaire : dégâts par famille et recharge de parade. */
  setSanctuaryBonuses(familyDamage: readonly number[], parryCooldownMul: number): void {
    for (let i = 0; i < this.familyDamage.length; i++) {
      const m = familyDamage[i];
      this.familyDamage[i] = typeof m === 'number' && Number.isFinite(m) && m > 0 ? m : 1;
    }
    this.parryCdMul = clamp(parryCooldownMul, 0.4, 1);
  }

  /** Multiplicateur de dégâts du sanctuaire pour une famille (celle tenue par défaut). */
  private famDmg(family = this.family): number {
    return this.familyDamage[family] ?? 1;
  }

  setFamily(family: number): void {
    if (this.lockedFamily !== null && family !== this.lockedFamily) return;
    if (family < 0 || family > ARM_FAMILY || family === this.family) return;
    if (family === COPPER_FAMILY && !this.copperUnlocked) {
      this.audio.play('click', { volume: 0.6, pitch: 0.5 });
      this.hud.toast('LANCE-CUIVRE VERROUILLÉ — SALLE CACHÉE DU 7-01', 2.4);
      return;
    }
    this.family = family;
    this.switchAnim = 1;
    this.punchTimer = 0;
    this.cancelCopperCharge();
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
    } else {
      const w = this.weapon;
      this.hud.toast(`${w.familyName} — ${w.name}`, 1.2);
    }
  }

  // Molette : passe à l'arme suivante / précédente (REVOLVER → … → BRAS).
  cycleFamily(dir: number): void {
    if (this.lockedFamily !== null) return;
    const count = ARM_FAMILY + 1;
    for (let i = 1; i < count; i++) {
      const next = (((this.family + dir * i) % count) + count) % count;
      if (!this.familyAllowed(next)) continue;
      if (next !== this.family) this.setFamily(next);
      return;
    }
  }

  // Libellé court de l'arme tenue (roue d'armes, toasts).
  currentLabel(): string {
    if (this.family === ARM_FAMILY) return `BRAS — ${this.armName()}`;
    const w = this.weapon;
    return `${w.familyName} — ${w.name}`;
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
    this.cancelCopperCharge();
    this.buildModel(this.family);
    this.audio.play('click', { volume: 0.5, pitch: 1.2 });
    const w = this.weapon;
    this.hud.toast(`MODE ${next + 1}/${famWeapons.length} — ${w.name}`, 1.2);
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

  // Choix direct d'un bras (boutons HUD / pause, touches 7-9).
  // `equip` passe aussi en mode bras pour que le changement soit immédiat.
  selectArm(index: number, equip = true): void {
    const id = ((index % ARMS.length) + ARMS.length) % ARMS.length;
    // Arme verrouillée sur une famille à feu : on peut choisir le bras du poing (F), pas l'équiper.
    if (this.lockedFamily !== null && this.lockedFamily !== ARM_FAMILY) {
      if (id !== this.arm) this.setArm(id);
      return;
    }
    const changed = id !== this.arm;
    if (changed) this.setArm(id);
    if (equip) this.setFamily(ARM_FAMILY);
    if (!changed && equip) this.hud.toast(`BRAS ÉQUIPÉ : ${this.armName()}`);
  }

  cycleArm(): void {
    this.setArm(this.arm + 1);
    this.setFamily(ARM_FAMILY);
  }

  // Pendant une cinématique, l'arme et le bras sont masqués.
  setCinematic(active: boolean): void {
    this.cinematic = active;
    this.refreshViewVisibility();
  }

  armName(): string {
    return ARMS[this.arm]?.name ?? 'FEEDBACKER';
  }

  reset(): void {
    this.lastFiredFamily = -1;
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
    this.recoilAnim = 0;
    this.copperAmmo = COPPER_AMMO_MAX;
    this.copperReload = 0;
    this.copperCharging = false;
    this.copperCharge = 0;
    if (this.armSprite) {
      this.armSprite.position.copy(this.armBase);
      this.armSprite.scale.set(this.armBaseScale.x, this.armBaseScale.y, 1);
      (this.armSprite.material as THREE.SpriteMaterial).rotation = 0;
    }
    this.modelRoot.position.copy(this.viewHome);
    this.modelRoot.rotation.set(0, 0.07, 0);
    this.modelRoot.scale.setScalar(this.viewScale);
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
  private armTexture(arm: number): THREE.CanvasTexture {
    const idx = ((arm % ARMS.length) + ARMS.length) % ARMS.length;
    const cached = this.armSpriteTextures.get(idx);
    if (cached) return cached;
    const tex = makeArmSprite(idx);
    // Miroir horizontal : le bras dessiné à droite devient un bras gauche.
    tex.wrapS = THREE.RepeatWrapping;
    tex.repeat.x = -1;
    tex.offset.x = 1;
    tex.needsUpdate = true;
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
      sprite.position.copy(this.armBase);
      sprite.scale.set(this.armBaseScale.x, this.armBaseScale.y, 1);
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
    if (this.armSprite) {
      const showArm = !this.cinematic && (this.family === ARM_FAMILY || this.punchTimer > 0);
      this.armSprite.visible = showArm;
      if (showArm) this.updateArmSprite();
    }
    this.modelRoot.visible = !this.cinematic && this.family !== ARM_FAMILY;
    if (this.activeRig) this.activeRig.root.visible = this.modelRoot.visible;
  }

  // Adapte la taille et la position de l’arme au format de l’écran.
  setViewport(width: number, height: number): void {
    const aspect = width / Math.max(1, height);
    const narrow = clamp((1.3 - aspect) / 0.68, 0, 1);
    const ultrawide = aspect > 1.9 ? 1 + Math.min(0.08, (aspect - 1.9) * 0.12) : 1;
    // v1.39 : arme un peu plus grande et remontée dans le coin inférieur droit, plus lisible.
    this.viewScale = (1 - narrow * 0.24) * ultrawide * 1.06;
    this.viewHome.set(0.292 - narrow * 0.09, -0.196 + narrow * 0.02, -0.58 + narrow * 0.035);
    this.armBase.set(-(0.9 - narrow * 0.68), -0.46 + narrow * 0.04, -0.8);
    const armFit = clamp(aspect / 1.78, 0.3, 1.12);
    this.armBaseScale.set(0.9 * armFit, 0.675 * armFit);
    this.modelRoot.position.copy(this.viewHome);
    this.modelRoot.scale.setScalar(this.viewScale);
    if (this.armSprite && this.punchTimer <= 0 && this.switchAnim <= 0) {
      this.armSprite.position.copy(this.armBase);
      this.armSprite.scale.set(this.armBaseScale.x, this.armBaseScale.y, 1);
    }
  }

  private buildModel(family: number): void {
    if (family < 0 || family > COPPER_FAMILY) return;
    const variant = this.variant[family] ?? 0;
    const key = `${family}:${variant}`;
    let rig = this.models.get(key);
    if (!rig) {
      const famWeapons = WEAPONS.filter((w) => w.family === family);
      const w = famWeapons[variant] ?? famWeapons[0] ?? WEAPONS[0]!;
      rig = createWeaponModel(family, variant, w.color);
      this.models.set(key, rig);
      this.modelRoot.add(rig.root);
    }
    for (const [k, m] of this.models) m.root.visible = k === key;
    this.activeRig = rig;
    this.refreshViewVisibility();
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
    this.recoilAnim = Math.max(0, this.recoilAnim - dt * 10.5);
    this.coinChainTimer = Math.max(0, this.coinChainTimer - dt);
    if (this.coinChainTimer <= 0) this.coinChain = 0;
    if (this.freeMode) {
      // Arme libre (entraînement) : la railcannon reste chargée et le nailgun ne surchauffe pas.
      this.railCharge = RAIL_CHARGE_TIME;
      this.heat = 0;
      this.overheated = false;
    } else if (this.family === 3) this.railCharge = Math.min(RAIL_CHARGE_TIME, this.railCharge + dt);
    if (!this.freeMode && this.heat > 0 && !this.overheated) this.heat = Math.max(0, this.heat - dt * 26);
    if (!this.freeMode && this.overheated) {
      this.heat -= dt * 40;
      if (this.heat <= 0) {
        this.heat = 0;
        this.overheated = false;
      }
    }

    // LANCE-CUIVRE : la réserve de fers se recharge seule, arme tenue ou non.
    if (this.copperAmmo < COPPER_AMMO_MAX) {
      this.copperReload += dt;
      while (this.copperReload >= COPPER_RELOAD_TIME && this.copperAmmo < COPPER_AMMO_MAX) {
        this.copperReload -= COPPER_RELOAD_TIME;
        this.copperAmmo++;
      }
      if (this.copperAmmo >= COPPER_AMMO_MAX) this.copperReload = 0;
    } else {
      this.copperReload = 0;
    }

    // Entrées armes et bras, dans l'ordre des touches du catalogue.
    // 1-5 / 6 (LANCE-CUIVRE) / 0 (ARC) / B (BRAS) : arme directe ; rappuyer sur la touche de l'arme tenue = mode suivant.
    for (const family of FAMILIES) {
      if (!this.input.pressedCode(family.code)) continue;
      if (this.family === family.index) this.cycleVariant(1);
      else this.setFamily(family.index);
    }
    // 7-9 : choix direct d'un bras.
    for (let i = 0; i < ARM_DIRECT_CODES.length; i++) {
      if (this.input.pressedCode(ARM_DIRECT_CODES[i]!)) this.selectArm(i);
    }
    // Molette : changer d'arme (jamais le mode). Le mode se change en
    // rappuyant sur la touche de l'arme tenue (ou R / X en secours).
    if (this.input.wheel !== 0 && !this.input.isDown('wheel')) this.cycleFamily(this.input.wheel > 0 ? 1 : -1);
    if (this.input.pressed('variant')) this.cycleVariant(1);
    if (this.input.pressedCode(ARM_NEXT_CODE)) this.setArm(this.arm + 1);

    const copperCoulee = this.family === COPPER_FAMILY && (this.variant[COPPER_FAMILY] ?? 0) === 1;
    // v1.81 — L’ÉTOUPE : armes à feu et LANCE-CUIVRE enrayés pendant 3 s ; le poing (F et mode bras) reste.
    const jammed = this.player.jamT > 0;
    if (jammed && !this.jamToast) {
      this.jamToast = true;
      this.hud.toast('ARME ENRAYÉE — 3,0 s · LE POING RESTE');
      this.audio.play('click', { volume: 0.5, pitch: 0.42 });
    }
    if (!jammed) this.jamToast = false;
    if (this.family === ARM_FAMILY) {
      // En mode bras, clic gauche / droit : coups de poing (maintien = coups répétés).
      if (this.input.firePressed || this.input.altPressed) this.useArm();
      else if ((this.input.fireDown || this.input.altDown) && this.armCooldown <= 0) this.useArm();
    } else if (!jammed && copperCoulee) {
      // COULÉE : le clic gauche maintenu fait chauffer le canon ; le relâchement tire le fer surchauffé.
      if (this.input.firePressed) this.copperCouleeCharge();
      if (this.copperCharging) {
        if (this.input.fireDown) this.copperCharge = Math.min(COPPER_CHARGE_TIME, this.copperCharge + dt);
        else this.releaseCopperCharge();
      }
      if (this.input.altPressed) this.tryFire(true);
    } else {
      if (!jammed && (this.input.firePressed || (this.input.fireDown && this.weapon.cooldown < 0.09))) this.tryFire(false);
      if (!jammed && (this.input.altPressed || (this.input.altDown && this.weapon.altCooldown < 0.1))) this.tryFire(true);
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

  /** Affiche le popup ET ajoute les points à la jauge de style (les popups comptent désormais). */
  private awardStyle(text: string, points: number): void {
    this.hud.stylePopup(text, points);
    this.onStyleGain?.(points);
  }

  /** Coût en fers d'un tir du LANCE-CUIVRE (le mode COULÉE ne passe pas par tryFire pour son tir chargé). */
  private copperCost(isAlt: boolean): number {
    if (this.family !== COPPER_FAMILY) return 0;
    const mode = this.variant[COPPER_FAMILY] ?? 0;
    if (mode === 0) return isAlt ? 2 : 1;
    if (mode === 1) return isAlt ? 1 : 0;
    return isAlt ? 0 : 1;
  }

  private tryFire(isAlt: boolean): void {
    if (this.family === ARM_FAMILY) return;
    // v1.81 — L’ÉTOUPE : armes à feu et LANCE-CUIVRE enrayés (le poing reste).
    if (this.player.jamT > 0) return;
    const w = this.weapon;
    if (this.family === COPPER_FAMILY) {
      const cost = this.copperCost(isAlt);
      if (cost > 0 && this.copperAmmo < cost) {
        this.audio.play('click', { volume: 0.5, pitch: 0.55 });
        this.hud.toast('LANCE-CUIVRE — EN RECHARGE');
        return;
      }
      this.copperAmmo -= cost;
    }
    if (isAlt) {
      if (this.altTimer > 0) return;
      this.altTimer = w.altCooldown;
      this.shotPulse++;
      this.lastFiredFamily = this.family;
      this.player.shotSeq++;
      this.recoilAnim = Math.min(1.5, this.recoilAnim + 0.35);
      w.alt(this);
      if (this.family !== 3 || this.railCharge >= RAIL_CHARGE_TIME) this.activeRig?.fire(0.55);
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
    this.shotPulse++;
    this.lastFiredFamily = this.family;
    this.player.shotSeq++;
    const recoilByFamily = [0.9, 1.2, 0.55, 1.45, 1.35, 1.05, 1.25];
    this.recoilAnim = Math.min(1.6, this.recoilAnim + (recoilByFamily[this.family] ?? 0.8));
    w.fire(this);
    const kickPower = [1, 1.15, 0.75, 1.35, 1.25, 1.1, 1.2][this.family] ?? 1;
    this.activeRig?.fire(kickPower * (this.family === 0 && this.variant[0] === 3 ? 1.15 : 1));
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
    // v1.40 : horloge partagée des reflets animés des armes.
    setWeaponTime(this.time);
    const sway = Math.sin(this.time * 2.2) * 0.008 + this.player.speed * 0.0015;
    const bob = Math.sin(this.time * 4.4) * 0.006 * this.player.speed * 0.08;
    const kick = this.player.kickback;
    const gunKick = Math.min(1.5, this.recoilAnim + kick * 2.4);
    const switchOffset = this.switchAnim * 0.4;
    const punch = this.punchThrust();
    const isArmMode = this.family === ARM_FAMILY;
    // v1.39 : vrai cycle de tir (culasse qui claque, plongeon amorti) et rechargement du LANCE-CUIVRE.
    const cycle = Math.sin(clamp(this.recoilAnim, 0, 1) * Math.PI);
    const reloading =
      this.family === COPPER_FAMILY && this.copperAmmo < COPPER_AMMO_MAX
        ? Math.sin(clamp(this.copperReload / COPPER_RELOAD_TIME, 0, 1) * Math.PI)
        : 0;
    // Recul du canon en pleine cadence (nailgun) : léger tremblement de culasse.
    const rapid = this.family === 2 && this.fireTimer > 0 ? Math.sin(this.recoilAnim * 26) * 0.006 : 0;

    if (!isArmMode) {
      // Arme 3D : ballant, recul sec, relevé du canon, culasse et sortie lors du changement.
      const tx = this.viewHome.x + sway - cycle * 0.008 - reloading * 0.024;
      const ty =
        this.viewHome.y + bob - switchOffset * 0.9 - punch * 0.42 + gunKick * 0.014 + cycle * 0.012 - reloading * 0.15;
      const tz = this.viewHome.z + gunKick * 0.11 + cycle * 0.026 + punch * 0.08 + rapid;
      this.modelRoot.position.x = damp(this.modelRoot.position.x, tx, 26, dt);
      this.modelRoot.position.y = damp(this.modelRoot.position.y, ty, 26, dt);
      this.modelRoot.position.z = damp(this.modelRoot.position.z, tz, 28, dt);
      this.modelRoot.rotation.x = damp(
        this.modelRoot.rotation.x,
        gunKick * 0.13 + cycle * 0.06 - switchOffset * 0.55 + punch * 0.28 + reloading * 0.68,
        24,
        dt,
      );
      this.modelRoot.rotation.y = damp(
        this.modelRoot.rotation.y,
        0.078 - sway * 1.6 - punch * 0.12 - reloading * 0.22,
        16,
        dt,
      );
      this.modelRoot.rotation.z = damp(
        this.modelRoot.rotation.z,
        -sway * 2.1 - switchOffset * 0.4 + gunKick * 0.04 + cycle * 0.075 + punch * 0.1 + reloading * 0.46,
        24,
        dt,
      );
      this.modelRoot.scale.setScalar(damp(this.modelRoot.scale.x, this.viewScale, 12, dt));
      this.activeRig?.update({
        time: this.time,
        dt,
        recoil: this.recoilAnim,
        heat:
          this.family === COPPER_FAMILY ? clamp(1 - this.copperAmmo / COPPER_AMMO_MAX, 0, 1) : clamp(this.heat / 100, 0, 1),
        charge:
          this.family === COPPER_FAMILY
            ? clamp(this.copperCharge / COPPER_CHARGE_TIME, 0, 1)
            : clamp(this.railCharge / RAIL_CHARGE_TIME, 0, 1),
      });
    }

    if (this.armSprite) {
      // Le bras sort du coin inférieur gauche et vient frapper au centre de l’écran.
      const tx = this.armBase.x + sway * 0.7 + punch * (isArmMode ? 0.26 : 0.21);
      const ty = this.armBase.y + bob * 0.8 - switchOffset * 0.55 + punch * 0.1;
      const tz = this.armBase.z + kick + punch * 0.3;
      this.armSprite.position.x = damp(this.armSprite.position.x, tx, 26, dt);
      this.armSprite.position.y = damp(this.armSprite.position.y, ty, 26, dt);
      this.armSprite.position.z = damp(this.armSprite.position.z, tz, 30, dt);
      const sc = 1 + punch * 0.12;
      this.armSprite.scale.set(this.armBaseScale.x * sc, this.armBaseScale.y * sc, 1);
      const armMat = this.armSprite.material as THREE.SpriteMaterial;
      armMat.rotation = damp(armMat.rotation, sway * 0.7 - punch * 0.16, 18, dt);
      this.armSprite.visible = !this.cinematic && (isArmMode || this.punchTimer > 0);
    }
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
    opts: { pierce?: boolean; knockback?: number; healOnHit?: number; tracer?: boolean; tracerColor?: number } = {},
  ): void {
    damage *= this.famDmg();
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
    if (opts.tracer !== false) this.fx.tracer(this.muzzle, end, opts.tracerColor);
    if (wall) {
      // v1.36 : impact coloré par famille d'arme (étincelles + éclat court).
      this.fx.impact(wall.point, wall.normal, this.impactColor(source), 1);
      if (wall.box.hp > 0) this.onWorldHit?.(wall.box, wall.point, damage);
    }
    this.hud.hitmarker(false);
    this.player.addRecoil(0.006 + damage * 0.0008, rand(-0.002, 0.002), 0.01);
  }

  /** Couleur d'impact sur le décor par famille d'arme (v1.36). */
  private impactColor(source: DamageSource): number {
    switch (source) {
      case 'revolver':
        return 0xffd9a0;
      case 'shotgun':
        return 0xffb870;
      case 'nail':
        return 0x8ae8ff;
      case 'rail':
        return 0x9ad8ff;
      case 'rocket':
        return 0xff9a50;
      case 'copper':
        return 0xffb050;
      default:
        return 0xffd0a0;
    }
  }

  // -------------------------------------------------------------- REVOLVER
  revolverShot(damage: number): void {
    this.audio.play('revolver', { volume: 0.85, pitch: rand(0.97, 1.04) });
    this.fx.flash(this.muzzle, 0.5, 0xffd9a0);
    this.fx.smoke(this.muzzle, 1, 0.42, 0x8a8178);
    this.fx.casing(this.muzzle, this.player.forward(this.tmp), 1.2);
    this.player.addRecoil(0.012, rand(-0.003, 0.003), 0.035);
    this.player.addShake(0.05);
    this.hitscan(damage, 0.003, 80, 'revolver');
  }

  marksmanShot(): void {
    this.audio.play('revolver', { volume: 0.8 });
    this.fx.flash(this.muzzle, 0.46, 0xffd0a0);
    this.fx.smoke(this.muzzle, 1, 0.38, 0x8a8178);
    this.fx.casing(this.muzzle, this.player.forward(this.tmp), 1.2);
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
    const dmg = 6 * this.coinChain * this.famDmg(0);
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
      this.awardStyle(`RICOCHET ×${this.coinChain}`, STYLE_GAIN.ricochet * this.coinChain);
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
    const dmg = 14 * this.famDmg(0);
    for (let i = 0; i < 10; i++) {
      const hit = this.enemies.raycastEnemy(origin, dir, maxDist, exclude);
      if (!hit) break;
      hit.enemy.takeDamage(dmg, { point: hit.point, dir: dir.clone(), headshot: hit.headshot, source: 'revolver' });
      this.fx.blood(hit.point, dir, 12, 7);
      this.hud.damageNumber(hit.point, hit.headshot ? dmg * 2 : dmg, hit.headshot);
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
    this.fx.flash(this.muzzle, 0.74, 0xffd9a0);
    this.fx.casing(this.muzzle, this.player.forward(this.tmp), 1.1);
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
    this.fx.flash(this.muzzle, 0.8, 0xffb870);
    this.fx.casing(this.muzzle, this.player.forward(this.tmp), 0.6);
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
      this.awardStyle('PUMP CHARGE JUMP', STYLE_GAIN.pumpJump);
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
    this.fx.flash(this.muzzle, 0.24, 0x8ae8ff);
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
    let damage = 4 * this.famDmg(2);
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
    this.awardStyle('CHAÎNE ÉLECTRIQUE', STYLE_GAIN.arcChain);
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
    const damage = 3 * this.famDmg(2);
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
    this.awardStyle('AIMANT', STYLE_GAIN.magnet);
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
      const dmg = (kind === 'electric' ? 40 : 34) * this.famDmg(3);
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
    this.fx.flash(this.muzzle, 0.66, 0xffb060);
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

  // ------------------------------------------------------------------ ARC
  // Tesla : éclair court qui saute aux ennemis proches de la cible.
  arcPrimary(): void {
    this.arcZap(6, 26, 3, 9, 0.7);
  }

  // Orage : foudre longue portée, précise, qui saute une fois.
  arcBolt(): void {
    this.arcZap(13, 44, 1, 10, 0.6);
  }

  // Orage (alternatif) : foudre ramifiée qui traverse un groupe.
  arcStorm(): void {
    this.arcZap(9, 40, 6, 12, 0.8);
  }

  // Tesla (alternatif) : décharge circulaire autour du joueur.
  arcNova(): void {
    const pos = this.player.pos.clone().setY(this.player.pos.y + 1);
    const radius = 8.5;
    const ground = new THREE.Vector3(this.player.pos.x, this.player.pos.y + 0.2, this.player.pos.z);
    this.fx.ring(ground, radius);
    this.fx.sparks(pos, new THREE.Vector3(0, 1, 0), 22, 0x8ae8ff);
    this.audio.play('railCharge', { volume: 0.8, pitch: 1.5 });
    this.player.addShake(0.28);
    for (const e of this.enemies.list) {
      if (!e.alive) continue;
      if (e.pos.distanceTo(this.player.pos) > radius + e.radius) continue;
      this.beam(pos, e.pos.clone().setY(e.pos.y + e.height * 0.6), 0x8ae8ff, 0.28, 0.045);
    }
    this.enemies.damageArea(pos, radius, 12 * this.famDmg(5), {
      point: pos.clone(),
      dir: new THREE.Vector3(0, 1, 0),
      headshot: false,
      source: 'arc',
    });
  }

  // Éclair principal : rayon instantané, puis chaîne vers les ennemis proches de la dernière cible.
  private arcZap(damage: number, range: number, jumps: number, jumpRange: number, falloff: number): void {
    const origin = this.player.eyePosition(this.tmp);
    const dir = this.player.forward(this.tmp2);
    // Départ des éclairs depuis le canon (même offset que aim()), pas depuis l'œil ou un ancien tir.
    this.muzzle.copy(origin).addScaledVector(dir, 0.55);
    this.muzzle.y -= 0.16;
    const wall = this.world.raycast(origin, dir, range);
    const maxDist = wall ? wall.t : range;
    const hit = this.enemies.raycastEnemy(origin, dir, maxDist);
    this.fx.flash(this.muzzle, 0.58, 0x9ad8ff);
    this.player.addShake(0.07);
    this.audio.play('railFire', { volume: 0.42, pitch: rand(1.45, 1.8) });
    this.audio.play('nail', { volume: 0.35, pitch: 1.3 });
    const end = hit ? hit.point.clone() : wall ? wall.point.clone() : origin.clone().addScaledVector(dir, range);
    this.beam(this.muzzle, end, 0x8ae8ff, 0.22, 0.06);
    if (!hit) {
      if (wall) this.fx.impact(wall.point, wall.normal, 0x8ae8ff, 1.2);
      this.hud.hitmarker(false);
      return;
    }
    let dmg = damage * this.famDmg(5);
    hit.enemy.takeDamage(dmg, { point: hit.point, dir: dir.clone(), headshot: hit.headshot, source: 'arc' });
    this.damageAt(hit.point, dmg, hit.headshot, 'arc');
    this.fx.sparks(hit.point, dir, 10, 0x8ae8ff);
    this.fx.blood(hit.point, dir, 4, 4);
    const chained: number[] = [hit.enemy.id];
    let prev = hit.enemy;
    let from = hit.point.clone();
    for (let i = 0; i < jumps; i++) {
      let next: import('../enemies/enemies').Enemy | null = null;
      let nd = jumpRange;
      for (const e of this.enemies.list) {
        if (!e.alive || chained.includes(e.id)) continue;
        const d = e.pos.distanceTo(prev.pos);
        if (d < nd) {
          nd = d;
          next = e;
        }
      }
      if (!next) break;
      dmg *= falloff;
      const p = next.pos.clone().setY(next.pos.y + next.height * 0.6);
      this.beam(from, p, 0x8ae8ff, 0.18, 0.04);
      next.takeDamage(dmg, { point: p, dir: p.clone().sub(from).normalize(), headshot: false, source: 'arc' });
      this.hud.damageNumber(p, dmg, false);
      this.fx.sparks(p, new THREE.Vector3(0, 1, 0), 6, 0x8ae8ff);
      chained.push(next.id);
      prev = next;
      from = p;
    }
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
    damage *= this.famDmg();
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
    slot.family = this.family;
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
            enemy.takeDamage(3.2 * dt * 8 * this.famDmg(p.family), {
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
        if (p.kind === 'copper') {
          // Glob de cuivre fondu : retombe en cloche et laisse une traînée d'étincelles.
          p.vel.y -= 20 * dt;
          p.trail += dt;
          if (p.trail > 0.045) {
            p.trail = 0;
            this.fx.sparks(p.pos.clone(), new THREE.Vector3(0, 1, 0), 2, 0xffb050);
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
              hit.enemy.takeDamage(4 * this.famDmg(p.family), {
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
    if (p.kind === 'copper') {
      this.explodeCopper(point);
      p.active = false;
      return;
    }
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
        this.explode(point, 2, 4 * this.famDmg(p.family), 'explosion', 0.2);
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
    if (hits > 1) this.awardStyle('EXPLOSION MULTIPLE', STYLE_GAIN.multiExplosion * hits);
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

  private spawnFireZone(pos: THREE.Vector3, radius: number, kind: 'fire' | 'copper' = 'fire'): void {
    const zone = this.zones.find((z) => !z.active) ?? this.zones[0]!;
    zone.active = true;
    zone.kind = kind;
    zone.life = kind === 'copper' ? COPPER_MAREE_ZONE_TIME : 5;
    zone.radius = radius;
    const ground = this.world.groundAt(pos.x, pos.y + 0.5, pos.z);
    zone.pos.set(pos.x, ground + 0.03, pos.z);
    zone.mesh.position.copy(zone.pos);
    zone.mesh.scale.setScalar(radius);
    (zone.mesh.material as THREE.MeshBasicMaterial).color.setHex(kind === 'copper' ? 0xff7a30 : 0xff5a1e);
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
      const copperZone = z.kind === 'copper';
      this.enemies.damageArea(z.pos, z.radius, (copperZone ? COPPER_MAREE_ZONE_DPS : 3.2) * dt * this.famDmg(copperZone ? COPPER_FAMILY : 4), {
        point: z.pos.clone().setY(z.pos.y + 0.4),
        dir: new THREE.Vector3(0, 1, 0),
        headshot: false,
        source: copperZone ? 'copper' : 'fire',
      });
      if (Math.random() < dt * 20) this.fx.sparks(z.pos.clone(), new THREE.Vector3(0, 1, 0), 1, copperZone ? 0xffb050 : 0xff6a20);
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

  // ----------------------------------------------------------- LANCE-CUIVRE
  private cancelCopperCharge(): void {
    this.copperCharging = false;
    this.copperCharge = 0;
  }

  private copperEmpty(): void {
    this.audio.play('click', { volume: 0.5, pitch: 0.55 });
    this.hud.toast('LANCE-CUIVRE — EN RECHARGE');
  }

  // FER CHAUD (mode 1) : fer de cuivre chauffé, sec et précis, recul net vers l'arrière.
  copperSlug(): void {
    this.audio.play('copperFire', { volume: 0.95, pitch: rand(0.97, 1.04) });
    this.fx.flash(this.muzzle, 0.5, 0xffb050);
    const dir = this.player.forward(this.tmp);
    this.fx.casing(this.muzzle, dir, 1.35);
    this.player.addRecoil(0.026, rand(-0.004, 0.004), 0.05);
    this.player.addShake(0.07);
    this.player.vel.addScaledVector(dir, -1.1);
    this.hitscan(COPPER_FER_DAMAGE, 0.004, COPPER_FER_RANGE, 'copper', { knockback: 3, tracerColor: 0xffb050 });
  }

  // FER CHAUD (alt) : double fer en éventail.
  copperDouble(): void {
    this.audio.play('copperDouble', { volume: 1, pitch: rand(0.95, 1.05) });
    this.fx.flash(this.muzzle, 0.65, 0xffb050);
    const dir = this.player.forward(this.tmp);
    this.fx.casing(this.muzzle, dir, 1.2);
    this.fx.casing(this.muzzle, dir, 1.45);
    this.player.addRecoil(0.05, rand(-0.008, 0.008), 0.09);
    this.player.addShake(0.16);
    this.player.vel.addScaledVector(dir, -2.2);
    this.hitscan(COPPER_DOUBLE_DAMAGE, 0.03, COPPER_FER_RANGE, 'copper', { knockback: 2, tracerColor: 0xffb050 });
    this.hitscan(COPPER_DOUBLE_DAMAGE, 0.03, COPPER_FER_RANGE, 'copper', { knockback: 2, tracerColor: 0xffc070 });
  }

  // COULÉE (mode 2) : début de charge (clic gauche maintenu).
  copperCouleeCharge(): void {
    if (this.copperCharging || this.fireTimer > 0) return;
    if (this.copperAmmo < COPPER_COULEE_COST) {
      this.copperEmpty();
      return;
    }
    this.copperCharging = true;
    this.copperCharge = 0;
    this.audio.play('copperCharge', { volume: 0.8, pitch: 1 });
  }

  // COULÉE : relâchement du clic, le tir part au prorata de la charge (minimum 30 %).
  private releaseCopperCharge(): void {
    const ratio = clamp(this.copperCharge / COPPER_CHARGE_TIME, 0.3, 1);
    this.copperCharging = false;
    this.copperCharge = 0;
    if (this.copperAmmo < COPPER_COULEE_COST) {
      this.copperEmpty();
      return;
    }
    this.copperAmmo -= COPPER_COULEE_COST;
    this.fireTimer = COPPER_COULEE_COOLDOWN;
    this.shotPulse++;
    this.lastFiredFamily = COPPER_FAMILY;
    this.player.shotSeq++;
    this.recoilAnim = Math.min(1.6, this.recoilAnim + 1.3);
    this.copperCouleeShot(ratio);
    this.activeRig?.fire(1.2 + ratio * 0.4);
  }

  private copperCouleeShot(ratio: number): void {
    this.audio.play('copperRelease', { volume: 1, pitch: 0.9 + ratio * 0.2 });
    this.fx.flash(this.muzzle, 0.7 + ratio * 0.5, 0xffc060);
    const origin = this.eye;
    const dir = this.dir;
    this.aim(origin, dir, 0.001);
    const wall = this.world.raycast(origin, dir, COPPER_COULEE_RANGE);
    let maxDist = wall ? wall.t : COPPER_COULEE_RANGE;
    const exclude = new Set<number>();
    const dmg = COPPER_COULEE_DAMAGE * ratio * this.famDmg();
    const end = origin.clone().addScaledVector(dir, maxDist);
    let hitAny = false;
    for (let i = 0; i < COPPER_COULEE_PIERCE; i++) {
      const hit = this.enemies.raycastEnemy(origin, dir, maxDist, exclude);
      if (!hit) break;
      hit.enemy.takeDamage(dmg, { point: hit.point, dir: dir.clone(), headshot: hit.headshot, source: 'copper' });
      this.damageAt(hit.point, dmg, hit.headshot, 'copper');
      this.fx.blood(hit.point, dir, 10 + Math.round(ratio * 10), 6);
      this.fx.sparks(hit.point, dir.clone().negate(), 8, 0xffb050);
      // v1.25 : le rayon PERCE — on garde la portée du mur et on exclut seulement les cibles déjà touchées
      // (avant, maxDist était réduit à la première cible, donc aucune cible suivante n'était touchée).
      exclude.add(hit.enemy.id);
      hitAny = true;
    }
    const tip = end;
    this.beam(this.muzzle, end, 0xffc070, 0.28, 0.05 + ratio * 0.06);
    this.fx.tracer(this.muzzle, tip, 0xffd080, 0.22, 0.04 + ratio * 0.04);
    if (wall) this.fx.impact(wall.point, wall.normal, 0xffc070, 1.5);
    this.hud.hitmarker(hitAny);
    // Recul violent : le canon repousse V1 vers l'arrière.
    this.player.addRecoil(0.05 + ratio * 0.035, rand(-0.006, 0.006), 0.12 + ratio * 0.06);
    this.player.addShake(0.3 + ratio * 0.25);
    this.player.vel.addScaledVector(dir, -(2.2 + ratio * 2));
  }

  // COULÉE (alt) : fer froid, rapide et faible.
  copperFroid(): void {
    this.audio.play('copperFire', { volume: 0.6, pitch: 1.35 });
    this.fx.flash(this.muzzle, 0.3, 0xffc070);
    const dir = this.player.forward(this.tmp);
    this.fx.casing(this.muzzle, dir, 1.1);
    this.player.addRecoil(0.015, rand(-0.003, 0.003), 0.03);
    this.hitscan(COPPER_FROID_DAMAGE, 0.006, COPPER_FER_RANGE, 'copper', { knockback: 1.5, tracerColor: 0xffc070 });
  }

  // MARÉE DE FONTE (mode 3) : glob de cuivre fondu en cloche, explosion et flaque au sol.
  copperLob(): void {
    this.audio.play('copperLob', { volume: 0.9, pitch: rand(0.95, 1.05) });
    this.fx.flash(this.muzzle, 0.45, 0xff8a3a);
    const dir = this.player.forward(this.tmp);
    const origin = this.player.eyePosition(this.tmp2).addScaledVector(dir, 0.6);
    this.spawnCopperGlob(origin, dir.clone().multiplyScalar(COPPER_MAREE_SPEED).add(new THREE.Vector3(0, 4.0, 0)));
    this.player.addRecoil(0.022, rand(-0.004, 0.004), 0.035);
    this.player.addShake(0.12);
  }

  private spawnCopperGlob(pos: THREE.Vector3, vel: THREE.Vector3): void {
    let slot = this.projectiles.find((p) => !p.active);
    if (!slot) slot = this.projectiles[0]!;
    slot.active = true;
    slot.kind = 'copper';
    slot.pos.copy(pos);
    slot.vel.copy(vel);
    slot.damage = COPPER_MAREE_BURST_DAMAGE * this.famDmg();
    slot.family = COPPER_FAMILY;
    slot.radius = 0.32;
    slot.bounces = 0;
    slot.life = 6;
    slot.frozen = false;
    slot.freezeTimer = 0;
    slot.stuck = false;
    slot.stuckEnemy = -1;
    slot.spin = 0;
    slot.scale = 0.34;
    slot.color = 0xff8a3a;
    slot.trail = 0;
  }

  private explodeCopper(pos: THREE.Vector3): void {
    this.audio.play('copperSplat', { volume: 1, pitch: rand(0.92, 1.08) });
    this.audio.play('explosion', { volume: 0.45, pitch: 1.35 });
    this.fx.ring(pos, COPPER_MAREE_BURST_RADIUS);
    this.fx.sparks(pos, new THREE.Vector3(0, 1, 0), 26, 0xffb050);
    this.fx.flash(pos, 1.5, 0xff8a3a);
    this.fx.smoke(pos, 3, 0.9, 0x5a4638);
    this.fx.steam(pos, 8);
    this.fx.light(pos, 0xff8a3a, 56, 0.42, 15);
    this.player.addShake(0.2);
    this.enemies.damageArea(pos, COPPER_MAREE_BURST_RADIUS, COPPER_MAREE_BURST_DAMAGE * this.famDmg(), {
      point: pos.clone(),
      dir: new THREE.Vector3(0, 1, 0),
      headshot: false,
      source: 'copper',
    });
    this.spawnFireZone(pos, COPPER_MAREE_ZONE_RADIUS, 'copper');
  }

  // -------------------------------------------------------------------- ARM
  private useArm(): void {
    if (this.armCooldown > 0) return;
    this.shotPulse++;
    this.lastFiredFamily = ARM_FAMILY;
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
      this.armCooldown = arm.cooldown * this.parryCdMul;
      this.audio.play('whiplash', { volume: 0.7, pitch: 1.2 });
      this.player.addShake(0.08);
      this.hud.toast('WHIPLASH — GRAPPIN');
      return;
    }

    // Le parry est toujours tenté : c'est la fenêtre avant le coup.
    const parry = this.enemies.parry(forward);
    if (parry) {
      this.onParry?.();
      this.hitstop = 0.06;
      this.hud.parryFlash();
      this.awardStyle(parry.kind === 'melee' ? 'PARRY' : 'PARRY + REFLECT', STYLE_GAIN.parry);
      this.player.addShake(0.2);
      this.armCooldown = (heavy ? arm.cooldown : 0.4) * this.parryCdMul;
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
      if (heavy) this.awardStyle('KNUCKLEBLASTER', STYLE_GAIN.knuckleblaster);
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
    this.armCooldown = arm.cooldown * this.parryCdMul;
  }

  private checkCannonballPunch(): void {
    const origin = this.player.eyePosition(this.tmp);
    const forward = this.player.forward(this.tmp2);
    for (const p of this.projectiles) {
      if (!p.active || p.kind !== 'cannonball') continue;
      const to = p.pos.clone().sub(origin);
      const t = to.dot(forward);
      if (t > 0 && t < 4 && to.clone().addScaledVector(forward, -t).length() < 1.4) {
        this.explode(p.pos.clone(), 7, 30 * this.famDmg(p.family), 'explosion', 0);
        p.active = false;
        this.awardStyle('BOULE DE FEU', STYLE_GAIN.fireball);
        this.audio.play('explosion', { volume: 1.2, pitch: 0.7 });
      }
    }
  }

  getFireZoneCount(): number {
    return this.zones.filter((z) => z.active).length;
  }

  dispose(): void {
    this.camera.remove(this.modelRoot);
    if (this.armSprite) {
      this.camera.remove(this.armSprite);
      (this.armSprite.material as THREE.SpriteMaterial).dispose();
      this.armSprite = null;
    }
    for (const tex of this.armSpriteTextures.values()) tex.dispose();
    this.armSpriteTextures.clear();
    for (const rig of this.models.values()) {
      rig.root.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mat = obj.material;
          if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
          else mat.dispose();
        }
      });
    }
    this.models.clear();
    this.activeRig = null;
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
  }
}

export {
  WEAPONS,
  ARMS,
  ARM_FAMILY,
  ARC_FAMILY,
  COPPER_FAMILY,
  WEAPON_FAMILY_COUNT,
  WEAPON_FAMILY_NAMES,
  weaponFamilyName,
};
