// LES FAMILLES DE MÉCANIQUE (#familles) : les 157 espèces de ENEMY_ROSTER (game-src/src/game/enemyRoster.ts)
// rangées par la façon dont leur attaque se résout, d'après leur AI dans game-src/src/game/enemies/enemies.ts.
// PV, vitesse, chapitre de début et niveau d'apparition : champs de ENEMY_ROSTER. Dégâts et temps d'armement :
// lus dans l'AI (damagePlayer / damageAreaPlayer / spawnProjectile / spawnWave / constantes *_DMG et *_WINDUP ;
// seuil de stateTime où l'attaque se résout). Aucune note de difficulté, aucun chiffre qui ne soit dans le code.
import { ENEMY_ROSTER, ROSTER_CHAPTER_NAMES, type EnemyRosterEntry } from './gameRoster';
import { SPECIES_LEVELS } from './gameSpeciesLevels';

export interface FamilyDef {
  id: string;
  num: string;
  name: string;
  rule: string;
  source: string;
}

export const FAMILIES: FamilyDef[] = [
  {
    id: 'contact',
    num: '01',
    name: 'CONTACT ET CORPS À CORPS',
    rule: 'L’attaque se résout au contact ou dans un court volume devant l’ennemi : morsure, lame, masse, coup de sac ou pince ; les porteurs de bouclier frappent aussi au contact ; depuis la v1.93, LE CONTRETEMPS feinte 0,45 s (aucun dégât) avant la vraie frappe de 0,55 s (18 dégâts dans 2,8 m).',
    source: 'enemies.ts (aiFilth, aiCroise, aiLameur, aiSosie, aiPavios, aiGemeau, aiEpine, aiNocturne, aiBouclier, aiTenaille, aiMarteleur, aiBourron, aiRodeur, aiCrocheteur, aiBasculeur, aiContretemps), niveau de dégâts et seuil de stateTime, constante CONTRETEMPS_ (FEINT, WINDUP, R, DMG, STRIKE, RECOVER).',
  },
  {
    id: 'projectile',
    num: '02',
    name: 'PROJECTILE TIRÉ',
    rule: 'L’ennemi tire un ou plusieurs projectiles (orbe, dard, trait, obus en cloche) ; le projectile se pare quand le code le dit parable, ou s’esquive ; depuis la v1.92, LA GUEUSE tire une orbe lente et lourde 0xd8c890 (échelle 2,0) que la parade ne renvoie pas : 8,5 m/s, 20 dégâts, prédiction 0, elle ne se corrige plus ; depuis la v1.93, L’AMORCE charge 1,6 s (anneau 0xffd870 de 0,8 m à 1,8 m) puis tire un trait 0xffe070 parable à 16 m/s (15 dégâts, prédiction 0,2 s).',
    source: 'enemies.ts (aiStray, aiSchism, aiBoulet, aiSoldier, aiSentry, aiGuepe, aiBallista, aiBombardier, aiRicocheur, aiRafale, aiJeteur, aiRempart, aiGuetteur, aiLucarne, aiRiveteur, aiRepiqueur, aiRepeteur, aiPerforateur, aiAccumulateur, aiMortier, aiMalicious, aiMalicious, aiCalque, aiGueuse, aiAmorce) et constantes GUEUSE_ (WINDUP, DMG, ORB_SPEED, ORB_COLOR, ORB_SCALE, STRIKE, RECOVER) et AMORCE_ (WINDUP, DMG, SPEED, COLOR, STRIKE, RECOVER).',
  },
  {
    id: 'cercle-fixe',
    num: '03',
    name: 'CERCLE FIXE VERROUILLÉ',
    rule: 'Un cercle au sol est verrouillé sur ta position au début de l’armement, puis frappe à la fin si tu y es encore ; il frappe parfois deux fois au même point (LE RÉPONS : 0,95 s puis 0,55 s) ou trois fois en rafale, chaque disque re-verrouillé sur ta position au début de sa propre frappe (LE RÂLE : 3 × 0,6 s) ; depuis la v1.94, LA CENDRE éteint son disque 0xffb070 de 3,8 m après 1,1 s, puis frappe 17 dégâts 0,5 s plus tard au même endroit ; depuis la v1.95, LE COFFRE télégraphie 1,4 s un disque 0x5ac8ff de 3,4 m au point verrouillé (15 dégâts) que le joueur peut briser pendant l’armement d’un tir dont le regard pointe le centre du disque à 12° près et à 16 m au plus.',
    source: 'enemies.ts (aiLoupe, aiRonde, aiDevin, aiEtau, aiSiphon, aiRepons, aiRale, aiCendre, aiCoffre) et constantes LOUPE_ / RONDE_ / DEVIN_ / ETAU_ / SIPHON_ / REPONS_ / RALE_ / CENDRE_ / COFFRE_.',
  },
  {
    id: 'cercle-mouvant',
    num: '04',
    name: 'CERCLE QUI SUIT, GLISSE OU S’AGRANDIT',
    rule: 'Le cercle ou l’anneau n’est pas figé : il glisse vers toi, se déplace, s’agrandit, se fend en disques qui filent ou balaie la salle ; depuis la v1.93, LA NASSE referme son anneau 0xc8a8ff de 6,0 m à 0,8 m en 2,4 s autour du point verrouillé (18 dégâts dans les 6,0 m) ; depuis la v1.96, LA MONTÉE agrandit son disque 0x9fd8ff de 1,2 m à 4,8 m de rayon en 1,6 s (15 dégâts dans les 4,8 m, le centre n’est jamais sûr).',
    source: 'enemies.ts (aiBielle, aiFilet, aiPisteur, aiVan, aiCarillon, aiClairon, aiEntonnoir, aiTison, aiVolant, aiNasse, aiMontee) et constantes BIELLE_ / FILET_ / PISTEUR_ / VAN_ / CARILLON_ / CLAIRON_ / ENTONNOIR_ / TISON_ / VOLANT_ / NASSE_ / MONTEE_ (R0, R1, WINDUP, DMG, STRIKE, RECOVER).',
  },
  {
    id: 'conditionnel',
    num: '05',
    name: 'DÉGÂTS CONDITIONNELS',
    rule: 'Le cercle ou l’onde ne blesse que sous une condition : au sol, en l’air, être intact (tous ses PV), avoir tiré, rester immobile, regarder, dasher, ligne de vue, hors du cercle ou refuge, ne pas avoir touché l’ennemi pendant l’armement, ou coque fermée hors armement (LE BÂILLANT ; LE RENVOI, plaques à réflexion : seul un projectile renvoyé par la parade le blesse), ou ennemi seul à 6,0 m ou moins de lui (L’UNIQUE : le cercle s’éteint si un autre ennemi ordinaire est dans 6,0 m), ne plus regarder l’ennemi (LA VIGIE, v1.94 : disque 0x9fe8a0 de 3,6 m, 1,25 s, 16 dégâts seulement si tu ne la regardes plus) ou ligne de vue coupée (LE GUET-APENS, v1.94 : disque 0xffe0b0 de 3,8 m, 1,35 s, 18 dégâts seulement si la ligne de vue est coupée) ou être en glissade au moment de la frappe (LE PANTHÉON, v1.95 : onde d’orgueil, disque 0xffe08a de 4,0 m, 1,3 s, 16 dégâts sauf au joueur en pleine glissade, même au centre du disque) ; le cercle se pare aussi au corps à corps (LE DÉCLIC : coup de mêlée face à elle à moins de 3,6 m dès 0,6 s).',
    source: 'enemies.ts (aiSecousse, aiMuet, aiLice, aiPlanton, aiCharognard, aiFeinte, aiRancune, aiDime, aiCortege, aiPoigne, aiPalet, aiNourrice, aiFaraud, aiDeclic, aiAvance, aiSoupape, aiVoute, aiTrappe, aiBasilic, aiBride, aiArgus, aiPeseor, aiNiche, aiChapelle, aiRessac, aiEtreinte, aiCiseaux, aiSceleur, aiEteint, aiRevenant, aiBaillant, aiVrille, aiRenvoi, aiUnique, aiVigie, aiGuetapens, aiPantheon) et constantes DECLIC_ / AVANCE_ / BAILLANT_ / VRILLE_ / RENVOI_ / UNIQUE_ / VIGIE_ / GUETAPENS_ / PANTHEON_.',
  },
  {
    id: 'geometrie',
    num: '06',
    name: 'ÉVENTAIL, COURONNE ET GÉOMÉTRIE MULTIPLE',
    rule: 'Plusieurs cercles, une couronne, une grille, une croix, une rangée de disques en travers, un mur ou un faisceau dessinent une figure au sol ; chaque partie de la figure se lit séparément. Depuis la v1.92, LE CARREAU dessine au sol un CADRE CARRÉ 0xfff4d0 de 4,6 m de côté (demi-côté 2,3 m, 1,2 s) — pas un cercle de plus ; depuis la v1.95, LE GLAS dessine un LOSANGE 0xc0a0ff de 5,4 m de diagonale (2,7 m du centre sur chaque axe, 1,25 s, 16 dégâts) : les coins du carré circonscrit sont sûrs ; depuis la v1.96, LA PERSIENNE trace deux bandes 0xff7a5a de 2,2 m de large et 28 m de long qui traversent la salle sur x, centrées sur le point verrouillé (1,5 s, 14 dégâts, couloir sûr de 2,4 m au centre et extérieur > 3,4 m sûr), et LE SIFFLET enchaîne trois pulsations d’anneau 0x7dffc8 de 3,0 m de rayon autour de lui (0,55 s chacune, 9 dégâts, 0,5 s d’écart entre deux).',
    source: 'enemies.ts (aiEventail, aiAureole, aiCrible, aiGirandole, aiBucher, aiBalayeur, aiProjecteur, aiPhare, aiTisserand, aiGraveur, aiCoulis, aiGlas, aiPersienne, aiSifflet) et constantes EVENTAIL_ / AUREOLE_ / CRIBLE_ / GIRANDOLE_ / BUCHER_ / PROJ_ / PHARE_ / TISSERAND_ / GRAVEUR_ / COULIS_ / CARREAU_ / GLAS_ / PERSIENNE_ / SIFFLET_.',
  },
  {
    id: 'charge',
    num: '07',
    name: 'CHARGE EN LIGNE DROITE',
    rule: 'L’ennemi verrouille un axe, puis charge droit devant lui ; la trajectoire ne se corrige plus.',
    source: 'enemies.ts (aiBelier, aiJouteur, aiBoutoir).',
  },
  {
    id: 'cone',
    num: '08',
    name: 'SOUFFLE ET CÔNE FRONTAL',
    rule: 'L’attaque est un cône ou un jet frontal court, parfois avec une poussée, ou un cône directionnel verrouillé sur ta position au début de l’armement (LE LAMINOIR : 7,0 m, 60°, 1,0 s).',
    source: 'enemies.ts (aiStreetcleaner, aiSoufflet, aiSoudeur, aiSoufflerie, aiLaminoir) et constantes LAMINOIR_ (R, HALF, DMG, WINDUP, STRIKE, RECOVER).',
  },
  {
    id: 'saut',
    num: '09',
    name: 'SAUT, CHUTE ET JAILLISSEMENT',
    rule: 'L’attaque arrive par le dessus ou par le sol, sur un point verrouillé : saut, chute à l’aplomb ou jaillissement.',
    source: 'enemies.ts (aiCerberus, aiBondisseur, aiPendu, aiFouisseur).',
  },
  {
    id: 'explosion',
    num: '10',
    name: 'EXPLOSION ET KAMIKAZE',
    rule: 'L’ennemi explose au contact, sur mèche ou après s’être planté au sol ; les dégâts forment une zone autour de l’explosion.',
    source: 'enemies.ts (aiDrone, martyrBoom, aiVentouse, aiClou) et damageAreaPlayer.',
  },
  {
    id: 'piege',
    num: '11',
    name: 'PIÈGE ET FLAQUE AU SOL',
    rule: 'L’ennemi pose au sol une zone qui reste (piège, mine, flaque, traînée ou nappe) et blesse ou ralentit tant qu’on y reste.',
    source: 'enemies.ts (aiSouriciere, aiMineur + dropMine / mineBoom, aiSuintement, aiGlu, aiCoulee) et constantes SOURICIERE_ / GLU_.',
  },
  {
    id: 'controle',
    num: '12',
    name: 'ENRAYAGE, BLOCAGE ET CONTRÔLE',
    rule: 'L’ennemi enraye, freine, enchaîne, attire, échange ta place ou dresse un obstacle ; les dégâts sont secondaires ou nuls.',
    source: 'enemies.ts (aiEtoupe, aiEnrayeur, aiEntrave, aiHarpon, aiAimant, aiBobine, aiPivot, aiEcho, aiEcueil, aiCloison, aiVerglas), player.applyJam et ralentissements.',
  },
  {
    id: 'soutien',
    num: '13',
    name: 'SOIN, RENFORT, BOUCLIER ET RENVOI',
    rule: 'L’ennemi ne blesse pas ou protège : il soigne, renforce, accélère la recharge des autres, pose un sceau, une bulle, un bouclier tournant ou renvoie les tirs ; depuis la v1.92, LE BLINDEUR ne blesse jamais : il pose un bouclier temporaire (renfort 18 points, 8,0 s) à trois alliés au plus dans 6,5 m, recharge 5,0 à 6,2 s.',
    source: 'enemies.ts (aiSeve, aiPrieure, aiChantre, aiPortesceau, aiVitrail, aiTourniquet, aiMiroir, aiMeneur, aiBlinde) et constante BLINDE_ (WINDUP, RADIUS, SHIELD, SHIELD_T, MAX, STRIKE).',
  },
  {
    id: 'invocation',
    num: '14',
    name: 'INVOCATION ET DÉDOUBLEMENT',
    rule: 'L’ennemi ne frappe pas directement dans cette mécanique : il fait sortir un allié, une copie ou une bestiole d’un portail.',
    source: 'enemies.ts (aiTisseur + tisseurSummon, aiOuvreur, aiDedouble).',
  },
];

