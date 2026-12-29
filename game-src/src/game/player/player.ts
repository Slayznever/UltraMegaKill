// Contrôleur du joueur : mouvement "quake-like", dash, double saut, saut mural,
// glissade, ground slam, whiplash, coyote time et buffer de saut.
// Le sang est le carburant : les soins passent uniquement par le combat.

import * as THREE from 'three';
import type { World, MoveResult } from '../engine/physics';
import type { Input } from '../engine/input';
import type { Settings } from '../settings';
import type { Fx } from '../fx/fx';
import type { AudioEngine } from '../engine/audio';
import type { EnemyManager } from '../enemies/enemies';
import { clamp, damp, rand } from '../engine/mathx';

const WALK_SPEED = 8;
const SPRINT_SPEED = 11.5;
const SLIDE_SPEED = 15;
const DASH_SPEED = 32;
const GRAVITY = 30;
const JUMP_VELOCITY = 12.4;
const DOUBLE_JUMP_VELOCITY = 11.2;
const MAX_HEALTH = 100;
const MAX_DASHES = 3;
const DASH_RECHARGE = 2;
const STAND_HEIGHT = 1.78;
const CROUCH_HEIGHT = 1.02;
const RADIUS = 0.38;

export interface PlayerCallbacks {
  onDeath: (message: string) => void;
  onDamage: (amount: number, from: THREE.Vector3 | null) => void;
  onHeal: (amount: number) => void;
  onSlam: (pos: THREE.Vector3) => void;
  onRespawnRequest: () => void;
}

export class Player {
  readonly pos = new THREE.Vector3(0, 0, 12);
  readonly vel = new THREE.Vector3();
  yaw = 0;
  pitch = 0;

  health = MAX_HEALTH;
  maxHealth = MAX_HEALTH;
  /** Bonus permanents du sanctuaire : PV maximum en plus et multiplicateur de déplacement. */
  private bonusMaxHealth = 0;
  private moveSpeedMul = 1;
  dashes = MAX_DASHES;
  dashRecharge = 0;
  grounded = false;
  sliding = false;
  dashing = false;
  slamming = false;
  dead = false;
  /** COOP invité : les PV et la mort sont décidés par l'hôte ; les dégâts locaux sont ignorés. */
  remote = false;
  invulnerable = 0;
  deadTime = 0;
  jumpsUsed = 0;
  speed = 0;
  /** v1.72 — LE VERGLAS : temps restant de gel du dash (s) ; > 0, le dash est refusé. */
  iceT = 0;

  /** Pour le style : instant du dernier dash, du dernier dégât. */
  lastDashAt = -99;
  lastDamageAt = -99;
  lastKillAt = -99;
  lastSlideKillAt = -99;

  colHeight = STAND_HEIGHT;
  private coyote = 0;
  private jumpBuffer = 0;
  private dashTime = 0;
  private dashCooldown = 0;
  private slideTime = 0;
  private sliderTimer = 0;
  private slamHang = 0;
  private slamImpactReady = false;
  private wallNormal = new THREE.Vector3();
  private wallTime = 0;
  private whiplashTarget: THREE.Vector3 | null = null;
  private whiplashEnemy: { takeDamage: (n: number, info: { point: THREE.Vector3; dir: THREE.Vector3; headshot: boolean; source: 'whiplash' }) => void; alive: boolean } | null = null;
  private whiplashTime = 0;
  private whiplashCooldown = 0;
  private whiplashHeal = false;

  private bobPhase = 0;
  private bobAmount = 0;
  private roll = 0;
  private strafeInput = 0;
  private shakeTrauma = 0;
  private damageFlash = 0;
  private footstepTimer = 0;
  private sprintHold = 0;
  private wasGrounded = true;
  private coyoteJumpUsed = false;
  private landImpact = 0;
  private moveResult: MoveResult = { grounded: false, ceiling: false, wallX: 0, wallZ: 0 };

