// HUD en DOM + canvas 2D : lisible, monospace, sans arrondi.
// Gère aussi les menus (pause, réglages, commandes), la mort et l'écran de fin.

import * as THREE from 'three';
import type { ActionName, Settings } from '../settings';
import {
  LAYOUT_OPTIONS,
  MOVEMENT_PRESET,
  QUALITY_OPTIONS,
  SETTINGS_SLIDERS,
  SETTING_LABELS,
  actionLabel,
  keyLabel,
  movementKeyLabel,
  parseLayout,
  resetProgress,
  resetSettings,
  resolveRemapLayout,
  sliderValue,
} from '../settings';
import { fmtTime } from '../engine/mathx';
import {
  MIRROR_DUEL,
  MIRROR_HUD,
  MIRROR_STATE_COLORS,
  mirrorDeltaInfo,
  mirrorDuelBarLabel,
  mirrorDuelOptionLabel,
  mirrorDoorText,
  mirrorHudText,
  type MirrorCategory,
} from '../mirrorData';

export const RANKS = [
  'DESTRUCTIVE',
  'CHAOTIC',
  'BRUTAL',
  'ANARCHIC',
  'SUPREME',
  'SSADISTIC',
  'SSSHITSTORM',
  'ULTRAKILL',
] as const;

const RANK_COLORS = ['#8f8f88', '#b8b8a8', '#d8c890', '#e0a050', '#ff7030', '#ff3a2a', '#ff1a3a', '#ff0a6a'];
// Multiplicateur lisible (3.96 → « 3,96 » ; 2 → « 2 »).
const fmtMul = (v: number): string => (Math.round(v * 100) / 100).toFixed(2).replace(/\.?0+$/, '').replace('.', ',');
const ARMN_NAMES = ['FEEDBACKER', 'KNUCKLEBLASTER', 'WHIPLASH'];

export interface HudWeaponInfo {
  familyName: string;
  name: string;
  color: number;
  cooldown: number;
  rail: number;
  ammo: number;
  /** Nombre de munitions entières (LANCE-CUIVRE : fers restants) et nombre de points à afficher. */
  ammoCount?: number;
  ammoDots?: number;
  desc: string;
}

export interface HudState {
  health: number;
  maxHealth: number;
  dashes: number;
  dashCharge: number;
  rankName: string;
  rankIndex: number;
  stylePoints: number;
  styleRatio: number;
  time: number;
  kills: number;
  secrets: number;
  secretsTotal: number;
  deaths: number;
  weapon: HudWeaponInfo;
  armName: string;
  armIndex: number;
  objective: string;
  bossActive: boolean;
  bossHp: number;
  bossMax: number;
  bossPhase: number;
  bossName: string;
  /** Secondes restantes de frénésie de sang (0 = inactive). */
  frenzy: number;
  /** Durée totale d'une frénésie, pour la jauge du HUD. */
  frenzyMax: number;
  /** Nouveau Jeu + actif : étiquette dédiée dans le HUD. */
  ngPlus?: boolean;
  /** Texte de l'étiquette Nouveau Jeu + (multiplicateur de score). */
  ngLabel?: string;
  /** Bandeau du Boss Rush (boss en cours, palier, score), vide hors Rush. */
  rush?: string;
  /** Étiquette des mutateurs de difficulté actifs et de leur multiplicateur de score. */
  mutLabel?: string;
  /** Mode MIROIR / DUEL : fantôme du meilleur temps présent, avance/retard, hors trajectoire, masquage, duel et catégorie. */
  mirror?: { delta: number; hidden: boolean; offPath: boolean; duel: boolean; category: MirrorCategory };
  /** Écart au dernier franchissement de porte : libellé de la porte et secondes d'avance/retard sur le fantôme. */
  doorGap?: { label: string; delta: number; duel: boolean };
}

export interface EndData {
  time: number;
  kills: number;
  killsTotal: number;
  maxRank: string;
  secrets: number;
  secretsTotal: number;
  deaths: number;
  points: number;
  grade: string;
  breakdown: string[];
  perfect: boolean;
  /** Textes et boutons optionnels (écran de fin de niveau classique). */
  kicker?: string;
  title?: string;
  next?: boolean;
  menu?: boolean;
  replay?: boolean;
  lore?: boolean;
  note?: string;
  /** Dernier niveau du jeu : écran de fin de l'Abîme. */
  final?: boolean;
  /** 37/37 crânes d'or : écran de fin doré « CHASSEUR D'OR ». */
  gold?: boolean;
  /** Partie jouée en Nouveau Jeu + : préfixe et couleur du carton. */
  ngPlus?: boolean;
  /** Fin d'un run de Boss Rush : écran dédié (orange) et statistiques sur mesure. */
  rush?: boolean;
  /** Statistiques sur mesure affichées à la place de la grille habituelle. */
  stats?: { label: string; value: string }[];
  /** Libellé du bouton REJOUER (par défaut « REJOUER »). */
  replayLabel?: string;
  /** Formule du rang affichée sous la note (par défaut « MOYENNE DES NOTES → RANG FINAL »). */
  calcNote?: string;
  /** Fin du défi du jour : même écran orange que le Rush, sans classement. */
  daily?: boolean;
  /** Médailles du Boss Rush (et du défi du jour) : rangée sous le titre (gagnées ou verrouillées). */
  medals?: { cls: string; name: string; tier: number; earned: boolean; fresh?: boolean }[];
  /** Bannière de déblocage sous le titre (ex. « CHAPITRE 5 DÉBLOQUÉ »). */
  unlock?: string;
  /** Fin d'une épreuve (défi à part) : écran dédié, couleur cyan. */
  trial?: boolean;
  /** Chrono du niveau : meilleur temps enregistré et éventuel nouveau record de temps. */
  chrono?: { label: string; best: number; record: boolean };
  /** Mutateurs de difficulté actifs sur le run (fin de niveau normale) : multiplicateur et noms courts. */
  mut?: { mult: number; names: string };
  /** Fin de la Survie à vagues : écran dédié (vert acide), statistiques sur mesure. */
  survival?: boolean;
  /** Fin du boss secret : écran de fin dédié (violet), sans note ni classement. */
  secret?: boolean;
  /** Fin d'un run de FAILLE : écran dédié (turquoise), code court et graine à partager. */
  rift?: boolean;
  /** Fin d'un run d'arène personnalisée : écran dédié (rose), code court à partager. */
  arena?: boolean;
  /** Code court, graine / détail et palier du mode joué, affichés en grand pour être partagés. */
  share?: { code: string; seed?: number; tierLabel?: string; kind?: 'rift' | 'arena'; detail?: string };
  /** Éclats gagnés en fin de run (monnaie du sanctuaire, jamais payante) et total disponible. */
  shards?: { gained: number; total: number };
}

export interface PauseCallbacks {
  onResume: () => void;
  onQuit: () => void;
  onRestart: () => void;
  /** Pause d'un run (Rush, défi du jour, Survie, boss secret, FAILLE) : relance le run en cours. */
  onRestartRun?: () => void;
  onSettings: (settings: Settings) => void;
  onToggleStats: () => void;
  onFullscreen?: () => void;
  /** Efface aussi les records de niveau en mémoire. */
  onResetSave?: () => void;
}

interface DamageNumber {
  pos: THREE.Vector3;
  life: number;
  maxLife: number;
  text: string;
  crit: boolean;
}

export class Hud {
  root: HTMLDivElement;
  private camera: THREE.PerspectiveCamera;
  private container: HTMLElement;
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private numbers: DamageNumber[] = [];
  private numbersCursor = 0;

