// Orchestrateur du jeu : rendu, boucle, vagues, boss, checkpoints, écran de fin.
// Une seule page, un seul canvas, une seule passe de post-traitement.

import * as THREE from 'three';
import { AudioEngine } from './engine/audio';
import { Input } from './engine/input';
import { PostFX } from './engine/post';
import { World } from './engine/physics';
import { makeTextureSet, type TextureSet } from './engine/textures';
import { Fx } from './fx/fx';
import { Player } from './player/player';
import { Weapons } from './weapons/weapons';
import { EnemyManager, type Enemy, type EnemyType } from './enemies/enemies';
import { Level, START_POS, BOSS_CENTER, ARENA_CENTER, LEVELS } from './level/level';
import { Hud, RANKS, type EndData, type HudState } from './hud/hud';
import { StyleSystem } from './style/style';
import {
  loadSettings,
  movementKeyLabel,
  saveSettings,
  type Settings,
  resetSettings,
} from './settings';
import { clamp, damp, fmtTime } from './engine/mathx';
import type { HitInfo } from './types';

interface GameOptions {
  onExit: () => void;
  onLore: () => void;
  onRestart: () => void;
}

type GameState = 'ready' | 'playing' | 'paused' | 'end';

interface WaveSpawn {
  type: EnemyType;
  x: number;
  y: number;
  z: number;
}

const WAVE_1: WaveSpawn[] = [
  { type: 'filth', x: -13, y: 0, z: -72 },
  { type: 'filth', x: 13, y: 0, z: -72 },
  { type: 'filth', x: -13, y: 0, z: -86 },
  { type: 'filth', x: 13, y: 0, z: -86 },
  { type: 'schism', x: 0, y: 0, z: -90 },
  { type: 'schism', x: -9, y: 0, z: -80 },
  { type: 'schism', x: 9, y: 0, z: -80 },
];

const WAVE_2: WaveSpawn[] = [
  { type: 'streetcleaner', x: -12, y: 0, z: -74 },
  { type: 'streetcleaner', x: 12, y: 0, z: -86 },
  { type: 'cerberus', x: 0, y: 0, z: -88 },
  { type: 'filth', x: -8, y: 0, z: -84 },
  { type: 'filth', x: 8, y: 0, z: -74 },
];

const WAVE_3: WaveSpawn[] = [
  { type: 'filth', x: -14, y: 0, z: -70 },
  { type: 'filth', x: 14, y: 0, z: -70 },
  { type: 'schism', x: -9, y: 0, z: -89 },
  { type: 'schism', x: 9, y: 0, z: -89 },
  { type: 'streetcleaner', x: 0, y: 0, z: -70 },
  { type: 'cerberus', x: 0, y: 0, z: -90 },
  { type: 'malicious', x: 0, y: 3, z: -82 },
];

const WAVES = [WAVE_1, WAVE_2, WAVE_3];

// Ennemis placés au début des deux nouvelles zones.
const LEVEL_SPAWNS: WaveSpawn[][] = [
  [],
  [
    { type: 'soldier', x: 74, y: 0, z: -6 },
    { type: 'drone', x: 86, y: 2, z: -10 },
    { type: 'sentry', x: 80, y: 0, z: -20 },
    { type: 'filth', x: 72, y: 0, z: -16 },
    { type: 'filth', x: 88, y: 0, z: -16 },
  ],
  [
    { type: 'drone', x: 154, y: 2, z: -8 },
    { type: 'soldier', x: 166, y: 0, z: -10 },
    { type: 'sentry', x: 160, y: 0, z: -22 },
    { type: 'cerberus', x: 160, y: 0, z: -16 },
    { type: 'streetcleaner', x: 150, y: 0, z: -20 },
    { type: 'streetcleaner', x: 170, y: 0, z: -20 },
  ],
];

function gradeIndex(letter: string): number {
  return { S: 4, A: 3, B: 2, C: 1, D: 0 }[letter] ?? 0;
}

function avgLetter(avg: number): string {
  if (avg >= 3.6) return 'S';
  if (avg >= 2.6) return 'A';
  if (avg >= 1.6) return 'B';
  if (avg >= 0.8) return 'C';
  return 'D';
}

export class Game {
  private container: HTMLElement;
  private opts: GameOptions;
  private settings: Settings;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private world = new World();
  private textures: TextureSet;
  private fx: Fx;
  private audio: AudioEngine;
  private input: Input;
  private hud: Hud;
  private post: PostFX;
  private player: Player;
  private enemies: EnemyManager;
  private weapons: Weapons;
  private level: Level;
  private style = new StyleSystem();

  private canvas: HTMLCanvasElement;
  private readyLayer: HTMLElement;
  private state: GameState = 'ready';
  private raf = 0;
  private lastTime = 0;
  private elapsed = 0;
  private fpsFrames = 0;
  private fpsTimer = 0;
  private fps = 60;
  private fpsMs = 16.7;
  private hitstop = 0;
  private disposed = false;