  // Recul des armes (appliqué à la caméra).
  recoilPitch = 0;
  recoilVel = 0;
  recoilYaw = 0;
  kickback = 0;
  fovOffset = 0;

  private world: World;
  private input: Input;
  private settings: Settings;
  private fx: Fx;
  private audio: AudioEngine;
  private enemies: EnemyManager | null = null;
  private cb: PlayerCallbacks;

  // Vecteurs réutilisables (zéro allocation par frame).
  private fwd = new THREE.Vector3();
  private right = new THREE.Vector3();
  private wish = new THREE.Vector3();
  private tmp = new THREE.Vector3();
  private eye = new THREE.Vector3();

  constructor(
    world: World,
    input: Input,
    settings: Settings,
    fx: Fx,
    audio: AudioEngine,
    cb: PlayerCallbacks,
  ) {
    this.world = world;
    this.input = input;
    this.settings = settings;
    this.fx = fx;
    this.audio = audio;
    this.cb = cb;
  }

  setEnemies(enemies: EnemyManager): void {
    this.enemies = enemies;
  }

  setSettings(settings: Settings): void {
    this.settings = settings;
  }

  /** Applique les bonus permanents du sanctuaire (PV maximum et vitesse de déplacement). */
  setSanctuaryBonuses(maxHealthBonus: number, moveSpeedMul: number): void {
    this.bonusMaxHealth = Math.max(0, Math.floor(maxHealthBonus));
    this.maxHealth = MAX_HEALTH + this.bonusMaxHealth;
    this.moveSpeedMul = clamp(moveSpeedMul, 1, 2);
    if (!this.dead) this.health = Math.min(this.health, this.maxHealth);
  }

  reset(pos: THREE.Vector3, yaw = 0): void {
    this.pos.copy(pos);
    this.vel.set(0, 0, 0);
    this.yaw = yaw;
    this.pitch = 0;
    this.maxHealth = MAX_HEALTH + this.bonusMaxHealth;
    this.health = this.maxHealth;
    this.dashes = MAX_DASHES;
    this.dashRecharge = 0;
    this.dead = false;
    this.deadTime = 0;
    this.sliding = false;
    this.dashing = false;
    this.slamming = false;
    this.invulnerable = 0.6;
    this.iceT = 0;
    this.jamT = 0;
    this.shotSeq = 0;
    this.jumpsUsed = 0;
    this.coyote = 0;
    this.jumpBuffer = 0;
    this.whiplashTarget = null;
    this.whiplashEnemy = null;
    this.shakeTrauma = 0;
    this.damageFlash = 0;
    this.colHeight = STAND_HEIGHT;
    this.recoilPitch = 0;
    this.recoilVel = 0;
    this.recoilYaw = 0;
    this.kickback = 0;
    this.fovOffset = 0;
  }

  isAlive(): boolean {
    return !this.dead;
  }

  // Déclencheur externe (touche E ou bras Whiplash). Renvoie vrai si le grappin accroche.
  tryWhiplashExternal(): boolean {
    if (this.dead) return false;
    if (this.whiplashTarget !== null || this.whiplashCooldown > 0) return false;
    this.tryWhiplash();
    return this.whiplashTarget !== null;
  }

  forward(out: THREE.Vector3): THREE.Vector3 {
    const cp = Math.cos(this.pitch);
    return out.set(-Math.sin(this.yaw) * cp, Math.sin(this.pitch), -Math.cos(this.yaw) * cp);
  }

  eyePosition(out: THREE.Vector3): THREE.Vector3 {
    const bob = Math.sin(this.bobPhase) * 0.038 * this.bobAmount;
    out.set(this.pos.x, this.pos.y + this.colHeight * 0.9 + bob, this.pos.z);
    return out;
  }

  addRecoil(pitch: number, yaw: number, kick = 0): void {
    this.recoilPitch += pitch;
    this.recoilYaw += yaw;
    this.kickback = Math.min(0.22, this.kickback + kick);
    this.bobAmount = Math.min(1.5, this.bobAmount + 0.1);
  }