  private hpSegs: HTMLElement[] = [];
  private hpNum!: HTMLElement;
  private dashPips: HTMLElement[] = [];
  private rankEl!: HTMLElement;
  private styleBar!: HTMLElement;
  private weaponName!: HTMLElement;
  private weaponFam!: HTMLElement;
  private weaponDesc!: HTMLElement;
  private weaponCd!: HTMLElement;
  private armEl!: HTMLElement;
  private ammoEl!: HTMLElement;
  private crosshair!: HTMLElement;
  private bossBar!: HTMLElement;
  private bossFill!: HTMLElement;
  private bossName!: HTMLElement;
  private bossPhase!: HTMLElement;
  private objectiveEl!: HTMLElement;
  private secretsWrap!: HTMLElement;
  private frenzyBar!: HTMLElement;
  private ngEl!: HTMLElement;
  private rushEl!: HTMLElement;
  private mutEl!: HTMLElement;
  private mirrorEl!: HTMLElement;
  private mirrorText!: HTMLElement;
  private mirrorBtn!: HTMLButtonElement;
  private duelEl!: HTMLElement;
  private duelFill!: HTMLElement;
  private doorEl!: HTMLElement;
  private doorText!: HTMLElement;
  private frenzyShown = false;
  private bossSpecialT = 0;
  private career: { done: number; total: number; top: number; best: number; secrets: number; secretTotal: number } | null = null;
  private quoteEl!: HTMLElement;
  private dialogEl!: HTMLElement;
  private tutorialEl!: HTMLElement;
  /** v1.42 : carton d'entrée de chapitre (titre, sous-titre) affiché pendant la mise en scène. */
  private chapterIntroEl!: HTMLElement;
  private chapterIntroKicker!: HTMLElement;
  private chapterIntroTitle!: HTMLElement;
  private chapterIntroSub!: HTMLElement;
  private chapterIntroTimer = 0;
  private deathEl!: HTMLElement;
  private deathMsg!: HTMLElement;
  private toastEl!: HTMLElement;
  private fpsEl!: HTMLElement;
  private pauseEl!: HTMLElement;
  private menuBody!: HTMLElement;
  private endEl!: HTMLElement;
  private wheelEl!: HTMLElement;
  private wheelCurrent!: HTMLElement;
  private speciesEl!: HTMLElement;
  private speciesImg!: HTMLImageElement;
  private speciesName!: HTMLElement;
  private speciesTag!: HTMLElement;

  private hitTimer = 0;
  private speciesTimer = 0;
  private speciesQueue: { img: string; name: string; tag: string }[] = [];
  private quoteTimer = 0;
  private dialogTimer = 0;
  private toastTimer = 0;
  /** Temps restant d'une annonce prioritaire (carnet de chasse) : stylePopup ne l'écrase pas. */
  private toastPriority = 0;
  private tutorialTimer = 0;
  private pauseOpen = false;
  private settings: Settings;
  private pauseCbs: PauseCallbacks | null = null;
  /** Bonus actifs du sanctuaire, affichés dans la pause. */
  private sanctuarySummary = 'AUCUN BONUS ACTIF';
  private activeTab = 'main';
  private listeningAction: ActionName | null = null;
  private lastState: Partial<HudState> = {};
  private width = 1;
  private height = 1;
  private dpr = 1;
  private statsVisible = false;
  private runStats = { time: 0, kills: 0, secrets: 0, deaths: 0, points: 0, rank: '' };
  private keyHandler: ((e: KeyboardEvent) => void) | null = null;

