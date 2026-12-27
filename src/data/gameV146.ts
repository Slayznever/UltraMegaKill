// VAGUE 58 — raccourci lisible de la v1.46 : les quatre captures réelles du build
// v1.46.0 (déjà dans GAME_CAPTURES) et les vrais chiffres de la vague (game-src :
// enemyRoster.ts, bossData.ts, engine/weaponModels.ts, engine/renderData.ts,
// engine/ambience.ts, game.ts, version.ts).

import { GAME_CAPTURES } from './gameCaptures';

export const V146_CAPTURE_IDS = ['v146-especes', 'v146-contrepoids', 'v146-air', 'v146-arme'] as const;

export const V146_SHOTS = V146_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.46 introuvable : ${id}`);
  return capture;
});

export const V146_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'QUATRE NOUVELLES ESPÈCES (52 AU ROSTER)',
    text: 'enemyRoster.ts, enemies.ts, enemyModels.ts, enemySprites.ts, level.ts, game.ts — toutes chapitres 5 à 7, newcomer, vague v1.46, ajoutées aux pools et à la Survie (vague 12), au musée et au carnet. RIVETEUR (40 PV, 0 m/s, rayon 0,66, dès 5-02) — tourelle ancrée : télégraphe 0,6 s (cercle bleu clair à ses pieds), rafale de trois orbes rapides et parables (7 dégâts chacune, 19 m/s), recharge 2,2 à 2,9 s ; point faible : la capsule lumineuse du sommet. PORTE-SCEAU (34 PV, 3,2 m/s, rayon 0,6, dès 5-03) — ne tire pas ; tant qu’il vit, il entoure jusqu’à deux alliés les plus proches dans 6 m d’un sceau qui absorbe les tirs légers (14 dégâts) ; une fois brisé, le sceau ne revient pas. BASCULEUR (30 PV, 4,2 m/s, rayon 0,56, dès 5-04) — traqueur : se téléporte à 2,4 m dans le dos (anneau violet), télégraphe 0,55 s, frappe de 9 dégâts dans 3,3 m, puis 1,4 s de récupération immobile et vulnérable. CLAIRON (28 PV, 3,4 m/s, rayon 0,62, dès 5-05) — garde 8 à 13 m, télégraphe 0,7 s (cercle bleu pâle à ses pieds), onde en anneau de 18 m qui met 2,4 s à se propager (7,5 m/s) : 9 dégâts au passage, un dash ou un saut passe au-dessus ; recharge 2,6 à 3,4 s.',
  },
  {
    num: '02',
    title: 'LE CONTREPOIDS, DOUZIÈME GARDIEN DE SALLE (6-09)',
    text: 'bossData.ts (ROOM_BOSSES, 12e entrée, id « contrepoids », « LE CONTREPOIDS », sous-titre « Poids suspendu de la Machine-Monde », chapitre 6, niveau 58 = 6-09, 315 PV, type zone, récompense soin +40 PV, code de variante coop 12) et enemies.ts (aiSalle). BALAYAGE : télégraphe 0,9 s, bande au sol sur toute la largeur de la nef, puis le poids traverse lentement la salle — 16 dégâts au passage. CHARGE : télégraphe 0,7 s, quatre cercles au sol, puis quatre poids tombent du plafond — 12 dégâts chacun. La Machine-Monde compte désormais trois gardiens (6-03 LE RÉGULATEUR, 6-07 LA FORGE, 6-09 LE CONTREPOIDS) ; 82 boss au total (70 de niveau + 12 de salle), musée 12/12.',
  },
  {
    num: '03',
    title: 'LES ARMES : UN VRAI MÉTAL, PLUS SOMBRE ET USÉ',
    text: 'engine/weaponModels.ts (shader du matériau des armes et makeMats) : chaque arme de main reçoit un métal plus sombre (acier 0x101318, acier clair 0x1f242b, canon 0x07080b, chrome 0x333942, laiton 0x4c3410, bois 0x24110a, gant 0x0d0b0c), l’usure et les rayures sont calculées dans le fragment shader (aucun triangle en plus) ; les reflets sont plus serrés et teintés par le métal ; les parties émissives colorées propres à chaque arme (fente, voyant, lentille, couleur d’accent du catalogue) baissent en émission (accentGlow 1,75 → 1,1, lens 2,2 → 1,5, facteur 1,5 → 1,0) pour ressortir sur un mur clair sans brûler, sans toucher au bloom général. Aucun dégât, cadence, mode ni chiffre d’arme changé.',
  },
  {
    num: '04',
    title: 'LA VIE DANS L’AIR, UNE FAMILLE PAR AMBIANCE',
    text: 'engine/renderData.ts (ChapterAmbience.airKind) et engine/ambience.ts (AmbienceParticles, 180 points, un appel de dessin par ambiance) : braises montantes aux chapitres 1 et 3 (0xffa24a / 0,078 / +0,62 et 0xff9238 / 0,086 / +0,80), poussière en suspension aux chapitres 4 et 5 (0xcfc0ee / 0,048 / +0,015 et 0xfff0cc / 0,052 / +0,02), moucherons de cuivre aux chapitres 6 et 7 (0xe8a55a / 0,058 / +0,16 et 0xd8964c / 0,06 / +0,18) ; le chapitre 2 garde sa poussière froide. Chaque famille a son mouvement et son scintillement. En qualité BAS, les particules sont masquées et ne sont plus mises à jour (game.ts, applyQuality).',
  },
];

// Chiffres de trame remplis après la mesure 6-06 HAUTE de la vague 58 (même protocole que la v1.45).
export const V146_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  median: '10,7 ms',
  p95: '23,7 ms de p95',
  calls: '293 appels',
  tris: '93 486 triangles',
  programs: '54 programmes',
  before: 'v1.45 : 13,5 ms / 18,5 ms · 314 appels · 95 956 triangles · 51 programmes (autre passe de mesure, même famille de poste)',
  machine: 'navigateur cloud Chromium, ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6), 12 ennemis vivants',
};