  /** Mouvements réduits : aucune secousse caméra (réglage du joueur ou préférence système). */
  motionReduced = false;

  addShake(amount: number): void {
    if (this.motionReduced) return;
    this.shakeTrauma = Math.min(1, this.shakeTrauma + amount);
  }

  shakeOffset(out: THREE.Vector3): THREE.Vector3 {
    const t = this.motionReduced ? 0 : this.shakeTrauma * this.shakeTrauma * (this.settings.shake / 100);
    const time = performance.now() / 1000;
    out.set(
      Math.sin(time * 47.3) * 0.09 * t,
      Math.sin(time * 39.1 + 1.7) * 0.09 * t,
      0,
    );
    return out;
  }

  getTilt(): number {
    return this.roll + this.recoilYaw * 0.12;
  }

  isInvulnerable(): boolean {
    return this.invulnerable > 0 || this.dashing;
  }

  /** v1.72 — LE VERGLAS : gèle le dash pendant `t` secondes (sans dégât) ; le gel ne s'ajoute jamais, il se prolonge. */
  applyIce(t: number): void {
    if (this.dead || t <= 0) return;
    if (t > this.iceT) {
      this.iceT = t;
      this.audio.play('click', { volume: 0.35, pitch: 0.5 });
    }
  }

  /** v1.81 — L’ÉTOUPE : 0 = armes à feu disponibles ; > 0 = enrayées (secondes restantes). Le poing et le fouet restent intacts. */
  jamT = 0;

  /** v1.82 — LE MUET : nombre de tirs d'arme à feu ou du LANCE-CUIVRE partis depuis le début de la partie (compté par weapons.ts,
   *  jamais par le poing, le fouet ni le whiplash) ; le Muet compare ce compteur au début et à la fin de son armement. */
  shotSeq = 0;

  /** v1.81 — L’ÉTOUPE : enraye les armes à feu et le LANCE-CUIVRE pendant `t` secondes (sans dégât) ; le temps ne s'ajoute
   *  jamais, il se prolonge. Le poing, le fouet et tous les déplacements restent intacts. */
  applyJam(t: number): void {
    if (this.dead || t <= 0) return;
    if (t > this.jamT) {
      this.jamT = t;
      this.audio.play('click', { volume: 0.4, pitch: 0.42 });
    }
  }

  /** Mutateur « pas de soin » : tout gain de vie est bloqué (sang, élimination, checkpoint, boss). */
  healBlocked = false;

  heal(amount: number, showStyle = true): void {
    if (this.dead || this.healBlocked) return;
    const before = this.health;
    this.health = Math.min(this.maxHealth, this.health + amount);
    if (this.health > before) {
      this.cb.onHeal(this.health - before);
      if (showStyle && this.health - before >= 5) {
        // « BLOOD FUEL » est déclenché par le jeu (style) quand on se soigne au contact.
      }
    }
  }

  takeDamage(amount: number, from: THREE.Vector3 | null): void {
    if (this.dead || amount <= 0 || this.remote) return;
    if (this.isInvulnerable()) {
      if (this.dashing) {
        // Le dash traverse les projectiles : petit feedback de récompense.
        this.addShake(0.06);
      }
      return;
    }
    this.health -= amount;
    this.invulnerable = 0.32;
    this.lastDamageAt = performance.now() / 1000;
    this.damageFlash = 1;
    this.addShake(clamp(0.22 + amount * 0.015, 0.2, 0.7));
    this.audio.play('hurt', { volume: 0.9 });
    this.cb.onDamage(amount, from);
    if (this.health <= 0) {
      this.health = 0;
      this.die();
    }
  }