  constructor(container: HTMLElement, camera: THREE.PerspectiveCamera, settings: Settings) {
    this.container = container;
    this.camera = camera;
    this.settings = settings;
    this.root = document.createElement('div');
    this.root.className = 'hud';
    this.root.innerHTML = `
      <canvas class="hud-canvas"></canvas>
      <div class="hud-corner hud-tl">
        <div>TEMPS <b data-time>0:00</b></div>
        <div>KILLS <b data-kills>0</b><span data-secrets-wrap> · SECRETS <b data-secrets>0/0</b></span></div>
        <div>MORTS <b data-deaths>0</b> · POINTS <b data-points>0</b></div>
        <div class="hud-ng" data-ng>◆ NOUVEAU JEU +</div>
        <div class="hud-mut" data-mut></div>
        <div class="hud-rush" data-rush></div>
        <div class="hud-mirror" data-mirror>
          <span data-mirror-text>◆ MIROIR</span>
          <button type="button" class="mirror-toggle" data-mirror-toggle title="Masquer ou afficher le fantôme du meilleur temps (H)">${MIRROR_HUD.hideLabel}</button>
          <div class="hud-duel" data-duel role="img" aria-label="Barre du duel">
            <div class="duel-track"><i class="duel-fill" data-duel-fill></i><span class="duel-mid"></span></div>
            <div class="duel-legend"><span>${MIRROR_DUEL.barLeft}</span><span class="duel-center">${MIRROR_DUEL.barCenter}</span><span>${MIRROR_DUEL.barRight}</span></div>
          </div>
        </div>
        <div class="hud-door" data-door><span data-door-text>${MIRROR_HUD.doorPrefix}PORTE</span></div>
      </div>
      <div class="hud-training" data-training>SALLE D’ENTRAÎNEMENT — CIBLE MOBILE · ARME LIBRE · AUCUN SCORE</div>
      <div class="hud-objective" data-objective></div>
      <div class="hud-frenzy-vignette" data-frenzy-vignette></div>
      <div class="hud-frenzy-banner" data-frenzy-banner>
        <b>FRÉNÉSIE DE SANG</b>
        <span>STYLE ×2 · SOINS ×1,5 · POINTS ×2</span>
        <div class="frenzy-track"><i data-frenzy-bar></i></div>
      </div>
      <div class="boss-bar" data-bossbar>
        <div class="boss-name" data-bossname>—</div>
        <div class="boss-track"><div class="boss-fill" data-bossfill></div></div>
        <div class="boss-phase" data-bossphase>PHASE 1</div>
      </div>
      <div class="rank-wrap">
        <div class="rank-text" data-rank></div>
        <div class="rank-sub" data-ranksub>STYLE</div>
        <div class="style-bar"><i data-stylebar></i></div>
      </div>
      <div class="hud-corner hud-bl">
        <div class="hp-row">
          <span class="hp-label">SANTÉ</span>
          <div class="hp-bar" data-hpbar></div>
          <span class="hp-num" data-hpnum>100</span>
        </div>
        <div class="dash-row">
          <span class="dash-label">DASH</span>
          <div class="dash-pips" data-dashpips></div>
        </div>
        <div class="dash-row arm-row">
          <span class="dash-label">BRAS</span>
          <span class="weapon-fam" data-arm></span>
          <button class="arm-switch" data-arm-btn type="button" title="Changer de bras (X)">⟳ CHANGER</button>
        </div>
      </div>
      <div class="hud-corner hud-br">
        <div class="weapon-fam" data-weaponfam></div>
        <div class="weapon-name" data-weaponname></div>
        <div class="weapon-desc" data-weapondesc></div>
        <div class="weapon-ammo" data-ammo></div>
        <div class="weapon-cd"><i data-weaponcd></i></div>
      </div>
      <div class="crosshair" data-crosshair>
        <span class="ch-t"></span><span class="ch-b"></span><span class="ch-l"></span><span class="ch-r"></span><span class="ch-dot"></span>
      </div>
      <div class="weapon-wheel" data-wheel>
        <div class="wheel-title">ARMES &amp; BRAS</div>
        <div class="wheel-items">
          <span data-wheel-item="0">1 · REVOLVER</span>
          <span data-wheel-item="1">2 · SHOTGUN</span>
          <span data-wheel-item="2">3 · NAILGUN</span>
          <span data-wheel-item="3">4 · RAILCANNON</span>
          <span data-wheel-item="4">5 · ROCKET</span>
          <span data-wheel-item="6">6 · LANCE-CUIVRE</span>
          <span data-wheel-item="5">0 · ARC</span>
          <span data-wheel-item="7">B · BRAS — POING</span>
        </div>
        <div class="wheel-current" data-wheel-current></div>
        <div class="wheel-hint">MOLETTE : CHANGER D’ARME · RAPPUIE SUR 1-5 / 6 / 0 / B : MODE SUIVANT · 7-9 BRAS DIRECT · X BRAS SUIVANT</div>
      </div>
      <div class="hud-dialog" data-dialog></div>
      <div class="hud-species" data-species>
        <div class="species-frame"><img data-species-img alt="" width="64" height="96"></div>
        <div class="species-txt">
          <span class="species-kicker">NOUVELLE ESPÈCE</span>
          <b data-species-name></b>
          <span class="species-tag" data-species-tag></span>
        </div>
      </div>
      <div class="hud-tutorial" data-tutorial></div>
      <div class="hud-chapter-intro" data-chapter-intro>
        <span class="hud-chapter-kicker" data-chapter-kicker></span>
        <b class="hud-chapter-title" data-chapter-title></b>
        <span class="hud-chapter-sub" data-chapter-sub></span>
      </div>
      <div class="hud-death" data-death><h2 data-deathmsg>MORT</h2><p>RESPAWN AU DERNIER CHECKPOINT</p></div>
      <div class="hud-quote" data-quote></div>
      <div class="hud-hint" data-toast></div>
      <div class="hud-fps" data-fps></div>
      <div class="menu-layer hidden" data-pause></div>
      <div class="end-screen" data-end style="display:none"></div>
    `;
    container.appendChild(this.root);

    this.canvas = this.root.querySelector('.hud-canvas') as HTMLCanvasElement;
    const ctx = this.canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas HUD 2D indisponible');
    this.ctx = ctx;
    this.hpSegs = [];
    const hpBar = this.root.querySelector('[data-hpbar]') as HTMLElement;
    for (let i = 0; i < 10; i++) {
      const seg = document.createElement('span');
      seg.className = 'hp-seg';
      hpBar.appendChild(seg);
      this.hpSegs.push(seg);
    }
    const dashBar = this.root.querySelector('[data-dashpips]') as HTMLElement;
    for (let i = 0; i < 3; i++) {
      const pip = document.createElement('span');
      pip.className = 'dash-pip';
      dashBar.appendChild(pip);
      this.dashPips.push(pip);
    }
    this.hpNum = this.root.querySelector('[data-hpnum]') as HTMLElement;
    this.rankEl = this.root.querySelector('[data-rank]') as HTMLElement;
    this.styleBar = this.root.querySelector('[data-stylebar]') as HTMLElement;
    this.weaponName = this.root.querySelector('[data-weaponname]') as HTMLElement;
    this.weaponFam = this.root.querySelector('[data-weaponfam]') as HTMLElement;
    this.weaponDesc = this.root.querySelector('[data-weapondesc]') as HTMLElement;
    this.weaponCd = this.root.querySelector('[data-weaponcd]') as HTMLElement;
    this.armEl = this.root.querySelector('[data-arm]') as HTMLElement;
    this.ammoEl = this.root.querySelector('[data-ammo]') as HTMLElement;
    this.crosshair = this.root.querySelector('[data-crosshair]') as HTMLElement;
    this.bossBar = this.root.querySelector('[data-bossbar]') as HTMLElement;
    this.bossFill = this.root.querySelector('[data-bossfill]') as HTMLElement;
    this.bossName = this.root.querySelector('[data-bossname]') as HTMLElement;
    this.bossPhase = this.root.querySelector('[data-bossphase]') as HTMLElement;
    this.objectiveEl = this.root.querySelector('[data-objective]') as HTMLElement;
    this.secretsWrap = this.root.querySelector('[data-secrets-wrap]') as HTMLElement;
    this.frenzyBar = this.root.querySelector('[data-frenzy-bar]') as HTMLElement;
    this.ngEl = this.root.querySelector('[data-ng]') as HTMLElement;
    this.rushEl = this.root.querySelector('[data-rush]') as HTMLElement;
    this.mutEl = this.root.querySelector('[data-mut]') as HTMLElement;
    this.mirrorEl = this.root.querySelector('[data-mirror]') as HTMLElement;
    this.mirrorText = this.root.querySelector('[data-mirror-text]') as HTMLElement;
    this.mirrorBtn = this.root.querySelector('[data-mirror-toggle]') as HTMLButtonElement;
    this.mirrorBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.mirrorToggle?.();
    });
    this.duelEl = this.root.querySelector('.hud-duel') as HTMLElement;
    this.duelFill = this.root.querySelector('[data-duel-fill]') as HTMLElement;
    this.doorEl = this.root.querySelector('[data-door]') as HTMLElement;
    this.doorText = this.root.querySelector('[data-door-text]') as HTMLElement;
    this.quoteEl = this.root.querySelector('[data-quote]') as HTMLElement;
    this.dialogEl = this.root.querySelector('[data-dialog]') as HTMLElement;
    this.tutorialEl = this.root.querySelector('[data-tutorial]') as HTMLElement;
    this.chapterIntroEl = this.root.querySelector('[data-chapter-intro]') as HTMLElement;
    this.chapterIntroKicker = this.root.querySelector('[data-chapter-kicker]') as HTMLElement;
    this.chapterIntroTitle = this.root.querySelector('[data-chapter-title]') as HTMLElement;
    this.chapterIntroSub = this.root.querySelector('[data-chapter-sub]') as HTMLElement;
    this.deathEl = this.root.querySelector('[data-death]') as HTMLElement;
    this.deathMsg = this.root.querySelector('[data-deathmsg]') as HTMLElement;
    this.toastEl = this.root.querySelector('[data-toast]') as HTMLElement;
    this.fpsEl = this.root.querySelector('[data-fps]') as HTMLElement;
    this.pauseEl = this.root.querySelector('[data-pause]') as HTMLElement;
    this.endEl = this.root.querySelector('[data-end]') as HTMLElement;
    this.wheelEl = this.root.querySelector('[data-wheel]') as HTMLElement;
    this.wheelCurrent = this.root.querySelector('[data-wheel-current]') as HTMLElement;
    this.speciesEl = this.root.querySelector('[data-species]') as HTMLElement;
    this.speciesImg = this.root.querySelector('[data-species-img]') as HTMLImageElement;
    this.speciesName = this.root.querySelector('[data-species-name]') as HTMLElement;
    this.speciesTag = this.root.querySelector('[data-species-tag]') as HTMLElement;
    this.endEl.style.display = 'none';
    this.root.querySelector('[data-arm-btn]')?.addEventListener('click', () => this.armCycle?.());

    this.buildTutorial();
    this.resize();
    window.addEventListener('resize', this.resize);
    document.addEventListener('fullscreenchange', this.onFullscreenChange);
    this.renderPause();
    this.pauseEl.addEventListener('click', (e) => {
      if (e.target === this.pauseEl) this.pauseCbs?.onResume();
    });
  }

  resize = (): void => {
    const rect = this.container.getBoundingClientRect();
    this.width = Math.max(1, rect.width);
    this.height = Math.max(1, rect.height);
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
  };

  private buildTutorial(): void {
    const b = this.settings.bindings;
    const layout = this.settings.layout;
    const moveKeys = movementKeyLabel(b, layout);
    const items: [string, string][] = [
      [moveKeys, 'BOUGER'],
      ['SOURIS', 'VISER'],
      [keyLabel(b.jump, layout), 'SAUT ×2 · MUR'],
      [keyLabel(b.dash, layout), 'DASH (INVINCIBLE)'],
      [keyLabel(b.slide, layout), 'GLISSADE'],
      [keyLabel(b.slam, layout), 'SLAM'],
      [keyLabel(b.arm, layout), 'POING / PARRY'],
      [keyLabel(b.whiplash, layout), 'WHIPLASH'],
      ['B', 'BRAS / POING'],
      ['7-9', 'BRAS DIRECT'],
      ['X', 'BRAS SUIVANT'],
      ['1-5', 'ARMES'],
      ['6', 'LANCE-CUIVRE'],
      ['0', 'ARC — CANON À ÉCLAIRS'],
      ['MOLETTE', 'CHANGER D’ARME'],
      ['1-5 / 6 / 0 / B ×2', 'MODE SUIVANT'],
      [keyLabel(b.variant, layout), 'MODE SUIVANT'],
      [keyLabel(b.wheel, layout) + ' MAINT.', 'ROUE'],
      ['CLIC D.', 'ALT'],
    ];
    this.tutorialEl.innerHTML = items
      .map(([key, label]) => `<span class="tut"><kbd>${key}</kbd>${label}</span>`)
      .join('');
  }

  showTutorial(seconds = 11): void {
    this.tutorialTimer = seconds;
    this.tutorialEl.classList.add('show');
  }

  hideTutorial(): void {
    this.tutorialTimer = 0;
    this.tutorialEl.classList.remove('show');
  }

  // v1.42 : carton d'entrée de chapitre — « CHAPITRE 5 · LE PANTHÉON · PRIDE / THE PANTHEON ».
  showChapterIntro(kicker: string, title: string, sub: string, seconds = 2.6): void {
    this.chapterIntroKicker.textContent = kicker;
    this.chapterIntroTitle.textContent = title;
    this.chapterIntroSub.textContent = sub;
    this.chapterIntroEl.classList.remove('show');
    // Relance l'animation CSS proprement (reflow forcé).
    void this.chapterIntroEl.offsetWidth;
    this.chapterIntroEl.classList.add('show');
    this.chapterIntroTimer = seconds;
  }

  hideChapterIntro(): void {
    this.chapterIntroTimer = 0;
    this.chapterIntroEl.classList.remove('show');
  }

  quote(lines: string[], duration = 4): void {
    this.quoteEl.innerHTML = lines.map((l, i) => `<p class="${i === 2 ? 'dim' : ''}">${l}</p>`).join('');
    this.quoteEl.classList.add('show');
    this.quoteTimer = duration;
  }

  dialogue(text: string, sub = '', duration = 4.5): void {
    this.dialogEl.innerHTML = `${text}${sub ? `<small>${sub}</small>` : ''}`;
    this.dialogEl.classList.add('show');
    this.dialogTimer = duration;
  }

  // Fiche d'espèce : sprite pixel-art 128×192 + nom + accroche. Les fiches
  // s'enchaînent (2,6 s chacune, 0,9 s de pause) pour ne pas se chevaucher.
  speciesCard(img: string, name: string, tag: string): void {
    if (this.speciesQueue.length >= 30) return;
    this.speciesQueue.push({ img, name, tag });
    if (this.speciesTimer <= 0 && !this.speciesEl.classList.contains('show')) this.showNextSpecies();
  }

  private showNextSpecies(): void {
    const next = this.speciesQueue.shift();
    if (!next) return;
    this.speciesImg.src = next.img;
    this.speciesName.textContent = next.name;
    this.speciesTag.textContent = next.tag;
    this.speciesEl.classList.remove('swap');
    void this.speciesEl.offsetWidth;
    this.speciesEl.classList.add('show', 'swap');
    this.speciesTimer = 2.6;
  }

  toast(text: string, duration = 1.8): void {
    this.toastEl.textContent = text;
    this.toastEl.style.color = '#d8d2c8';
    this.toastTimer = duration;
    this.toastPriority = 0;
  }

  /** Annonce prioritaire (carnet de chasse) : les popups de style ne l'écrasent pas avant sa fin. */
  toastPriorityAnnounce(text: string, duration = 1.8): void {
    this.toast(text, duration);
    this.toastPriority = duration;
  }

  stylePopup(text: string, points: number): void {
    if (this.toastPriority > 0) return;
    this.toastEl.textContent = `${text} +${Math.round(points)}`;
    this.toastEl.style.color = '#ff5a4a';
    this.toastTimer = 1.5;
  }

  parryFlash(): void {
    this.flashScreen = 1;
  }

  private flashScreen = 0;

  hitmarker(crit: boolean): void {
    this.hitTimer = 0.1;
    this.crosshair.classList.add('hit');
    if (crit) this.crosshair.style.transform = 'translate(-50%, -50%) scale(1.35)';
  }

  damageNumber(pos: THREE.Vector3, amount: number, crit: boolean): void {
    const d: DamageNumber = {
      pos: pos.clone(),
      life: 0.75,
      maxLife: 0.75,
      text: Math.max(1, Math.round(amount)).toString(),
      crit,
    };
    if (this.numbers.length < 64) this.numbers.push(d);
    else {
      this.numbers[this.numbersCursor] = d;
      this.numbersCursor = (this.numbersCursor + 1) % 64;
    }
  }

  showWheel(show: boolean, family: number, label = ''): void {
    this.wheelEl.classList.toggle('show', show);
    if (!show) return;
    this.wheelEl.querySelectorAll<HTMLElement>('[data-wheel-item]').forEach((el) => {
      el.classList.toggle('active', Number(el.dataset.wheelItem) === family);
    });
    if (label && this.wheelCurrent.textContent !== label) this.wheelCurrent.textContent = label;
  }

  setObjective(text: string): void {
    if (this.lastState.objective === text) return;
    this.lastState.objective = text;
    this.objectiveEl.innerHTML = text;
  }

  setPaused(open: boolean): void {
    this.pauseOpen = open;
    this.pauseEl.classList.toggle('hidden', !open);
    if (!open) this.listeningAction = null;
    if (open) this.renderPause();
  }

  openPauseTab(tab: 'main' | 'settings' | 'controls' | 'stats'): void {
    this.activeTab = tab;
    this.setPaused(true);
    this.renderPause();
  }

  setSettings(settings: Settings): void {
    this.settings = settings;
    this.buildTutorial();
  }

  isPaused(): boolean {
    return this.pauseOpen;
  }

  setPauseCallbacks(cbs: PauseCallbacks): void {
    this.pauseCbs = cbs;
  }

  /** Mode MIROIR : le bouton du HUD masque ou affiche le fantôme. */
  mirrorToggle: (() => void) | null = null;
  /** DUEL : le bouton de la pause active ou désactive le duel contre le fantôme. */
  duelToggle: (() => void) | null = null;

  /** Résumé des bonus actifs du sanctuaire (affiché dans la pause). */
  setSanctuarySummary(text: string): void {
    this.sanctuarySummary = text.trim() || 'AUCUN BONUS ACTIF';
    if (this.pauseOpen && this.activeTab === 'main') this.renderPause();
  }

  updateStats(stats: { time: number; kills: number; secrets: number; deaths: number; points: number; rank: string }): void {
    this.runStats = stats;
    if (this.pauseOpen && this.activeTab === 'stats') this.renderPause();
  }

  private readonly onFullscreenChange = (): void => {
    if (this.pauseOpen) this.renderPause();
  };

  setCareer(career: { done: number; total: number; top: number; best: number; secrets: number; secretTotal: number }): void {
    this.career = career;
    if (this.pauseOpen && this.activeTab === 'stats') this.renderPause();
  }

  private renderPause(): void {
    if (!this.pauseCbs) return;
    const s = this.settings;
    const tab = this.activeTab;
    // Le rendu reconstruit le DOM : on retient l'action qui avait le focus pour le lui rendre.
    const focusAct = this.pauseEl.contains(document.activeElement) ? ((document.activeElement as HTMLElement).dataset.act ?? null) : null;
    let body = '';
    if (tab === 'main') {
      body = `
        <div class="menu-actions" style="flex-direction:column;align-items:stretch;max-width:340px">
          <button class="btn btn-primary" data-act="resume">REPRENDRE</button>
          ${this.trainingOn && this.trainingExit ? `<button class="btn" data-act="training-exit">QUITTER L’ENTRAÎNEMENT — MENU</button>` : ''}
          <button class="btn" data-act="fullscreen">${document.fullscreenElement ? 'QUITTER LE PLEIN ÉCRAN' : 'PLEIN ÉCRAN'}</button>
          <button class="btn" data-act="tab" data-tab="settings">RÉGLAGES</button>
          <button class="btn" data-act="tab" data-tab="controls">COMMANDES</button>
          <button class="btn" data-act="tab" data-tab="stats">STATISTIQUES (TAB)</button>
          ${this.lastState.mirror ? `<button class="btn" data-act="mirror-toggle">${this.lastState.mirror.hidden ? 'AFFICHER LE FANTÔME MIROIR' : 'MASQUER LE FANTÔME MIROIR'}</button>
          <button class="btn${this.lastState.mirror.duel ? ' btn-duel-on' : ''}" data-act="duel-toggle" aria-pressed="${this.lastState.mirror.duel ? 'true' : 'false'}">${mirrorDuelOptionLabel(this.lastState.mirror.duel, this.lastState.mirror.category)}</button>` : ''}
          ${this.trainingOn || !this.pauseRestart ? '' : '<button class="btn" data-act="restart">RECOMMENCER LE NIVEAU</button>'}
          ${this.trainingOn || !this.pauseRun ? '' : '<button class="btn" data-act="restart-run">RECOMMENCER LE RUN</button>'}
          <button class="btn" data-act="reset">RÉINITIALISER LA SAUVEGARDE</button>
          <button class="btn" data-act="quit">QUITTER VERS LE SITE</button>
        </div>
        <div class="arm-pick pause-arms">
          <span class="arm-pick-label">BRAS</span>
          ${ARMN_NAMES.map(
            (n, i) =>
              `<button class="arm-chip${this.armIndex === i ? ' active' : ''}" data-arm-pick="${i}">${i + 1} · ${n}</button>`,
          ).join('')}
        </div>
        <p class="menu-note pause-sanctuary"><b>SANCTUAIRE</b> — ${this.sanctuarySummary}</p>
        <p class="menu-note">ÉCHAP ou REPRENDRE pour verrouiller la souris. La pause est automatique si le pointeur est relâché.<br>
        Choisis ton bras ici ou avec 7 / 8 / 9 en jeu (X = bras suivant). Le jeu sauvegarde tes réglages et tes records de niveau (note + temps), jamais une partie en cours. Le bouton de réinitialisation efface les deux.<br>
        Mode MIROIR : le fantôme de ton meilleur temps (même catégorie de records : normal, NG+ ou mutateurs) se rejoue en translucide avec ton avance ou ton retard. Le DUEL en fait un rival visible, avec une barre ±3 s et l’écart affiché à chaque porte franchie.</p>
      `;
    } else if (tab === 'settings') {
      const row = (label: string, id: string, value: number, min: number, max: number, step: number, suffix: string): string => `
        <div class="menu-row">
          <label for="${id}">${label}</label>
          <input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${value}" data-set="${id}">
          <span class="val" data-val="${id}">${value}${suffix}</span>
        </div>`;
      const sliders = SETTINGS_SLIDERS.map((def) =>
        row(def.label, def.id, sliderValue(s, def), def.min, def.max, def.step, def.suffix),
      ).join('\n        ');
      body = `
        ${sliders}
        <div class="menu-row">
          <label for="quality">${SETTING_LABELS.quality}</label>
          <select id="quality" data-set="quality">
            ${QUALITY_OPTIONS.map(
              (option) =>
                `<option value="${option.value}" ${s.quality === option.value ? 'selected' : ''}>${option.label}</option>`,
            ).join('\n            ')}
          </select>
        </div>
        <p class="menu-note">QUALITÉ — BAS : rendu allégé sans bloom ni ombres (mobile et machines modestes) · MOYEN : matériaux PBR, bloom et lumières dynamiques · HAUT : ombres portées, MSAA et reflets renforcés. Détectée automatiquement sur mobile ; mémorisée sur cet appareil.</p>
        <div class="menu-row">
          <label for="layout">${SETTING_LABELS.layout}</label>
          <select id="layout" data-set="layout">
            ${LAYOUT_OPTIONS.map(
              (option) =>
                `<option value="${option.value}" ${s.layout === option.value ? 'selected' : ''}>${option.label}</option>`,
            ).join('\n            ')}
          </select>
        </div>
        <div class="menu-row">
          <label for="invertY">${SETTING_LABELS.invertY}</label>
          <input id="invertY" type="checkbox" data-set="invertY" ${s.invertY ? 'checked' : ''} style="width:18px;height:18px;accent-color:#c81018">
          <span class="val"></span>
        </div>
        <div class="menu-row">
          <label for="showFps">${SETTING_LABELS.showFps}</label>
          <input id="showFps" type="checkbox" data-set="showFps" ${s.showFps ? 'checked' : ''} style="width:18px;height:18px;accent-color:#c81018">
          <span class="val"></span>
        </div>
        <div class="menu-row">
          <label for="reducedMotion">${SETTING_LABELS.reducedMotion}</label>
          <input id="reducedMotion" type="checkbox" data-set="reducedMotion" ${s.reducedMotion ? 'checked' : ''} style="width:18px;height:18px;accent-color:#c81018">
          <span class="val"></span>
        </div>
        <p class="menu-note">WASD (QWERTY/QWERTZ) et ZQSD (AZERTY) sont à la même position physique. La disposition règle les libellés (dont Y et Z sur QWERTZ) et remet les quatre touches de déplacement.<br>
        Toutes les touches sont remappables dans COMMANDES. Qualité basse = résolution interne réduite pour les machines modestes.<br>
        Mouvements réduits coupe les secousses caméra et les animations d’interface (il s’active aussi tout seul si ton appareil demande moins de mouvements).</p>
      `;
    } else if (tab === 'controls') {
      const actions: ActionName[] = [
        'forward',
        'back',
        'left',
        'right',
        'jump',
        'dash',
        'slide',
        'slam',
        'arm',
        'whiplash',
        'variant',
        'wheel',
        'pause',
        'stats',
      ];
      body = `
        <div class="bind-grid">
          ${actions
            .map(
              (a) => `<div class="bind-row"><span>${actionLabel(a)}</span><button class="bind-key${this.listeningAction === a ? ' listening' : ''}" data-bind="${a}">${
                this.listeningAction === a ? 'APPUIE…' : keyLabel(s.bindings[a], s.layout)
              }</button></div>`,
            )
            .join('')}
        </div>
        <p class="menu-note">SOURIS = viser · CLIC GAUCHE = tir / coup de poing · CLIC DROIT = tir alternatif · MOLETTE = changer d’arme.<br>
        Rappuie sur 1-5, 6 (LANCE-CUIVRE), 0 (ARC) ou B (bras) = mode suivant de l’arme tenue · R = mode suivant · 7-9 = bras direct · X = bras suivant · F = frapper ou parry · E = whiplash.<br>
        Le ground slam est aussi disponible avec CTRL en l’air. Espace : saut puis double saut. Échap : pause · H : masquer ou afficher le fantôme du mode MIROIR.</p>
      `;
    } else {
      const st = this.runStats;
      const c = this.career;
      body = `
        <table class="stats-table">
          <tr><td>TEMPS ÉCOULÉ</td><td>${fmtTime(st.time)}</td></tr>
          <tr><td>ENNEMIS TUÉS</td><td>${st.kills}</td></tr>
          <tr><td>SECRETS</td><td>${st.secrets}</td></tr>
          <tr><td>MORTS</td><td>${st.deaths}</td></tr>
          <tr><td>POINTS</td><td>${st.points}</td></tr>
          <tr><td>RANG MAX</td><td>${st.rank || '—'}</td></tr>
        </table>
        ${c ? `<p class="menu-sub" style="margin:18px 0 8px">CARRIÈRE</p>
        <table class="stats-table">
          <tr><td>NIVEAUX TERMINÉS</td><td>${c.done} / ${c.total}</td></tr>
          <tr><td>NOTES S OU P</td><td>${c.top}</td></tr>
          <tr><td>RANGS P (PARFAITS)</td><td>${c.best}</td></tr>
          <tr><td>SECRETS (CRÂNES D’OR)</td><td>${c.secrets} / ${c.secretTotal}</td></tr>
        </table>` : ''}
        <p class="menu-note">Le rang ne change pas tes dégâts. Il change le HUD, la musique et ta note finale. Les records (note, temps, ★ crâne d’or) sont sauvegardés sur cet appareil et visibles dans le menu des niveaux.</p>
      `;
    }

    this.pauseEl.innerHTML = `
      <div class="menu">
        <h2>PAUSE</h2>
        <p class="menu-sub">BLOOD IS FUEL — ${this.levelLabel}</p>
        <div class="menu-tabs">
          <button class="menu-tab ${tab === 'main' ? 'active' : ''}" data-act="tab" data-tab="main">PRINCIPAL</button>
          <button class="menu-tab ${tab === 'settings' ? 'active' : ''}" data-act="tab" data-tab="settings">RÉGLAGES</button>
          <button class="menu-tab ${tab === 'controls' ? 'active' : ''}" data-act="tab" data-tab="controls">COMMANDES</button>
          <button class="menu-tab ${tab === 'stats' ? 'active' : ''}" data-act="tab" data-tab="stats">STATS</button>
        </div>
        <div class="menu-panel active">${body}</div>
      </div>
    `;
    if (focusAct) this.pauseEl.querySelector<HTMLElement>(`[data-act="${focusAct}"]`)?.focus();

    this.pauseEl.querySelectorAll<HTMLElement>('[data-act]').forEach((el) => {
      el.addEventListener('click', () => {
        const act = el.dataset.act;
        if (act === 'resume') {
          this.pauseCbs?.onResume();
        } else if (act === 'training-exit') {
          this.trainingExit?.();
        } else if (act === 'fullscreen') {
          this.pauseCbs?.onFullscreen?.();
        } else if (act === 'mirror-toggle') {
          this.mirrorToggle?.();
          this.renderPause();
        } else if (act === 'duel-toggle') {
          this.duelToggle?.();
          this.renderPause();
        } else if (act === 'tab') {
          this.activeTab = el.dataset.tab ?? 'main';
          this.renderPause();
        } else if (act === 'quit') {
          this.pauseCbs?.onQuit();
        } else if (act === 'restart') {
          this.pauseCbs?.onRestart();
        } else if (act === 'restart-run') {
          this.pauseCbs?.onRestartRun?.();
        } else if (act === 'reset') {
          const fresh = resetSettings();
          resetProgress();
          this.pauseCbs?.onResetSave?.();
          this.settings = fresh;
          this.pauseCbs?.onSettings(fresh);
          this.renderPause();
          this.toast('RÉGLAGES, RECORDS ET SANCTUAIRE EFFACÉS');
        }
      });
    });

    this.pauseEl.querySelectorAll<HTMLElement>('[data-arm-pick]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.armPick ?? 0);
        this.armIndex = idx;
        delete this.lastState.armName;
        this.armPick?.(idx);
        this.renderPause();
      });
    });

    this.pauseEl.querySelectorAll<HTMLInputElement>('[data-set]').forEach((el) => {
      const key = el.dataset.set;
      const handler = (): void => {
        const next: Settings = { ...this.settings, bindings: { ...this.settings.bindings } };
        if (key === 'sensitivity') next.sensitivity = Number(el.value);
        else if (key === 'volume') next.volume = Number(el.value) / 100;
        else if (key === 'musicVolume') next.musicVolume = Number(el.value) / 100;
        else if (key === 'shake') next.shake = Number(el.value);
        else if (key === 'fov') next.fov = Number(el.value);
        else if (key === 'quality') next.quality = el.value === 'low' ? 'low' : el.value === 'high' ? 'high' : 'medium';
        else if (key === 'layout') {
          next.layout = parseLayout(el.value);
          Object.assign(next.bindings, MOVEMENT_PRESET);
          this.buildTutorial();
        } else if (key === 'invertY') next.invertY = el.checked;
        else if (key === 'showFps') next.showFps = el.checked;
        else if (key === 'reducedMotion') next.reducedMotion = el.checked;
        this.settings = next;
        const valEl = this.pauseEl.querySelector(`[data-val="${key}"]`);
        if (valEl) {
          const suffix = key === 'fov' ? '°' : key === 'sensitivity' ? '×' : '%';
          valEl.textContent = key === 'volume' || key === 'musicVolume' ? `${el.value}%` : `${el.value}${suffix}`;
        }
        this.pauseCbs?.onSettings(next);
      };
      el.addEventListener('input', handler);
      el.addEventListener('change', handler);
    });

    this.pauseEl.querySelectorAll<HTMLElement>('[data-bind]').forEach((el) => {
      el.addEventListener('click', () => {
        this.listeningAction = (el.dataset.bind as ActionName) ?? null;
        this.renderPause();
        this.listenForKey();
      });
    });
  }

  private listenForKey(): void {
    if (this.keyHandler) window.removeEventListener('keydown', this.keyHandler, true);
    this.keyHandler = (e: KeyboardEvent): void => {
      e.preventDefault();
      e.stopPropagation();
      if (e.code === 'Escape') {
        this.listeningAction = null;
        this.renderPause();
        return;
      }
      const action = this.listeningAction;
      if (!action) return;
      const next: Settings = {
        ...this.settings,
        layout: resolveRemapLayout(this.settings.layout, e.code, e.key),
        bindings: { ...this.settings.bindings, [action]: e.code },
      };
      this.settings = next;
      this.listeningAction = null;
      this.pauseCbs?.onSettings(next);
      this.buildTutorial();
      this.renderPause();
    };
    window.addEventListener('keydown', this.keyHandler, true);
  }

  showEnd(data: EndData): void {
    this.pauseEl.classList.add('hidden');
    this.root.classList.add('ended');
    this.endEl.style.display = 'flex';
    this.endEl.classList.toggle('final', Boolean(data.final));
    this.endEl.classList.toggle('gold', Boolean(data.gold));
    this.endEl.classList.toggle('ngplus', Boolean(data.ngPlus));
    this.endEl.classList.toggle('rush', Boolean(data.rush || data.daily || data.survival));
    this.endEl.classList.toggle('daily', Boolean(data.daily));
    this.endEl.classList.toggle('trial', Boolean(data.trial));
    this.endEl.classList.toggle('survival', Boolean(data.survival));
    this.endEl.classList.toggle('secret', Boolean(data.secret));
    this.endEl.classList.toggle('rift', Boolean(data.rift));
    this.endEl.classList.toggle('arena', Boolean(data.arena));
    const kicker = `${data.ngPlus ? 'NOUVEAU JEU + · ' : ''}${data.kicker ?? `NIVEAU TERMINÉ — ${this.levelLabel}`}`;
    const title = data.title ?? (data.perfect ? 'PARFAIT. L’ENFER TE REMERCIE.' : 'LA MINE EST À TOI.');
    const buttons: string[] = [];
    if (data.next) buttons.push('<button class="btn btn-primary" data-end-act="next">NIVEAU SUIVANT →</button>');
    if (data.replay !== false) {
      buttons.push(`<button class="btn${data.next ? '' : ' btn-primary'}" data-end-act="replay">${data.replayLabel ?? 'REJOUER'}</button>`);
    }
    if (data.menu) buttons.push('<button class="btn btn-ghost" data-end-act="menu">MENU DES NIVEAUX</button>');
    if (data.lore) buttons.push('<button class="btn btn-ghost" data-end-act="lore">VOIR LE LORE</button>');
    const shardsStat = data.shards
      ? `<div class="end-stat end-stat-shards"><span>ÉCLATS GAGNÉS</span><b>+${data.shards.gained}</b><em>TOTAL : ${data.shards.total}</em></div>`
      : '';
    this.endEl.innerHTML = `
      <div class="end-inner">
        <p class="end-kicker">${kicker}</p>
        ${data.gold ? '<div class="end-gold"><span>★</span> CHASSEUR D’OR — TOUS LES CRÂNES D’OR SONT RÉUNIS <span>★</span></div>' : ''}
        <h2 class="end-title">${title}</h2>
        ${data.unlock ? `<div class="end-unlock"><span>◆</span> ${data.unlock} <span>◆</span></div>` : ''}
        ${
          data.share
            ? `<div class="rift-share${data.share.kind === 'arena' ? ' arena-share' : ''}"><span>${data.share.kind === 'arena' ? 'CODE D’ARÈNE À PARTAGER' : 'CODE COURT À PARTAGER'}</span><b>#${data.share.code}</b><em>${data.share.detail ?? `GRAINE ${data.share.seed}${data.share.tierLabel ? ` · ${data.share.tierLabel}` : ''} — REJOINS LA MÊME FAILLE DEPUIS LE MENU`}</em></div>`
            : ''
        }
        ${
          data.medals && data.medals.length > 0
            ? `<div class="rush-medals">${data.medals
                .map(
                  (m) =>
                    `<span class="rush-medal ${m.cls} ${m.earned ? 'earned' : 'locked'}${m.fresh ? ' fresh' : ''}" title="${m.earned ? 'Médaille gagnée' : `Palier ${m.tier} à atteindre`}">${m.name}${m.earned ? '' : ` · PALIER ${m.tier}`}</span>`,
                )
                .join('')}</div>`
            : ''
        }
        <div class="end-grade">
          <div class="end-letter" style="color:${data.grade === 'P' ? '#ffd24a' : data.secret ? '#d8a8ff' : data.survival ? '#b8ff6a' : data.rift ? '#5ef0c8' : data.arena ? '#ff8ac0' : data.trial ? '#7ae8ff' : data.rush || data.daily ? '#ffb060' : '#fff'}">${data.grade}</div>
          <div class="end-calc">
            ${data.breakdown.map((b) => `${b}<br>`).join('')}
            ${data.perfect ? 'S + S + S + ZÉRO MORT = <b style="color:#ffd24a">P</b>' : (data.calcNote ?? 'MOYENNE DES NOTES → RANG FINAL')}
          </div>
        </div>
        ${
          data.chrono
            ? `<div class="end-chrono${data.chrono.record ? ' record' : ''}"><span>⏱ ${data.chrono.label}</span><b>${fmtTime(data.chrono.best)}</b>${data.chrono.record ? '<em>NOUVEAU RECORD DE TEMPS</em>' : ''}</div>`
            : ''
        }
        <div class="end-grid">
          ${
            data.stats
              ? `${data.stats.map((s) => `<div class="end-stat"><span>${s.label}</span><b>${s.value}</b></div>`).join('')}${shardsStat}`
              : `<div class="end-stat"><span>TEMPS</span><b>${fmtTime(data.time)}</b></div>
          <div class="end-stat"><span>KILLS</span><b>${data.kills}<em> / ${data.killsTotal}</em></b></div>
          <div class="end-stat"><span>STYLE MAX</span><b>${data.maxRank}</b></div>
          ${data.secretsTotal > 0 ? `<div class="end-stat"><span>SECRETS</span><b>${data.secrets}<em>/ ${data.secretsTotal}</em></b></div>` : ''}
          <div class="end-stat"><span>MORTS</span><b>${data.deaths}</b></div>
          <div class="end-stat"><span>POINTS</span><b>${data.points}</b></div>
          ${data.mut ? `<div class="end-stat end-stat-mut"><span>MULTIPLICATEUR</span><b>×${fmtMul(data.mut.mult)}</b><em>MUTATEURS : ${data.mut.names}</em></div>` : ''}${shardsStat}`
          }
        </div>
        <div class="menu-actions">${buttons.join('')}</div>
        <p class="menu-note">${data.note ?? 'Le rang récompense la vitesse et l’enchaînement : recommence pour viser le P.'}</p>
      </div>
    `;
    this.endEl.querySelector('[data-end-act="replay"]')?.addEventListener('click', () => this.endReplay?.());
    this.endEl.querySelector('[data-end-act="next"]')?.addEventListener('click', () => this.endNext?.());
    this.endEl.querySelector('[data-end-act="menu"]')?.addEventListener('click', () => this.endMenu?.());
    this.endEl.querySelector('[data-end-act="lore"]')?.addEventListener('click', () => this.endLore?.());
  }

  hideEnd(): void {
    this.root.classList.remove('ended', 'frenzy');
    this.frenzyShown = false;
    this.bossSpecialT = 0;
    this.bossBar.classList.remove('special');
    this.endEl.classList.remove('final', 'gold', 'ngplus', 'rush', 'daily', 'trial', 'survival', 'secret', 'rift', 'arena');
    this.endEl.style.display = 'none';
    this.endEl.innerHTML = '';
  }

  endReplay: (() => void) | null = null;
  endNext: (() => void) | null = null;
  endMenu: (() => void) | null = null;
  endLore: (() => void) | null = null;
  armCycle: (() => void) | null = null;
  armPick: ((index: number) => void) | null = null;
  /** Salle d'entraînement : bouton « quitter l'entraînement » dans la pause. */
  trainingExit: (() => void) | null = null;
  private trainingOn = false;
  private pauseRestart = true;
  /** Pause d'un run (Rush, défi du jour, Survie, boss secret, FAILLE) : bouton « RECOMMENCER LE RUN ». */
  private pauseRun = false;

  /** Modes sans niveau à recommencer (Boss Rush, Survie, boss secret, FAILLE) : masque « RECOMMENCER LE NIVEAU »
   *  et affiche à la place « RECOMMENCER LE RUN », qui relance le run en cours. */
  setPauseRestart(on: boolean, asRun = false): void {
    this.pauseRestart = on;
    this.pauseRun = asRun;
  }

  /** Mode entraînement : masque score et rang, affiche le bandeau dédié et le bouton de sortie. */
  setTraining(on: boolean): void {
    this.trainingOn = on;
    this.root.classList.toggle('training', on);
  }

  private armIndex = 0;
  private levelLabel = 'PRELUDE / THE MOUTH OF HELL';

  setLevelLabel(label: string): void {
    this.levelLabel = label;
  }

  setCinematic(active: boolean): void {
    this.root.classList.toggle('cinematic', active);
  }

  // Motif spécial du boss : la barre de vie s'illumine brièvement.
  pulseBossBar(): void {
    this.bossSpecialT = 0.9;
    this.bossBar.classList.add('special');
  }

  showDeath(message: string, sub = 'RESPAWN AU DERNIER CHECKPOINT'): void {
    this.deathMsg.textContent = message;
    const subEl = this.deathEl.querySelector<HTMLElement>('p');
    if (subEl) subEl.textContent = sub;
    this.deathEl.classList.add('show');
  }

  hideDeath(): void {
    this.deathEl.classList.remove('show');
  }

  setFps(text: string, visible: boolean): void {
    this.fpsEl.textContent = text;
    this.fpsEl.classList.toggle('show', visible);
  }

  update(state: HudState, dt: number): void {
    this.armIndex = state.armIndex;
    // Mode MIROIR / DUEL : indicateur d'avance/retard, barre du rival et bouton pour masquer le fantôme.
    // Mis à jour aussi en pause pour que le bouton de pause reste synchrone (touche H, clic, duel).
    const mirror = state.mirror;
    this.lastState.mirror = mirror;
    this.mirrorEl.classList.toggle('show', Boolean(mirror));
    this.mirrorEl.classList.toggle('duel', Boolean(mirror?.duel));
    this.root.classList.toggle('mirror-on', Boolean(mirror));
    this.root.classList.toggle('duel-on', Boolean(mirror?.duel));
    if (mirror) {
      const line = mirrorHudText(mirror.delta, { hidden: mirror.hidden, offPath: mirror.offPath, duel: mirror.duel });
      if (this.mirrorEl.dataset.cls !== line.cls) {
        this.mirrorEl.dataset.cls = line.cls;
        this.mirrorEl.classList.remove('ahead', 'behind', 'even', 'hidden', 'off');
        this.mirrorEl.classList.add(line.cls);
      }
      const deltaTxt = mirror.delta.toFixed(2);
      if (this.mirrorEl.dataset.delta !== deltaTxt) this.mirrorEl.dataset.delta = deltaTxt;
      const hiddenTxt = mirror.hidden ? 'true' : 'false';
      if (this.mirrorEl.dataset.hidden !== hiddenTxt) this.mirrorEl.dataset.hidden = hiddenTxt;
      const modeTxt = mirror.duel ? 'duel' : 'mirror';
      if (this.mirrorEl.dataset.mode !== modeTxt) this.mirrorEl.dataset.mode = modeTxt;
      if (this.mirrorText.textContent !== line.text) this.mirrorText.textContent = line.text;
      this.mirrorText.style.color = line.color;
      const label = mirror.hidden ? MIRROR_HUD.showLabel : MIRROR_HUD.hideLabel;
      if (this.mirrorBtn.textContent !== label) this.mirrorBtn.textContent = label;
      this.mirrorBtn.setAttribute('aria-pressed', mirror.hidden ? 'true' : 'false');
      // Barre du DUEL : écart relatif au rival, ±3 s de pleine échelle ; demi-barre à gauche (retard) ou à droite (avance).
      // Le masquage H ne retire que le rival : la barre reste affichée.
      if (mirror.duel) {
        const info = mirrorDeltaInfo(mirror.delta);
        const barCls: 'ahead' | 'behind' | 'even' | 'off' = mirror.offPath ? 'off' : info.cls;
        const ratio = Math.max(-1, Math.min(1, mirror.delta / MIRROR_DUEL.scaleSeconds));
        const half = mirror.offPath ? 0 : Math.abs(ratio) * 50;
        const left = ratio >= 0 ? 50 : 50 - half;
        const leftTxt = `${left.toFixed(2)}%`;
        const widthTxt = `${half.toFixed(2)}%`;
        if (this.duelFill.style.left !== leftTxt) this.duelFill.style.left = leftTxt;
        if (this.duelFill.style.width !== widthTxt) this.duelFill.style.width = widthTxt;
        this.duelFill.style.background = MIRROR_STATE_COLORS[barCls];
        if (this.duelEl.dataset.cls !== barCls) {
          this.duelEl.dataset.cls = barCls;
          this.duelEl.classList.remove('ahead', 'behind', 'even', 'off');
          this.duelEl.classList.add(barCls);
        }
        if (this.duelEl.dataset.cat !== mirror.category) this.duelEl.dataset.cat = mirror.category;
        const barLabel = mirrorDuelBarLabel(mirror.delta, mirror.hidden, mirror.offPath);
        if (this.duelEl.getAttribute('aria-label') !== barLabel) this.duelEl.setAttribute('aria-label', barLabel);
      }
    }
    // Écart aux portes : bandeau affiché quelques secondes au franchissement.
    const gap = state.doorGap;
    this.lastState.doorGap = gap;
    this.doorEl.classList.toggle('show', Boolean(gap));
    this.root.classList.toggle('door-on', Boolean(gap));
    if (gap) {
      const d = mirrorDoorText(gap.label, gap.delta, gap.duel);
      if (this.doorEl.dataset.cls !== d.cls) {
        this.doorEl.dataset.cls = d.cls;
        this.doorEl.classList.remove('ahead', 'behind', 'even');
        this.doorEl.classList.add(d.cls);
      }
      const gapTxt = gap.delta.toFixed(2);
      if (this.doorEl.dataset.delta !== gapTxt) this.doorEl.dataset.delta = gapTxt;
      if (this.doorEl.dataset.label !== gap.label) this.doorEl.dataset.label = gap.label;
      const duelTxt = gap.duel ? 'true' : 'false';
      if (this.doorEl.dataset.duel !== duelTxt) this.doorEl.dataset.duel = duelTxt;
      if (this.doorText.textContent !== d.text) this.doorText.textContent = d.text;
      this.doorText.style.color = d.color;
    }
    if (this.pauseOpen) {
      // Les menus restent interactifs : on ne rafraîchit que les chiffres flottants.
      this.drawNumbers(dt);
      return;
    }
    // Barres de vie.
    const health = Math.max(0, Math.round(state.health));
    if (this.lastState.health !== health) {
      this.lastState.health = health;
      const segs = Math.ceil((health / state.maxHealth) * 10);
      for (let i = 0; i < this.hpSegs.length; i++) {
        const on = i < segs;
        this.hpSegs[i]!.classList.toggle('on', on);
        this.hpSegs[i]!.classList.toggle('low', health <= 35);
      }
      this.hpNum.textContent = health.toString();
    }
    // Dashes.
    if (this.lastState.dashes !== state.dashes) {
      this.lastState.dashes = state.dashes;
      for (let i = 0; i < this.dashPips.length; i++) {
        const on = i < state.dashes;
        this.dashPips[i]!.classList.toggle('on', on);
        this.dashPips[i]!.classList.remove('charge');
      }
    }
    if (state.dashes < 3) {
      const pip = this.dashPips[state.dashes];
      if (pip) {
        pip.classList.add('charge');
        pip.classList.remove('on');
        pip.style.setProperty('--p', `${Math.round(state.dashCharge * 100)}%`);
      }
    }
    // Rang et jauge.
    if (this.lastState.rankName !== state.rankName) {
      this.lastState.rankName = state.rankName;
      this.rankEl.textContent = state.rankName;
      this.rankEl.classList.toggle('show', state.rankIndex >= 0);
      this.rankEl.style.color = RANK_COLORS[state.rankIndex] ?? '#d9d3c9';
      this.rankEl.style.textShadow = `3px 3px 0 rgba(0,0,0,.8), 0 0 18px ${RANK_COLORS[state.rankIndex] ?? '#000'}55`;
      this.rankEl.style.animationDuration = `${Math.max(0.18, 0.6 - state.rankIndex * 0.055)}s`;
      const shake = state.rankIndex * state.rankIndex * 0.05;
      this.rankEl.style.transform = `skewY(-2deg) translateX(${(Math.random() - 0.5) * shake}px)`;
      this.styleBar.style.background = RANK_COLORS[state.rankIndex] ?? '#d9d3c9';
    }
    if (Math.abs((this.lastState.styleRatio ?? -1) - state.styleRatio) > 0.005) {
      this.lastState.styleRatio = state.styleRatio;
      this.styleBar.style.width = `${Math.round(state.styleRatio * 100)}%`;
    }
    // Arme.
    if (this.lastState.weapon?.name !== state.weapon.name || this.lastState.weapon?.familyName !== state.weapon.familyName) {
      this.lastState.weapon = state.weapon;
      this.weaponName.textContent = state.weapon.name;
      this.weaponName.style.color = `#${state.weapon.color.toString(16).padStart(6, '0')}`;
      this.weaponFam.textContent = state.weapon.familyName;
      this.weaponDesc.textContent = state.weapon.desc;
    }
    const cdRatio = state.weapon.cooldown;
    this.weaponCd.style.width = `${Math.round((1 - cdRatio) * 100)}%`;
    this.weaponCd.style.background = state.weapon.rail < 1 && state.weapon.familyName === 'RAILCANNON' ? '#ffb020' : '#c81018';
    if (this.lastState.armName !== state.armName) {
      this.lastState.armName = state.armName;
      this.armEl.textContent = state.armName;
    }
    this.armEl.classList.toggle('active', state.weapon.familyName === 'BRAS');
    const ammoRatio = state.weapon.familyName === 'RAILCANNON' ? state.weapon.rail : state.weapon.ammo;
    const dots = state.weapon.ammoDots ?? (state.weapon.familyName === 'RAILCANNON' || state.weapon.familyName === 'BRAS' ? 1 : 5);
    const fullDots =
      state.weapon.ammoCount !== undefined ? Math.max(0, Math.min(dots, state.weapon.ammoCount)) : Math.ceil(ammoRatio * dots);
    let ammoHtml = '';
    for (let i = 0; i < dots; i++) ammoHtml += `<span class="ammo-dot ${i < fullDots ? 'full' : ''}"></span>`;
    if (this.ammoEl.innerHTML !== ammoHtml) this.ammoEl.innerHTML = ammoHtml;
    if (this.lastState.objective !== state.objective) this.setObjective(state.objective);
    // Chiffres du haut.
    const timeStr = fmtTime(state.time);
    const tl = this.root.querySelector('[data-time]');
    if (tl && tl.textContent !== timeStr) tl.textContent = timeStr;
    const killsEl = this.root.querySelector('[data-kills]');
    if (killsEl && killsEl.textContent !== String(state.kills)) killsEl.textContent = String(state.kills);
    const secEl = this.root.querySelector('[data-secrets]');
    const secTotal = state.secretsTotal ?? 0;
    if (secEl) secEl.textContent = `${state.secrets}/${secTotal}`;
    this.secretsWrap.style.display = secTotal > 0 ? '' : 'none';
    // Frénésie de sang : bannière et vignette rouge tant qu'elle dure.
    const frenzyOn = state.frenzy > 0;
    if (frenzyOn !== this.frenzyShown) {
      this.frenzyShown = frenzyOn;
      this.root.classList.toggle('frenzy', frenzyOn);
    }
    if (frenzyOn) this.frenzyBar.style.width = `${Math.min(100, (state.frenzy / Math.max(1, state.frenzyMax)) * 100)}%`;
    this.ngEl.classList.toggle('show', Boolean(state.ngPlus));
    if (state.ngLabel && this.ngEl.textContent !== state.ngLabel) this.ngEl.textContent = state.ngLabel;
    const rushText = state.rush ?? '';
    const rushOn = rushText.length > 0;
    this.rushEl.classList.toggle('show', rushOn);
    if (rushOn && this.rushEl.textContent !== rushText) this.rushEl.textContent = rushText;
    const mutText = state.mutLabel ?? '';
    const mutOn = mutText.length > 0;
    // Étiquette des mutateurs : décale la fiche d'espèce sur mobile pour éviter tout chevauchement.
    this.root.classList.toggle('has-mut', mutOn);
    this.mutEl.classList.toggle('show', mutOn);
    if (mutOn && this.mutEl.textContent !== mutText) this.mutEl.textContent = mutText;
    if (this.bossSpecialT > 0) {
      this.bossSpecialT -= dt;
      if (this.bossSpecialT <= 0) this.bossBar.classList.remove('special');
    }
    const deathEl = this.root.querySelector('[data-deaths]');
    if (deathEl && deathEl.textContent !== String(state.deaths)) deathEl.textContent = String(state.deaths);
    const ptEl = this.root.querySelector('[data-points]');
    if (ptEl) ptEl.textContent = Math.round(state.stylePoints).toString();
    // Boss.
    this.bossBar.classList.toggle('show', state.bossActive);
    this.root.classList.toggle('boss-active', state.bossActive);
    this.objectiveEl.style.display = state.bossActive ? 'none' : '';
    if (state.bossActive) {
      this.bossFill.style.width = `${Math.max(0, (state.bossHp / state.bossMax) * 100)}%`;
      if (this.bossName.textContent !== state.bossName) this.bossName.textContent = state.bossName;
      const phase = state.bossPhase === 3 ? 'PHASE 2 — DERNIER SOUFFLE' : `PHASE ${state.bossPhase}${state.bossPhase === 2 ? ' — ENRAGÉ' : ''}`;
      if (this.bossPhase.textContent !== phase) this.bossPhase.textContent = phase;
    }
    // Timers d’overlay.
    this.hitTimer = Math.max(0, this.hitTimer - dt);
    if (this.hitTimer <= 0) {
      this.crosshair.classList.remove('hit');
      this.crosshair.style.transform = 'translate(-50%, -50%)';
    }
    if (this.quoteTimer > 0) {
      this.quoteTimer -= dt;
      if (this.quoteTimer <= 0) this.quoteEl.classList.remove('show');
    }
    if (this.dialogTimer > 0) {
      this.dialogTimer -= dt;
      if (this.dialogTimer <= 0) this.dialogEl.classList.remove('show');
    }
    if (this.speciesTimer > 0) {
      this.speciesTimer -= dt;
      if (this.speciesTimer <= 0) {
        this.speciesEl.classList.remove('show');
        this.speciesTimer = -0.9;
      }
    } else if (this.speciesTimer < 0) {
      this.speciesTimer = Math.min(0, this.speciesTimer + dt);
      if (this.speciesTimer === 0) this.showNextSpecies();
    }
    if (this.toastPriority > 0) this.toastPriority = Math.max(0, this.toastPriority - dt);
    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0) this.toastEl.textContent = '';
    }
    if (this.tutorialTimer > 0) {
      this.tutorialTimer -= dt;
      if (this.tutorialTimer <= 0) this.tutorialEl.classList.remove('show');
    }
    if (this.chapterIntroTimer > 0) {
      this.chapterIntroTimer -= dt;
      if (this.chapterIntroTimer <= 0) this.chapterIntroEl.classList.remove('show');
    }
    this.flashScreen = Math.max(0, this.flashScreen - dt * 10);
    this.drawNumbers(dt);
  }

  private drawNumbers(dt: number): void {
    const ctx = this.ctx;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.width, this.height);
    if (this.numbers.length === 0) return;
    const w = this.width;
    const h = this.height;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = this.numbers.length - 1; i >= 0; i--) {
      const n = this.numbers[i]!;
      n.life -= dt;
      if (n.life <= 0) {
        this.numbers.splice(i, 1);
        continue;
      }
      const t = n.life / n.maxLife;
      const p = n.pos.clone().project(this.camera);
      if (p.z > 1 || p.z < -1) continue;
      const x = (p.x * 0.5 + 0.5) * w;
      const y = (-p.y * 0.5 + 0.5) * h - (1 - t) * 46;
      const alpha = Math.min(1, t * 1.6);
      const size = n.crit ? 20 : 14;
      ctx.font = `700 ${size}px "Courier New", monospace`;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = n.crit ? '#ffd24a' : '#f4efe6';
      ctx.fillText(n.text, x + 1, y + 1);
      ctx.fillStyle = n.crit ? '#ff6a20' : '#e8e2d8';
      ctx.fillText(n.text, x, y);
    }
    ctx.globalAlpha = 1;
  }

  getFlash(): number {
    return this.flashScreen;
  }

  dispose(): void {
    window.removeEventListener('resize', this.resize);
    document.removeEventListener('fullscreenchange', this.onFullscreenChange);
    if (this.keyHandler) window.removeEventListener('keydown', this.keyHandler, true);
    this.root.remove();
  }
}
