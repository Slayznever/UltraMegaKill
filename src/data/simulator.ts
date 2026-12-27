import { GAME_UPDATED, GAME_VERSION } from '../../game-src/src/game/version';
import { ENEMY_ROSTER, ENEMY_ROSTER_STATS } from '../../game-src/src/game/enemyRoster';
import { BOSS_PATTERNS, BOSS_SPECIALS } from '../../game-src/src/game/bossData';
import { bossIdentityForLevel } from '../../game-src/src/game/bossRoster';
import {
  CHAPTERS,
  LEVEL_COUNT,
  LEVELS_PER_CHAPTER,
  LEVEL_META,
  MACHINE_CHAPTER,
  COPPER_CHAPTER,
  levelHasSecret,
} from '../../game-src/src/game/levels';
import { DAILY_MEDALS, RUSH_MEDALS } from '../../game-src/src/game/settings';
import { GAME_LAYOUT_COUNT } from './gameLayouts';

/** Totaux lus dans game-src : aucun nombre n'est écrit à la main dans le guide. */
export const simSecretTotal = LEVEL_META.filter((meta) => levelHasSecret(meta.index)).length;
const simMachineStart = MACHINE_CHAPTER * LEVELS_PER_CHAPTER;
const simCopperStart = COPPER_CHAPTER * LEVELS_PER_CHAPTER;
const newcomerNames = ENEMY_ROSTER.filter((entry) => entry.newcomer)
  .map((entry) => entry.name)
  .join(', ');

export interface SimChapter {
  num: string;
  name: string;
  subtitle: string;
  codes: string;
  color: string;
  origin: string;
  text: string;
}

export interface AbyssLevel {
  code: string;
  name: string;
  boss: string;
}

/** Figures read from the simulator source (game-src), not from ULTRAKILL. */
export const simStats: { label: string; value: string }[] = [
  { label: 'NIVEAUX', value: String(LEVEL_COUNT) },
  { label: 'CHAPITRES', value: String(CHAPTERS.length) },
  { label: 'BOSS', value: String(LEVEL_COUNT) },
  { label: 'CRÂNES D’OR', value: String(simSecretTotal) },
  { label: 'TYPES D’ENNEMIS', value: String(ENEMY_ROSTER_STATS.total) },
  { label: 'NOUVEAUX TYPES v1.16–v1.29', value: String(ENEMY_ROSTER_STATS.newcomers) },
  { label: 'DISPOSITIONS DE SALLE', value: String(GAME_LAYOUT_COUNT) },
  { label: 'MOTIFS DE PHASE 2', value: String(Object.keys(BOSS_SPECIALS).length) },
  { label: 'APRÈS 40 / 40', value: 'NG+ · BOSS RUSH · PANTHÉON · MACHINE-MONDE · PORTE DE CUIVRE' },
];

const MONTHS_FR = ['JANV.', 'FÉVR.', 'MARS', 'AVR.', 'MAI', 'JUIN', 'JUIL.', 'AOÛT', 'SEPT.', 'OCT.', 'NOV.', 'DÉC.'];

/** Format an ISO date (AAAA-MM-JJ) from the game data as “21 DÉC. 2026”. */
export function formatGameDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  if (!year || !month || !day || month < 1 || month > 12 || day < 1 || day > 31) return iso;
  return `${String(day).padStart(2, '0')} ${MONTHS_FR[month - 1]} ${year}`;
}

/** Latest home game update date and version, generated from game-src (never written by hand here). */
export const simModuleVersion = GAME_VERSION;
export const simModuleUpdated = formatGameDate(GAME_UPDATED);

export interface SimUpdate {
  state: 'FAIT' | 'À VENIR';
  name: string;
  detail: string;
}