interface FamilyMechanic {
  family: string;
  windup: string;
  damage: string;
}

/** Famille, temps d'armement et dégâts par type technique (lus dans enemies.ts). */
const MECHANICS: Record<string, FamilyMechanic> = {
  filth: { family: 'contact', windup: '0,34 s', damage: '10' },
  stray: { family: 'projectile', windup: '0,65 s', damage: '9 (parable)' },
  schism: { family: 'projectile', windup: '0,45 s', damage: '11 (parable)' },
  streetcleaner: { family: 'cone', windup: '1,0 s', damage: '16/s pendant le jet (parable)' },
  malicious: { family: 'projectile', windup: '1,4 s (laser)', damage: '26 (laser) · 8 (orbe, parable)' },
  cerberus: { family: 'saut', windup: '0,85 s', damage: '22 (6,5 m)' },
  soldier: { family: 'projectile', windup: '0,38 s', damage: '8 ×3 (parable)' },
  drone: { family: 'explosion', windup: '0,38 s', damage: '26 (4 m)' },
  sentry: { family: 'projectile', windup: '1,05 s', damage: '16 (parable)' },
  croise: { family: 'contact', windup: '0,52 s', damage: '13' },
  guepe: { family: 'projectile', windup: '0,42 s', damage: '7 ×2 (parable)' },
  martyr: { family: 'explosion', windup: '1,1 s (mèche)', damage: '24 (5,4 m)' },
  ballista: { family: 'projectile', windup: '0,92 s', damage: '22' },
  belier: { family: 'charge', windup: '0,78 s', damage: '20 au contact' },
  tisseur: { family: 'invocation', windup: '0,95 s (invocation)', damage: '0 (invoque des FILTHs ; tir 8, parable)' },
  bombardier: { family: 'projectile', windup: '0,55 s', damage: '13 ×3 (orbe en cloche, parable)' },
  lameur: { family: 'contact', windup: '0,55 s', damage: '16 (parable)' },
  mineur: { family: 'piege', windup: '0,45 s (pose)', damage: 'mine : 18 (2,6 m) après 0,85 s d’armement' },
  bobine: { family: 'controle', windup: '0,55 s', damage: '5 / 0,3 s (arc continu)' },
  fouisseur: { family: 'saut', windup: '0,65 s', damage: '15 (2,6 m)' },
  sosie: { family: 'contact', windup: '0,38 s', damage: '10 (7 pour les sosies mineurs ; parable)' },
  aimant: { family: 'controle', windup: '0,8 s', damage: '4 / 0,5 s + attire le joueur' },
  carillon: { family: 'cercle-mouvant', windup: '0,65 s', damage: '11 (anneau 12 m, au passage)' },
  fondeur: { family: 'projectile', windup: '0,6 s', damage: '10 ×2 (parable)' },
  harpon: { family: 'controle', windup: '0,8 s', damage: '6 (accroche) + attire le joueur' },
  pendu: { family: 'saut', windup: '0,7 s', damage: '14 (2,2 m)' },
  ricocheur: { family: 'projectile', windup: '0,55 s', damage: '8 (parable, rebondit ×3)' },
  pavios: { family: 'contact', windup: '0,55 s', damage: '12 (parable)' },
  gemeau: { family: 'contact', windup: '0,5 s', damage: '9 (2,8 m ; moitiés 6)' },
  ouvreur: { family: 'invocation', windup: '0,9 s', damage: '0 (portail : FILTH, STRAY ou GUÊPE)' },
  epine: { family: 'contact', windup: '0,5 s', damage: '9 (2,9 m ; pointes 8 à moins de 3,4 m)' },
  nocturne: { family: 'contact', windup: '0,45 s', damage: '9 (2,4 m, parable)' },
  rafale: { family: 'projectile', windup: '0,8 s', damage: '5 ×3 (parable)' },
  souriciere: { family: 'piege', windup: '0,9 s', damage: 'piège : 10 (2 m, 7 s)' },
  bouclier: { family: 'contact', windup: '0,5 s', damage: '9 (2,9 m, parable)' },
  soufflet: { family: 'cone', windup: '0,8 s', damage: '4 (cône 6 m) + poussée 15 m/s' },
  jouteur: { family: 'charge', windup: '0,7 s', damage: '16 au contact + poussée 13 m/s' },
  jeteur: { family: 'projectile', windup: '0,8 s', damage: '12 (2,2 m, orbe en cloche, non parable)' },
  rempart: { family: 'projectile', windup: '1,4 s', damage: '16 (parable)' },
  ventouse: { family: 'explosion', windup: '0,35 s (saut)', damage: '18 au centre (3,4 m) après 1,1 s de mèche' },
  soudeur: { family: 'cone', windup: '0,85 s', damage: '7 (cône 8 m)' },
  marteleur: { family: 'contact', windup: '0,75 s', damage: '13 (3,6 m)' },
  bondisseur: { family: 'saut', windup: '0,55 s', damage: '10 (3,2 m) + poussée 5 m/s' },
  lucarne: { family: 'projectile', windup: '0,8 s', damage: '9 (parable)' },
  tenaille: { family: 'contact', windup: '0,6 s', damage: '11 (arc 3,4 m, parable)' },
  guetteur: { family: 'projectile', windup: '0,7 s', damage: '10 (parable)' },
  bourron: { family: 'contact', windup: '0,6 s', damage: '10 + poussée 4 m/s (petits : 7 à 2,4 m)' },
  crocheteur: { family: 'contact', windup: '0,55 s', damage: '9 + crochet 1,2 s à moins de 3,6 m' },
  riveteur: { family: 'projectile', windup: '0,6 s', damage: '7 ×3 (parable)' },
  portesceau: { family: 'soutien', windup: '—', damage: '0 (sceau : absorbe 14 dégâts de tirs légers)' },
  basculeur: { family: 'contact', windup: '0,55 s', damage: '9 (3,3 m)' },
  clairon: { family: 'cercle-mouvant', windup: '0,7 s', damage: '9 (anneau 18 m en 2,4 s, au passage)' },
  repiqueur: { family: 'projectile', windup: '0,45 s', damage: '5 (16 m/s)' },
  soufflerie: { family: 'cone', windup: '0,9 s', damage: '8 (cône 9 m) + poussée' },
  clou: { family: 'explosion', windup: '0,8 s', damage: '18 (2,6 m)' },
  tisserand: { family: 'geometrie', windup: '2,5 s', damage: '7 + ralenti 1,5 s (fil entre deux murs)' },
  prieure: { family: 'soutien', windup: '0,9 s', damage: '0 (soigne 12 PV à deux alliés dans 9 m)' },
  volant: { family: 'cercle-mouvant', windup: '0,9 s', damage: '12 + poussée (rayon 14 m, un tour en 1,2 s ; sûr sous 1,3 m)' },
  sceleur: { family: 'conditionnel', windup: '0,7 s', damage: '12 si tu sors du sceau avant 1,5 s ; 0 si tu restes dedans' },
  coulee: { family: 'piege', windup: '0,55 s', damage: '9 (2,2 m) ; traînée 4 / 0,6 s (3,2 s)' },
  repeteur: { family: 'projectile', windup: '0,8 s', damage: '12 (orbe en cloche, non parable, sur ta position d’il y a 1,2 s)' },
  perforateur: { family: 'projectile', windup: '0,75 s', damage: '10 (non parable, traverse les murs)' },
  accumulateur: { family: 'projectile', windup: '0,75 s', damage: '6 ×1 à 5 (parable)' },
  graveur: { family: 'geometrie', windup: '0,9 s', damage: '12 (croix : deux traits de 9 m, 1,8 m de large)' },
  balayeur: { family: 'geometrie', windup: '0,9 s', damage: '12 (rideau de 28 m, 9,5 m/s pendant 3,2 s)' },
  cloison: { family: 'controle', windup: '0,9 s', damage: '0 (cloison de 2,6 m sur 1,9 m, 6 s)' },
  miroir: { family: 'soutien', windup: '0,9 s', damage: '7 ×1 / 0,2 s (renvoi des tirs légers, parable)' },
  loupe: { family: 'cercle-fixe', windup: '0,9 s', damage: '12 (2,4 m)' },
  peseor: { family: 'conditionnel', windup: '0,9 s', damage: '12 (cercle sous tes pieds 1,4 → 2,0 m ou grand cercle derrière toi 4,4 → 5,6 m)' },
  soupape: { family: 'conditionnel', windup: '0,9 s', damage: '12 (3,2 m, au sol seulement)' },
  enrayeur: { family: 'controle', windup: '0,95 s', damage: '8 + vitesse ×0,45 pendant 3,0 s (3,0 m)' },
  suintement: { family: 'piege', windup: '0,95 s', damage: '8 / 0,6 s (flaque 2,4 m, 4,5 s)' },
  boutoir: { family: 'charge', windup: '0,95 s', damage: '15 (couloir 16 m, à 1,9 m ou moins de lui)' },
  ronde: { family: 'cercle-fixe', windup: '0,95 s', damage: '8 ×3 (trois cercles d’affilée, 1,4 → 2,4 m)' },
  mortier: { family: 'projectile', windup: '1,05 s', damage: '16 au centre à 10,4 au bord (2,8 m, non parable)' },
  chantre: { family: 'soutien', windup: '1,0 s', damage: '0 (RENFORT 24 à quatre alliés dans 7,0 m, 6,0 s)' },
  rodeur: { family: 'contact', windup: '1,0 s', damage: '14 au centre à 4 au bord (1,6 → 2,8 m)' },
  phare: { family: 'geometrie', windup: '1,0 s', damage: '6 ×3 au plus (rayon 16 m, 2,2 s ; 18 au plus)' },
  pivot: { family: 'controle', windup: '1,0 s', damage: '6 + échange de place (2,9 m)' },
  entrave: { family: 'controle', windup: '1,0 s', damage: '5 + enchaîné 2,0 s dans 2,6 m (2,6 m)' },
  echo: { family: 'controle', windup: '1,0 s', damage: '5 (2,7 m) + change de côté' },
  ecueil: { family: 'controle', windup: '1,0 s', damage: '4 + poussée au bord ; cercle solide 3,0 s (3,0 m)' },
  pisteur: { family: 'cercle-mouvant', windup: '1,2 s', damage: '7 (cercle 3,2 → 2,4 m, centre à 4,0 m/s)' },
  eventail: { family: 'geometrie', windup: '1,1 s', damage: '8 (5 cercles de 2,0 m en éventail, ±0,72 rad)' },
  aureole: { family: 'geometrie', windup: '1,0 s', damage: '6 (couronne 1,8 → 4,2 m ; centre et extérieur sûrs)' },
  devin: { family: 'cercle-fixe', windup: '1,0 s', damage: '7 (2,2 m, sur le point prévu dans 1,0 s)' },
  projecteur: { family: 'geometrie', windup: '1,0 s', damage: '6 (trait de 11 m balayant 100° en 1,3 s)' },
  vitrail: { family: 'soutien', windup: '0,9 s', damage: '0 (bulle 2,8 m : absorbe 30 dégâts légers, 14,0 s)' },
  bucher: { family: 'geometrie', windup: '1,0 s', damage: '5 / 0,5 s (mur de 7 cercles, 3,0 s)' },
  dedouble: { family: 'invocation', windup: '0,95 s', damage: '5 (2,2 m) ; copie de 24 PV après 0,90 s' },
  trappe: { family: 'conditionnel', windup: '1,0 s', damage: '6 si tu as parcouru moins de 1,6 m en 0,40 s' },
  tourniquet: { family: 'soutien', windup: '0,95 s', damage: '5 (2,0 m) ; bouclier tournant contre les tirs légers' },
  glu: { family: 'piege', windup: '0,85 s', damage: '0 (flaque 1,9 m, 3,5 s : vitesse ÷2)' },
  verglas: { family: 'controle', windup: '0,9 s', damage: '0 (2,4 m : dash gelé 3,0 s)' },
  voute: { family: 'conditionnel', windup: '0,9 s', damage: '11 (anneau 1,5 → 14,5 m en 0,8 s : en l’air seulement)' },
  crible: { family: 'geometrie', windup: '1,2 s', damage: '9 (grille 3 × 3 : huit cercles de 1,2 m, une case creuse)' },
  entonnoir: { family: 'cercle-mouvant', windup: '1,0 s', damage: '12 (front de 9,0 à 2,4 m en 1,8 s, au passage)' },
  bride: { family: 'conditionnel', windup: '1,1 s', damage: '10 (4,6 m, ou si tu as dashé à moins de 16 m)' },
  chapelle: { family: 'conditionnel', windup: '1,4 s', damage: '12 (grand cercle 15,0 m, sauf le refuge vert de 1,7 m à 6,0 m)' },
  etau: { family: 'cercle-fixe', windup: '1,0 s', damage: '11 (deux cercles de 2,8 m à 2,2 m du point verrouillé)' },
  argus: { family: 'conditionnel', windup: '1,1 s', damage: '10 (4,6 m, si la ligne de vue est intacte)' },
  ciseaux: { family: 'conditionnel', windup: '1,1 s', damage: '11 (2 × 3,0 m, dans les deux cercles à la fois)' },
  girandole: { family: 'geometrie', windup: '1,1 s', damage: '12 (3 disques de 1,5 m à 3,0 m du point verrouillé, 60°/s)' },
  niche: { family: 'conditionnel', windup: '1,1 s', damage: '12 (hors du refuge de 2,6 m à 4,0 m du point verrouillé)' },
  basilic: { family: 'conditionnel', windup: '1,0 s', damage: '11 (3,0 m, si tu le regardes dans un cône de 50°)' },
  ressac: { family: 'conditionnel', windup: '1,0 s', damage: '12 (demi-cercle arrière de 4,0 m)' },
  etreinte: { family: 'conditionnel', windup: '1,2 s', damage: '12 (hors du cercle final de 2,0 m ; rayon 6,0 → 2,0 m)' },
  siphon: { family: 'cercle-fixe', windup: '0,95 s', damage: '10 (2,8 m) et se soigne 12 PV' },
  tison: { family: 'cercle-mouvant', windup: '0,95 s', damage: '12 (couronne 2,2 → 3,4 m qui marche vers toi à 4,6 m/s, 2,4 s)' },
  filet: { family: 'cercle-mouvant', windup: '1,1 s', damage: '11 (2,6 m, centre à 2,6 m/s vers toi)' },
  van: { family: 'cercle-mouvant', windup: '1,0 s', damage: '12 (anneau 0,9 → 5,6 m en 0,9 s, au passage)' },
  seve: { family: 'soutien', windup: '0,85 s', damage: '0 (soigne 10 PV à chaque autre ennemi dans 8,0 m)' },
  etoupe: { family: 'controle', windup: '0,95 s', damage: '0 (enraye les armes à feu et le LANCE-CUIVRE 3,0 s dans 2,8 m)' },
  secousse: { family: 'conditionnel', windup: '0,9 s', damage: '13 (3,0 m, au sol seulement : plus de 0,6 m du sol = sûr)' },
  muet: { family: 'conditionnel', windup: '0,95 s', damage: '14 (2,9 m, seulement si tu as tiré depuis l’armement)' },
  lice: { family: 'conditionnel', windup: '1,0 s', damage: '13 (3,0 m, seulement si tu t’es rapproché d’elle d’au moins 0,5 m)' },
  boulet: { family: 'projectile', windup: '0,75 s', damage: '15 (parable ; boulet roulant à 0,35 m du sol, 9 m/s ; saut > 0,65 m = sûr)' },
  meneur: { family: 'soutien', windup: '—', damage: '0 (aura 9,0 m : recharge des autres ennemis ordinaires ×1,6)' },
  planton: { family: 'conditionnel', windup: '1,0 s', damage: '13 (3,0 m, seulement si tu t’es déplacé de plus de 1,2 m depuis le verrouillage)' },
  charognard: { family: 'conditionnel', windup: '1,05 s', damage: '15 (3,2 m, seulement si tu as moins de la moitié de tes PV)' },
  feinte: { family: 'conditionnel', windup: '0,9 s puis 0,55 s', damage: '15 au second temps (3,2 m, même point : la feinte ne blesse pas)' },
  rancune: { family: 'conditionnel', windup: '1,0 s', damage: '13 (3,0 m, seulement si tu l’as blessée pendant l’armement)' },
  dime: { family: 'conditionnel', windup: '1,05 s', damage: '15 (3,2 m, seulement si tes PV ont augmenté pendant l’armement)' },
  cortege: { family: 'conditionnel', windup: '1,05 s', damage: '15 (3,2 m, seulement si un autre ennemi ordinaire vivant est à 8,0 m ou moins)' },
  poigne: { family: 'conditionnel', windup: '1,0 s', damage: '13 (cercle de 2,8 m CENTRÉ SUR ELLE, seulement si tu es dans le cercle ET dans son arc frontal de 130°)' },
  palet: { family: 'conditionnel', windup: '1,05 s', damage: '14 parables (palet à 5,0 m/s, seulement si tu es encore dans le cercle de 2,8 m à la fin de l’armement)' },
  nourrice: { family: 'conditionnel', windup: '1,0 s', damage: '14 (cercle de 3,0 m sur l’allié soigné de +20 PV, seulement si tu es dedans)' },
  faraud: { family: 'conditionnel', windup: '1,0 s', damage: '13 (cercle de 3,0 m au point verrouillé, seulement si tu es dedans ET intact — tous tes PV pleins)' },
  bielle: { family: 'cercle-mouvant', windup: '1,0 s', damage: '14 (le cercle de 3,0 m se fend en 2 disques de 1,4 m filant de part et d’autre le long de l’axe à 10,0 m/s pendant 0,6 s, 6,0 m chacun)' },
  coulis: { family: 'geometrie', windup: '1,0 s', damage: '13 (onze disques de 1,0 m en travers, espacés de 1,8 m, centrés sur ta position verrouillée)' },
  repons: { family: 'cercle-fixe', windup: '0,95 s puis 0,55 s', damage: '13 + 13 (cercle de 3,0 m au point verrouillé, deux temps au même point)' },
  declic: { family: 'conditionnel', windup: '1,0 s', damage: '14 non parables (cercle de 3,0 m) ; PARABLE : coup de mêlée (F) face à elle à moins de 3,6 m dès 0,6 s → étourdie 2,4 s, 8 PV, cercle annulé' },
  avance: { family: 'conditionnel', windup: '0,95 s', damage: '13 (cercle de 3,0 m au point verrouillé, seulement si tu es dedans ET qu’il n’a perdu aucun PV pendant l’armement)' },
  eteint: { family: 'conditionnel', windup: '1,0 s', damage: '12 (cercle de 3,0 m) et la salle s’éteint 5,0 s ; coque de lumière : tous les coups ricochent tant que la salle est éclairée, vulnérable seulement dans le noir' },
  revenant: { family: 'conditionnel', windup: '1,0 s', damage: '13 (cercle de 3,0 m) ; premier coup mortel : 1 PV, à genoux 2,5 s, un coup au but l’achève, sinon il se relève à PV pleins une seule fois' },
  calque: { family: 'projectile', windup: '1,0 s', damage: 'orbes parables copiés de ta dernière famille d’arme (anneau de 2,4 m sur lui, aucun dégât) : REVOLVER 10, SHOTGUN 5 × 3, NAILGUN 4 × 2, RAIL 16, ROCKET 12, ARC 6 × 3, COPPER 9, BRAS 12' },  baillant: { family: 'conditionnel', windup: '0,9 s', damage: '11 (cercle de 3,0 m au point verrouillé) ; coque fermée hors armement : tous les coups ricochent, vulnérable seulement pendant les 0,9 s de son cercle' },
  vrille: { family: 'conditionnel', windup: '1,1 s', damage: '13 (disque de 5,0 m au point verrouillé) sauf si tu es à 2,0 m ou moins de l’ennemi : le refuge est collé à elle' },
  renvoi: { family: 'conditionnel', windup: '0,8 s', damage: 'orbe lent parable 10 dégâts à 12 m/s (anneau de 2,4 m sur lui, aucun dégât) ; plaques à réflexion : seul un projectile renvoyé par la parade (source reflect, 12 dégâts) le blesse, tous les autres coups ricochent' },
  rale: { family: 'cercle-fixe', windup: '3 × 0,6 s (rafale)', damage: '10 par frappe (disque de 3,0 m re-verrouillé sur ta position au début de chacune des trois frappes)' },
  unique: { family: 'conditionnel', windup: '1,0 s', damage: '13 (disque de 3,0 m au point verrouillé) seulement s’il est seul : aucun autre ennemi ordinaire vivant à 6,0 m ou moins de lui' },
  laminoir: { family: 'cone', windup: '1,0 s', damage: '13 (cône directionnel verrouillé de 7,0 m et 60°, demi-angle 30°, dans la direction verrouillée vers ta position au début de l’armement)' },
  gueuse: { family: 'projectile', windup: '1,4 s', damage: '20 (orbe 0xd8c890 échelle 2,0, NON parable, 8,5 m/s, prédiction 0)' },
  carreau: { family: 'geometrie', windup: '1,2 s', damage: '16 (cadre CARRÉ 0xfff4d0 de 4,6 m de côté, demi-côté 2,3 m, au point verrouillé)' },
  blinde: { family: 'soutien', windup: '0,8 s', damage: 'aucun (bouclier renfort 18 points / 8,0 s à 3 alliés au plus dans 6,5 m ; ne vise jamais le joueur)' },
  nasse: { family: 'cercle-mouvant', windup: '2,4 s', damage: '18 (anneau 0xc8a8ff de 6,0 m refermé à 0,8 m autour du point verrouillé ; 0 dehors)' },
  amorce: { family: 'projectile', windup: '1,6 s', damage: '15 (trait 0xffe070 échelle 1,2, parable, 16 m/s, prédiction 0,2 s ; anneau 0xffd870 de 0,8 m à 1,8 m)' },
  contretemps: { family: 'contact', windup: '0,45 s (feinte) puis 0,55 s', damage: '18 au second temps (2,8 m ; la feinte 0xffb0e0 ne blesse pas)' },
  vigie: { family: 'conditionnel', windup: '1,25 s', damage: '16 (disque 0x9fe8a0 de 3,6 m au point verrouillé) seulement si tu es dedans ET ne regardes plus LA VIGIE ; 0 si tu la regardes' },
  cendre: { family: 'cercle-fixe', windup: '1,1 s', damage: '17 (disque 0xffb070 de 3,8 m au point verrouillé) 0,5 s après l’extinction du disque (1,6 s au total)' },
  guetapens: { family: 'conditionnel', windup: '1,35 s', damage: '18 (disque 0xffe0b0 de 3,8 m au point verrouillé) seulement si tu es dedans ET la ligne de vue est coupée ; 0 à découvert' },
  coffre: { family: 'cercle-fixe', windup: '1,4 s', damage: '15 (disque 0x5ac8ff de 3,4 m au point verrouillé) ; brisé sans dégât par un tir dont le regard pointe le centre du disque à 12° près et à 16 m au plus pendant l’armement' },
  glas: { family: 'geometrie', windup: '1,25 s', damage: '16 (losange 0xc0a0ff de 5,4 m de diagonale — 2,7 m sur chaque axe — au point verrouillé ; les coins du carré circonscrit sont sûrs)' },
  pantheon: { family: 'conditionnel', windup: '1,3 s', damage: '16 (disque 0xffe08a de 4,0 m au point verrouillé) sauf au joueur en glissade au moment de la frappe, même au centre du disque' },
  persienne: { family: 'geometrie', windup: '1,5 s', damage: '14 (deux bandes 0xff7a5a de 2,2 m de large et 28 m de long — demi-longueur 14 m — sur x, centrées sur le point verrouillé ; couloir sûr de 2,4 m au centre, |Δz| < 1,2 m, et extérieur > 3,4 m sûr)' },
  montee: { family: 'cercle-mouvant', windup: '1,6 s', damage: '15 (disque 0x9fd8ff centré sur le point verrouillé, rayon de 1,2 m à 4,8 m ; le centre n’est jamais sûr)' },
  sifflet: { family: 'geometrie', windup: '3 × 0,55 s', damage: '9 par pulsation (trois anneaux 0x7dffc8 de 3,0 m de rayon autour de lui ; 0,5 s sans anneau armé entre deux)' },
};