  private checkpointPos = START_POS.clone();
  private checkpointYaw = 0;
  private checkpointIndex = 0;
  private currentLevel = 0;
  private levelCompleteTimer = -1;
  private deathTimer = 0;
  private deaths = 0;
  private kills = 0;
  private totalEnemies = 0;
  private secrets = 0;
  private points = 0;
  private bossDefeated = false;
  private endTimer = -1;
  private arena = { active: false, wave: 0, clearTimer: 0, spawned: false };
  private bossStarted = false;
  private bloodStyleTimer = 0;
  private objective = 'TROUVE LA SORTIE. DESCENDS.';
  private lastKillAt = -99;
  private multiKillCount = 0;
  private endShown = false;
  private shakeVec = new THREE.Vector3();
  private eyeVec = new THREE.Vector3();
  private deathRoll = 0;
  private fovCurrent = 90;
  private statsTimer = 0;
  private travelTime = 0;
  private wheelOpen = false;
  private hitNotify: HitInfo['source'] = 'revolver';
  private readonly onResize = (): void => this.resize();
  private readonly onPointerLock = (locked: boolean): void => {
    if (!locked && this.state === 'playing') this.pause();
  };
  private readonly onWindowBlur = (): void => {
    if (this.state === 'playing') this.pause();
  };
  private readonly onKey = (e: KeyboardEvent): void => this.handleGlobalKey(e);
  private observer: ResizeObserver | null = null;

  constructor(container: HTMLElement, opts: GameOptions) {
    this.container = container;
    this.opts = opts;
    this.settings = loadSettings();

    if (!window.WebGL2RenderingContext) {
      throw new Error('WebGL2 est requis. Active l’accélération matérielle de ton navigateur.');
    }

    this.canvas = document.createElement('canvas');
    this.canvas.className = 'world';
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    container.appendChild(this.canvas);
    const gl = this.canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
    if (!gl) {
      this.canvas.remove();
      throw new Error('WebGL2 n’est pas disponible sur ce navigateur ou cette carte graphique.');
    }
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      context: gl,
      antialias: false,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.setPixelRatio(1);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.autoClear = true;
    this.renderer.setSize(container.clientWidth || 960, container.clientHeight || 540, false);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x07070a);
    this.scene.fog = new THREE.FogExp2(0x0a0807, 0.014);

    this.camera = new THREE.PerspectiveCamera(this.settings.fov, 16 / 9, 0.05, 500);
    this.camera.rotation.order = 'YXZ';
    this.scene.add(this.camera);
    this.fovCurrent = this.settings.fov;

    // Éclairage : assez clair pour lire la géométrie, assez sombre pour rester une mine.
    const ambient = new THREE.AmbientLight(0x9aa8b8, 2.4);
    this.scene.add(ambient);
    const hemi = new THREE.HemisphereLight(0xd8e4f0, 0x4a2410, 2.1);
    this.scene.add(hemi);
    const dir = new THREE.DirectionalLight(0xffe0c0, 0.8);
    dir.position.set(-10, 30, 10);
    this.scene.add(dir);
    // Lampe de casque : rend le sol et les murs proches lisibles sans éclairer toute la mine.
    const lamp = new THREE.PointLight(0xffd8b0, 26, 28, 1.5);
    lamp.position.set(0, 0.1, 0);
    this.camera.add(lamp);

    this.textures = makeTextureSet();
    this.fx = new Fx(this.scene, this.world, this.textures);
    this.audio = new AudioEngine();
    this.audio.setVolumes(this.settings.volume, this.settings.musicVolume);
    this.input = new Input(this.settings);
    this.input.attach(this.canvas);
    this.input.onLockChange = this.onPointerLock;

    this.hud = new Hud(container, this.camera, this.settings);
    this.hud.endReplay = (): void => this.opts.onRestart();
    this.hud.endLore = (): void => this.opts.onLore();

    this.post = new PostFX(this.renderer, this.settings.quality);

    this.player = new Player(this.world, this.input, this.settings, this.fx, this.audio, {
      onDeath: (message) => this.onPlayerDeath(message),
      onDamage: (amount, from) => this.onPlayerDamage(amount, from),
      onHeal: (amount) => this.onPlayerHeal(amount),
      onSlam: (pos) => this.onSlam(pos),
      onRespawnRequest: () => undefined,
    });
    this.player.reset(START_POS.clone(), 0);
    this.player.setSettings(this.settings);

    this.enemies = new EnemyManager(this.scene, this.world, this.fx, this.audio, this.player, {
      onKill: (enemy, info) => this.onEnemyKilled(enemy, info),
      onBossPhase: (phase) => this.onBossPhase(phase),
      onBossDead: () => this.onBossDead(),
      onPlayerKilled: () => undefined,
    });
    this.player.setEnemies(this.enemies);

    this.weapons = new Weapons(
      this.camera,
      this.scene,
      this.player,
      this.enemies,
      this.world,
      this.fx,
      this.audio,
      this.hud,
      this.input,
    );
    this.weapons.onExplosion = (pos, radius, damage): void => {
      this.level.damageArea(pos, radius, damage);
    };
    this.weapons.onWorldHit = (box, point, damage): void => {
      this.level.damageBox(box, damage, point);
    };

    this.level = new Level(this.scene, this.world, this.textures, this.fx, {
      onQuote: () => this.onQuote(),
      onRoom1: () => this.onRoom1(),
      onRoom2: () => this.onRoom2(),
      onArena: () => this.startArena(),
      onBoss: () => this.startBoss(),
      onCheckpoint: (index, pos, yaw) => this.onCheckpoint(index, pos, yaw),
      onSecret: () => this.onSecret(),
      onBarrel: (pos) => this.onBarrel(pos),
      onPuzzleProgress: (level, active, total, reset) => this.onPuzzleProgress(level, active, total, reset),
      onPuzzleSolved: (level) => this.onPuzzleSolved(level),
      onLevelComplete: (level) => this.onLevelComplete(level),
    });