/** What the home game gained in its latest updates, and what it announced next. */
export const simUpdates: SimUpdate[] = [
  {
    state: 'FAIT',
    name: 'v1.49 : LE FONDEUR, QUATORZIÈME GARDIEN DE SALLE EN 3-06 (320 PV, TYPE ZONE) — JET DE FONTE, BAIN DE FONTE ET PLAQUES FROIDES, RÉCUPÉRATION 1,6 s À ×1,5 — 84 BOSS, 14 GARDIENS, MUSÉE 14/14',
    detail:
      "Le module de jeu passe en v1.49.0. Aucun chiffre d’équilibrage existant modifié (PV, dégâts, seuils, cadence, vitesse des 60 espèces déjà présentes, des 70 boss de niveau et des 13 autres gardiens de salle), coop UMK-XXXX (direct, rien d’enregistré) et télégraphes des gardiens côté hôte et côté invité inchangés. GARDIEN : bossData.ts (ROOM_BOSSES, 14e entrée) et enemies.ts (aiSalleFondeur, startFondeurJet, startFondeurBurn) — LE FONDEUR, « Fondeur de la Fournaise », chapitre 3, niveau 25 = 3-06 (LE CREUSET), 320 PV, type zone, soin +40 PV, code de variante coop 14. Pourquoi 3-06 : le niveau n’avait aucun gardien et LA FOURNAISE n’en avait qu’un (3-09) ; les treize autres gardiens ne changent pas. MÉCANIQUE : JET DE FONTE deux fois d’affilée (télégraphe au sol 0,9 s, bande de 9 m sur 2,6 m à direction verrouillée, 0,5 s de jet : 13 dégâts et recul, un coup par jet), puis BAIN DE FONTE (télégraphe 1,2 s : les trois plaques froides de 1,8 m s’allument, posées autour du gardien hors des murs ; le sol brûle 2,0 s : 9 dégâts toutes les 0,6 s hors des plaques). RÉCUPÉRATION : 1,6 s, dégâts ×1,5 (takeDamage), anneau doré à ses pieds ; recharge 1,4 à 2,0 s ensuite. TÉLÉGRAPHES : groundRings, branchés pour l’hôte (updateSalleWarnings) et pour l’invité (champ tg du snapshot) : quatre cercles du jet, trois plaques bleues et trois cercles orange du bain, anneau doré de la récupération. MUSÉE ET COMPTEURS relus dans ROOM_BOSSES : 14 gardiens, 84 boss (70 + 14), musée 0/14 à 14/14 ; titre du musée « BOSS DE SALLE (v1.26–v1.49) ». SITE : section #v149, bloc #design-v149, tableau #render-perf-v149-table, captures v149-fondeur et v149-fondeur-recover, VAGUE 62. TRAME 6-06 HAUTE rejouée proprement (même protocole que la v1.47 lot 4, aucun décor retiré) : 9,0 ms de médiane / 15,1 ms de p95, 244 appels, 100 206 triangles, 71 programmes, 9 ennemis vivants — sous le budget de 13 ms ; l’écart de 19,9 ms de la v1.48 venait de la mesure, pas du code. Version 1.49.0.",
  },
  {
    state: 'FAIT',
    name: 'v1.48 : QUATRE NOUVELLES ESPÈCES POUR LES CHAPITRES 5 À 7 (60 AU ROSTER) — LA PRIEURE, LE VOLANT, LE SCELLEUR, LA COULÉE — 60 ESPÈCES, 83 BOSS, 13 GARDIENS, 21 DISPOSITIONS, 9 AMBIANCES',
    detail:
      "Le module de jeu passe en v1.48.0. Aucun chiffre d’équilibrage existant modifié (PV, dégâts, seuils, cadence, vitesse des 56 espèces déjà présentes, des 70 boss de niveau et des 13 gardiens de salle), coop UMK-XXXX (direct, rien d’enregistré) et télégraphes des gardiens côté hôte et côté invité inchangés. ESPÈCES : LA PRIEURE (chapitre 5, 34 PV, 2,9 m/s ; arme 0,9 s puis soigne 12 PV jusqu’à deux alliés dans 9 m, jamais elle-même), LE VOLANT (chapitre 6, 62 PV, 1,4 m/s ; arme 0,9 s puis rayon de 14 m qui fait un tour complet en 1,2 s : 12 dégâts et une poussée, une fois par tour, moyeu sûr sous 1,3 m), LE SCELLEUR (chapitre 7, 42 PV, 3,2 m/s ; arme 0,7 s puis sceau de 1,0 m sous le joueur : rester dedans 1,5 s l’efface, en sortir l’écrase pour 12 dégâts), LA COULÉE (chapitres 5 à 7, 70 PV, 2,0 m/s ; traînée de métal fondu 3,2 s au sol, 4 dégâts toutes les 0,6 s ; écrasement sous 2,0 m : 0,55 s, 9 dégâts dans 2,2 m). PLACEMENT : 5-02, 5-03, 5-06, 5-07 ; 6-02, 6-04, 6-05, 6-08 ; 7-02, 7-04, 7-07, 7-08 ; 5-04, 6-06, 7-01, 7-09 (second emplacement imposé, même effectif, hors niveaux à gardien). POOLS chapitres 5 à 7 ; SURVIE vagues 12, 14 et 16 ; télégraphes au sol aussi côté invité coop. 60 espèces, 83 boss (70 de niveau + 13 gardiens), 13 gardiens de salle, 21 dispositions, 9 ambiances, musée 13/13, 57 crânes.",
  },
  {
    state: 'FAIT',
    name: 'v1.47 : LE SOUPIRAIL TREIZIÈME GARDIEN DE SALLE EN 2-09 (300 PV), QUATRE NOUVELLES ESPÈCES (56 AU ROSTER), SIX SALLES NEUVES (21 DISPOSITIONS), DEUX AMBIANCES NEUVES (9 AMBIANCES), 83 BOSS, MUSÉE 13/13, 57 CRÂNES',
    detail:
      "Le module de jeu passe en v1.47.0. CLÔTURE DE LA VAGUE APRÈS LA v1.46, sans modifier aucun dégât, PV, cadence, vitesse, seuil de rang, préventive, hitbox ni texte de règle existants, sans toucher au coop v1.33.1 ni aux télégraphes des gardiens côté hôte et côté invité. ESPÈCES : REPIQUEUR 26 PV, LA SOUFFLERIE 48 PV, LE CLOU 22 PV, LE TISSERAND 56 PV (56 espèces). GARDIEN : LE SOUPIRAIL en 2-09, 300 PV, type zone, 13e gardien de salle, code coop 13. SALLES : NEF DES GALERIES, COUR DES PILIERS, HALLE AUX CUVES, PUITS DES PASSERELLES (chapitres 1 à 4), ROTONDE DES STATUES (Panthéon), GALERIES DE CONDUITES (Machine-Monde et Porte de Cuivre) — 21 dispositions. AMBIANCES : AUBE DE CUIVRE et NUIT DE BRAISES ÉTOUFFÉES — 9 ambiances. 83 boss (70 de niveau + 13 gardiens), musée 13/13, 57 crânes.",
  },
  {
    state: 'FAIT',
    name: 'v1.46 : QUATRE NOUVELLES ESPÈCES (RIVETEUR 40 PV, PORTE-SCEAU 34 PV, BASCULEUR 30 PV, CLAIRON 28 PV ; 52 AU ROSTER), LE CONTREPOIDS DOUZIÈME GARDIEN DE SALLE EN 6-09 (315 PV, 82 BOSS, MUSÉE 12/12), MÉTAL DES ARMES PLUS SOMBRE ET USÉ (SHADER, ÉMISSIFS COLORÉS BAISSÉS), VIE DANS L’AIR PAR AMBIANCE (BRAISES, POUSSIÈRE, MOUCHERONS DE CUIVRE)',
    detail:
      "Le module de jeu passe en v1.46.0. QUATRE ESPÈCES, UN POIDS, DU MÉTAL ET DE L’AIR APRÈS LA v1.45, sans modifier aucun dégât, PV, cadence, vitesse, seuil de rang, préventive, hitbox ni texte de règle existants, sans toucher au coop v1.33.1 ni au gardien de la 4-08, sans dépendance ajoutée. ESPÈCES (enemyRoster.ts, enemies.ts, enemyModels.ts, enemySprites.ts, level.ts, game.ts) : RIVETEUR (40 PV, 0 m/s, rayon 0,66, dès 5-02) — tourelle ancrée, télégraphe 0,6 s (cercle bleu clair), rafale de trois orbes rapides et parables (7 dégâts chacune, 19 m/s), recharge 2,2 à 2,9 s, point faible la capsule lumineuse du sommet ; PORTE-SCEAU (34 PV, 3,2 m/s, rayon 0,6, dès 5-03) — ne tire pas, entoure jusqu’à deux alliés les plus proches dans 6 m d’un sceau qui absorbe les tirs légers (14 dégâts), le sceau brisé ne revient pas ; BASCULEUR (30 PV, 4,2 m/s, rayon 0,56, dès 5-04) — se téléporte à 2,4 m dans le dos (anneau violet), télégraphe 0,55 s, frappe de 9 dégâts dans 3,3 m, 1,4 s de récupération immobile ; CLAIRON (28 PV, 3,4 m/s, rayon 0,62, dès 5-05) — garde 8 à 13 m, télégraphe 0,7 s (cercle bleu pâle), onde en anneau de 18 m à 7,5 m/s pendant 2,4 s, 9 dégâts au passage (dash ou saut l’évite), recharge 2,6 à 3,4 s ; toutes en Survie vague 12, au musée et au carnet ; roster de 52 espèces. BOSS DE SALLE (bossData.ts, enemies.ts) : LE CONTREPOIDS, « Poids suspendu de la Machine-Monde », chapitre 6, 6-09, 315 PV, type zone, soin +40 PV, code de variante coop 12 — BALAYAGE : télégraphe 0,9 s, bande au sol sur toute la largeur de la nef, 16 dégâts au passage ; CHARGE : télégraphe 0,7 s, quatre cercles, quatre poids du plafond, 12 dégâts chacun ; 12 gardiens, 82 boss (70 de niveau + 12 de salle), musée 12/12. ARMES (engine/weaponModels.ts, MAT_FRAG et makeMats) : métal de base plus sombre (acier 0x101318, acier clair 0x1f242b, canon 0x07080b, chrome 0x333942, laiton 0x4c3410, bois 0x24110a, gant 0x0d0b0c), usure et rayures calculées dans le fragment shader sans triangle en plus, spéculaire plus serré et teinté par le métal, parties émissives colorées par arme (accentGlow 1,75 → 1,1, lens 2,2 → 1,5, facteur 1,5 → 1,0) sans toucher au bloom général ; aucun chiffre d’arme changé. AIR (engine/renderData.ts, engine/ambience.ts) : une famille par chapitre dans un seul nuage de 180 points (un appel de dessin) — braises montantes aux chapitres 1 et 3, poussière en suspension aux chapitres 4 et 5 (poussière froide au chapitre 2), moucherons de cuivre aux chapitres 6 et 7 ; masquées et non mises à jour en qualité BAS (game.ts). TRAME : 6-06 en HAUTE avec la vague d’ennemis réveillée (navigateur cloud Chromium, ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6), 100 pas de simulation, 12 ennemis vivants) : 10,7 ms de médiane / 23,7 ms de p95, 293 appels, 93 486 triangles, 54 programmes ; chiffre brut d’une passe distincte de celle de la v1.45 (13,5 ms / 18,5 ms, 314 appels, 95 956 triangles, 51 programmes), aucun gain ni perte revendiqué. VERSION : GAME_VERSION 1.46.0. CAPTURES : quatre vues 1440×900 en WebP (v146-especes en 5-02, v146-contrepoids en 6-09, v146-air en chapitre 6, v146-arme en 7-03).",
  },
  {
    state: 'FAIT',
    name: 'v1.45 : LUMIÈRE DES MODÈLES CLAIRS (BLOOM, TONE MAPPING, HALATION, HALO DE PROXIMITÉ), TURBINES JUMELLES EN 6-05 ET ENGRENAGES DE CUIVRE EN 7-05 (15 DISPOSITIONS), TÉLÉGRAPHES AU SOL DES ONZE GARDIENS DE SALLE',
    detail:
      "Le module de jeu passe en v1.45.0. LUMIÈRE ET CONTENU DE SALLE APRÈS LA v1.44, sans toucher à aucun dégât, PV, vitesse, seuil de rang, préventive, hitbox ni texte de règle existants, au coop de la v1.33.1 ni au gardien de la 4-08, sans dépendance ajoutée. LUMIÈRE (post.ts, game.ts) : les surfaces proches très claires ne brûlent plus — masque « chaud » sur la luminance HDR au-delà de 1,15 qui réduit le bloom de 55 % et la halation de 72 % au plus fort ; épaulement doux des hautes lumières au-delà de 0,9 avant ACES (les valeurs sous 0,9 ne bougent pas, l’image ne s’assombrit pas) ; halo additif réduit de 55 % quand la caméra est près d’une source (game.ts : post.setHaloNear(enemies.nearGlowFactor(camera.position)), 1 sous 2,2 m, 0 au-delà de 7,2 m). Qualité HAUTE inchangée (MSAA ×4, bloom 2 passes, ombres 2048²), aucun décor retiré. DEUX NOUVELLES DISPOSITIONS DE SALLE (level.ts, 15 au total avec la salle ouverte) : TURBINES JUMELLES en 6-05 (La Machine-Monde) — deux cages de turbine basses de 2,6 × 1,35 × 2,6 m à x ± 2,6 m et z = −0,44 × longueur, pupitre bas de 2,2 × 1,0 × 1,8 m au fond à z = −0,70 × longueur, axe central de 2,6 m libre, rouages turquoise et cuivre, deux buses de vapeur, lampe à arc turquoise ; ENGRENAGES DE CUIVRE en 7-05 (La Porte de Cuivre) — quatre socles à rouage bas de 1,9 × 1,15 × 1,9 m en losange (x ± 3,3 m / z = −0,32 × longueur et x ± 2,0 m / z = −0,58 × longueur), nef centrale de 4,7 m puis 2,1 m libre, quatre rouages de cuivre, deux buses de vapeur, deux lampes cuivrées. Collision propre (layoutBlocks), posées hors herse, hors coins à crâne, porte de sortie libre ; table gameLayouts.ts régénérée. TÉLÉGRAPHES DES ONZE GARDIENS DE SALLE (enemies.ts : groundRings, updateSalleWarnings, snapshot coop) : chaque attaque porte une marque au sol au moins 0,5 s avant l’impact — cercle au gardien, cercle de zone, ou trois cercles le long d’une charge ou d’un trait ; ajouts v1.45 : PILON (cinq cercles de la pluie, anneau de 8,5 m du coup de pilon), COURONNE (cercle et trois cercles dans l’axe de la ruée dorée, trois cercles de la pluie d’or) et trois cercles de trajectoire pour BRISEUR, VERROU, RÉGULATEUR et BRASIER ; dessin chez l’hôte (pool de 40 anneaux, masqué en qualité BAS) et envoi à l’invité en coop (jusqu’à 6 anneaux par ennemi, pool de 28). TRAME : 6-06 en HAUTE avec la vague d’ennemis réveillée (Chromium cloud, ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6), 100 pas de simulation, 12 ennemis vivants) : 13,5 ms de médiane / 18,5 ms de p95, 314 appels, 95 956 triangles, 51 programmes, contre la trame v1.44 (11,1 ms / 26,0 ms, 290 appels, 90 422 triangles, 53 programmes) ; budget de 14 ms tenu de 0,5 ms, sans baisse de qualité. VÉRIFIÉ : builds jeu et site, 1440×900 et 390×844 sans erreur console. CAPTURES : trois vues 1440×900 en WebP (v145-nuit en 6-02, v145-decor en 7-05, v145-garde en 7-03) et v144-especes refaite avec la lumière corrigée.",
  },
  {
    state: 'FAIT',
    name: 'v1.44 : RELIEF DES CHAPITRES 4 À 7 (PASSERELLES ET BALCONS DE FONTE, ARCUTURES ET STATUES EN NICHE, CONDUITES ET PASSERELLES TECHNIQUES, LINTEAUX ET GRILLES DE CUIVRE), GUETTEUR, BOURRON ET CROCHETEUR, LE RÉGULATEUR ONZIÈME BOSS DE SALLE, SÉQUENCE DE VICTOIRE ET BILAN',
    detail:
      "Le module de jeu passe en v1.44.0. RELIEF, ESPÈCES ET VICTOIRE APRÈS LA v1.43, sans toucher à aucun dégât, PV, seuil, vitesse, hitbox ni texte de règle existants, au coop de la v1.33.1 ni au gardien de la 4-08, sans dépendance ajoutée. RELIEF PROPRE AUX CHAPITRES 4 À 7 (level.ts, dressChapterReliefDeep, mêmes règles de placement qu’en v1.43 : hors herse ±2,8 m, hors blocs, hors coins à crâne, aucune ouverture bouchée) : L’ABÎME — passerelles de fonte à 2,75 m (caillebotis de 4,8 m, 0,56 m de saillie, poteaux, main courante, consoles, collision) et balcons de fonte à 3,6 m (dalle de 2,4 m, balustrade à barreaux, collision), œils-de-bœuf à lueur violette ; LE PANTHÉON — arcatures murales (pilastres d’ivoire, chapiteaux d’or, archivolte en trois blocs) et statues en niche (cadre d’ivoire, fond sombre, socle d’or, robe, épaules, tête, couronne, barre lumineuse et halo) ; LA MACHINE-MONDE — conduites (trois tuyaux à 3,3 / 3,5 / 3,68 m, colliers, brides, boîtiers de jonction à lueur turquoise) et passerelles techniques à 3,0 m (caillebotis de 4,6 m, collision, garde-corps, bande « danger ») ; LA PORTE DE CUIVRE — linteaux de cuivre à 3,2 m (poutres de 3,4 m de long, 0,52 m de saillie, consoles, clous, sans collision) et grilles de cuivre (plaques affleurantes à barreaux, grilles murales verticales). Seuil et bande « danger » à l’entrée, liernes et sablières au plafond dès 6 m ; tout est fusionné par matériau au build. TROIS NOUVELLES ESPÈCES (roster : 48 espèces, chapitres 4 à 7, pools, Survie, musée et carnet) : GUETTEUR 30 PV, 3,8 m/s, dès 4-02, garde 10–15 m, télégraphe 0,7 s, orbe parable 10 dégâts à 21 m/s, se recharge 1,6 s à couvert (coverPoint), Survie vague 12 (2 au plus jusqu’à la vague 15, 3 dès la vague 16) ; BOURRON 44 PV, 3,5 m/s, dès 4-03, télégraphe 0,6 s, coup de sac 2,8 m / 10 dégâts / poussée 4, se divise à sa mort en deux BOURRONS MINEURS 12 PV (gabarit 62 %, 7 dégâts / 2,4 m) sauf explosion, rail ou tête, Survie vague 12 ; CROCHETEUR 36 PV, 4,6 m/s (3,1 m/s sous 3 m), dès 4-04, croc 0,55 s sur 3,4 m / 9 dégâts puis crochet 1,9 m qui accroche 1,2 s et annule la vitesse d’éloignement (un dash ou un pas de côté le rompt), récupération 0,6 s, recharge 2,4 à 3,0 s, Survie vague 14. ONZIÈME BOSS DE SALLE (11e entrée ROOM_BOSSES, variante coop 11) : LE RÉGULATEUR (« Régulateur de la Machine-Monde », 6-03, 310 PV, type tir, catégories tir + mêlée, soin +40 PV) — BALAYAGE (télégraphe 0,7 s, cinq orbes parables de 8 dégâts à 17 m/s) et PRESSE (télégraphe 0,6 s, charge à 13 m/s sur 10 m au plus, 13 dégâts, poussée 6 m/s) ; modèle du gardien de salle teinté turquoise (corps 1,15/1,75/1,62, lueur 1,45/2,2/2,0, gabarit 1,14) ; musée à 11 gardiens. FIN DE PARTIE : quand le dernier niveau tombe et que les 70 niveaux sont terminés (campagne normale), une séquence de victoire précède l’écran de fin (carton « VICTOIRE — L’ENFER EST SCELLÉ », ondes, éclair, fanfare, 2,6 s), puis l’écran de fin affiche le bilan : TEMPS TOTAL (somme des meilleurs temps), MORTS, CRÂNES D’OR et ESPÈCES VUES ; garde victoryShown (jamais deux fois), minuteur toujours mené à l’écran de fin, annulation propre au retour au menu. TRAME : 6-06 en HAUTE avec la vague d’ennemis réveillée (Chromium cloud, ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6), 100 pas de simulation) : 11,1 ms de médiane / 26,0 ms de p95, 290 appels, 90 422 triangles, 53 programmes (vague réveillée : 12 ennemis vivants au départ, 11 pendant la mesure), comparés à la mesure publiée v1.42 (12,5 ms / 18,1 ms, 309 appels, 80 448 triangles, 47 programmes) ; budget de 14 ms tenu. VÉRIFIÉ : voir le détail des vérifications dans le guide. CAPTURES : trois vues 1440×900 en WebP (v144-relief en 5-02, v144-especes en 6-02, v144-regulateur en 6-03) ajoutées à la galerie.",
  },
  {
    state: 'FAIT',
    name: 'v1.43 : RELIEF, ESPÈCES ET PROFONDEUR — CORNICHES, TUYAUX, NICHES À LAMPE, GRILLES ET POUTRES DANS LES CHAPITRES 1 À 3, BONDISSEUR, LUCARNE ET TENAILLE, LA COURONNE DIXIÈME BOSS DE SALLE, BRUME VOLUMÉTRIQUE LÉGÈRE ET HALO DE POUSSIÈRE',
    detail:
      "Le module de jeu passe en v1.43.0. RELIEF, ESPÈCES ET PROFONDEUR APRÈS LA v1.42, sans toucher à aucun dégât, PV, seuil, vitesse, hitbox ni texte de règle existants, au coop de la v1.33.1 ni au gardien de la 4-08, sans dépendance ajoutée. RELIEF RÉEL (level.ts, dressChapterRelief) dans les salles procédurales des chapitres 1 à 3 : corniches à 2,75 m (segments de 4,4 m, 0,42 m de saillie, 0,32 m de haut, liseré et consoles — seule collision ajoutée, on peut s’y poser), deux tuyaux par mur (3,46 m et 3,66 m, colliers), deux niches murales à lampe par mur (cadre en saillie, fond sombre, barre lumineuse, halo), seuils et petites marches au pied du mur, grilles en fonte affleurantes au sol (cadre d’acier), liernes, sablières et attaches au plafond ; placement filtré hors herse (±2,8 m), hors blocs de la disposition et hors coins à crâne : aucun passage ni aucune cachette bloqué ; tout est fusionné par matériau au build. TROIS NOUVELLES ESPÈCES (roster : 45 espèces, toutes chapitres 1 à 3, pools, Survie, musée et carnet) : BONDISSEUR 34 PV, 4,8 m/s, télégraphe 0,55 s, saut en cloche de 0,62 s jusqu’à 12 m par-dessus les couverts, atterrissage 3,2 m / 10 dégâts / poussée 5, récupération 0,9 s (dès 1-06, Survie vague 10) ; LUCARNE 24 PV, 4,0 m/s, télégraphe 0,8 s, ouverture à 2,6 m sur le flanc du joueur, orbe rapide parable de 9 dégâts à 20 m/s (dès 2-03, Survie vague 12) ; TENAILLE 38 PV, 3,1 m/s, pince-bouclier sur un flanc qui bloque les tirs légers de ce côté, télégraphe 0,6 s, frappe en arc frontal de 3,4 m / 11 dégâts, puis pince changée de côté pendant 1,2 s (dès 3-04, Survie vague 12). DIXIÈME BOSS DE SALLE : LA COURONNE (« Cime du Panthéon », 5-05, 290 PV, type zone, variante coop 10) — RUÉE DORÉE (télégraphe 0,6 s, 14 m/s sur 12 m au plus, 14 dégâts, poussée 8) et PLUIE D’OR (télégraphe 0,8 s, trois cercles verrouillés, orbes parables de 10 dégâts) ; modèle du gardien de salle teinté or. PROFONDEUR D’IMAGE : brume volumétrique légère (fogVolume sur chaque lampe plafonnée, la gueule du Prélude et les gueules de four de la Fournaise, fusionnée en un maillage additif par niveau — 4 anneaux × 9 segments, rim et extinction, niveau actif seulement, coupée en qualité BAS) et halo de poussière (un seul sprite additif qui suit la caméra dans les zones poussiéreuses, position joueur + 1,55 m, opacité 0,085 × présence). TRAME : 6-06 en HAUTE (Chromium cloud, ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6), 100 pas de simulation) : 6,0 ms de médiane / 10,8 ms de p95, 280 appels, 62 994 triangles, 46 programmes ; mesure prise sans la vague d’ennemis, donc non comparable terme à terme à la v1.42 (12,5 ms / 18,1 ms, 309 appels, 80 448 triangles, 47 programmes) ; budget de 14 ms tenu. VÉRIFIÉ : 1440×900 et 390×844 sans erreur console, niveau 1-06 terminé en solo, BONDISSEUR, LUCARNE, TENAILLE et LA COURONNE apparus en salle, coop v1.33.1 en local (?test=1&local=1 : code UMK-, deux onglets liés, invité visible, tir de l’invité et dégâts sur un ennemi). CAPTURES : trois vues 1440×900 en WebP (v143-relief en 1-07, v143-especes en 2-03, v143-couronne en 5-05) ajoutées à la galerie.",
  },
  {
    state: 'FAIT',
    name: 'v1.42 : CONTENU ET DÉCORS — CHAPITRES 4 À 7 ENRICHIS (OBSIDIENNE, TÔLES, MARBRE, LAITON), OBJETS ANIMÉS PAR CHAPITRE, MISE EN SCÈNE D’ENTRÉE DE CHAPITRE, SOUDEUR ET MARTELEUR, LE PILON NEUVIÈME BOSS DE SALLE',
    detail:
      "Le module de jeu passe en v1.42.0. CONTENU ET DÉCORS APRÈS LA v1.41, sans toucher à aucun chiffre d’équilibrage existant, à une hitbox, à un texte de règle, au coop de la v1.33.1 ni au gardien de la 4-08. DÉCORS DES CHAPITRES 4 À 7 (textures.ts) : obsidienne de L’Abîme — cercle runique et glyphe angulaire par dalle, facettes de clivage, éclats d’angle, ramifications de veines ; tôles du Coffre — ouïes de ventilation, joints soudés, vis à tête plate, éclats de peinture, frottements ; marbre du Panthéon — rosace à huit pétales, fleurons dorés aux coins, éclat de coin ivoire, polissage, fissures capillaires ; laiton de la Porte de Cuivre — losange gravé, martelage, vert-de-gris, arêtes frottées, joints de plaque, rayures. Les cartes de normales reprennent ces contrastes (relief : tuile 1,55, abîme 1,65, marbre 1,2, laiton 1,35). OBJETS ANIMÉS (level.ts, dressChapterAnim) : L’Abîme — braises violettes, câbles d’amarrage, runes néon ; LE PANTHÉON — vitraux qui palpitent, rideaux de cuivre ; LA MACHINE-MONDE — câbles pendants, rouage mural, néons qui grésillent ; LA PORTE DE CUIVRE — rideaux et chaînes de cuivre, néons verts. Sans collision. MISE EN SCÈNE D’ENTRÉE (game.ts, hud.ts) : à la première salle d’un chapitre, la caméra démarre 2,6 m en arrière et 0,55 m plus haut puis avance en 2,6 s, le fondu descend à 0,6/s, le carton du chapitre s’affiche ; le premier coup de feu coupe la scène à 0,3 s et les commandes ne sont jamais bloquées. CONTENU : SOUDEUR (chapitres 4 à 7, 30 PV, cône frontal de 8 m, 7 dégâts) et MARTELEUR (chapitres 5 à 7, 52 PV, frappe circulaire de 3,6 m, 13 dégâts) rejoignent le roster (42 espèces), les pools, la Survie, le musée et le carnet ; LE PILON (7-03, 330 PV, pluie de cinq orbes parables et anneau au sol de 8,5 m) est le neuvième boss de salle (code de variante coop 9). TRAME 6-06 HAUTE : 12,5 ms de médiane / 18,1 ms de p95, 309 appels, 80 448 triangles, 47 programmes (v1.41 : 10,6 ms / 12,0 ms, 304 appels, 87 580 triangles, 66 programmes).",
  },
  {
    state: 'FAIT',
    name: 'v1.41 : MARCHE VISUELLE — DÉCORS ANCIENS PLUS FINS (ROUILLE, BÉTON, ACIER), HALATION CHAUDE, GRAIN PAR LUMINANCE, CIEL PLUS PROFOND ET BRUME QUI ACCROCHE LA LUMIÈRE, FUMÉE DU CANON, MORT D’ENNEMI ORDINAIRE PLUS DENSE',
    detail:
      "Le module de jeu passe en v1.41.0. MARCHE VISUELLE APRÈS LA v1.40, sans retirer aucun décor, sans baisser aucune qualité et sans toucher à un chiffre d’équilibrage, à une hitbox, à un texte de règle, au coop de la v1.33.1 ni au gardien de la 4-08. DÉCORS DES CHAPITRES ANCIENS (textures.ts) : rouille du Prélude — rangée de rivets le long des joints de chaque plaque, 90 éclats de peinture, 70 griffures, taches fines ; béton — quatre trous de banche par dalle, 140 piqûres, neuf fissures courtes, douze coulures fines ; acier — cordon de soudure vertical au milieu de chaque panneau avec sa rangée de rivets, cinq cercles de polissage, neuf micro-impacts, 40 rayures. Les cartes de normales dérivent de la luminance : le relief des nouveaux rivets et cordons sort à la lumière. LUMIÈRE : halation filmique dans post.ts — frange chaude vec3(1,0 ; 0,34 ; 0,16) × uHalo 0,22 autour des lampes, braises, néons et explosions, sur l’échantillon de bloom déjà lu (aucune texture de plus) ; le grain est modulé par la luminance (× 1,08 dans les ombres, × 0,62 dans les hautes lumières). ATMOSPHÈRE : dôme céleste plus profond (zénith × 0,8), nuages lents teintés de l’horizon, anneau de brume autour de l’œil / soleil ; brume basse opacité 0,12 → 0,15 et teintée de l’air du chapitre (0,6 → 0,72). ARMES ET ENNEMIS : petite volute de fumée au canon du REVOLVER et du MARKS/MAN dans le pool existant ; mort d’un ennemi ordinaire plus dense (sang 34 → 42, éclats 6 → 8, onde 2,2 → 2,6, éclair 0,95 → 1,1, étincelles 8 → 12, cendre 3 → 4) ; boss et élites inchangés. TRAME : 6-06 en HAUTE (Chromium cloud, ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6), boucle rAF coupée, 100 pas de simulation pour la vague en place) : 10,6 ms de médiane / 12,0 ms de p95, 304 appels, 87 580 triangles, 66 programmes ; mesure publiée v1.40 : 12,7 ms / 21,0 ms, 300 appels, 88 786 triangles, 53 programmes ; budget de 14 ms respecté. VÉRIFIÉ : 1440×900 et 390×844 sans erreur console, niveau 1-02 terminé en solo (4 éliminations, 0 mort). CAPTURES : trois vues 1440×900 du build v1.41 en WebP (v141-pantheon en 5-01, v141-abime en 4-01, v141-combat en 1-03) ajoutées à la galerie.",
  },
  {
    state: 'FAIT',
    name: 'v1.40 : FINITION VISUELLE — REFLET ANIMÉ SUR LES ARMES, REFLETS PBR QUI RESPIRENT, HALO DES LAMPES PLUS DOUX, FONDU D’ENTRÉE DE NIVEAU, ABERRATION ET VIGNETTE AJUSTÉES, PARTICULES D’AIR QUI SCINTILLENT, MORT DE BOSS ET ENRAGE PLUS SPECTACULAIRES',
    detail:
      "Le module de jeu passe en v1.40.0. FINITION VISUELLE APRÈS LA v1.39, sans retirer aucun décor, sans baisser aucune qualité et sans toucher à un chiffre d’équilibrage, à une hitbox, à un texte de règle, au coop de la v1.33.1 ni au gardien de la 4-08. REFLETS ET LUMIÈRE : le shader des armes reçoit une horloge partagée uTime et une bande spéculaire qui glisse le long du canon et du cuivre (reflet animé, teinté par la lumière du chapitre) ; l’envMapIntensity des matériaux PBR des surfaces respire lentement (±8 %, période environ 9 s, déphasage par matériau) ; la seconde passe de flou du bloom passe de 1,6 à 2,05 pas (halo des lampes, braises, néons et explosions plus doux) ; la traînée anamorphique garde son étalement (±1, ±2 pas) avec deux lectures de bloom de moins ; aberration chromatique de base +0,0004 et vignette aux coins un peu plus creusée. ÉCRAN : fondu au noir de 0,6 s environ à l’entrée de chaque niveau (uniforme uFade, armé dans begin(), écrans de fin non voilés) ; rechargement du LANCE-CUIVRE plus lisible (plongeon 0,085 → 0,15 m, inclinaison 0,5 → 0,68 rad, roulis 0,32 → 0,46), même durée de 1,1 s. ATMOSPHÈRE : les 180 particules d’air reçoivent une couleur par particule et scintillent chacune à son rythme (0,45 à 1,15 de luminosité) autour de la teinte, de la taille et de la vitesse du chapitre (braises qui rougeoient, cendres, poussière, spores de la Faille) ; opacité 0,62 → 0,68 ; toujours un seul Points. ENNEMIS ET BOSS : mort de boss plus spectaculaire (double onde au sol et haute, second éclair, gerbe 54 + 24 éclats, deux explosions secondaires, cendre dense à 14 volutes) ; transition d’enrage complétée par un éclair à la couleur d’aura et une bouffée de cendre. TRAME : 6-06 en HAUTE (Chromium cloud, ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6), boucle rAF coupée) : 12,7 ms de médiane / 21,0 ms de p95, 300 appels, 88 786 triangles, 53 programmes (deux premiers relevés à 18,3 puis 19,8 ms avaient été pris sans couper la boucle de jeu, sur hôte chargé) ; mesure publiée v1.39 : 14,0 ms / 24,9 ms, 274 appels, 74 490 triangles, 47 programmes ; budget de 14 ms respecté. VÉRIFIÉ : 1440×900 et 390×844 sans erreur console, niveau 1-02 terminé en solo. CAPTURES : trois vues 1440×900 du build v1.40 en WebP (v140-pantheon en 5-01, v140-abime en 4-01, v140-combat en 1-04) ajoutées à la galerie.",
  },
  {
    state: 'FAIT',
    name: 'v1.39 : MARCHE VISUELLE — DÉCORS ANIMÉS (CHAÎNES, BANNIÈRES, PISTONS, POUSSIÈRE DES FAISCEAUX, LAVE QUI ONDULE, BRAISES MONTANTES, LAMPES QUI VACILLENT), ARMES PLUS VIVANTES ET PLUS LISIBLES, ENNEMIS ET BOSS DE SALLE PLUS EXPRESSIFS, FINITIONS D’OMBRE, DE LUMIÈRE ET D’ÉCRAN',
    detail:
      "Le module de jeu passe en v1.39.0. MARCHE VISUELLE APRÈS LA v1.38, surtout sur la 3D et la mise en scène, sans retirer aucun décor et sans toucher à un chiffre d’équilibrage, à une hitbox, à un texte de règle, au coop de la v1.33.1 ni au gardien de la 4-08. DÉCORS ANIMÉS : chaînes suspendues (maillons fusionnés, pivot en haut, balancement) et bannières qui ondulent, deux pistons de plafond par grande salle de la Machine-Monde, poussière en suspension dans chaque faisceau de lumière (un seul Points additif pour toute la scène, 22 particules par faisceau, dérive lente), lave et braise qui ondulent (défilement sinusoïdal de la texture ember), braises montantes au pied des murs des chapitres 1 et 3 (poussées de fumée chaude via le pool existant), halos et lampes qui vacillent (respiration + composante rapide). ARMES : cycle de tir plus net (culasse, plongeon puis retour du canon, tremblement de cadence du NAILGUN), rechargement visible du LANCE-CUIVRE, fumée plus dense à la bouche (7 volutes, bouffée double sur les tirs puissants), arme 6 % plus grande et remontée dans le coin inférieur droit, reflets réglés sur la lumière du chapitre (uniformes partagés uAmb / uRim : clé, ambiante, spéculaire et rim teintés). ENNEMIS ET BOSS DE SALLE : démarche plus lisible (rebond du pas, roulis des épaules), anticipation et frappe marquées (buste en arrière puis projeté, masse soulevée, lueur qui chauffe puis flambe), touche plus franche (écrasement 16 % plus bas, 12 % plus large), nuage de cendre à la mort (3 à 8 volutes), teinte de lueur distinctive par famille. FINITIONS : ombre de contact instanciée sous chaque ennemi, poussière dans les faisceaux, et à la touche un léger resserrement de l’image (zoom ×1,018), un liseré rouge sur les bords et une légère désaturation. TRAME : mesure unique ciblée sur 6-06 en HAUTE (Chromium cloud, ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6)) : 14,0 ms de médiane / 24,9 ms de p95, 274 appels, 74 490 triangles, 47 programmes (premier relevé 23,2 ms sur l’hôte chargé, relevé en pleine vague de l’arène 14,2 ms / 46,7 ms, 283 appels, 106 842 triangles, 87 programmes) ; mesure publiée v1.38 : 12,3 ms / 20,4 ms, 277 appels, 76 372 triangles, 48 programmes. VÉRIFIÉ : 1440×900 et 390×844 sans erreur console, niveau 1-02 terminé en solo. CAPTURES : trois vues 1440×900 du build v1.39 en WebP (v139-pantheon en 5-01, v139-abime en 4-01, v139-combat en 1-03) ajoutées à la galerie.",
  },
  {
    state: 'FAIT',
    name: 'v1.38 : MARCHE VISUELLE — ÉTALONNAGE PAR CHAPITRE (VIRAGE OMBRES / HAUTES LUMIÈRES, COURBE EN S, HALO TEINTÉ), TRAÎNÉE ANAMORPHIQUE, MARQUES D’IMPACT ET FUMÉE, TOUCHE DES ENNEMIS ET POINTS FAIBLES DES BOSS PLUS LISIBLES',
    detail:
      "Le module de jeu passe en v1.38.0. MARCHE VISUELLE APRÈS LA v1.37, sans retirer aucun décor et sans toucher à un chiffre d’équilibrage, à une hitbox, à un texte de gameplay, au coop de la v1.33.1 ni au gardien de la 4-08. POST-TRAITEMENT : le virage couleur devient propre à chaque chapitre (shadowTint / highTint dans PostMood : ombres bleu nuit et hautes lumières cuivre au Prélude, indigo au Coffre, lie-de-vin et braise à la Fournaise, violet et cyan à l’Abîme, ivoire au Panthéon, sarcelle et cuivre à la Machine-Monde, vert cuivré au Seuil de Cuivre), avec courbe en S douce (0,16 à 0,22), halo (bloom) teinté par chapitre, vignette sculptée plus dense dans les coins (0,60 à 0,66) et tramage fin 1,5 / 255 contre les bandes. TRAÎNÉE ANAMORPHIQUE : six lectures horizontales supplémentaires de la cible de bloom (±1, ±2, ±3 pas de 6 texels) multipliées par uStreak (0,08 à 0,13) et la teinte du halo allongent les hautes lumières (bouche d’arme, explosions, lampes) ; composition toujours à 0,1 ms. EFFETS : fx.impact laisse une marque sombre sur le mur ou le sol (pool tournant de 96 plans instanciés, 0,26 à 0,42 m, texture de brûlure, 78 %) et 1 à 2 volutes de fumée en plus des étincelles et de l’onde ; le pool reste masqué (count = 0) tant qu’aucun impact n’existe et n’ajoute qu’un appel en combat. ENNEMIS : à chaque touche, la silhouette s’écrase 0,08 s (7 % plus large, 10 % plus basse) sous la teinte blanche d’impact ; aucune hitbox ni timing changés. BOSS : les points faibles lumineux des boss voxel pulsent (0,90 à 1,0, deux fois plus vite en phase 2), blanc vif à l’impact (2,7), lumière portée +16 à la touche, aura de Gabriel +20. TRAME : mesure unique ciblée sur 6-06 en HAUTE (Chromium cloud, ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6)) : 12,3 ms de médiane / 20,4 ms de p95, 277 appels, 76 372 triangles, 48 programmes (second passage sur l’hôte plus chargé : 13,6 ms / 26,2 ms, mêmes compteurs) ; mesure publiée v1.37 : 9,2 ms / 21,8 ms, 277 appels, 76 372 triangles, 46 programmes ; budget de 12 ms tenu au premier passage. CAPTURES : trois vues 1440×900 du build v1.38 en WebP (v138-pantheon en 5-01, v138-abime en 4-01, v138-combat en 1-03) ajoutées à la galerie.",
  },
  {
    state: 'FAIT',
    name: 'v1.37 : MARCHE VISUELLE — RELIEF RÉEL SUR LES DÉCORS (CARTES DE NORMALES), CONTRE-JOUR COLORÉ PAR CHAPITRE, BRUME AU SOL, BORD DE CHAMP ADOUCI ET VIRAGE COULEUR, HUD PLUS AFFIRMÉ',
    detail:
      "Le module de jeu passe en v1.37.0. MARCHE VISUELLE APRÈS LA v1.36, sans retirer aucun décor et sans toucher à un chiffre d’équilibrage, à une hitbox, à un texte de gameplay, au coop de la v1.33.1 ni au gardien de la 4-08. RELIEF DES DÉCORS : chaque texture procédurale des surfaces du décor (rouille, béton, acier, grille, sang, danger, braise, carrelage, abîme, laiton, marbre) reçoit une carte de normales 256×256 calculée par Sobel sur sa luminance, lissée deux fois en 3×3 pour garder joints, dalles, rivets et fissures sans bruit fin, puis appliquée en normalMap (normalScale 0,10 à 0,20) à la place de l’ancien bumpMap égal à la couleur — jointures et rivets prennent un vrai relief à la lumière et au reflet, sans un triangle de plus. ÉCLAIRAGE : les sept ambiances reçoivent un contre-jour coloré sans ombre (orange brûlé au Prélude, bleu froid au Coffre, rouge braise à la Fournaise, turquoise à l’Abîme, bleu pâle au Panthéon, turquoise à la Machine-Monde, vert cuivré au Seuil de Cuivre), recentré sur le joueur à chaque image ; l’ambiance ambiante baisse de 0,09 à 0,12, l’hémisphérique de 0,10 à 0,13 et le soleil monte de 0,09 à 0,10 ; toujours 8 lampes visibles en HAUTE. AMBIANCE : brume au sol en 12 points additifs larges (un seul appel, 1,6 à 2,0 m, opacité 0,12) qui dérivent entre 0,2 et 1,5 m de haut, teintés par le brouillard et l’air du chapitre ; les 180 particules d’air de la v1.36 restent. POST-TRAITEMENT : bord de champ adouci hors du centre (rayon 0,44 à 1,04, mélange à 60 % avec une moyenne de 4 lectures), centre net ; virage couleur cinéma (ombres froides, hautes lumières chaudes) ; bloom, ACES, grain, scanlines, vignette, aberration et accentuation inchangés. HUD : panneaux en dégradé sous les jauges (liseré rouge à gauche, acier à droite), segments de vie en dégradé avec reflet, bord clair et version basse PV rouge plus lisible, crans de dash, munitions et nom d’arme soulignés, ombres de texte renforcées ; aucun texte changé. TRAME : mesure unique ciblée sur 6-06 en HAUTE (Chromium cloud, ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6)) : 9,2 ms de médiane / 21,8 ms de p95, 277 appels, 76 372 triangles, 46 programmes ; mesure publiée v1.36 sur le même poste : 9,8 / 22,8 ms, 279 appels, 76 480 triangles — budget de 12 ms tenu. Un premier passage à 26,1 ms avec 46 nappes de brume de 5,4 m a été corrigé en 12 nappes plus petites. CAPTURES : trois vues 1440×900 du build v1.37 en WebP (v137-pantheon en 5-01, v137-abime en 4-01, v137-combat en 1-03) ajoutées à la galerie.",
  },
  {
    state: 'FAIT',
    name: 'v1.36 : REFONTE VISUELLE — ÉCLAIRAGE ET MATIÈRES DES SEPT AMBIANCES, EFFETS DE TIR ET D’IMPACT, SILHOUETTES, HUD, CIEL, HALOS ET PARTICULES D’AIR PAR CHAPITRE',
    detail:
      "Le module de jeu passe en v1.36.0. REFONTE VISUELLE — « améliore tous les visuels », sans retirer aucun décor et sans toucher à un chiffre d’équilibrage, à une hitbox, au coop de la v1.33.1 ni au gardien de la v1.34.0. ÉCLAIRAGE ET MATIÈRES : les sept ambiances (renderData.ts) gagnent contraste (+0,08 à +0,09), saturation (+0,08 à +0,09), bloom plus large (seuil abaissé de 0,04 à 0,05) et un éclairage plus directionnel (ambiance −0,07 à −0,09, soleil +0,08 à +0,10, hémisphérique +0,04 à +0,08) en gardant teintes, brouillard et dôme de chaque chapitre ; carte PMREM d’environnement plus fine (256×128, horizon tranché, raie spéculaire) pour des reflets plus nets sur l’acier ; surfaces PBR du décor plus polies (rugosité abaissée, environnement rehaussé) ; halo des objets décoratifs plus réfléchissant ; accentuation légère (masque flou 4 voisins, 0,32) dans la passe de composition. EFFETS : éclat de bouche et d’impact coloré par instance et plus long (0,09 s), traçantes plus épaisses et plus lumineuses (0,085 s par défaut), étincelles plus grandes avec couleur par particule, impact mural par famille d’arme (fx.impact : gerbe + éclat, onde pour les tirs lourds), explosions avec cœur blanc-chaud séparé, taille proportionnelle au rayon, anneau et lumière plus larges, gerbe de 20 + rayon étincelles, fumée plus dense ; morts d’ennemis avec onde, éclat et étincelles, explosion pour les boss et élites. SILHOUETTES : armures voxel des ennemis en Phong (reflet spéculaire discret) au lieu de Lambert, armes plus polies (acier, chrome, laiton) avec accent et lentille plus lumineux — géométrie, hitbox et collisions inchangées. HUD : police à chasse nette (Consolas en tête de pile), panneaux en dégradé avec liseré rouge (santé, dash, bras) et gris acier (arme), segments de vie et crans de dash en dégradé avec lueur, jauge de style et recharge d’arme plus lisibles, réticule contrasté. CIEL ET AMBIANCE : dôme céleste à dégradé plus profond, deux bandes de brume lentes, halo solaire en trois paliers et deux couches d’étoiles ; 180 particules d’air par chapitre (poussière, braises montantes en Fournaise, cendres, grains froids) dans un seul Points (un appel de dessin) ; halos du décor qui respirent légèrement. TRAME : mesure unique ciblée sur 6-06 en HAUTE (Chromium cloud, ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6), rAF coupé) : 9,8 ms de médiane / 22,8 ms de p95, 279 appels, 76 480 triangles, 46 programmes ; build v1.35 en ligne remesuré juste après sur le même poste : 9,5 / 16,5 ms, 275 appels, 76 372 triangles — l’écart de +0,3 ms de médiane est dans le bruit de l’hôte, et les deux restent sous le budget de 13 ms. CAPTURES : trois paires avant (jeu en ligne v1.35) / après (build v1.36) au même endroit à 1440×900 : 5-01 LE PANTHÉON (jour), 4-01 L’ABÎME (sombre), 1-03 LE CONVOYEUR (explosion, traçantes, étincelles, impact). Vérifié dans le navigateur cloud : 0 erreur console. Aucun chiffre d’équilibrage modifié.",
  },
  {
    state: 'FAIT',
    name: 'v1.35 : TRAME DE LA SALLE 6-06 EN HAUTE — BARRES LUMINEUSES FUSIONNÉES PAR TEINTE ET OPACITÉ, CARTE D’OMBRE CUITE UNE FOIS, DÉCOR INCHANGÉ',
    detail:
      "Le module de jeu passe en v1.35.0. PERFORMANCE — SALLE 6-06 (chapitre 6, LA MACHINE-MONDE) EN QUALITÉ HAUTE : seule salle au-dessus du budget de 13 ms au tableau trame v1.32 (16,5 ms de médiane, 28,6 ms de p95, 328 appels, 84 232 triangles), la 6-06 ne perd aucun décor (mêmes volumes, mêmes matériaux, mêmes teintes, mêmes lampes, même post-traitement). Les barres lumineuses (lightBar dans level.ts, 150 sites d’appel) créaient un matériau et un maillage par barre : elles sont maintenant fusionnées par niveau, teinte et opacité dans mergeStaticGeometry, comme les autres décors unis (un appel de dessin par famille de barres au lieu d’un par barre). En HAUTE, la carte d’ombre PCF doux 2048² de la lumière directionnelle — seule lumière qui projette une ombre, seuls des décors immobiles en portent — est cuite une fois par niveau et par qualité, puis recuite quand le joueur s’éloigne de plus de 4,5 m du point de bake (même direction, même frustum ±17 m, même ombre). Mesuré dans le navigateur cloud (Chromium 158, canvas et rendu interne 1440×900, profile(16, 6), onglet de jeu seul, qualité HAUTE) : 6-06 13,2 ms de médiane / 25,8 ms de p95 (remesure du build v1.34.0 avant changements : 11,9 / 33,2 ms ; tableau publié v1.32 : 16,5 / 28,6 ms), 328 → 277 appels de dessin, 84 232 → 76 468 triangles, 49 → 29 programmes ; 4-03 7,3 / 9,3 ms (326 → 254 appels) ; 5-06 6,4 / 7,8 ms (429 → 308 appels) ; 7-05 : compteurs 281 → 222 appels et 72 818 → 66 578 triangles, médiane non retenue (hôte partagé saturé pendant les deux passages). Le profil par sous-système en 6-06 : update 2,2 ms, passe de scène 9,2 ms, post-traitement 0,2 ms au total (bloom 0,1 ms, composition 0,1 ms, FXAA 0,0 ms) : le post-traitement n’est pas le coût. Pistes mesurées puis écartées : fusion des racines lourdes entre elles (quelques appels seulement), baisse des textures lointaines (aucune texture lointaine propre à la 6-06). La médiane de la 6-06 reste autour de 12–13 ms selon les passages (hôte partagé, ±1,5 ms) : le budget HAUTE de 13 ms est atteint à la limite, pas tenu avec une marge nette ; le reste du coût est le remplissage de la passe de scène (PBR, 4 lampes ponctuelles, ombre PCF doux, MSAA ×4) et le réduire demanderait de changer le rendu. Aucun chiffre d’équilibrage modifié ; coop v1.33.1, gardien de la v1.34.0 et décor de la 6-06 intacts.",
  },
  {
    state: 'FAIT',
    name: 'v1.34 : L’ŒIL DE LA FAILLE — 8e BOSS DE SALLE EN 4-08 (300 PV, SOIN +40 PV), REGARD BALAYANT, PAUPIÈRES ET LENTILLE DE FAILLE À CASSER POUR L’AVEUGLER',
    detail:
      "Le module de jeu passe en v1.34.0. BOSS DE SALLE : L’ABÎME (chapitre 4) reçoit un second gardien en 4-08 (index 37), L’ŒIL DE LA FAILLE — l’ŒIL DE LA FAILLE du décor de 4-08 (anneau d’obsidienne, prunelle cyan, liseré violet) devient le gardien : le décor s’efface quand la herse tombe et le boss 'faille' (enemies.ts) prend sa place au fond de l’arène, devant la herse. 300 PV, type zone, soin +40 PV, 8e boss de salle du musée (BOSS DE SALLE 0/8 à 8/8, 8 gardiens, chapitres 1 à 7, deux dans L’ABÎME). MÉCANIQUE : stationnaire ; PAUPIÈRES fermées = invulnérable (tous les tirs ricochent) ; REGARD : les paupières s’ouvrent, le regard balaie le sol de gauche à droite pendant 1,5 s — quatre cercles cyan dessinent la bande de 2,6 m verrouillée à la hauteur du joueur, la prunelle glisse et un marqueur blanc balaie la bande — puis frappe : 14 dégâts dans la bande (le coéquipier aussi) ; pause de 1 s, paupières refermées. L’objet de la salle, la LENTILLE DE FAILLE (monolithe d’obsidienne à pointe cyan, 6 PV, dans l’arène à droite), une fois brisée par les tirs, aveugle le gardien 6 s : paupières closes, prunelle éteinte, halo coupé, tous les dégâts passent ; à la fin de l’aveuglement la lentille se reforme. COOP : variante 8 dans le snapshot, télégraphes visibles des deux côtés (l’invité reçoit les quatre cercles cyan par tg et l’aveuglement par fb ; la lentille brisée par l’invité envoie le message coop « lens » à l’hôte). Aucun chiffre d’équilibrage existant modifié ; 40 espèces, 8 boss de salle, 70 niveaux.",
  },
  {
    state: 'FAIT',
    name: 'v1.33.1 : COOP — DÉLAI D’ÉCHEC PORTÉ À 30 S, COURTIER PEERJS ET STUN PUBLICS CONSERVÉS, AUCUN RELAIS TURN (RÉSEAUX QUI BLOQUENT LE DIRECT)',
    detail:
      "Le module de jeu passe en v1.33.1. COOP — CONNEXION : rien ne change côté parcours (code court UMK-XXXX, courtier public PeerJS, trois STUN publics, WebRTC direct), mais le délai avant l’échec passe de 18 s à 30 s (6 s avec ?test=1&coopfail=1) pour laisser à la collecte des candidats et aux vérifications de connectivité le temps d’aboutir ; l’échec affiche ensuite la phrase claire existante avec RÉESSAYER (vérifier le code, essayer un autre réseau ou couper le VPN). Aucun relais TURN n’est configuré : les relais TURN publics gratuits sans compte ont été vérifiés avant d’être écartés — Metered Open Relay est arrêté (staticauth.openrelay.metered.ca ne répond pas ; openrelay.metered.ca résout vers 192.0.2.1, une adresse de test) et les serveurs TURN publics de PeerJS n’ont plus de DNS — et aucun serveur qui ne répond pas n’est écrit dans le code. Conséquence dite clairement dans le guide : certains réseaux (entreprise, NAT symétrique) bloquent la liaison directe entre les deux navigateurs et il faut alors un relais TURN, qui reste à choisir. Vérifié dans le navigateur cloud sans ?test=1 : code UMK-XXXX créé, invité qui tape le code en minuscules avec espaces et tiret en trop puis Entrée, hôte trouvé (CONNEXION…), puis échec clair de la liaison directe dans cette machine au bout de 30 s avec RÉESSAYER ; aucun candidat de type relay. Aucun chiffre d’équilibrage modifié.",
  },
  {
    state: 'FAIT',
    name: 'v1.33 : COOP REFAITE DE ZÉRO — CODE COURT UMK-XXXX, SIGNALISATION AUTOMATIQUE PAR LE COURTIER PUBLIC PEERJS, UN SEUL CHEMIN CRÉER / REJOINDRE, MODE CHOISI PAR L’HÔTE APRÈS LA CONNEXION',
    detail:
      "Le module de jeu passe en v1.33.0. COOP : l’entrée est refaite de zéro et remplace les deux textes techniques à copier-coller — page d’accueil → ▶ JOUER EN COOP → deux gros boutons, ◆ CRÉER UNE PARTIE et ▶ REJOINDRE UNE PARTIE. L’hôte reçoit un code court de 4 caractères sur 32 (sans I, L, O, 0 ni 1) affiché en très gros, UMK-XXXX (ex. UMK-4F7K), le bouton ⧉ COPIER LE CODE et l’état EN ATTENTE DU COÉQUIPIER… qui se met à jour tout seul ; l’invité n’a qu’un seul champ (majuscules automatiques, espaces, tirets en trop et collage complet acceptés, Entrée valide) et un seul bouton ▶ REJOINDRE. La signalisation est automatique par le courtier public PeerJS (0.peerjs.com, gratuit, sans inscription) : l’hôte réserve l’identifiant umk-xxxx ; trois serveurs STUN publics et le WebRTC DataChannel fiable restent pour le jeu, sans relais TURN ; délai 18 s (6 s avec ?test=1&coopfail=1). Les échecs affichent une phrase claire avec une action (réessayer, vérifier le code, essayer un autre réseau ou couper le VPN), jamais de message technique. On ne choisit plus le mode avant la connexion : le salon laisse ensuite l’hôte choisir parmi les 6 modes (CAMPAGNE, SURVIE, BOSS RUSH, FAILLE, DÉFI DU JOUR, ARÈNE) et l’invité voit le mode choisi. L’ancien parcours (codes UMK1O / UMK1A, bouton MENU COOP en double, entrées mortes) est retiré ; les options de test (lag, coopfail et local) restent derrière ?test=1. Vérifié dans le navigateur cloud : signalisation PeerJS réelle sans ?test=1 (code créé, hôte trouvé par le code tapé en minuscules avec espaces et tiret en trop puis Entrée, échec ICE clair dans cette machine), puis parcours complet et partie jouée en transport local de test explicite ?test=1&local=1 (deux onglets, jamais actif en usage normal) — salon connecté, mode CAMPAGNE, niveau 1-01 puis 1-02 lancés, instantanés reçus par l’invité, fin de salle NIVEAU TERMINÉ — 1-02 — LES CENDRES sur les deux écrans. La liaison WebRTC directe entre deux vraies machines reste à confirmer. Aucun chiffre d’équilibrage modifié.",
  },
  {
    state: 'FAIT',
    name: 'v1.32 : COOP ORBES EN CLOCHE DU JETEUR DIFFUSÉES À L’INVITÉ, REMPART ET VENTOUSE (40 ESPÈCES), CHAPITRES 5 À 7 ET SURVIE DÈS LA VAGUE 12, TRAME HAUT / MOYEN / BAS SUR 4-03, 5-06, 6-06 ET 7-05',
    detail:
      "Le module de jeu passe en v1.32.0. COOP : les orbes en cloche du JETEUR ne restent plus invisibles chez l’invité — l’hôte envoie dans chaque snapshot (champ lb de coopSendSnapshot) la position de chaque orbe en vol avec son altitude et sa cible au sol (x, y, z, cible x, cible z, rayon) ; l’invité les recrée dans le même pool (netApplyLobs), les interpole à chaque image (netUpdateLobsRemote) et dessine le cercle d’impact au sol (0xffe08a, rayon 2,2 m) dans un pool d’anneaux masqué en QUALITÉ BAS. Vérifié à deux pages de navigateur sur la même machine (hôte en 4-02, invité) : orbe visible et altitude qui descend (2,39 m puis 2,30 m), cercle au sol à 0,1 m du sol avec le rayon 2,2 m, disparition propre quand l’hôte n’a plus d’orbe en vol ; les mines du MINEUR (déjà diffusées par le champ ms) ont été vérifiées de la même façon à deux pages. ESPÈCES : le roster passe de 38 à 40 (28 historiques + 12 nouvelles) — REMPART (34 PV, 3,0 m/s, distance à pavois : garde 9 à 15 m, pavois frontal qui bloque les tirs légers venus de face hors état recover et hors étourdissement ; charge 1,4 s, visée figée à 0,9 s, rayon bleu dès 0,55 s, anneau au sol de 2,2 à 0,8 m ; orbe lourde de 16 dégâts à 22 m/s, parable, échelle 1,45 ; puis surchauffe 1,7 s, pavois ouvert, anneau doré, tous les tirs passent, tête comprise ; explosion, railcannon, corps à corps, environnement et renvoi percent le pavois à tout moment ; recharge 2,8 à 3,6 s ; 34 PV, 520 points, soin 22) et VENTOUSE (22 PV, 5,4 m/s, rampante : télégraphe 0,35 s avec cercle au sol de 1,2 à 3,4 m, saute et se colle au torse du joueur à 0,56 m si elle est à 4,6 m ou moins ; mèche 1,1 s (au moins 0,6 s) puis explosion de 3,4 m pour 18 dégâts au joueur, 18 × 0,8 au coéquipier, et 20 aux autres ennemis dans 3,4 m + leur rayon avec poussée de 7 m/s ; l’abattre pendant qu’elle est collée l’empêche d’exploser ; un dash la décroche : elle retombe à 2 m, étourdie 0,9 s, recharge 1,5 à 2,1 s, ou 1,8 à 2,4 s après un décrochage ; 470 points, soin 18). Modèles voxel et sprites ajoutés dans enemyModels.ts et enemySprites.ts. PLACEMENT : en dur dans HARDCODED_EXTRAS (game.ts), quatre niveaux par espèce dans les chapitres 5 à 7 — REMPART 5-08, 6-09, 7-05 et 7-08 ; VENTOUSE 5-03, 6-02, 6-08 et 7-02 — et dans le vivier de la Survie dès la vague 12 (REMPART 1 au plus, 2 dès la vague 16 ; VENTOUSE 2 au plus, 3 dès la vague 16). TRAME : nouveau relevé dans le navigateur cloud (Chromium 158, 1440×900, chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) », pas une mesure sur un GPU physique), boucle rAF coupée, profile(16, 6) sur 16 images après 6 de chauffe, médiane / p95 en ms : 4-03 HAUT 8,2 / 12,2 (326 appels, 65 k triangles) · MOYEN 8,5 / 13,6 (289 appels) · BAS 6,9 / 10,0 (202 appels) ; 5-06 HAUT 8,4 / 9,5 (429 appels, 74 k triangles) · MOYEN 9,9 / 18,7 (384 appels) · BAS 7,7 / 17,5 (250 appels) ; 6-06 HAUT 16,5 / 28,6 (328 appels, 84 k triangles, au-dessus du budget HAUT de 13 ms) · MOYEN 10,4 / 32,4 (292 appels) · BAS 6,6 / 8,4 (223 appels) ; 7-05 HAUT 7,8 / 11,6 (281 appels, 73 k triangles) · MOYEN 5,4 / 6,7 (242 appels) · BAS 5,4 / 19,2 (161 appels). CONTENU : 40 espèces, 7 boss de salle, 70 niveaux. Aucun PV, dégât ni seuil existant modifié.",
  },
  {
    state: 'FAIT',
    name: 'v1.31 : PASSE 3D DE L’ABÎME ET DU PANTHÉON, JOUTEUR ET JETEUR (38 ESPÈCES), CHAPITRES 4 À 7 ET SURVIE DÈS LA VAGUE 10, CAPTURES DES CHAPITRES 4 ET 5',
    detail:
      "Le module de jeu passe en v1.31.0. DÉCOR : passe 3D sur L’ABÎME (chapitre 4) et LE PANTHÉON (chapitre 5), les deux derniers vieux chapitres — L’ABÎME : ogives brisées d’obsidienne le long des deux parois (3 arcs de 5 segments par côté, liseré turquoise), grappes de cristaux de faille au sol (2 par paroi, violet et cyan), veines de faille au sol vers la herse, ŒIL DE LA FAILLE tournant au fond au-dessus du passage (anneau d’obsidienne, prunelle cyan) et lampes pulsées violette et cyan ; LE PANTHÉON : colonnes d’ivoire à chapiteau et bouclier d’or (3 par paroi) et deux colonnes libres par côté avec bannière pourpre ou dorée, vitraux hauts cintrés rose, turquoise et or à meneaux d’or avec traînée de lumière au sol (4 par paroi), sol doré à six liserés vers la herse, rose des vitraux tournante au fond (disque 2,0 m, huit rayons, cercle d’or 2,2 m), couronne de trois anneaux de lumière suspendue et lampes dorées et ivoire. Aucune collision ajoutée ; les volumes animés passent par trackHeavy (masqués en BAS) et les volumes fixes restent fusionnés par matériau au build. ESPÈCES : le roster passe de 36 à 38 — JOUTEUR (46 PV, mêlée : télégraphe 0,7 s, axe verrouillé à 0,42 s, charge en ligne droite à 21 m/s sur 24 m au plus, 16 dégâts au contact, poussée de 13 m/s, mur = arrêt et récupération 0,9 s, recharge 2,2 à 3,0 s) et JETEUR (26 PV, distance : garde 8 à 14 m, télégraphe 0,8 s avec cercle verrouillé de 2,2 m, orbe en cloche non parable qui retombe après 1,05 s pour 12 dégâts dans 2,2 m, recharge 2,4 à 3,2 s). PLACEMENT : en dur dans les chapitres 4 à 7, quatre niveaux chacun — JOUTEUR 4-03, 5-05, 6-05, 7-04 ; JETEUR 4-02, 5-04, 6-04, 7-03 — et dans le vivier de la Survie dès la vague 10. CONTENU : 38 espèces, 7 boss de salle, 70 niveaux. CAPTURES : deux vues en jeu du décor 3D des chapitres 4 et 5 — 4-03 pour L’ABÎME (ogives d’obsidienne à arêtes violette et turquoise, anneau-œil cyan et violet au fond, veines de faille au sol) et 5-05 pour LE PANTHÉON (colonnes d’ivoire à chapiteau d’or, bannières, couronne d’or, rose des vitraux au fond, vitrail sur le mur droit) — prises par window.__bfCapture() (shots/v131-*). Aucun PV, dégât ni seuil existant modifié ; aucun temps de trame re-mesuré : les chiffres restent ceux de la campagne v1.27 (rendu logiciel).",
  },
  {
    state: 'FAIT',
    name: 'v1.30 : LE BRASIER EN 1-09 (7 BOSS DE SALLE, 260 PV), DISPOSITION MÂCHOIRES DE PIERRE EN 1-07 ET 2-04, CAPTURES DU DÉCOR 3D DE PRÈS',
    detail:
      "Le module de jeu passe en v1.30.0. BOSS DE SALLE : le chapitre 1 LE PRÉLUDE reçoit le sien, LE BRASIER en 1-09 (260 PV, type zone, récompense soin +40 PV) — même herse, même récompense, compté au musée sur 7 et diffusé en coop (variante 7). Mécanique liée aux flammes du Prélude : FLAMBÉE (télégraphe 0,8 s, trait orange de 12 m, puis feu de 12 m sur 2,2 m de large, 12 dégâts) et BRAISES (télégraphe 0,9 s, trois cercles verrouillés, orbes de feu parables tombées du plafond, 10 dégâts chacune, 16 m/s). Les six autres gardiens et leurs PV sont inchangés ; le bestiaire reste à 36 espèces. DISPOSITION : MÂCHOIRES DE PIERRE (level.ts : ROOM_LAYOUT_NAMES, layoutBlocks, FORCED_LAYOUT), une seule nouvelle disposition appliquée en 1-07 et 2-04 — sept crocs de pierre bas en quinconce (quatre puis trois), pointe de basalte et lueur de braise, passage en zigzag ; 13 dispositions au total. DÉCOR : passe 3D du PRÉLUDE retouchée pour la lisibilité (côtes plus claires et plus larges, mâchoire de la gueule agrandie et liseré plus vif) ; aucune collision ajoutée. CAPTURES : trois vues de près du décor 3D, chapitres 1, 2 et 3 (shots/v130-*). CONTENU : 36 espèces, 7 boss de salle, 70 niveaux. Aucun temps de trame re-mesuré.",
  },
  {
    state: 'FAIT',
    name: 'v1.29 : QUATRE NOUVELLES ESPÈCES (RAFALE, SOURICIÈRE, BOUCLIER, SOUFFLET ; 36 AU TOTAL), CHAPITRES 1 À 4 ET SURVIE, CAPTURES DES CHAPITRES 1, 2 ET 3',
    detail:
      "Le module de jeu passe en v1.29.0. ESPÈCES : le roster passe de 32 à 36 — RAFALE (30 PV, tir en rafale : télégraphe 0,8 s puis trois orbes parables, 5 dégâts chacune, 0,16 s d’écart, recharge 2,4 à 3,0 s ; garde 9 à 15 m), SOURICIÈRE (26 PV, piège au sol : verrouille un point à 0,9 s, y arme un piège de 2 m pendant 7 s, 10 dégâts et ralentissement, deux actifs au plus, recharge 2,6 à 3,4 s), BOUCLIER (36 PV, pavois sur le flanc droit : bloque les tirs venant de droite, flanc gauche et dos nus, frappe au contact 9 dégâts, télégraphe 0,5 s, parryable) et SOUFFLET (28 PV, souffle : télégraphe 0,8 s, cône frontal de 6 m, 4 dégâts et une poussée de 15 m/s, recharge 2,6 à 3,4 s). PLACEMENT : en dur dans les chapitres 1 à 4, quatre niveaux par espèce — RAFALE 1-06, 2-05, 3-04, 4-03 ; SOURICIÈRE 1-08, 2-03, 3-08, 4-02 ; BOUCLIER 1-05, 2-06, 3-02, 4-09 ; SOUFFLET 1-07, 2-02, 3-07, 4-01 — hors salles des boss de salle 16, 28 et 34, et dans le vivier de la Survie dès la vague 12. CONTENU : 36 espèces, six boss de salle, 70 niveaux. CAPTURES : trois vues en jeu du décor 3D des chapitres 1 LE PRÉLUDE, 2 LE COFFRE et 3 LA FOURNAISE (shots/v129-*), prises par window.__bfCapture(). Aucun temps de trame re-mesuré : les chiffres restent ceux de la campagne v1.27 (rendu logiciel).",
  },
  {
    state: 'FAIT',
    name: 'v1.28 : PASSE 3D SUR LE PRÉLUDE (CHAPITRE 1), QUI REJOINT LE COFFRE ET LA FOURNAISE ; CONTENU CONFIRMÉ À 32 ESPÈCES ET SIX BOSS DE SALLE',
    detail:
      "Le module de jeu passe en v1.28.0. PASSE 3D : le chapitre 1 LE PRÉLUDE (la bouche de l’enfer) reçoit son décor — côtes de pierre rougeoyantes le long des deux parois (4 arcs de 5 segments prévus par côté), 2 braseros de fer à flamme orange par paroi, fentes de lave au sol qui serpentent jusqu’à la herse, et la gueule au fond (palais de pierre, 7 crocs, liseré de braise et halo). Aucune collision ajoutée ; la gueule et les côtes passent par trackHeavy et disparaissent en qualité BAS ; le reste est fusionné par matériau au build. Les chapitres 1, 2 (LE COFFRE) et 3 (LA FOURNAISE) ont désormais leur passe 3D, à côté de celles des chapitres 4 à 7. CONTENU : 32 espèces d’ennemis (GÉMEAU 30 PV, OUVREUR 34 PV, ÉPINE 26 PV, NOCTURNE 22 PV) et six boss de salle, un par chapitre 2 à 7 : LE VERROU 2-07 (190 PV, mêlée, munitions), LE VEILLEUR 3-09 (210 PV, tir, soin), LE BRISEUR 4-05 (280 PV), L’ŒIL DE SALLE 5-09 (270 PV), LA FORGE 6-07 (320 PV), LE LIEN 7-06 (300 PV). Aucun temps de trame re-mesuré : les chiffres restent ceux de la campagne v1.27 (rendu logiciel, pas un GPU réel) et aucun gain n’est promis.",  
  },
  {
    state: 'FAIT',
    name: 'v1.27 : QUATRE NOUVELLES ESPÈCES (GÉMEAU, OUVREUR, ÉPINE, NOCTURNE ; 32 AU TOTAL), DEUX BOSS DE SALLE AUX CHAPITRES 2 ET 3, PASSE 3D SUR LE COFFRE ET LA FOURNAISE, QUALITÉ MOYEN MESURÉE',
    detail:
      "Le module de jeu passe en v1.27.0. CAPTURE : le contexte WebGL garde son tampon de dessin (preserveDrawingBuffer) et Game.captureFrame() rend la trame, appelle gl.finish() puis lit canvas.toDataURL() ; les captures montrent enfin la scène 3D. ESPÈCES : quatre nouveaux types portent le roster à 32 — GÉMEAU (30 PV, dès 6-02, se dédouble à sa mort en deux moitiés liées de 12 PV : toucher l'une blesse l'autre, tuer l'une tue l'autre ; mêlée 6 dégâts, moitiés 9), OUVREUR (34 PV, dès 6-03, télégraphie 0,9 s puis ouvre un portail 0,9 s et fait sortir un FILTH, un STRAY ou une GUÊPE — deux invocations vivantes au plus, trois par vie), ÉPINE (26 PV, dès 6-05, ruée 9 dégâts ; chaque coup de mêlée porté sur elle déclenche une riposte à 8 dégâts dans 3,4 m, recharge 0,35 s ; les tirs ne la déclenchent pas), NOCTURNE (22 PV, dès 6-07, 9 dégâts ; son aura de 8 m éteint la lumière autour d'elle jusqu'à 78 %) ; toutes dans les viviers des chapitres 6 et 7 et en Survie à partir de la vague 14. BOSS DE SALLE : deux gardiens de plus dans ROOM_BOSSES, un par chapitre 2 et 3 — LE VERROU 2-07 (190 PV, mêlée, munitions) et LE VEILLEUR 3-09 (210 PV, tir, soin) — ; même herse, même récompense, musée 0/6 à 6/6, variantes coop 5 et 6. DESIGN : passe 3D sur le chapitre 2 LE COFFRE (casiers et porte de coffre, puits de lumière froide, reflets d'or, lingots) et le chapitre 3 LA FOURNAISE (gueules de four, tuyauteries, coulées de braise au sol, hotte), décor lourd masqué en BAS et retouché dans SURFACE_PBR (tuile, braise).",
  },
  {
    state: 'FAIT',
    name: 'v1.26 : RENDU ALLÉGÉ (FUSION STATIQUE, 3 À 4 FOIS MOINS D’APPELS DE DESSIN), QUATRE NOUVELLES ESPÈCES (HARPON, PENDU, RICOCHEUR, PAVIOS), BOSS DE SALLE (4 CHAPITRES, HERSE ET RÉCOMPENSE) ET PORTE DE CUIVRE ENRICHIE',
    detail:
      "Le module de jeu passe en v1.26.0. PERFORMANCE : le budget HAUT sous 13 ms est tenu sur 1-03, 4-03, 6-06 et 7-05 (médiane et p95) grâce à la fusion statique du décor (mesh par matériau au lieu d'un mesh par boîte, décors lourds compris), à la fusion des pièces des armes en vue subjective, au dôme de ciel dessiné en dernier et à des compteurs lisibles par sous-système (update, scène, bloom, composition, FXAA, total) exposés par profile(). BESTIAIRE : 28 espèces avec HARPON (contrôle, tire le joueur vers lui, télégraphe 0,8 s, 6 dégâts, corde rompue au dash ou par un mur), PENDU (colle au plafond, cercle de 2,2 m au sol, chute à 14 dégâts, 1,2 s au sol vulnérable), RICOCHEUR (orbe à 15 m/s, 8 dégâts, parryable, jusqu'à 3 rebonds sur les murs et le décor) et PAVIOS (pavois bloquant les tirs de face et de flanc, trois coups dans le dos le brisent et l'étourdissent 2,4 s) ; chapitres 5 à 7 et Survie à partir de la vague 12. BOSS DE SALLE : ROOM_BOSSES dans bossData.ts (BRISEUR 4-05, 280 PV, mêlée ; ŒIL DE SALLE 5-09, 270 PV, tir ; FORGE 6-07, 320 PV, zone ; LIEN 7-06, 300 PV, contrôle), une herse qui tombe et se relève, une récompense (soin, munitions ou crâne d'or), le musée les compte (BOSS DE SALLE 0/4) et la coop les diffuse. DÉCOR : Porte de Cuivre enrichie (structures de cuivre en couches, chaînes, câbles, poussière dorée, trois lectures de salle) et matériaux de L'ABÎME et de LA FOURNAISE rehaussés ; décor lourd masqué en BAS.",
  },
  {
    state: 'FAIT',
    name: 'v1.25 : LANCE-CUIVRE (6e ARME À FEU, TOUCHE 6, 3 MODES, SALLE CACHÉE DU 7-01), BRAS SUR B, TYPE D’ATTAQUE DES 70 BOSS ET QUALITÉ BAS CORRIGÉE',
    detail:
      "Le module de jeu passe en v1.25.0. LANCE-CUIVRE : le chapitre 7 reçoit sa sixième arme à feu (touche 6, famille 6 de catalog.ts ; 7e famille du catalogue avec l'ARC), un lance-cuivre à trois modes que l'on fait défiler en rappuyant sur 6 : FER CHAUD (tir simple, fer de cuivre chauffé à 7 dégâts, tête ×2, 60 m, cadence 0,30 s, recul sec ; alternatif DOUBLE FER en éventail à 5 + 5 dégâts pour 2 fers), COULÉE (tir chargé qui perce : clic gauche maintenu 0,85 s pour la charge pleine, relâchement = rayon qui perce jusqu'à 5 ennemis à 16 dégâts par cible, 80 m, recul violent, 2 fers ; alternatif FER FROID à 4 dégâts) et MARÉE DE FONTE (mode zone : glob de cuivre fondu en cloche, explosion 11 dégâts sur 3,2 m puis flaque de cuivre fondu sur 3,4 m pendant 4,2 s à 4,2 dégâts/s). Sa réserve est de 6 fers, rechargée d'un fer toutes les 1,1 s, affichée en six points dans le HUD ; vide : clic sec et toast EN RECHARGE. Trois modèles 3D distincts, six sons de cuivre, source de dégâts 'copper'. BRAS passe de la touche 6 à la touche B (7, 8, 9 = bras direct, X = bras suivant, F = frapper/parer inchangés) ; la roue des armes affiche « 6 · LANCE-CUIVRE » et « B · BRAS — POING ». ACQUISITION : le LANCE-CUIVRE se ramasse dans une salle cachée du 7-01 LE SEUIL DE CUIVRE (le mur du fond du sas est percé d'une porte basse de 1,8 m ; socle à x+5,2 / z 20,5, ramassage au contact à moins de 1,9 m) : déblocage définitif sauvegardé (bloodisfuel.copper.v1), toast « LANCE-CUIVRE DÉBLOQUÉ — TOUCHE 6 », +500 points, trois modes annoncés ; en campagne non débloquée, la touche 6 affiche « LANCE-CUIVRE VERROUILLÉ — SALLE CACHÉE DU 7-01 ». L'arme est offerte d'office en Arène (Boss Rush, défi du jour, arène personnalisée), Survie, FAILLE, boss secret, salle d'entraînement et coop (hôte et invité), et l'arme imposée aléatoire tire désormais sur 7 familles d'armes à feu (LANCE-CUIVRE compris). Sanctuaire : nouvelle amélioration LANCE-CUIVRE — DÉGÂTS (+6 % par niveau, 11 améliorations au lieu de 10). MIROIR : 8 couleurs de famille (LANCE-CUIVRE en 6, BRAS en 7). TYPE D'ATTAQUE DES 70 BOSS : bossData.ts porte désormais pour chaque boss un type d'attaque réel (attackType : tir, mêlée, zone, invocation, contrôle ou mixte ; attackTypes : toutes les catégories réellement exécutées, triées ; attackSummary : phrase courte avec les vrais nombres) : 38 tir, 10 mêlée, 2 zone (les deux inquisiteurs), 3 invocation (les trois invocateurs du chapitre 7), 17 mixte, 0 contrôle en type résumé (la téléportation est un complément chez les 70). Le musée du jeu affiche le type sous le nom de chaque boss rencontré et la phrase en infobulle ; le guide l'explique et propose un filtre par type. PERFORMANCE BAS : le plafond de lampes et de halos vaut pour toutes les qualités (3 / 3 / 2 lampes et 18 / 12 / 8 halos en HAUT / MOYEN / BAS ; avant, MOYEN et BAS allumaient toutes les lampes du niveau et 24 halos, plus que HAUT). Le Boss Rush garde son ordre (un boss sur 9, les 70 boss). Aucun dégât, PV ou seuil de niveau existant n'est modifié.",
  },
  {
    state: 'FAIT',
    name: 'v1.24 : CHAPITRE 7 LA PORTE DE CUIVRE (70 NIVEAUX, 70 BOSS, 57 CRÂNES), MÉTAMORPHE, INVOCATEUR, FONDEUR, SENTINELLE ZONE ET COURANT DE CUIVRE',
    detail:
      "Le module de jeu passe en v1.24.0. SEPTIÈME CHAPITRE : LA PORTE DE CUIVRE (niveaux 7-01 à 7-10, débloqué après les dix niveaux de la Machine-Monde), au-delà de la machine-monde, un lieu de cuivre et de passages : 7-01 LE SEUIL DE CUIVRE est une salle historique à portiques de cuivre et sceaux CUIVRE → VERT-DE-GRIS → BLANC, 7-02 à 7-10 sont des salles procédurales dont deux nouvelles dispositions (PASSAGES DE CUIVRE, HERSES DE CUIVRE) ; l'ambiance propre du chapitre s'appelle SEUIL DE CUIVRE (septième ambiance), le danger de salle est le COURANT (arcs électriques de cuivre, 2,1 m), et les cinq crânes d'or (7-02, 7-04, 7-06, 7-08, 7-10) introduisent un nouveau type de secret, la HERSE DE CUIVRE. DIX BOSS DE 400 À 700 PV : LE GARDIEN DE CUIVRE 420, LE MÉTAMORPHE DE CUIVRE 430, LA FONTE DES CLOCHES 421, LE MAÎTRE DES PASSAGES 430, LE CHANGEUR DE PEAU 480, LE CHŒUR DES GOULOTTES 421, L'APPELANT D'ÉTAIN 483, LA PRESSE DES PORTES 429, LE SEIGNEUR DES SERRURES 504 et LA PORTE DE CUIVRE 700. Deux nouveaux archétypes : le MÉTAMORPHE (MUE : change de phase à chaque palier de PV — 75 %, 50 %, 25 % —, annonce sa mue, devient brièvement invulnérable puis accélère et change de motif) et l'INVOCATEUR (APPEL DES PORTES : télégraphie puis ouvre une porte de cuivre d'où sortent jusqu'à six renforts à la fois). PROPAGATION PARTOUT : 70 niveaux, 70 boss, 57 crânes ; arène personnalisée en base 71 (70 boss + aléatoire, 71^5 = 1 804 229 351 encodé sur 31 bits sans changer les 14 caractères, anciens codes toujours valides) ; Boss Rush sur les 70 boss (un boss sur 9) ; défi du jour parmi 70 ; onglets de notes, chronos et musée au chapitre 7 (70 boss, 57 crânes) ; NG+ jouable sur les dix niveaux du 7 avec un palier de titre à 60 victoires (SEIGNEUR DE LA PORTE +, entre MAÎTRE DE L'ABÎME + à 40 et EMPEREUR DE L'ABÎME + à 70). VINGT-QUATRIÈME ESPÈCE : le FONDEUR (chapitre 7, vague 11 de la Survie) télégraphie puis verse deux giclées de cuivre en fusion à 10 dégâts. TROISIÈME SENTINELLE : la SENTINELLE ZONE (teinte vert-de-gris) télégraphie 0,9 s puis pose un champ de force de 2,6 m pendant 4 s (6 dégâts toutes les 0,6 s, vitesse ×0,65) ; deux champs actifs au plus, aucun obstacle, elle ne bloque jamais le portail ; six niveaux : 6-03, 6-09, 7-02, 7-05, 7-08, 7-10. CARNET : 45 objectifs et 45 titres (PASSANT DE CUIVRE, MAÎTRE DES PORTES, CUIVRE DOUBLE, BRISE-MÉTAMORPHE, SILENCE D'INVOCATEUR). COOP : campagne du chapitre 7, FONDEUR, sentinelle ZONE comprise diffusés par l'hôte, télégraphes au sol des trois sentinelles dessinés chez l'invité et danger COURANT synchronisé (dégâts calculés par l'hôte). RENDU : le décor du chapitre 7 (herses-rouages, portiques de cuivre, chaudières, tuyauteries fusionnées, halos et buses plafonnés) reste dans le budget de performance de la v1.23 et disparaît en QUALITÉ BAS.",
  },
  {
    state: 'FAIT',
    name: 'v1.23 : QUALITÉ HAUT RENDUE À LA v1.21 SANS RETIRER LE DÉCOR, COOP VÉRIFIÉE À DEUX PAGES, SENTINELLE TIREUSE ET ESPÈCES v1.22 EN DUR',
    detail:
      "Le module de jeu passe en v1.23.0. PERFORMANCE HAUT : level.ts fusionne les géométries statiques par salle (tuyaux, caisses, barres de lumière, halos au sol, couronne, regard du moteur), passe les rouages et les cheminées de vapeur en InstancedMesh, ne rend que le niveau actif, limite les lampes locales aux 3 plus proches du joueur en HAUT, plafonne halos (18, coupés à 30 m), particules et buses de vapeur, et applique un culling par distance et par frustum aux petits décors ; aucun décor n'est retiré, et la QUALITÉ BAS reste inchangée ou meilleure. Mesures headless 1440×900 sur rendu logiciel (pas un GPU réel), médiane de 16 images après 4 images de chauffe : 1-03 9,3 ms, 2-03 12,4 ms, 3-03 12,0 ms, 4-03 8,6 ms, 5-03 12,7 ms, 6-03 9,7 ms en HAUT, soit 8,6 à 12,7 ms selon le chapitre, contre 13 à 19 ms avant la v1.23 (objectifs : 1-03 sous 18 ms, 4-03 sous 30 ms) ; 7,2 à 11,6 ms en BAS. CONTENU : deuxième type de sentinelle par chapitre, la SENTINELLE TIREUSE (VISÉE PERFORANTE télégraphiée 0,9 s puis orbe rapide à 12 dégâts, PLUIE DE BOULETS télégraphiée 0,8 s puis 3 orbes au sol à 8 dégâts chacun, tient 8 à 14 m, teinte cuivre), aux niveaux 3-06, 4-06, 5-06 et 6-05 ; la SENTINELLE brute reste en 3-03, 3-07, 4-04, 4-08, 5-04, 5-08, 6-04 et 6-08. Les quatre espèces de la v1.22 apparaissent en dur dans au moins un niveau par chapitre : FOUISSEUR ×2 en 2-06, SOSIE ×2 en 3-07 et ×1 en 4-07, AIMANT en 5-06, CARILLON en 6-08. Aucun dégât, PV ou seuil de note existant n'est modifié ; la sentinelle donne toujours un soin de +40 PV, appelé soin, sans réserve de munitions. COOP : les télégraphes au sol (SENTINELLE brute et tireuse, CARILLON, FOUISSEUR, AIMANT, ondes de choc) sont envoyés par l'hôte et dessinés chez l'invité par un pool de 28 anneaux, masqués en QUALITÉ BAS ; les dégâts restent calculés par l'hôte.",
  },
  {
    state: 'FAIT',
    name: 'v1.22 : QUATRE NOUVELLES ESPÈCES (23), SENTINELLES MINI-BOSS, DEUX BOSS PAR SALLE, DANGERS DE SALLE, DÉCORS POUSSÉS ET COOP COMPLÉTÉ',
    detail:
      "Le module de jeu passe en v1.22.0. Le bestiaire passe de 19 à 23 espèces, une par famille de chapitres : le FOUISSEUR (Coffre, 2-06 ; Survie vague 4) s'enfouit, verrouille la position du joueur, télégraphie un cercle puis érupte en zone et reste exposé 1 s ; le SOSIE (Fournaise, 3-07 ; vague 6) frappe au corps à corps et se scinde en deux sous-sosies à sa mort, sauf s'il est tué par explosion, rail ou tir à la tête ; l'AIMANT (Panthéon, 5-06 ; vague 7) télégraphie puis attire le joueur à lui, et casse au-delà de 16 m, sans ligne de vue ou au contact ; le CARILLON (Machine-Monde, 6-08 ; vague 10) télégraphie puis lance un anneau de choc au sol, évitable en sautant ou en esquivant. Les quatre entrent dans CHAPTER_POOLS et dans les vagues de la Survie. La SENTINELLE, mini-boss de salle des chapitres 3 à 6, porte une barre de vie à son nom, deux attaques télégraphiées (FRAPPE SISMIQUE, SALVE EN ÉVENTAIL) et donne 4 éclats de sanctuaire plus une chance de crâne d'or ou de soin (+40 PV) ; elle ne remplace pas le boss, ne bloque pas le portail et est synchronisée en coop. Deux niveaux à deux boss (3-05 avec le boss de 3-02, 5-07 avec celui de 5-02) partagent une arène élargie avec 60 % des PV chacun. Chaque chapitre gagne un danger de salle réutilisable, visible, télégraphié et éteint en QUALITÉ BAS (brûlures, broyeurs, forges, failles, lames, vapeur). Les salles des chapitres 1 à 5 reçoivent un habillage plus dense, masqué en BAS. Côté coop, l'invité voit les mines du Mineur et l'arc de la Bobine, HÔTE PARTI sans fermeture du canal passe de 30 s à 10 s, et l'arme imposée de l'arène verrouille les deux joueurs. Le carnet de chasse passe à 40 objectifs.",
  },
  {
    state: 'FAIT',
    name: 'v1.21 : COOP À 6 MODES, HÔTE PARTI, SALLES ET DÉCORS DES CHAPITRES 1 À 5, MINEUR ET BOBINE',
    detail:
      "Le module de jeu passe en v1.21.0. La COOP couvre six modes : CAMPAGNE, SURVIE À VAGUES, BOSS RUSH, FAILLE (l’hôte impose la graine et le code court — mêmes 3 secteurs, mêmes ennemis et même boss pour les deux), DÉFI DU JOUR (mêmes 5 boss et même modificateur imposés par l’hôte) et ARÈNE PERSONNALISÉE (même code d’arène, mêmes boss dans le même ordre et mêmes modificateurs, appliqués à la simulation de l’hôte). Hôte autoritaire, ennemis et boss ×1,5 PV, réanimation 3 s, bandeau et overlays de fin avec le mode et la graine ou le code ; rien ne s’enregistre en coop (classements, musée, chronos, médaille et meilleur code d’arène restent solo). Bascule d’hôte : sans relais TURN ni état partagé, pas de reprise de session — si l’hôte décroche en cours de partie, le coéquipier voit HÔTE PARTI avec le mode, la graine ou le code, le score courant, les éliminations et le temps, et un bouton pour revenir au menu relancer une session ; côté hôte, PARTENAIRE DÉCONNECTÉ propose de continuer en solo hors classement. Côté 3D, les chapitres 1 à 5 reçoivent chacun une nouvelle disposition de salle (CHICANE DES CÂBLES en 1-03, SALLE DES COFFRES en 2-10, LIGNE DES FORGES en 3-09, ÎLOTS SÉPARÉS en 4-07, COLONNADE CENTRALE en 5-10) et un habillage propre à leur ambiance avec buses de vapeur, lampes à arc et rouages ; le mode BAS masque le décor lourd et garde les lampes, le chapitre 6 ne change pas. Deux nouvelles espèces portent le bestiaire à 19 : le MINEUR (Coffre, 2-08 ; Survie vague 5) sème des mines de cuivre au sol qui s’arment puis explosent au contact du joueur, du coéquipier ou des ennemis proches, et la BOBINE (Machine-Monde, 6-07 ; Survie vague 9) télégraphie puis accroche un arc électrique continu tant que le joueur reste à portée et en ligne de vue. Le guide et le journal suivent (coop 6 modes, hôte parti, nouvelles salles, 19 espèces).",
  },
  {
    state: 'FAIT',
    name: 'v1.20 : LE CHAPITRE 6 PARTOUT, CARNET À 35 OBJECTIFS, MACHINERIE, VAPEUR ET LAMPES À ARC',
    detail:
      "Le module de jeu passe en v1.20 et fait entrer la Machine-Monde partout où les anciens chapitres étaient pris en compte : les étiquettes de chapitres du bestiaire couvrent les six chapitres, notes S/A/B/C et chronos (top 3 par catégorie), Nouveau Jeu +, Boss Rush (60 boss en boucle), défi du jour (5 boss sur 60), arène personnalisée (base 61, 60 boss sélectionnables dont L’Horloger et le Cœur de la Machine-Monde), médailles, musée à 60 boss et 52 crânes. Le carnet de chasse passe à 35 objectifs et 35 titres avec cinq objectifs du chapitre 6 : MÉCANICIEN, MAÎTRE DES ROUAGES, ROUAGE DOUBLE (Machine-Monde en NG+) et les deux boss BRISE-TEMPS (L’Horloger) et SILENCE DE CUIVRE (le Cœur de la Machine-Monde). Côté 3D, deux nouveaux décors réutilisables (buse de vapeur à jet périodique, lampe à arc locale qui pulse) et une nouvelle disposition de salle, la MACHINERIE CENTRALE (bâti central à grand rouage, quatre socles à rouages, vapeur et lampe), rejoignent rouages et chaudières dans la halle 6-01 et les salles du chapitre 6 ; le mode BAS masque le décor lourd et garde les lampes.",
  },
  {
    state: 'FAIT',
    name: 'CHAPITRE 6 v1.19 : LA MACHINE-MONDE, L’HORLOGER, LE CŒUR DE LA MACHINE-MONDE ET L’ENGRENAGE DORÉ',
    detail:
      "Le module de jeu passe en v1.19 avec un sixième chapitre complet, LA MACHINE-MONDE (niveaux 6-01 à 6-10), débloqué après les dix niveaux du Panthéon : dix boss inédits, dont deux nouveaux archétypes, L’HORLOGER (motif AIGUILLES DU TEMPS : deux puis quatre aiguilles de lames parables balaient l’arène en tour complet) et LE CŒUR DE LA MACHINE-MONDE (motif SURCHARGE : pulsations d’orbes en anneau et pluie ciblée). Cinq crânes d’or seulement, dont le nouvel engrenage doré à libérer de ses trois sceaux, une ambiance inédite CŒUR DE CUIVRE (lumière, brouillard, étoiles, étalonnage) et des salles retravaillées : rouages muraux qui tournent, chaudières de cuivre, plateau-rouage suspendu, éclairage local turquoise. La COOP couvre les 60 niveaux, et le guide suit : tableau des 60 niveaux, fiches des boss, ambiances, crânes et journal.",
  },
  {
    state: 'FAIT',
    name: 'COOP v1.18 : CAMPAGNE, SURVIE ET BOSS RUSH À DEUX, BOMBARDIER, LAMEUR ET INQUISITEUR',
    detail:
      "Le module de jeu passe en v1.18. La COOP (pair-à-pair direct WebRTC + STUN public, codes copiés-collés, hôte seul qui fait autorité) couvre désormais trois modes : la campagne classique (60 niveaux), la Survie à vagues sans fin et le Boss Rush. Le panneau COOP du menu laisse l’hôte choisir le mode puis lancer ; l’invité reçoit le départ, les vagues, le palier, le boss en cours et le score. Mêmes règles partout : ennemis et boss ×1,5 PV (y compris les boss du Rush), réanimation 3 s à côté du coéquipier au sol, les deux au sol = fin du run, et rien ne s’enregistre (hors classement : aucun musée, chrono, carnet, éclat, record, médaille ni classement de Survie ou de Rush). Les overlays de fin indiquent la vague terminée ou les boss vaincus, le palier atteint et le score à deux. Les options de test ?lag et ?coopfail ne s’activent plus qu’avec ?test=1. Contenu : deux nouvelles espèces — Bombardier (mortier : ses orbes enflammés tombent du plafond autour du joueur, parables) et Lameur (assassin qui se téléporte à portée de lame, frappe parayable puis se replie) — entrent dans les salles du Coffre à l’Abîme et dans la Survie ; un nouveau boss, l’Inquisiteur (SENTENCE DE FEU : croix d’orbes en pluie, doublée et téléportée en phase 2, anneaux VERDICT DE FEU en renfort), remplace le style de combat des niveaux 3-03 et 5-04 sans changer leurs noms, leurs fiches ni leurs phases 2.",
  },
  {
    state: 'FAIT',
    name: 'RENDU 3D POUSSÉ, QUALITÉ BAS / MOYEN / HAUT, 5 NOUVELLES ESPÈCES ET 3 NOUVEAUX BOSS',
    detail:
      "Le module de jeu passe en v1.16. Rendu : luminaires, brouillard, dôme céleste et étalonnage propres à chaque chapitre, post-traitement HDR (bloom séparable, tone mapping filmique, aberration chromatique, grain, vignette, FXAA et MSAA en qualité haute), matériaux PBR (reflets d'environnement PMREM, métaux, relief procédural), plafonds à oculus laissant voir le ciel, arches, colonnes engagées, câbles, bannières, débris et puits de lumière dans les salles, ombres portées en qualité haute, lumières dynamiques des explosions et des tirs lourds, fumée, brûlures au sol et douilles de laiton. Le réglage QUALITÉ (bas / moyen / haut) est mémorisé et détecté automatiquement sur mobile et machines modestes. Monstres : cinq nouvelles espèces — Guêpe (volante en orbite, rafales de dards), Martyr (explose après une mèche de 1,1 s), Baliste (sniper à faisceau perforant), Bélier (charge droite qui s'étourdit sur les murs) et Tisseur (invoque des Filths derrière un voile qui absorbe les petits tirs) — entrent progressivement dans les salles du Prélude au Panthéon et dans la Survie, avec modèles voxel et sons dédiés. Boss : trois nouveaux archétypes — Titan (FRAPPE SISMIQUE), Oracle (DÉCRET RADIANT) et Duelliste (DANSE DES LAMES) — remplacent le style de combat de six niveaux (1-08, 2-08, 3-09, 4-07, 4-09, 5-08) sans changer leurs noms, leurs fiches ni leurs phases 2.",
  },
  {
    state: 'FAIT',
    name: 'DUEL CONTRE LE FANTÔME, ÉCARTS AUX PORTES ET CHRONOS (TOP 3 PAR NIVEAU)',
    detail:
      "Le mode MIROIR gagne un DUEL dans l'écran de pause : le fantôme devient un rival visible (palette orange) avec une barre d'avance ou de retard ±3 s, et l'écart s'affiche aussi à chaque franchissement de porte du niveau (sas, arène, boss, porte scellée), puis en note de fin. L'écran CHRONOS du menu des niveaux montre les 3 meilleurs temps de chaque niveau pour chaque catégorie (normal, NG+, mutateurs), avec la note obtenue et un bouton pour rejouer le fantôme de ce record : le rejeu force la même catégorie de mode en mémoire, active le duel et n'écrit dans aucune sauvegarde des autres modes. Les libellés d'état (AVANCE, RETARD, ÉGAL, HORS TRAJECTOIRE), les couleurs, l'en-tête et la taille d'échantillon du format de fantôme vivent dans un module pur partagé, game-src/src/game/mirrorData.ts, lu par le jeu et par le guide du site ; les chronos tiennent dans une seule nouvelle clé locale, bloodisfuel.chronos.v1, les préférences MIROIR et DUEL restant dans bloodisfuel.mirror.v1.",
  },
  {
    state: 'FAIT',
    name: 'MIROIR, POPUPS DE STYLE ACTIFS ET MODULE DE STYLE PARTAGÉ',
    detail:
      "Le mode MIROIR équipe chaque niveau normal d'un fantôme : le jeu enregistre le parcours du meilleur temps (positions, visée, actions et arme, échantillonnés 20 fois par seconde) et le rejoue en silhouette translucide au lancement suivant, avec un indicateur d'avance ou de retard en secondes et un bouton dans le HUD, bouton dans l’écran de pause ou touche H pour masquer le fantôme. Le fantôme se met à jour quand le meilleur temps est battu, avec des records séparés par catégorie (normal, NG+, mutateurs). Les popups de style de weapons.ts (ricochet, pump charge jump, chaîne électrique, aimant, explosion multiple, parry, knuckleblaster, boule de feu) ajoutent désormais leurs points à la jauge de style. La liste des gains et les règles du StyleSystem vivent dans un module pur partagé, game-src/src/game/style/styleData.ts, importé directement par le jeu, StyleSystem, weapons.ts et le guide du site.",
  },
  {
    state: 'FAIT',
    name: 'SANCTUAIRE, ÉCLATS PERMANENTS ET TOP 5 D’ARÈNE SÉPARÉS',
    detail:
      "Le SANCTUAIRE s'ouvre dans le menu, à côté de l'arène personnalisée : les éclats gagnés en fin de run (selon le mode et le rang, jamais payants) s'achètent en améliorations permanentes — vie maximale (+10 PV par niveau), recharge de parade (-8 % par niveau), vitesse de déplacement (+4 % par niveau), gain d'éclats (+10 % par niveau) et une amélioration de dégâts (+6 % par niveau) pour chacune des six familles d'armes à feu. Chaque amélioration est plafonnée au niveau 5, le total d'éclats gagnés et dépensés est affiché, un bouton de réinitialisation rend tous les éclats dépensés, et les bonus actifs s'affichent dans la pause. La sauvegarde locale est séparée. Le TOP 5 des arènes personnalisées est désormais séparé en deux listes : une sans mutateurs et une avec mutateurs, et le rang local en fin de run suit la même catégorie.",
  },
  {
    state: 'FAIT',
    name: 'ARÈNE PERSONNALISÉE ET FAILLE RELEVÉE',
    detail:
      "Le générateur d'arène personnalisée permet de composer un enchaînement de 1 à 5 boss parmi les 60, dans l'ordre choisi, avec des emplacements de boss aléatoires et des mutateurs de difficulté. Un code court de 14 caractères (XXXX-XXXX-XXXX-XX) encode la graine, la séquence et les mutateurs : il rejoue exactement la même arène, y compris le tirage des boss aléatoires, et chaque code conserve son meilleur score avec un classement local. L'arène se joue en une vie, sans Nouveau Jeu +. Les seuils de score de la FAILLE sont relevés aux paliers II (B 20 000, A 50 000, S 105 000, P 235 000) et III (B 28 000, A 70 000, S 145 000, P 320 000). Le « tir à la tête » du carnet reste compté en éliminations à la tête, et le premier titre ne s'équipe plus automatiquement après un choix ou un retrait du joueur.",
  },
  {
    state: 'FAIT',
    name: 'CARNET DE CHASSE, FAILLE À PALIERS ET RECORDS MUTATEURS',
    detail:
      "Le carnet de chasse ajoute 30 objectifs suivis automatiquement pendant le jeu (éliminations par arme, niveaux sans dégât, parades, boss sans parade, secteurs de FAILLE, Boss Rush, Survie, défi du jour, épreuves...). Chaque objectif validé annonce sa récompense et débloque un titre à choisir parmi ceux obtenus ; le titre équipé s'affiche dans le menu, et le carnet complet est visible dans le musée avec sa sauvegarde locale séparée. La FAILLE propose trois paliers de difficulté (PALIER I, II, III) choisis avant le run, avec des seuils de score distincts et un meilleur score par graine et par palier. Un run Nouveau Jeu + avec mutateurs s'enregistre aussi dans la carte mutateurs, en plus du record NG+, et le record mutateur d'un niveau s'affiche en badge sur la carte du niveau.",
  },
  {
    state: 'FAIT',
    name: 'FAILLE, RECOMMENCER LE RUN ET RECORDS SÉPARÉS',
    detail:
      "Le mode FAILLE génère trois secteurs puis un boss à partir d'une graine : les 10 espèces d'ennemis de tous les chapitres se répartissent sur les trois secteurs, avec élites et PV croissants, puis un des 50 boss est tiré par la graine. La graine est affichée en fin de run, un code court de 6 caractères (ex. K7M2QX) permet de rejouer exactement la même faille, et le meilleur score est enregistré par graine avec un classement local. Une seule vie, sans mutateurs ni Nouveau Jeu +. Les notes S, meilleurs temps de niveau, crânes et médailles du Boss Rush sont désormais séparés entre runs normaux et runs avec mutateurs, sans toucher à la complétion du musée. En pause du Boss Rush, du défi du jour, de la Survie, du boss secret et de la FAILLE, « RECOMMENCER LE RUN » relance le run en cours au lieu de quitter vers le site.",
  },
  {
    state: 'FAIT',
    name: 'SURVIE, BOSS SECRET ET TIRAGE AU SORT',
    detail:
      "La Survie à vagues est un mode sans fin dans l'arène du Prélude : des vagues d'ennemis de plus en plus nombreuses et résistantes (élites et espèces dures dès les vagues 4 à 10), un palier toutes les trois vagues qui renforce dégâts, vitesse et cadence, un bonus de score par vague nettoyée, un meilleur score enregistré, un classement local et un écran de fin à la mort. Le boss secret — l'Écho du Trône — se débloque seulement quand le musée est complet à 100 % : il s'affronte dans la nef dorée du Panthéon, avec son propre modèle voxel, son motif spécial, son écran de fin dédié, ses victoires et son meilleur temps. « Arme imposée » tire désormais au sort une famille d'arme au départ (revolver, shotgun, nailgun, railcannon, lance-roquettes ou ARC), annoncée à l'écran. Enfin, les runs joués avec mutateurs ont leur propre classement local, séparé des runs normaux (Boss Rush et Survie), pour que les records restent justes.",
  },
  {
    state: 'FAIT',
    name: 'MUTATEURS, ÉPREUVES ET CHRONOS',
    detail:
      "Cinq mutateurs de difficulté combinables avant un niveau ou le Boss Rush : pas de soin (×1,25), ennemis rapides (×1,25), boss enragés (×1,3), arme imposée — revolver verrouillé (×1,3) — et une seule vie (×1,5, sans effet en Rush). Leur multiplicateur de score combiné s'affiche dans le menu, le HUD et les écrans de fin, et la sélection est mémorisée. Trois épreuves à part — sans être touché, contre la montre (temps cible du record S) et corps à corps uniquement — ont chacune leur réussite, leur écran de fin et leurs records dédiés, sans toucher aux records de niveau. Chaque niveau enregistre enfin son meilleur temps, affiché à la fin du niveau et dans le musée pour les cinquante niveaux.",
  },
  {
    state: 'FAIT',
    name: 'LE PANTHÉON — CHAPITRE 5',
    detail:
      "Dix niveaux post-game et dix boss inédits, débloqués après les quarante niveaux : une cathédrale d'ivoire et d'or (nef sous le trône, colonnes à chapiteau doré, couronne tournante), trois sceaux à activer dans l'ordre jaune → rose → turquoise, un crâne d'or secret et son propre écran de fin, jusqu'à Gabriel, l'Ange au sommet. Le jeu compte désormais cinquante niveaux, cinq chapitres, cinquante boss et quarante-sept crânes d'or.",
  },
  {
    state: 'FAIT',
    name: 'MUSÉE, ENTRAÎNEMENT, ARC ET CROISÉ',
    detail:
      "Le menu s'enrichit d'un musée : boss rencontrés et vaincus, crânes trouvés par chapitre, médailles, records et temps, compteurs de carrière et écran de complétion à 100 %. La salle d'entraînement rouvre l'arène du Prélude avec trois cibles mobiles, toutes les armes en main libre et aucun score. Côté combat : le canon à arcs ARC (touche 0) et ses variantes Tesla (éclair en chaîne, décharge circulaire) et Orage (foudre longue portée, orage ramifié), plus le Croisé, un chevalier à bouclier frontal qui bloque cinq tirs avant de céder — il faut le prendre de flanc, au corps à corps, à la railcannon ou à l'explosif.",
  },
  {
    state: 'FAIT',
    name: 'MÉDAILLES, PALIERS ET CONFORT',
    detail:
      "Les médailles du Boss Rush et celles du Défi du jour sont suivies séparément (Rush : cinq médailles jusqu'au palier 10 ; Défi : bronze, argent et or aux paliers 2, 4 et 6, soit 2e, 4e puis 5e boss), avec un total commun affiché dans le menu, et le classement local gagne un tableau par palier (les trois meilleurs runs de chaque palier, en plus du top 5 global). Côté confort : cibles tactiles agrandies, HUD mobile plus lisible et option « mouvements réduits » (secousses caméra et animations d'interface coupées, activée aussi par la préférence système).",
  },
  {
    state: 'FAIT',
    name: 'SALLES VARIÉES',
    detail:
      "Chaque zone générée prend l'une des dispositions de base — salle ouverte, piliers, couloir central, galeries surélevées — qui change la couverture, les lignes de tir, les apparitions et les secrets ; la v1.20 a ajouté la MACHINERIE CENTRALE pour le chapitre 6 (bâti central et quatre socles de rouage) et la v1.21 une disposition propre à chacun des chapitres 1 à 5 : CHICANE DES CÂBLES (Prélude, 1-03), SALLE DES COFFRES (Coffre, 2-10), LIGNE DES FORGES (Fournaise, 3-09), ÎLOTS SÉPARÉS (Abîme, 4-07) et COLONNADE CENTRALE (Panthéon, 5-10), chacune avec son décor (buses de vapeur, lampes à arc, rouages) adapté à son ambiance. La v1.22 pousse cet habillage (tuyauteries, caisses et fûts, halos au sol, couronne suspendue, buse de vapeur, props de chapitre), ajoute un danger de salle par chapitre (brûlures, broyeurs, forges, failles, lames, vapeur), éteint en QUALITÉ BAS, et une SENTINELLE mini-boss dans certaines salles des chapitres 3 à 6. Le nom de la salle s'affiche sur le carton d'entrée.",
  },
  {
    state: 'FAIT',
    name: 'MOTIFS DE PHASE 2',
    detail:
      "Chaque archétype de boss lance désormais son propre motif en phase 2 : anneaux de projectiles parables, ruées enchaînées et téléportations intercalées (Croix céleste, Triple marteau, Essaim en spirale…). Les projectiles parables se renvoient ; parer le boss l'étourdit et coupe le motif en cours.",
  },
  {
    state: 'FAIT',
    name: 'NOUVEAU JEU +',
    detail:
      "Débloqué après les quarante niveaux : ennemis et boss à ×1,6 PV, ×1,3 dégâts, 12 % plus rapides, cadence ×1,14 ; score ×1,25, anneaux en double couronne, records NG+ séparés et cinq titres, de Pionnier de l'Abîme + à Maître de l'Abîme +.",
  },
  {
    state: 'FAIT',
    name: 'BOSS RUSH',
    detail:
      "L'arène de fin, ouverte après les quarante niveaux : un enchaînement sans fin de boss, un palier toutes les trois victoires (PV ×1,25 par palier sur les dix premiers), des anneaux en double couronne dès le palier 5 et un record de score, du rang C au rang P.",
  },
];