export interface FamilySpeciesRow {
  type: string;
  name: string;
  role: string;
  hp: number;
  speed: number;
  speedLabel: string;
  windup: string;
  damage: string;
  family: string;
  familyName: string;
  /** Chapitre affiché de début (1 à 7), déduit de fromChapter (index 0). */
  chapter: number;
  chapterName: string;
  since: string;
  forcedLevels: string[];
  /** Ancre de la fiche de l'espèce dans la page « OÙ TROUVER CHAQUE ESPÈCE ». */
  anchor: string;
  haystack: string;
}

const FORCED_BY_TYPE = new Map(SPECIES_LEVELS.map((row) => [row.type, row.forcedLevels]));
const FAMILY_NAME_BY_ID = new Map(FAMILIES.map((family) => [family.id, family.name]));
const fmtSpeed = (value: number): string => `${value.toFixed(1).replace('.', ',')} m/s`;

const speciesRow = (entry: EnemyRosterEntry): FamilySpeciesRow => {
  const mech = MECHANICS[entry.type];
  const family = mech?.family ?? 'autres';
  const chapter = entry.fromChapter + 1;
  const chapterName = ROSTER_CHAPTER_NAMES[entry.fromChapter] ?? `CHAPITRE ${chapter}`;
  const forcedLevels = FORCED_BY_TYPE.get(entry.type) ?? [];
  return {
    type: entry.type,
    name: entry.name,
    role: entry.role,
    hp: entry.hp,
    speed: entry.speed,
    speedLabel: fmtSpeed(entry.speed),
    windup: mech?.windup ?? '—',
    damage: mech?.damage ?? '—',
    family,
    familyName: FAMILY_NAME_BY_ID.get(family) ?? family,
    chapter,
    chapterName,
    since: entry.since,
    forcedLevels,
    anchor: `espece-${entry.type}`,
    haystack: [entry.name, entry.type, entry.role, FAMILY_NAME_BY_ID.get(family) ?? '', `chapitre ${chapter}`, chapterName, entry.since, ...forcedLevels].join(' '),
  };
};