  private die(): void {
    if (this.dead) return;
    this.dead = true;
    this.deadTime = 0;
    this.vel.set(0, 0, 0);
    this.dashing = false;
    this.slamming = false;
    this.sliding = false;
    const messages = [
      'TU ES MORT. LE SANG N’ÉTAIT PAS ASSEZ.',
      'LA GUEULE DE L’ENFER T’A RECRACHÉ.',
      'TU AS GLISSÉ. LITTÉRALEMENT.',
      'LE SOL ÉTAIT LÀ DEPUIS LE DÉBUT.',
      'MÊME LE BÉTON EST PLUS RAPIDE.',
      'TU N’ÉTAIS PAS INVITÉ.',
    ];
    this.cb.onDeath(messages[Math.floor(Math.random() * messages.length)]!);
    this.audio.play('enemyDie', { volume: 1, pitch: 0.6 });
  }

  respawn(pos: THREE.Vector3, yaw = 0): void {
    this.reset(pos, yaw);
  }

  /** COOP : relève le joueur sur place (réanimation par le coéquipier, sans retour au checkpoint). */
  revive(frac = 0.6): void {
    this.dead = false;
    this.deadTime = 0;
    this.vel.set(0, 0, 0);
    this.health = Math.max(1, Math.round(this.maxHealth * frac));
    this.invulnerable = 1.6;
    this.damageFlash = 0;
  }

  private updateLook(dt: number): void {
    void dt;
    const sens = this.settings.sensitivity * 0.0023;
    const invert = this.settings.invertY ? -1 : 1;
    this.yaw -= this.input.mouseDX * sens;
    this.pitch -= this.input.mouseDY * sens * invert;
    this.pitch = clamp(this.pitch, -1.52, 1.52);
    if (this.yaw > Math.PI) this.yaw -= Math.PI * 2;
    if (this.yaw < -Math.PI) this.yaw += Math.PI * 2;
  }

  private probeWalls(): boolean {
    const check = (dx: number, dz: number): boolean =>
      this.world.wallProbe(this.pos.x, this.pos.y + this.colHeight * 0.5, this.pos.z, RADIUS, dx, dz);
    this.tmp.set(0, 0, 0);
    let found = false;
    if (check(0, -1)) {
      this.tmp.z += 1;
      found = true;
    }
    if (check(0, 1)) {
      this.tmp.z -= 1;
      found = true;
    }
    if (check(-1, 0)) {
      this.tmp.x += 1;
      found = true;
    }
    if (check(1, 0)) {
      this.tmp.x -= 1;
      found = true;
    }
    if (found) this.tmp.normalize();
    return found;
  }