export const simChapters: SimChapter[] = [
  {
    num: '01',
    name: 'PRÉLUDE',
    subtitle: 'THE MOUTH OF HELL',
    codes: '1-01 → 1-10',
    color: '#ff5a3a',
    origin: 'THÈME EMPRUNTÉ · NIVEAUX ORIGINAUX',
    text: "Le seuil : la mine historique du Prélude ouvre la campagne, puis neuf zones originales (Les Cendres, Le Convoyeur, Salle des Pistons, Le Ventre, Ascenseur Zéro…).",
  },
  {
    num: '02',
    name: 'LE COFFRE',
    subtitle: 'GREED / THE VAULT',
    codes: '2-01 → 2-10',
    color: '#5ac8ff',
    origin: 'THÈME EMPRUNTÉ · NIVEAUX ORIGINAUX',
    text: "Coffres, comptes, archives et chambres fortes : le simulateur réinterprète Greed en banque-fortin. Aucun de ces niveaux n'existe dans ULTRAKILL.",
  },
  {
    num: '03',
    name: 'LA FOURNAISE',
    subtitle: 'HERESY / THE FURNACE',
    codes: '3-01 → 3-10',
    color: '#ff9a40',
    origin: 'THÈME EMPRUNTÉ · NIVEAUX ORIGINAUX',
    text: "Fonderie, creuset, métal en fusion, cheminée : sa version de Heresy, avec ses propres salles et ses propres boss.",
  },
  {
    num: '04',
    name: "L'ABÎME",
    subtitle: 'TREACHERY / THE ABYSS',
    codes: '4-01 → 4-10',
    color: '#b46cff',
    origin: 'THÈME EMPRUNTÉ · NIVEAUX ORIGINAUX',
    text: "Le chapitre final de la campagne. Il imagine sa propre couche IX alors que la vraie Treachery n'est pas sortie : dix niveaux et dix boss inédits, jusqu'au Cœur de l'Abîme.",
  },
  {
    num: '05',
    name: 'LE PANTHÉON',
    subtitle: 'PRIDE / THE PANTHEON',
    codes: '5-01 → 5-10',
    color: '#ffe08a',
    origin: 'POST-GAME · CRÉATION ORIGINALE',
    text: "Le chapitre post-game, débloqué après les quarante niveaux : une cathédrale d'ivoire et d'or au-dessus de l'Abîme, ses dix niveaux et dix boss, ses crânes d'or et son écran de fin. Le thème de l'Orgueil sert de cadre, tout le reste est original.",
  },
  {
    num: '06',
    name: 'LA MACHINE-MONDE',
    subtitle: 'THE WORLD-ENGINE',
    codes: '6-01 → 6-10',
    color: '#5af0e0',
    origin: 'CHAPITRE FINAL · CRÉATION ORIGINALE',
    text: "Le chapitre de l'horloge qui fait tourner l'enfer, débloqué après les dix niveaux du Panthéon : ses rouages, ses chaudières et son Cœur. Dix niveaux, dix boss dont L'Horloger et le Cœur de la Machine-Monde, cinq crânes d'or (dont un engrenage doré) et l'ambiance Cœur de cuivre.",
  },
  {
    num: '07',
    name: 'LA PORTE DE CUIVRE',
    subtitle: 'THE COPPER GATE',
    codes: '7-01 → 7-10',
    color: '#d98a4a',
    origin: 'CHAPITRE FINAL · CRÉATION ORIGINALE',
    text: "Le septième et dernier chapitre, débloqué après les dix niveaux de la Machine-Monde : au-delà des rouages, un lieu de cuivre et de passages, fait de portiques, de herses et de serrures. Dix niveaux, dix boss de 420 à 700 PV (dont le métamorphe, qui change de phase à chaque palier de PV, et l'invocateur, qui ouvre des portes à renforts), cinq crânes d'or dont un nouveau type de secret (la herse de cuivre), le danger de courant et l'ambiance Seuil de cuivre.",
  },
];