    this.hud.setPauseCallbacks({
      onResume: () => this.resume(),
      onQuit: () => this.opts.onExit(),
      onRestart: () => this.opts.onRestart(),
      onSettings: (s) => this.applySettings(s),
      onToggleStats: () => this.toggleStats(),
    });

    this.readyLayer = document.createElement('div');
    this.readyLayer.className = 'menu-layer';
    const bindings = this.settings.bindings;
    const layout = this.settings.layout;
    const moveKeys = movementKeyLabel(bindings, layout);
    this.readyLayer.innerHTML = `
      <div class="menu">
        <p class="end-kicker">SECTION 01 — CHOISIS TON NIVEAU / 3 ÉNIGMES</p>
        <h2>BLOOD IS FUEL</h2>
        <p class="menu-sub">TROIS NIVEAUX, TROIS ÉNIGMES — 8 À 12 MINUTES</p>
        <div class="menu-actions" style="flex-direction:column;align-items:stretch;max-width:420px">
          <button class="btn btn-primary" data-act="start" data-level="0">NIVEAU 1 — PRELUDE</button>
          <button class="btn" data-act="start" data-level="1">NIVEAU 2 — LE COFFRE</button>
          <button class="btn" data-act="start" data-level="2">NIVEAU 3 — LA FOURNAISE</button>
        </div>
        <p class="menu-note" style="max-width:560px;line-height:1.9">
          Chaque niveau a son énigme : tire sur les interrupteurs pour ouvrir le portail.<br>
          Le sang est le carburant : touche les ennemis pour survivre. Pas de pack de vie.<br>
          <b style="color:#d8d2c8">${moveKeys}</b> bouger · <b style="color:#d8d2c8">SOURIS</b> viser · <b style="color:#d8d2c8">CLIC G.</b> tirer / frapper · <b style="color:#d8d2c8">ESPACE</b> sauter ×2 · <b style="color:#d8d2c8">MAJ</b> dash · <b style="color:#d8d2c8">CTRL</b> glisser · <b style="color:#d8d2c8">F</b> poing/parry · <b style="color:#d8d2c8">E</b> whiplash<br>
          <b style="color:#d8d2c8">1-5</b> armes · <b style="color:#d8d2c8">6</b> bras (poing) · <b style="color:#d8d2c8">X</b> changer de bras · <b style="color:#d8d2c8">R</b> variante<br>
          Le pointeur est verrouillé pendant le jeu. ÉCHAP met en pause.
        </p>
      </div>
    `;
    container.appendChild(this.readyLayer);
    this.readyLayer.querySelectorAll<HTMLElement>('[data-act="start"]').forEach((el) => {
      el.addEventListener('click', () => this.begin(Number(el.dataset.level ?? 0)));
    });
    this.readyLayer.addEventListener('click', (e) => {
      if (e.target === this.readyLayer) this.begin(0);
    });

    this.input.onKeyDown = (code, e) => {
      if (code === 'F3') {
        this.applySettings({ ...this.settings, showFps: !this.settings.showFps });
        e.preventDefault();
      }
    };

    window.addEventListener('resize', this.onResize);
    window.addEventListener('blur', this.onWindowBlur);
    window.addEventListener('keydown', this.onKey);
    if (typeof ResizeObserver !== 'undefined') {
      this.observer = new ResizeObserver(() => this.resize());
      this.observer.observe(container);
    }