  update(dt: number, realtime: number): void {
    if (this.dead) {
      this.deadTime += dt;
      this.vel.y -= GRAVITY * dt;
      this.pos.y += this.vel.y * dt;
      const ground = this.world.groundAt(this.pos.x, this.pos.y + 0.2, this.pos.z);
      if (this.pos.y < ground) {
        this.pos.y = ground;
        this.vel.y = 0;
      }
      this.shakeTrauma = Math.max(0, this.shakeTrauma - dt * 2);
      return;
    }

    this.updateLook(dt);
    this.invulnerable = Math.max(0, this.invulnerable - dt);
    this.damageFlash = Math.max(0, this.damageFlash - dt * 2.4);
    this.shakeTrauma = Math.max(0, this.shakeTrauma - dt * 1.9);
    this.dashCooldown = Math.max(0, this.dashCooldown - dt);
    this.iceT = Math.max(0, this.iceT - dt);
    this.jamT = Math.max(0, this.jamT - dt);
    this.whiplashCooldown = Math.max(0, this.whiplashCooldown - dt);

    if (this.dashes < MAX_DASHES) {
      this.dashRecharge += dt;
      if (this.dashRecharge >= DASH_RECHARGE) {
        this.dashRecharge -= DASH_RECHARGE;
        this.dashes++;
      }
    } else {
      this.dashRecharge = 0;
    }

    // Sol : raycast court sous les pieds, tolérant (pas de mensonge).
    const feet = this.world.raycastDown(this.pos.x, this.pos.y + 0.14, this.pos.z, 0.32);
    const grounded = feet !== null && this.vel.y <= 0.6;
    this.grounded = grounded;
    if (grounded) {
      this.coyote = 0.1;
      this.jumpsUsed = 0;
      this.sprintHold = Math.min(1, this.sprintHold + dt * 4);
      if (!this.wasGrounded && this.landImpact > 12) {
        this.audio.play('land', { volume: clamp(this.landImpact / 40, 0.2, 1) });
        this.addShake(clamp(this.landImpact / 70, 0.05, 0.4));
        this.fx.steam(this.tmp.set(this.pos.x, this.pos.y + 0.05, this.pos.z), 2);
      }
    } else {
      this.coyote = Math.max(0, this.coyote - dt);
      this.sprintHold = Math.max(0, this.sprintHold - dt * 2);
    }
    this.wasGrounded = grounded;

    // Buffer de saut (100 ms).
    if (this.input.pressed('jump')) this.jumpBuffer = 0.12;
    else this.jumpBuffer = Math.max(0, this.jumpBuffer - dt);

    this.forward(this.fwd);
    this.right.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    const f = (this.input.isDown('forward') ? 1 : 0) - (this.input.isDown('back') ? 1 : 0);
    const r = (this.input.isDown('right') ? 1 : 0) - (this.input.isDown('left') ? 1 : 0);
    this.wish.set(this.fwd.x * f + this.right.x * r, 0, this.fwd.z * f + this.right.z * r);
    if (this.wish.lengthSq() > 1) this.wish.normalize();
    this.strafeInput = damp(this.strafeInput, r, 10, dt);

    // Glissade.
    const wantsSlide = this.input.isDown('slide');
    const horizSpeed = Math.hypot(this.vel.x, this.vel.z);
    if (!this.sliding && wantsSlide && grounded && horizSpeed > 3.2 && this.slideTime <= 0) {
      this.sliding = true;
      this.slideTime = 1.6;
      if (this.wish.lengthSq() > 0.01) {
        this.vel.x += this.wish.x * 3.5;
        this.vel.z += this.wish.z * 3.5;
      }
      this.addShake(0.08);
      this.audio.play('dash', { volume: 0.35, pitch: 1.4 });
    }
    if (this.sliding) {
      this.slideTime -= dt;
      if (!wantsSlide || (!grounded && this.coyote <= 0) || horizSpeed < 3) {
        this.sliding = false;
        this.slideTime = 0;
        // On se relève : petite impulsion pour rester fluide.
        if (grounded) this.vel.y = Math.max(this.vel.y, 2.2);
      }
    }
    this.colHeight = damp(this.colHeight, this.sliding ? CROUCH_HEIGHT : STAND_HEIGHT, 18, dt);

    if (this.sliding && grounded && horizSpeed > 4) {
      this.sliderTimer -= dt;
      if (this.sliderTimer <= 0) {
        this.sliderTimer = 0.04;
        this.tmp.set(this.pos.x, this.pos.y + 0.08, this.pos.z);
        this.fx.sparks(this.tmp, this.wish, 1, 0xd8a060);
      }
    }

    // Dash : 3 charges, 2 s chacune, invincibilité 150 ms.
    if (this.input.pressed('dash') && this.dashes > 0 && this.dashCooldown <= 0 && !this.dashing && this.iceT <= 0) {
      this.dashes--;
      this.dashCooldown = 0.2;
      this.dashing = true;
      this.dashTime = 0.17;
      this.invulnerable = Math.max(this.invulnerable, 0.15);
      this.lastDashAt = performance.now() / 1000;
      const dir = this.forward(this.tmp).clone();
      dir.y = Math.max(dir.y, 0.12);
      dir.normalize();
      this.vel.copy(dir).multiplyScalar(DASH_SPEED);
      this.audio.play('dash', { volume: 0.85 });
      this.addShake(0.12);
      this.fx.steam(this.pos.clone().setY(this.pos.y + 0.4), 4);
      this.fx.sparks(this.pos.clone().setY(this.pos.y + 0.5), dir.clone().negate(), 5, 0xffd0a0);
    }
    if (this.dashing) {
      this.dashTime -= dt;
      if (this.dashTime <= 0) this.dashing = false;
    }

    // Ground slam.
    if (this.input.pressed('slam') && !grounded && !this.slamming) {
      this.slamming = true;
      this.slamHang = 0.17;
      this.slamImpactReady = false;
      this.vel.y = 7;
      this.vel.x *= 0.35;
      this.vel.z *= 0.35;
      this.audio.play('charge', { volume: 0.6 });
    }
    if (this.slamming) {
      if (this.slamHang > 0) {
        this.slamHang -= dt;
        this.vel.y = 4.5;
      } else {
        this.vel.y -= GRAVITY * 3.2 * dt;
        this.vel.y = Math.max(this.vel.y, -58);
        this.vel.x *= 0.94;
        this.vel.z *= 0.94;
        this.slamImpactReady = true;
      }
    }

    // Whiplash : grappin sur ennemi ou surface. Mobilité + soin au contact.
    if (this.input.pressed('whiplash') && this.whiplashCooldown <= 0 && this.whiplashTarget === null) {
      this.tryWhiplash();
    }
    if (this.whiplashTarget) this.updateWhiplash(dt);

    // Accélération / friction.
    const accel = grounded ? 11 : 3.2;
    const maxSpeed = (this.sliding ? SLIDE_SPEED : this.sprintHold > 0.6 && f > 0 ? SPRINT_SPEED : WALK_SPEED) * this.moveSpeedMul;
    this.wish.multiplyScalar(maxSpeed);
    const current = this.vel.x * this.wish.x + this.vel.z * this.wish.z;
    const add = this.wish.length() - (this.wish.length() > 0 ? current / this.wish.length() : 0);
    if (this.wish.lengthSq() > 0.01) {
      const wishDir = this.tmp.copy(this.wish).normalize();
      const addSpeed = maxSpeed - (this.vel.x * wishDir.x + this.vel.z * wishDir.z);
      if (addSpeed > 0) {
        const accelSpeed = Math.min(accel * maxSpeed * dt, addSpeed);
        this.vel.x += wishDir.x * accelSpeed;
        this.vel.z += wishDir.z * accelSpeed;
      }
    }
    void add;

    if (grounded && !this.sliding) {
      const speed = Math.hypot(this.vel.x, this.vel.z);
      if (speed > 0.001) {
        const drop = Math.max(speed, 4) * (this.wish.lengthSq() > 0.01 ? 5.5 : 9) * dt;
        const factor = Math.max(0, speed - drop) / speed;
        this.vel.x *= factor;
        this.vel.z *= factor;
      }
    } else if (grounded && this.sliding) {
      const speed = Math.hypot(this.vel.x, this.vel.z);
      if (speed > 0.001 && speed < SLIDE_SPEED) {
        const factor = Math.min(SLIDE_SPEED / speed, 1 + 1.4 * dt);
        this.vel.x *= factor;
        this.vel.z *= factor;
      }
    } else if (!grounded) {
      const speed = Math.hypot(this.vel.x, this.vel.z);
      if (speed > 0.001) {
        const factor = Math.max(0, speed - speed * 0.25 * dt) / speed;
        this.vel.x *= factor;
        this.vel.z *= factor;
      }
    }

    // Saut / double saut / saut mural.
    if (this.jumpBuffer > 0) {
      const touchingWall = !grounded && this.wallTime > 0;
      if (grounded || this.coyote > 0) {
        this.vel.y = JUMP_VELOCITY;
        this.jumpsUsed = 1;
        this.jumpBuffer = 0;
        this.coyote = 0;
        this.sliding = false;
        this.audio.play('jump', { volume: 0.6 });
        this.fx.steam(this.pos.clone().setY(this.pos.y + 0.05), 2);
      } else if (touchingWall) {
        const n = this.wallNormal;
        this.vel.x = n.x * 13 + this.wish.x * 0.4;
        this.vel.z = n.z * 13 + this.wish.z * 0.4;
        this.vel.y = 12.6;
        this.jumpsUsed = 1;
        this.jumpBuffer = 0;
        this.coyoteJumpUsed = true;
        this.wallTime = 0;
        this.audio.play('jump', { volume: 0.7, pitch: 1.15 });
        this.fx.steam(this.pos.clone().setY(this.pos.y + 0.7), 3);
        this.addShake(0.08);
      } else if (this.jumpsUsed < 2) {
        this.vel.y = DOUBLE_JUMP_VELOCITY;
        this.jumpsUsed = 2;
        this.jumpBuffer = 0;
        this.sliding = false;
        this.audio.play('jump', { volume: 0.65, pitch: 1.25 });
        this.fx.steam(this.pos.clone().setY(this.pos.y + 0.4), 3);
      }
    }

    // Saut mural : on mémorise la normale du mur touché récemment.
    if (!grounded && this.probeWalls()) {
      this.wallNormal.copy(this.tmp);
      this.wallTime = 0.14;
    } else {
      this.wallTime = Math.max(0, this.wallTime - dt);
    }

    // Gravité.
    if (!this.dashing) {
      const gravScale = this.slamming && this.slamHang > 0 ? 0 : 1;
      this.vel.y -= GRAVITY * gravScale * dt;
      if (this.vel.y < -65) this.vel.y = -65;
    }

    this.landImpact = -this.vel.y;

    // Déplacement avec collisions.
    const startY = this.vel.y;
    this.tmp.set(this.vel.x * dt, this.vel.y * dt, this.vel.z * dt);
    this.world.moveBox(this.pos, RADIUS, this.colHeight, this.tmp, this.moveResult);
    if (this.moveResult.grounded && this.vel.y < 0) this.vel.y = 0;
    if (this.moveResult.ceiling && this.vel.y > 0) this.vel.y = 0;
    if (this.moveResult.wallX !== 0) {
      this.vel.x = 0;
      if (!grounded) {
        this.wallNormal.set(this.moveResult.wallX, 0, 0);
        this.wallTime = 0.11;
      }
    }
    if (this.moveResult.wallZ !== 0) {
      this.vel.z = 0;
      if (!grounded) {
        this.wallNormal.set(0, 0, this.moveResult.wallZ);
        this.wallTime = 0.11;
      }
    }

    // Impact du slam.
    if (this.slamming && this.slamImpactReady && (this.grounded || this.pos.y <= this.world.groundAt(this.pos.x, this.pos.y + 0.2, this.pos.z) + 0.05)) {
      this.slamImpact();
    }

    if (this.pos.y < -140) {
      // Chute hors du niveau : on meurt, le respawn est immédiat.
      this.health = 0;
      this.die();
    }

    // Vitesse, head bob, inclinaison.
    this.speed = Math.hypot(this.vel.x, this.vel.z);
    const bobTarget = this.grounded ? clamp(this.speed / 12, 0.15, 1) : 0.15;
    this.bobAmount = damp(this.bobAmount, bobTarget, 8, dt);
    this.bobPhase += dt * (this.grounded ? 3 + this.speed * 0.85 : 1.5);
    this.roll = damp(this.roll, -this.strafeInput * 0.028 - (this.dashing ? 0.05 : 0), 9, dt);

    if (this.grounded && this.speed > 5.5) {
      this.footstepTimer -= dt;
      if (this.footstepTimer <= 0) {
        this.footstepTimer = this.sliding ? 0.16 : 0.34;
        this.audio.play('footstep', { volume: 0.35, pan: rand(-0.1, 0.1), pitch: rand(0.9, 1.15) });
      }
    }

    // Recul : retour élastique.
    this.recoilVel += (-this.recoilPitch * 60 - this.recoilVel * 12) * dt;
    this.recoilPitch += this.recoilVel * dt;
    this.recoilYaw = damp(this.recoilYaw, 0, 12, dt);
    this.kickback = damp(this.kickback, 0, 14, dt);
  }