export const abyssLevels: AbyssLevel[] = [
  { code: '4-01', name: "L'ABÎME", boss: 'LE CHŒUR DES NOYÉS' },
  { code: '4-02', name: 'LES FOSSES', boss: 'LE SERPENT DES ABYSSES' },
  { code: '4-03', name: 'LE LAC NOIR', boss: 'LE GARDIEN D’OS' },
  { code: '4-04', name: 'LES CLOCHES', boss: 'LA MÈRE DES PROFONDEURS' },
  { code: '4-05', name: 'LE LABYRINTHE', boss: 'LE JOAILLIER' },
  { code: '4-06', name: 'SANS FOND', boss: 'LE FOUR DES ABYSSES' },
  { code: '4-07', name: 'LE SILENCE', boss: 'L’HYMNE FUNÈBRE' },
  { code: '4-08', name: 'LES NOYÉS', boss: 'LA VOUIVRE NOIRE' },
  { code: '4-09', name: 'LA DERNIÈRE PORTE', boss: 'LE VEILLEUR' },
  { code: '4-10', name: 'LE CŒUR DE L’ABÎME', boss: 'LA FORGE NOIRE' },
];

export const pantheonLevels: AbyssLevel[] = [
  { code: '5-01', name: 'LE PANTHÉON', boss: 'L’ARCHANGE DÉCHU' },
  { code: '5-02', name: 'LES COLONNES', boss: 'LE PORTIER DU CIEL' },
  { code: '5-03', name: 'LE CHŒUR DE MARBRE', boss: 'LE TRÉSORIER CÉLESTE' },
  { code: '5-04', name: 'LA NEF BLANCHE', boss: 'LA REINE DES ANGES' },
  { code: '5-05', name: 'LES GRANDES ORGUES', boss: 'LE SERPENT DE LUMIÈRE' },
  { code: '5-06', name: 'LA COURONNE', boss: 'L’ENCENSOIR' },
  { code: '5-07', name: 'LE TRÔNE VIDE', boss: 'LE CHŒUR DES ÉLUS' },
  { code: '5-08', name: 'LES MARCHES D’OR', boss: 'LE GARDIEN DU TRÔNE' },
  { code: '5-09', name: 'LE SANCTUAIRE', boss: 'L’AIGLE DE FEU BLANC' },
  { code: '5-10', name: 'L’ŒIL DE DIEU', boss: 'GABRIEL — L’ANGE AU SOMMET' },
];