export const FAMILY_SPECIES: FamilySpeciesRow[] = ENEMY_ROSTER.map(speciesRow);

export interface FamilyGroup extends FamilyDef {
  species: FamilySpeciesRow[];
  count: number;
}

export const FAMILY_GROUPS: FamilyGroup[] = FAMILIES.map((family) => {
  const species = FAMILY_SPECIES.filter((row) => row.family === family.id);
  return { ...family, species, count: species.length };
});

export const FAMILY_TOTAL = FAMILY_SPECIES.length;

export const FAMILY_CHAPTERS: { number: number; name: string; count: number }[] = ROSTER_CHAPTER_NAMES.map(
  (name, index) => ({
    number: index + 1,
    name,
    count: FAMILY_SPECIES.filter((row) => row.chapter === index + 1).length,
  }),
);

export const FAMILY_SOURCE =
  'game-src/src/game/enemyRoster.ts (ENEMY_ROSTER : 154 espèces, PV, vitesse, rôle, chapitre de début, niveau d’apparition) et game-src/src/game/enemies/enemies.ts (AI d’attaque : dégâts et temps d’armement)';

export const FAMILY_CAVEAT =
  `Les ${FAMILY_TOTAL} espèces ne sont pas toutes jouées à la main : PV, vitesse, dégâts et temps d’armement sont lus dans game-src, et la famille est déduite de l’AI d’attaque, pas d’un ressenti de jeu. Aucune note de difficulté n’est attribuée et aucune espèce n’est dite « meilleure » qu’une autre. Les chiffres de dégâts donnent la valeur de base lue dans le code (souvent ×1,5 en coop côté hôte, ×1,5 aussi pour certains gardiens en récupération) ; « — » signifie que la mécanique ne inflige aucun dégât direct.`;