  private slamImpact(): void {
    this.slamming = false;
    this.slamImpactReady = false;
    this.addShake(0.55);
    this.audio.play('slam', { volume: 1 });
    this.fx.ring(this.pos.clone(), 7);
    this.fx.steam(this.pos.clone(), 10);
    this.fx.explosion(this.pos.clone().setY(this.pos.y + 0.3), 3.2);
    this.cb.onSlam(this.pos.clone());
    if (this.input.isDown('slam')) {
      this.vel.y = 17;
      this.jumpsUsed = 1;
    } else {
      this.vel.y = 0;
    }
  }

  private tryWhiplash(): void {
    this.forward(this.fwd);
    const origin = this.eyePosition(this.eye);
    const manager = this.enemies;
    if (manager) {
      const hit = manager.raycastEnemy(origin, this.fwd, 44);
      if (hit) {
        this.whiplashTarget = hit.point.clone();
        this.whiplashEnemy = hit.enemy;
        this.whiplashTime = 0;
        this.whiplashHeal = false;
        this.whiplashCooldown = 0.55;
        this.audio.play('whiplash', { volume: 0.9 });
        return;
      }
    }
    const ray = this.world.raycast(origin, this.fwd, 44, undefined, true);
    if (ray) {
      this.whiplashTarget = ray.point.clone();
      this.whiplashEnemy = null;
      this.whiplashTime = 0;
      this.whiplashHeal = false;
      this.whiplashCooldown = 0.55;
      this.audio.play('whiplash', { volume: 0.9 });
    } else {
      this.audio.play('whiplash', { volume: 0.4, pitch: 0.7 });
      this.whiplashCooldown = 0.3;
    }
  }