/** Chapitre 6 — La Machine-Monde : niveaux 6-01 à 6-10 et leur boss, lus dans levels.ts et bossRoster.ts. */
export const machineLevels: AbyssLevel[] = LEVEL_META.slice(simMachineStart, simCopperStart).map((meta) => ({
  code: meta.code,
  name: meta.name,
  boss: bossIdentityForLevel(meta.index).name,
}));

/** Chapitre 7 — La Porte de Cuivre : niveaux 7-01 à 7-10 et leur boss, lus dans levels.ts et bossRoster.ts. */
export const copperLevels: AbyssLevel[] = LEVEL_META.slice(simCopperStart).map((meta) => ({
  code: meta.code,
  name: meta.name,
  boss: bossIdentityForLevel(meta.index).name,
}));

/** Première et dernière référence de niveau (1-01 → 7-10), lues dans LEVEL_META. */
export const simChapterRange = {
  first: LEVEL_META[0]?.code ?? '',
  last: LEVEL_META[LEVEL_META.length - 1]?.code ?? '',
};

export const simAdds: string[] = [
  'Sa campagne : quatre chapitres de dix niveaux, soit quarante niveaux dont trente-six zones générées, plus un chapitre 5 post-game de dix niveaux (Le Panthéon), débloqué après les quarante niveaux, un chapitre 6 de dix niveaux (La Machine-Monde), débloqué après les dix niveaux du Panthéon, et un chapitre 7 final de dix niveaux (La Porte de Cuivre), débloqué après les dix niveaux de la Machine-Monde.',
  `Ses boss : un par niveau, à deux phases, avec un dernier souffle enragé — ${LEVEL_COUNT} en tout, dont les dix du Panthéon jusqu’à Gabriel, les dix de la Machine-Monde, du Grand Engrenage au Cœur de la Machine-Monde, et les dix de la Porte de Cuivre, de 420 à 700 PV, jusqu’à La Porte de Cuivre (700 PV).`,
  `${Object.keys(BOSS_PATTERNS).length} archétypes de boss, chacun avec son motif spécial de phase 2 (Croix céleste, Triple marteau, Essaim en spirale… et, depuis la v1.16, ${BOSS_PATTERNS.titan.label}, ${BOSS_PATTERNS.oracle.label} et ${BOSS_PATTERNS.duelliste.label} ; en v1.18, ${BOSS_PATTERNS.inquisiteur.label} pour L’Inquisiteur ; en v1.19, ${BOSS_PATTERNS.horloge.label} pour L’Horloger et ${BOSS_PATTERNS.machine.label} pour le Cœur de la Machine-Monde ; en v1.24, ${BOSS_PATTERNS.metamorphe.label} pour le Métamorphe et ${BOSS_PATTERNS.invocateur.label} pour l’Invocateur) : anneaux parables, ruées, téléportations et balayages qu’une parade au corps à corps interrompt en étourdissant le boss ; l’Abîme en décline six sous dix noms propres (Le Chœur des Noyés, Le Serpent des Abysses…).`,
  `Les ${ENEMY_ROSTER_STATS.total} espèces d’ennemis (${ENEMY_ROSTER_STATS.classic} historiques et ${ENEMY_ROSTER_STATS.newcomers} arrivées en v1.16, v1.18, v1.21, v1.22 et v1.24 : ${newcomerNames}) et les ${Object.keys(BOSS_PATTERNS).length} archétypes de boss — dont Titan, Oracle et Duelliste (v1.16), Inquisiteur (v1.18), Horloger et Cœur de la Machine-Monde (v1.19), Métamorphe et Invocateur (v1.24) — avec progression par chapitre, phase 2 propre et bestiaire du module mis à jour dans le guide.`,
  'Les élites : un ennemi renforcé par salle, deux dans l’Abîme, le Panthéon et la Porte de Cuivre.',
  'Les salles variées — salle ouverte, piliers, couloir central, galeries surélevées, machinerie centrale au chapitre 6 et, au chapitre 7, passages de cuivre et herses de cuivre — qui changent la couverture, les lignes de tir, les apparitions et les secrets, et les sceaux à activer dans l’ordre.',
  'Le Nouveau Jeu + : débloqué quand les quarante niveaux sont terminés, il donne aux ennemis et aux boss ×1,6 PV, ×1,3 dégâts, 12 % de vitesse en plus, une cadence de boss ×1,14, un score ×1,25, des anneaux en double couronne et des records NG+ séparés, avec six titres à conquérir (dont SEIGNEUR DE LA PORTE + à 60 niveaux NG+).',
  'Le Boss Rush : l’arène de fin, ouverte elle aussi après les quarante niveaux — un enchaînement sans fin de boss, un palier de difficulté toutes les trois victoires, des anneaux en double couronne dès le palier 5, un record de score noté de C à P, un classement local (top 5 global et top 3 par palier) et cinq médailles à gagner (paliers 2, 4, 6, 8 et 10).',
  'Le Défi du jour : cinq boss imposés et un modificateur par jour, avec série de jours, meilleur score du jour et ses propres médailles à gagner (bronze, argent, or aux paliers 2, 4 et 6 : 2e, 4e puis 5e boss). Les médailles du Rush et du Défi sont suivies séparément, avec un total commun affiché.',
  `Le musée : boss rencontrés et vaincus, crânes trouvés par chapitre, médailles, records et temps, compteurs de carrière et écran de complétion à 100 % (${LEVEL_COUNT} boss, ${simSecretTotal} crânes, ${LEVEL_COUNT} niveaux, ${RUSH_MEDALS.length + DAILY_MEDALS.length} médailles).`,
  'La salle d’entraînement : trois cibles mobiles dans l’arène du Prélude, toutes les armes et tous les bras en main libre, sans score ni risque.',
  'Nouvelle arme — le canon à arcs ARC (touche 0) : TESLA enchaîne les éclairs sur les ennemis proches et se décharge autour de toi ; ORAGE frappe de loin et se ramifie en orage. Nouvel ennemi — le CROISÉ : son bouclier frontal bloque les tirs (cinq tirs le brisent) ; prends-le de flanc, au corps à corps, à la railcannon ou à l’explosif.',
  'Le confort : cibles tactiles agrandies, HUD mobile plus lisible et option « mouvements réduits » (secousses et animations coupées, aussi activée par la préférence système).',
];

export const simBorrows: string[] = [
  'La mine du Prélude, ses ascenseurs et son bestiaire de machines.',
  'Le sang comme carburant et le soin au contact.',
  'Le système de style et le rang à chaque porte.',
  'Les crânes d’or cachés dans les niveaux.',
  'Les thèmes de Greed, Heresy et Treachery, réinterprétés en Le Coffre, La Fournaise et L’Abîme.',
];

export const simCanon: string[] = [
  'Les neuf cercles et le seuil, leurs niveaux réels et leurs boss, du Prélude à Fraud ; Treachery reste non sortie.',
  'Les personnages, la chronologie, les huit dossiers, le bestiaire et le lexique de ce guide.',
  'Rien de ce que raconte le simulateur ne modifie ces fiches de lore : il cite ULTRAKILL, il ne le complète pas.',
];

export const simCanonLinks: { to: string; label: string }[] = [
  { to: '#personnages', label: 'LES PERSONNAGES' },
  { to: '#enfer', label: 'LES COUCHES' },
  { to: '#chronologie', label: 'LA CHRONOLOGIE' },
  { to: '#dossiers', label: 'LES DOSSIERS' },
  { to: '#lexique', label: 'LE LEXIQUE' },
];