    this.resize();
    this.updateCamera(0);
    // Point d'entrée de débogage (F3) : inspection d'état sans exposer d'API réseau.
    (window as unknown as { __bfGame?: Game }).__bfGame = this;
  }

  start(): void {
    if (this.raf) return;
    this.lastTime = performance.now();
    const loop = (now: number): void => {
      if (this.disposed) return;
      this.raf = requestAnimationFrame(loop);
      const raw = (now - this.lastTime) / 1000;
      this.lastTime = now;
      const dt = Math.min(0.05, Math.max(0.0001, raw));
      this.fpsFrames++;
      this.fpsTimer += raw;
      if (this.fpsTimer >= 0.5) {
        this.fps = Math.round(this.fpsFrames / this.fpsTimer);
        this.fpsMs = (this.fpsTimer / this.fpsFrames) * 1000;
        this.fpsFrames = 0;
        this.fpsTimer = 0;
      }
      if (this.state === 'playing') this.update(dt);
      else {
        // Même en pause/ready, les effets et la caméra restent vivants.
        this.fx.update(dt * 0.25);
        this.audio.update();
        this.updateCamera(0);
        this.updateHud(dt);
      }
      this.render();
      this.input.endFrame();
    };
    this.raf = requestAnimationFrame(loop);
  }

  private begin(level = 0): void {
    if (this.state !== 'ready') return;
    const info = LEVELS[level] ?? LEVELS[0]!;
    this.currentLevel = level;
    this.audio.init();
    this.audio.setVolumes(this.settings.volume, this.settings.musicVolume);
    this.audio.startMusic();
    this.audio.setIntensity(0);
    this.readyLayer.style.display = 'none';
    this.state = 'playing';
    this.input.requestLock();

    // Repartir proprement pour le niveau choisi.
    this.enemies.clear();
    this.weapons.reset();
    this.level.setActiveLevel(level);
    this.player.reset(info.start.clone(), info.yaw);
    this.checkpointPos.copy(info.start);
    this.checkpointYaw = info.yaw;
    this.checkpointIndex = 0;
    this.elapsed = 0;
    this.travelTime = 0;
    this.statsTimer = 0;
    this.deaths = 0;
    this.kills = 0;
    this.totalEnemies = 0;
    this.secrets = 0;
    this.points = 0;
    this.style.reset();
    this.bossDefeated = false;
    this.bossStarted = false;
    this.arena = { active: false, wave: 0, clearTimer: 0, spawned: false };
    this.endTimer = -1;
    this.endShown = false;
    this.levelCompleteTimer = -1;
    this.lastKillAt = -99;
    this.multiKillCount = 0;
    this.bloodStyleTimer = 0;
    this.deathTimer = 0;
    this.deathRoll = 0;
    this.hitstop = 0;
    this.wheelOpen = false;
    this.hud.showWheel(false, this.weapons.family);
    this.hud.hideEnd();
    this.hud.hideDeath();
    this.hud.setPaused(false);
    this.objective = info.objective;
    this.spawnList(LEVEL_SPAWNS[level] ?? []);
    // Les niveaux 2 et 3 commencent par un combat : pas de tutoriel plein écran.
    if (level === 0) this.hud.showTutorial(11);
    this.hud.toast(`NIVEAU ${level + 1} — ${info.name}`, 3);
  }

  private handleGlobalKey(e: KeyboardEvent): void {
    if (e.code === 'Escape' && this.state === 'paused') {
      e.preventDefault();
      this.resume();
      return;
    }
    if (e.code === 'Tab') {
      e.preventDefault();
      if (this.state === 'playing') this.toggleStats();
      else if (this.state === 'paused') this.resume();
      return;
    }
    if (e.code === 'KeyP' && this.state === 'playing') {
      this.pause();
    }
  }

  private toggleStats(): void {
    if (this.state === 'playing') {
      this.pause();
      this.hud.openPauseTab('stats');
    } else if (this.state === 'paused') {
      this.resume();
    }
  }

  pause(): void {
    if (this.state !== 'playing') return;
    this.state = 'paused';
    this.hud.setPaused(true);
    this.audio.setPaused(true);
    this.input.releaseLock();
  }

  private pauseKeepTab(tab: 'main' | 'settings' | 'controls' | 'stats'): void {
    this.pause();
    this.hud.openPauseTab(tab);
  }

  resume(): void {
    if (this.state !== 'paused') return;
    this.state = 'playing';
    this.hud.setPaused(false);
    this.audio.setPaused(false);
    this.input.requestLock();
  }

  private applySettings(next: Settings): void {
    this.settings = next;
    saveSettings(next);
    this.audio.setVolumes(next.volume, next.musicVolume);
    this.input.setSettings(next);
    this.player.setSettings(next);
    this.hud.setSettings(next);
    this.post.setQuality(next.quality);
    this.camera.fov = next.fov;
    this.camera.updateProjectionMatrix();
    this.fovCurrent = next.fov;
  }

  private resize(): void {
    const w = this.container.clientWidth || 960;
    const h = this.container.clientHeight || 540;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
    this.post.resize(w, h);
    this.weapons.setViewport(w, h);
    this.hud.resize();
  }

  // -------------------------------------------------------------- événements
  private onQuote(): void {
    this.hud.quote(['MANKIND IS DEAD.', 'BLOOD IS FUEL.', 'HELL IS FULL.'], 4.5);
  }

  private onRoom1(): void {
    this.objective = 'TUER POUR SURVIVRE. LE SANG EST TON CARBURANT.';
    this.spawnList([
      { type: 'filth', x: -5, y: 0, z: -6 },
      { type: 'filth', x: 5, y: 0, z: -8 },
      { type: 'filth', x: -3, y: 0, z: -15 },
      { type: 'filth', x: 4, y: 0, z: -17 },
      { type: 'stray', x: -9, y: 0, z: -20 },
      { type: 'stray', x: 9, y: 0, z: -13 },
    ]);
    this.hud.toast('SALLE 1 — APPRENDS LA SOIF', 2.5);
  }

  private onRoom2(): void {
    this.objective = 'VISE EN L’AIR — LA FACE EST SA FAIBLESSE.';
    this.spawnList([{ type: 'malicious', x: 0, y: 3, z: -48 }]);
    this.hud.toast('SALLE VERTICALE — SAUT MURAL', 2.5);
  }

  private onCheckpoint(index: number, pos: THREE.Vector3, yaw: number): void {
    this.checkpointPos.copy(pos);
    this.checkpointYaw = yaw;
    this.checkpointIndex = index;
    this.player.heal(20);
    this.hud.toast(`CHECKPOINT ${index + 1} ACTIF`, 2);
    this.audio.play('pickup', { volume: 0.8 });
  }

  private onSecret(): void {
    this.secrets++;
    this.points += 500;
    this.style.add(80);
    this.hud.toast('SECRET TROUVÉ — REGISTRE DE LA MINE', 3);
    this.hud.quote(['REGISTRE 09 : « ELLE BOIT, ET ELLE CHANTE. »', '', 'OBJET DE LORE RÉCUPÉRÉ'], 4);
    this.audio.play('pickup', { volume: 1 });
  }

  private onPuzzleProgress(level: number, active: number, total: number, reset: boolean): void {
    if (level !== this.currentLevel) return;
    if (reset) {
      this.hud.toast('SÉQUENCE ROMPUE — RECOMMENCE', 2);
      this.audio.play('click', { volume: 0.6, pitch: 0.6 });
      return;
    }
    this.hud.toast(`INTERRUPTEUR ${active}/${total}`, 1.5);
    this.audio.play('click', { volume: 0.7, pitch: 1.2 });
  }

  private onPuzzleSolved(level: number): void {
    if (level !== this.currentLevel) return;
    this.objective = 'PORTAIL OUVERT — SORS.';
    this.hud.toast('ÉNIGME RÉSOLUE — PORTAIL OUVERT', 3);
    this.style.add(120);
    this.points += 1000;
    this.audio.play('pickup', { volume: 1 });
  }

  private onLevelComplete(level: number): void {
    if (level !== this.currentLevel) return;
    this.objective = 'NIVEAU TERMINÉ';
    this.hud.toast(`NIVEAU ${level + 1} TERMINÉ`, 2.5);
    this.style.add(200);
    this.points += 2000;
    this.levelCompleteTimer = 2.2;
  }

  private onBarrel(pos: THREE.Vector3): void {
    this.fx.explosion(pos, 6);
    this.audio.play('explosion', { volume: 1 });
    this.enemies.damageArea(pos, 7, 20, {
      point: pos.clone(),
      dir: new THREE.Vector3(0, 1, 0),
      headshot: false,
      source: 'environment',
    });
    const d = Math.hypot(this.player.pos.x - pos.x, this.player.pos.z - pos.z);
    if (d < 7) this.player.takeDamage(18 * (1 - d / 8), pos);
    this.player.addShake(0.5);
  }

  private onSlam(pos: THREE.Vector3): void {
    this.enemies.damageArea(pos, 7, 6, {
      point: pos.clone(),
      dir: new THREE.Vector3(0, 1, 0),
      headshot: false,
      source: 'melee',
    });
    this.level.damageArea(pos, 7, 30);
  }

  private onPlayerDamage(amount: number, _from: THREE.Vector3 | null): void {
    this.style.damagePenalty();
    void amount;
  }

  private onPlayerHeal(amount: number): void {
    if (amount >= 4) this.style.add(10);
  }

  private onPlayerDeath(message: string): void {
    this.deaths++;
    this.deathTimer = 0;
    this.deathRoll = 0;
    this.hud.showDeath(message);
    this.style.points *= 0.4;
    this.audio.setIntensity(0);
    this.audio.stopMusic();
  }

  private onEnemyKilled(enemy: Enemy, info: HitInfo): void {
    this.kills++;
    this.points += enemy.points;
    const now = this.elapsed;
    this.multiKillCount = now - this.lastKillAt < 0.6 ? this.multiKillCount + 1 : 1;
    this.lastKillAt = now;

    let styleGain = 30;
    this.hud.stylePopup('KILL', 30);
    if (info.headshot) {
      styleGain += 20;
      this.hud.stylePopup('HEADSHOT', 20);
    }
    if (!this.player.grounded) {
      styleGain += 20;
      this.hud.stylePopup('AIRSHOT', 20);
    }
    if (this.player.sliding) {
      styleGain += 20;
      this.hud.stylePopup('SLIDESHOT', 20);
    }
    if (performance.now() / 1000 - this.player.lastDashAt < 0.9) {
      styleGain += 20;
      this.hud.stylePopup('DASHSHOT', 20);
    }
    if (info.source === 'reflect') {
      styleGain += 40;
      this.hud.stylePopup('REFLECT', 40);
    }
    if (info.source === 'environment') {
      styleGain += 30;
      this.hud.stylePopup('ENVIRONMENTAL', 30);
    }
    if (this.multiKillCount >= 2) {
      styleGain += 40;
      this.hud.stylePopup(`MULTIKILL ×${this.multiKillCount}`, 40);
    }
    this.style.add(styleGain);
    if (this.style.points > 1500) this.style.add(0);

    // Le sang guérit : plus on est proche, plus on boit.
    const dist = enemy.pos.distanceTo(this.player.pos);
    const healScale = clamp(1 - dist / 22, 0.15, 1);
    const heal = enemy.healValue * healScale;
    this.player.heal(heal, false);
    if (heal > 3) {
      this.style.add(10);
      this.hud.stylePopup('BLOOD FUEL', 10);
    }
    this.fx.bloodPool(
      new THREE.Vector3(enemy.pos.x, this.world.groundAt(enemy.pos.x, enemy.pos.y + 0.6, enemy.pos.z), enemy.pos.z),
      1.8,
    );
    this.player.addShake(0.05);
    if (this.player.health <= 8) {
      this.style.add(25);
      this.hud.stylePopup('CLUTCH', 25);
    }
  }

  private onBossPhase(phase: number): void {
    if (phase === 2) {
      this.hud.dialogue(
        'ASSEZ. JE VAIS TE RENDRE CE QUE TU M’AS DONNÉ.',
        'PHASE 2 — L’ANGE SE SOUVIENT',
        4.5,
      );
      this.hud.toast('LE BOSS S’ÉNERVE', 2);
    }
  }

  private onBossDead(): void {
    this.bossDefeated = true;
    this.endTimer = 3;
    this.style.add(300);
    this.points += 5000;
    this.hud.dialogue('TU N’ÉTAIS QU’UN OUTIL. MOI AUSSI.', 'L’ANGE S’ÉTEINT', 4);
    this.hud.quote(['LA MINE EST SILENCIEUSE.', 'LE SANG EST LE CARBURANT.', 'ET TU EN AS ASSEZ.'], 3.5);
    this.audio.play('bossRoar', { volume: 1, pitch: 0.7 });
    this.audio.stopMusic();
    this.audio.setIntensity(1);
  }

  private onEnemySpawned(): void {
    this.totalEnemies++;
  }

  private spawnList(list: WaveSpawn[]): void {
    for (const s of list) {
      this.enemies.spawn(s.type, new THREE.Vector3(s.x, s.y, s.z));
      this.onEnemySpawned();
    }
  }

  // ------------------------------------------------------------------ vagues
  private startArena(): void {
    if (this.arena.active) return;
    this.arena.active = true;
    this.arena.wave = 0;
    this.arena.clearTimer = 0;
    this.arena.spawned = false;
    this.level.setArenaClosed(true);
    this.audio.setIntensity(0.35);
    this.objective = 'ARÈNE — 3 VAGUES';
    this.hud.toast('ARÈNE VERROUILLÉE — 3 VAGUES', 2.5);
    this.spawnWave(0);
  }

  private spawnWave(index: number): void {
    const wave = WAVES[index];
    if (!wave) return;
    this.arena.wave = index + 1;
    this.arena.spawned = true;
    this.arena.clearTimer = 0;
    this.spawnList(wave);
    this.objective = `VAGUE ${index + 1}/3 — ${wave.length} HOSTILES`;
    this.hud.toast(`VAGUE ${index + 1} / 3`, 2);
    this.audio.play('bossRoar', { volume: 0.35, pitch: 1.4 });
  }

  private updateArena(dt: number): void {
    if (!this.arena.active) return;
    if (this.enemies.getAliveCount() > 0) {
      this.arena.clearTimer = 0;
      return;
    }
    this.arena.clearTimer += dt;
    if (!this.arena.spawned) return;
    if (this.arena.clearTimer > 1.2) {
      if (this.arena.wave < WAVES.length) {
        this.spawnWave(this.arena.wave);
      } else {
        this.arena.active = false;
        this.level.setArenaClosed(false);
        this.objective = 'DESCENDS VERS LE FOND.';
        this.hud.toast('ARÈNE NETTOYÉE — DESCENDS', 2.5);
        this.style.add(60);
      }
    }
  }

  // -------------------------------------------------------------------- boss
  private startBoss(): void {
    if (this.bossStarted) return;
    this.bossStarted = true;
    this.level.setBossGateClosed(true);
    this.objective = 'GABRIEL-LIKE — L’ANGE DE LA MINE';
    this.audio.stopMusic();
    this.hud.dialogue(
      'TOI. LA CHOSE QUI SAIGNE ENCORE.',
      'GABRIEL-LIKE — L’ANGE DE LA MINE',
      4.5,
    );
    const boss = this.enemies.spawn('boss', new THREE.Vector3(BOSS_CENTER.x, BOSS_CENTER.y + 14, BOSS_CENTER.z - 6), true);
    this.onEnemySpawned();
    void boss;
    window.setTimeout(() => {
      if (this.disposed) return;
      this.audio.startMusic();
      this.audio.setIntensity(0.75);
    }, 2200);
    this.hud.toast('LE BOSS ARRIVE', 2.5);
    this.player.addShake(0.4);
  }

  // ----------------------------------------------------------------- boucle
  private update(dt: number): void {
    // Roue d'armes : ralenti très léger (0,15 s de latence perçue), jamais d'arrêt du temps.
    const wheelHeld = this.input.isDown('wheel');
    if (wheelHeld) {
      if (!this.wheelOpen) {
        this.wheelOpen = true;
        this.hud.showWheel(true, this.weapons.family);
      }
      if (this.input.wheel !== 0) {
        const next = (this.weapons.family + (this.input.wheel > 0 ? 1 : 5)) % 6;
        this.weapons.setFamily(next);
        this.hud.showWheel(true, next);
      }
      dt *= 0.85;
    } else if (this.wheelOpen) {
      this.wheelOpen = false;
      this.hud.showWheel(false, this.weapons.family);
    }
    this.elapsed += dt;
    this.travelTime += dt;
    this.statsTimer += dt;

    if (this.hitstop > 0) {
      // Gel bref du monde sur un parry / headshot : le rendu continue.
      this.hitstop -= dt;
      this.fx.update(dt * 0.2);
      this.updateCamera(dt);
      this.updateHud(dt);
      return;
    }

    if (this.player.dead) {
      this.deathTimer += dt;
      this.deathRoll += dt * 8;
      this.player.update(dt, this.elapsed);
      this.fx.update(dt);
      this.updateEnemiesFrozen(dt);
      this.hud.update(this.buildHudState(), dt);
      this.updateCamera(dt);
      this.updatePost(dt);
      if (this.deathTimer > 0.95) this.respawn();
      this.audio.update();
      return;
    }

    this.player.update(dt, this.elapsed);
    this.weapons.update(dt);
    this.hitstop = Math.max(this.hitstop, this.weapons.hitstop);
    this.weapons.hitstop = 0;
    this.enemies.update(dt);
    this.level.update(dt, this.player.pos);
    this.fx.update(dt);
    this.updateArena(dt);
    this.style.update(dt);

    // Sang au sol : soin lent et style.
    const inBlood = this.level.inBlood(this.player.pos);
    if (inBlood) {
      const heal = this.level.bloodHeal(this.player.pos);
      if (heal > 0) this.player.heal(heal * dt, false);
      this.bloodStyleTimer -= dt;
      if (this.bloodStyleTimer <= 0) {
        this.bloodStyleTimer = 1.1;
        this.style.add(6);
        this.style.add(0);
      }
    }

    // Musique : intensité pilotée par le rang.
    this.audio.setIntensity(this.style.intensity());
    this.audio.update();

    this.updateCamera(dt);
    this.updateHud(dt);
    this.updatePost(dt);

    if (this.endTimer > 0) {
      this.endTimer -= dt;
      if (this.endTimer <= 0) this.showEnd();
    }
    if (this.levelCompleteTimer > 0) {
      this.levelCompleteTimer -= dt;
      if (this.levelCompleteTimer <= 0) this.returnToReady();
    }
    if (this.statsTimer > 0.4) {
      this.statsTimer = 0;
      this.hud.updateStats({
        time: this.elapsed,
        kills: this.kills,
        secrets: this.secrets,
        deaths: this.deaths,
        points: this.points,
        rank: RANKS[this.style.maxRankIndex] ?? RANKS[0],
      });
    }
  }

  private updateEnemiesFrozen(dt: number): void {
    // Pendant la mort, les ennemis continuent de vivre au ralenti.
    this.enemies.update(dt * 0.35);
  }

  private respawn(): void {
    this.deathTimer = 0;
    // Pas de verrou : on réapparaît du bon côté des portes fermées.
    const pos = this.checkpointPos.clone();
    let yaw = this.checkpointYaw;
    if (this.currentLevel === 0 && this.bossStarted && this.enemies.getBoss()) {
      pos.set(0, -40, -106);
      yaw = 0;
    } else if (this.currentLevel === 0 && this.arena.active) {
      pos.set(0, 0, -70);
      yaw = 0;
    }
    this.player.respawn(pos, yaw);
    this.player.invulnerable = 1.2;
    this.hud.hideDeath();
    this.audio.startMusic();
    this.hud.toast('RESPAWN', 1.5);
    void this.checkpointIndex;
  }

  private returnToReady(): void {
    this.levelCompleteTimer = -1;
    this.currentLevel = 0;
    this.state = 'ready';
    this.input.releaseLock();
    this.audio.stopMusic();
    this.hud.setPaused(false);
    this.hud.hideEnd();
    this.hud.hideDeath();
    this.enemies.clear();
    this.weapons.reset();
    this.level.setActiveLevel(0);
    this.player.reset(LEVELS[0]!.start.clone(), LEVELS[0]!.yaw);
    this.checkpointPos.copy(LEVELS[0]!.start);
    this.checkpointYaw = LEVELS[0]!.yaw;
    this.checkpointIndex = 0;
    this.objective = LEVELS[0]!.objective;
    this.readyLayer.style.display = 'flex';
    this.hud.toast('NIVEAU TERMINÉ — CHOISIS UN NIVEAU', 3);
  }

  private updateCamera(dt: number): void {
    const head = this.player.eyePosition(this.eyeVec);
    const shake = this.player.shakeOffset(this.shakeVec);
    const dead = this.player.dead;
    const drop = dead ? clamp(this.deathTimer * 3.5, 0, 1) : 0;
    const eyeY = dead ? this.player.pos.y + 0.35 : head.y;
    this.camera.position.set(
      head.x + shake.x * 0.35,
      eyeY + shake.y * 0.35 + this.player.recoilPitch * 0.1,
      head.z,
    );
    if (dt > 0) {
      this.camera.position.x = damp(this.camera.position.x, head.x + shake.x * 0.35, 30, dt);
      this.camera.position.y = damp(this.camera.position.y, eyeY + shake.y * 0.35, 30, dt);
    }
    const rotZ = this.player.getTilt() + (dead ? this.deathRoll : 0);
    this.camera.rotation.set(
      this.player.pitch + this.player.recoilPitch * 0.55 + shake.y * 0.06,
      this.player.yaw + this.player.recoilYaw * 0.4 + shake.x * 0.04,
      rotZ,
    );
    const targetFov =
      this.settings.fov + clamp(this.player.speed * 0.22, 0, 4) + (this.player.dashing ? 6 : 0) - (dead ? 12 : 0);
    this.fovCurrent = damp(this.fovCurrent, targetFov, 8, dt || 0.0160);
    if (Math.abs(this.camera.fov - this.fovCurrent) > 0.01) {
      this.camera.fov = this.fovCurrent;
      this.camera.updateProjectionMatrix();
    }
    this.camera.updateMatrixWorld();
    void drop;
  }

  private updatePost(dt: number): void {
    const damage = this.player.getDamageFlash();
    this.post.setDamage(damage);
    const low = this.player.getLowHealthRatio();
    const blood = this.level.inBlood(this.player.pos) ? 1 : 0;
    this.post.setLowHealth(Math.max(low, blood * 0.22));
    this.post.setHeat(blood * 0.9 + (low > 0 ? 0.25 : 0));
    this.post.setFlash(this.hud.getFlash());
    this.post.setAberration(0.0009 + damage * 0.002);
    void dt;
  }

  private updateHud(dt: number): void {
    this.hud.update(this.buildHudState(), dt);
    const fpsText = `FPS ${this.fps}  ${this.fpsMs.toFixed(1)} MS  DRAW ${this.renderer.info.render.calls}`;
    this.hud.setFps(fpsText, this.settings.showFps);
    if (this.hud.isPaused() && this.state !== 'paused') this.hud.setPaused(false);
  }

  private buildHudState(): HudState {
    const boss = this.enemies.getBoss();
    return {
      health: this.player.health,
      maxHealth: this.player.maxHealth,
      dashes: this.player.dashes,
      dashCharge: this.player.dashRecharge / 2,
      rankName: this.style.rankName,
      rankIndex: this.style.rankIndex,
      stylePoints: this.style.points,
      styleRatio: this.style.ratio,
      time: this.elapsed,
      kills: this.kills,
      secrets: this.secrets,
      deaths: this.deaths,
      weapon: this.weapons.hudInfo(),
      armName: this.weapons.armName(),
      objective: this.objective,
      bossActive: boss !== null && boss.state !== 'entrance',
      bossHp: boss ? boss.hp : 0,
      bossMax: boss ? boss.maxHp : 1,
      bossPhase: boss ? boss.phase : 1,
      bossName: boss ? boss.name : '',
    };
  }

  private render(): void {
    if (this.state !== 'playing') {
      this.post.setDamage(this.player.getDamageFlash());
      this.post.setFlash(this.hud.getFlash());
      this.post.setLowHealth(this.player.getLowHealthRatio());
      if (!this.level) this.post.setHeat(0);
    }
    this.post.render(this.scene, this.camera, performance.now() / 1000);
  }

  // ------------------------------------------------------------------- fin
  private showEnd(): void {
    if (this.endShown) return;
    this.endShown = true;
    this.state = 'end';
    this.input.releaseLock();
    this.audio.stopMusic();
    const totalKills = Math.max(this.totalEnemies, this.kills);
    const killRatio = totalKills > 0 ? this.kills / totalKills : 1;
    const timeGrade = this.elapsed < 360 ? 'S' : this.elapsed < 480 ? 'A' : this.elapsed < 600 ? 'B' : this.elapsed < 720 ? 'C' : 'D';
    const killsGrade = killRatio >= 0.999 ? 'S' : killRatio >= 0.9 ? 'A' : killRatio >= 0.75 ? 'B' : killRatio >= 0.5 ? 'C' : 'D';
    const styleGrade =
      this.style.maxRankIndex >= 7 ? 'S' : this.style.maxRankIndex >= 6 ? 'A' : this.style.maxRankIndex >= 5 ? 'B' : this.style.maxRankIndex >= 2 ? 'C' : 'D';
    const deathGrade = this.deaths === 0 ? 'S' : this.deaths <= 1 ? 'A' : this.deaths <= 2 ? 'B' : this.deaths <= 4 ? 'C' : 'D';
    const avg = (gradeIndex(timeGrade) + gradeIndex(killsGrade) + gradeIndex(styleGrade) + gradeIndex(deathGrade)) / 4;
    const perfect = timeGrade === 'S' && killsGrade === 'S' && styleGrade === 'S' && this.deaths === 0;
    const finalGrade = perfect ? 'P' : avgLetter(avg);
    const data: EndData = {
      time: this.elapsed,
      kills: this.kills,
      killsTotal: totalKills,
      maxRank: RANKS[this.style.maxRankIndex] ?? RANKS[0],
      secrets: this.secrets,
      secretsTotal: 1,
      deaths: this.deaths,
      points: this.points,
      grade: finalGrade,
      perfect,
      breakdown: [
        `TEMPS ${fmtTime(this.elapsed)} → ${timeGrade}`,
        `KILLS ${this.kills}/${totalKills} → ${killsGrade}`,
        `STYLE ${RANKS[this.style.maxRankIndex]} → ${styleGrade}`,
        `MORTS ${this.deaths} → ${deathGrade}`,
      ],
    };
    this.hud.showEnd(data);
    this.hud.setPaused(false);
    this.audio.play('pickup', { volume: 1 });
    void this.bossDefeated;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('blur', this.onWindowBlur);
    window.removeEventListener('keydown', this.onKey);
    this.observer?.disconnect();
    this.observer = null;
    this.input.dispose();
    this.hud.dispose();
    this.weapons.dispose();
    this.enemies.dispose();
    this.level.dispose();
    this.fx.dispose();
    this.post.dispose();
    this.audio.dispose();
    this.world.clear();
    for (const tex of Object.values(this.textures)) tex.dispose();
    this.renderer.dispose();
    this.readyLayer.remove();
    this.canvas.remove();
    this.scene.clear();
    if ((window as unknown as { __bfGame?: Game }).__bfGame === this) {
      delete (window as unknown as { __bfGame?: Game }).__bfGame;
    }
  }
}

export { ARENA_CENTER };