  private updateWhiplash(dt: number): void {
    const target = this.whiplashTarget;
    if (!target) return;
    this.whiplashTime += dt;
    this.tmp.copy(target).sub(this.eyePosition(this.eye));
    const dist = this.tmp.length();
    if (dist < 2.4 || this.whiplashTime > 0.9) {
      if (this.whiplashEnemy && this.whiplashEnemy.alive && dist < 3.6) {
        this.whiplashEnemy.takeDamage(1.2, {
          point: target.clone(),
          dir: this.tmp.clone().normalize(),
          headshot: false,
          source: 'whiplash',
        });
        this.heal(14, false);
        this.fx.blood(target.clone(), this.tmp.clone().normalize(), 16, 6);
        this.audio.play('headPop', { volume: 0.7 });
        this.addShake(0.12);
      }
      this.whiplashTarget = null;
      this.whiplashEnemy = null;
      this.vel.multiplyScalar(0.25);
      this.audio.play('land', { volume: 0.3 });
      return;
    }
    this.tmp.normalize();
    const pull = Math.min(46, 18 + dist * 1.6);
    this.vel.x = this.tmp.x * pull;
    this.vel.y = this.tmp.y * pull + 2.5;
    this.vel.z = this.tmp.z * pull;
    this.dashing = true;
    this.dashTime = 0.02;
    this.invulnerable = Math.max(this.invulnerable, 0.05);
    if (Math.random() < 0.5) this.fx.steam(this.pos.clone().setY(this.pos.y + 0.8), 1);
    // On peut mourir d'une chute violente ? Non : le whiplash est sûr.
  }

  getDamageFlash(): number {
    return this.damageFlash;
  }

  getLowHealthRatio(): number {
    return clamp(1 - this.health / 40, 0, 1) * (this.health < 40 ? 1 : 0);
  }
}
