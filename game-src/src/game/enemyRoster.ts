// Roster des espèces du module de jeu : module pur (sans three.js) partagé par le jeu
// (stats, IA, fiche d'espèce, musée) et par le guide du site (roster, bestiaire du module).
// Les 10 espèces historiques + 5 nouvelles espèces de la v1.16 + 2 nouvelles espèces de la v1.18
// + 2 nouvelles espèces de la v1.21 (MINEUR et BOBINE) + 4 nouvelles espèces de la v1.22
// (FOUISSEUR, SOSIE, AIMANT, CARILLON) + 1 nouvelle espèce de la v1.24 (FONDEUR, La Porte de Cuivre)
// + 4 nouvelles espèces de la v1.26 (HARPON, PENDU, RICOCHEUR, PAVIOS) + 4 nouvelles espèces de la
// v1.27 (GÉMEAU, OUVREUR, ÉPINE, NOCTURNE) + 4 nouvelles espèces de la v1.29 (RAFALE, SOURICIÈRE,
// BOUCLIER, SOUFFLET) + 2 nouvelles espèces de la v1.31 (JOUTEUR, JETEUR) + 2 nouvelles espèces de la v1.32
// (REMPART, VENTOUSE) + 2 de la v1.42 (SOUDEUR, MARTELEUR) + 3 de la v1.43 (BONDISSEUR, LUCARNE,
// TENAILLE) + 3 de la v1.44 (GUETTEUR, BOURRON, CROCHETEUR, chapitres 4 à 7) + 4 de la v1.46 (RIVETEUR, PORTE-SCEAU,
// BASCULEUR, CLAIRON) + 4 de la v1.47 (REPIQUEUR, LA SOUFFLERIE, LE CLOU, LE TISSERAND) + 4 de la v1.48 (LA PRIEURE,
// LE VOLANT, LE SCELLEUR, LA COULÉE) + 4 de la v1.51 (LE RÉPÉTEUR, LE PERFORATEUR, L’ACCUMULATEUR, LE GRAVEUR,
// chapitres 4 à 7) + 2 de la v1.53 (LE BALAYEUR en LA MACHINE-MONDE, LA CLOISON en LA PORTE DE CUIVRE) + 2 de la v1.54 (LE MIROIR en LE COFFRE, LA LOUPE en LA FOURNAISE)
// + 2 de la v1.55 (LE PESE-OR en LE PANTHÉON, LA SOUPAPE en LA MACHINE-MONDE) + 2 de la v1.58 (L’ENRAYEUR en LA PORTE DE CUIVRE, LE SUINTEMENT en L’ABÎME)
// + 2 de la v1.59 (LE BOUTOIR en LA FOURNAISE, LA RONDE en LA MACHINE-MONDE) + 2 de la v1.60 (LE MORTIER en L’ABÎME, LE CHANTRE en LE PANTHÉON)
// + 2 de la v1.61 (LE RODEUR en LE COFFRE, LE PHARE en LA PORTE DE CUIVRE)
// + 2 de la v1.63 (LE PIVOT et L’ENTRAVE, échange de place et chaîne au sol)
// + 2 de la v1.64 (L’ÉCHO et L’ÉCUEIL, copie des pas et cercle solide)
// + 2 de la v1.65 (LE PISTEUR et L’ÉVENTAIL, cercle qui poursuit le joueur et éventail de cinq cercles)
// + 2 de la v1.66 (L’AURÉOLE et LE DEVIN, couronne creuse à centre sûr et cercle qui frappe là où tu allais)
// + 2 de la v1.67 (LE PROJECTEUR et LE VITRAIL, faisceau en ligne qui balaie la salle et bulle qui absorbe les tirs légers)
// + 2 de la v1.68 (LE BÛCHER et LE DÉDOUBLÉ, mur de feu temporaire en travers de la salle et dédoublement unique quand on le touche)
// + 2 de la v1.69 (LA TRAPPE et LE TOURNIQUET, cercle qui ne se referme que si tu restes immobile et bouclier tournant qui orbite autour de toi)
// + 1 de la v1.70 (LA GLU, flaque de colle au sol qui ralentit tes pas de moitié pendant le combat de salle)
// + 2 de la v1.72 (LE VERGLAS, cercle qui gèle ton dash 3 s sans dégât, et LA VOÛTE, onde qui ne blesse que ce qui est en l’air)
// + 2 de la v1.73 (LE CRIBLE, grille de huit cercles qui laisse une seule case creuse, et L’ENTONNOIR, front qui revient de 9 m vers lui)
// + 2 de la v1.74 (LA BRIDE, cercle verrouillé où le dash te dénonce, et LA CHAPELLE, grand cercle létal avec un seul petit refuge)
// + 2 de la v1.75 (L’ÉTAU, deux cercles fixes de part et d’autre de toi sur une barre transversale, et L’ARGUS, cercle fixe verrouillé qui ne frappe que si la ligne de vue tient)
// + 2 de la v1.76 (LES CISEAUX, deux cercles croisés dont seul le recouvrement frappe, et LA GIRANDOLE, trois disques qui tournent autour du point verrouillé)
// + 2 de la v1.77 (LA NICHE, cercle-refuge où tout ce qui est dehors est frappé, et LE BASILIC, cercle verrouillé qui ne frappe que si tu le regardes),
// + 2 de la v1.78 (LE RESSAC, demi-cercle arrière où reculer blesse, et L’ÉTREINTE, cercle refermant qui frappe tout ce qui sort de 2,0 m),
// + 2 de la v1.79 (LE SIPHON, cercle qui vole des PV et le soigne, et LE TISON, couronne de feu qui marche vers toi),
// + 2 de la v1.80 (LE FILET, cercle traqueur qui glisse vers toi pendant l’armement, et LE VAN, anneau qui balaie la salle en s’agrandissant),
// + 2 de la v1.81 (LA SÈVE, soigneuse qui rend des PV aux autres ennemis, et L’ÉTOUPE, qui enraye tes armes 3 s sans te blesser),
// + 2 de la v1.82 (LA SECOUSSE, onde tellurique qui ne blesse que les pieds au sol — sautez ; et LE MUET, garde-feu dont le cercle ne frappe que si tu tires dedans pendant l’armement),
// + 3 de la v1.83 (LA LICE, cercle verrouillé qui ne frappe que si tu t’es rapproché d’elle pendant l’armement — reculez ou restez sur place ; LE BOULET, boulet de cuivre qui roule au ras du sol — sautez par-dessus ; et LE MENEUR, soutien sans attaque qui accélère la recharge des autres ennemis dans son aura — tuez-le d’abord),
// + 3 de la v1.84 (LE PLANTON, cercle verrouillé qui ne frappe que si tu bouges pendant l’armement — reste planté ; LE CHAROGNARD, cercle verrouillé qui ne frappe que si tu as moins de la moitié de tes PV — soigne-toi ou sors ; et LA FEINTE, cercle verrouillé qui ne frappe qu’au second temps, 0,55 s après une première feinte sans dégât),
// + 3 de la v1.85 (LA RANCUNE, cercle verrouillé qui ne frappe que si tu l’as blessée pendant l’armement — ne tire pas ; LA DÎME, cercle verrouillé qui ne frappe que si tu as regagné des PV pendant l’armement — ne te soigne pas ; et LE CORTÈGE, cercle verrouillé qui ne frappe que si un autre ennemi ordinaire vit dans 8,0 m — isole-le),
// + 3 de la v1.86 (LA POIGNE, mêlée rapprochée : cercle sur elle qui ne frappe que si tu es devant elle pendant les 1,0 s — contourne-la ; LE PALET, cercle d’élan qui ne lance un projectile lent et parryable que si tu es encore dans le cercle à la fin des 1,05 s — sors du cercle ; et LA NOURRICE, soutien : soigne l’allié blessé le plus proche (+20 PV) et le soin éclate en un cercle de 3,0 m qui ne frappe que si tu es dedans à la fin des 1,0 s),
// + 3 de la v1.87 (LE FARAUD, cercle verrouillé qui ne frappe que si tu n'as aucune blessure — tous tes PV pleins ; LA BIELLE, cercle qui se fend en deux disques qui filent de part et d'autre le long de l'axe ; LE COULIS, trait latéral en travers de la salle qui passe par ta position verrouillée),
// + 3 de la v1.88 (LE RÉPONS, cercle à deux temps : il frappe à 0,95 s puis reprend 0,55 s au même point — reste dehors pour les deux ; LE DÉCLIC, cercle parryable : reste dedans, fais face et pare dans la fenêtre pour l'étourdir ; L'AVANCE, cercle qui ne frappe que si tu ne lui as porté aucun coup pendant les 0,95 s — touche-la),
// + 3 de la v1.91 (LE RÂLE, rafale de trois disques re-verrouillés sur ta position à chaque frappe — ne t'arrête pas après le premier ; L'UNIQUE, cercle verrouillé qui ne frappe que s'il est SEUL, aucun autre ennemi ordinaire à 6,0 m ou moins de lui — reste près d'un autre ennemi ; LE LAMINOIR, cône directionnel verrouillé de 7,0 m et 60° — sors de l'axe),
// + 3 de la v1.96 (LA PERSIENNE, bandes à l'échelle de la salle avec couloir sûr au centre ; LA MONTÉE, disque verrouillé qui grandit de 1,2 à 4,8 m ; LE SIFFLET, trois pulsations d'anneau de 3,0 m),
// + 3 de la v1.95 (LE COFFRE, cercle à briser : le disque éclate si tu le vises et tires pendant l'armement ; LE GLAS, géométrie : un losange au sol dont les coins du carré sont sûrs ; LE PANTHÉON, onde d'orgueil : on passe dessous en glissant au moment de la frappe),
// + 3 de la v1.94 (LA VIGIE, cercle qui ne frappe que dans ton dos ; LA CENDRE, télégraphe qui s'éteint avant la frappe 0,5 s plus tard ; LE GUET-APENS, cercle qui ne frappe que si la ligne de vue est coupée),
// + 3 de la v1.93 (LA NASSE, aura qui se referme — sors des 6,0 m avant la fin des 2,4 s ; L'AMORCE, tir chargé 1,6 s puis un trait parable — pare ou esquive ; LE CONTRETEMPS, mêlée à deux temps, une feinte de 0,45 s sans dégât puis la vraie frappe de 0,55 s),
// + 3 de la v1.92 (LA GUEUSE, projectile lourd : grosse orbe 0xd8c890 lente et non parable, télégraphe de 1,4 s — bouge ; LE CARREAU, géométrie : carré au sol 0xfff4d0 de 4,6 m de côté, 1,2 s, 16 dégâts — sors du carré ; LE BLINDEUR, soutien : bouclier temporaire de 18 points pendant 8,0 s à trois alliés ordinaires dans 6,5 m, recharge 5,0 à 6,2 s — tue-le d'abord),
// + 3 de la v1.90 (LE BÂILLANT, coquille fermée hors armement : tous les coups ricochent tant qu’il n’attaque pas — il n’ouvre sa coquille que pendant les 0,9 s de son cercle ; LA VRILLE, mécanique de position : disque de 5,0 m au point verrouillé, 13 dégâts sauf si tu te colles à elle à 2,0 m ou moins ; LE RENVOI, plaques à réflexion : seul un projectile renvoyé par la parade le blesse, tous les autres coups ricochent),
// + 3 de la v1.89 (L’ÉTEINT, qui éteint la lumière de la salle 5,0 s et n’est vulnérable que dans le noir — tous les coups ricochent tant que la lumière est allumée ; LE REVENANT, qui ne meurt pas au premier coup : il s’agenouille 2,5 s et se relève à PV pleins sauf si tu le finis au sol ; LE CALQUE, qui copie ta dernière arme utilisée et te la renvoie en projectiles parables),
// chacune avec un rôle distinct. La SENTINELLE (mini-boss
// de salle) n'est pas une espèce du bestiaire : elle vit dans enemies.ts / enemyModels.ts.

export type EnemyType =
  | 'filth'
  | 'stray'
  | 'schism'
  | 'streetcleaner'
  | 'malicious'
  | 'cerberus'
  | 'soldier'
  | 'drone'
  | 'sentry'
  | 'croise'
  | 'ballista'
  | 'belier'
  | 'martyr'
  | 'guepe'
  | 'tisseur'
  | 'bombardier'
  | 'lameur'
  | 'mineur'
  | 'bobine'
  | 'fouisseur'
  | 'sosie'
  | 'aimant'
  | 'carillon'
  | 'fondeur'
  | 'harpon'
  | 'pendu'
  | 'ricocheur'
  | 'pavios'
  | 'gemeau'
  | 'ouvreur'
  | 'epine'
  | 'nocturne'
  | 'rafale'
  | 'souriciere'
  | 'bouclier'
  | 'soufflet'
  | 'jouteur'
  | 'jeteur'
  | 'rempart'
  | 'ventouse'
  | 'soudeur'
  | 'marteleur'
  | 'bondisseur'
  | 'lucarne'
  | 'tenaille'
  | 'guetteur'
  | 'bourron'
  | 'crocheteur'
  | 'riveteur'
  | 'portesceau'
  | 'basculeur'
  | 'clairon'
  | 'repiqueur'
  | 'soufflerie'
  | 'clou'
  | 'tisserand'
  | 'prieure'
  | 'volant'
  | 'sceleur'
  | 'coulee'
  | 'repeteur'
  | 'perforateur'
  | 'accumulateur'
  | 'graveur'
  | 'balayeur'
  | 'cloison'
  | 'miroir'
  | 'loupe'
  | 'peseor'
  | 'soupape'
  | 'enrayeur'
  | 'suintement'
  | 'boutoir'
  | 'ronde'
  | 'mortier'
  | 'chantre'
  | 'rodeur'
  | 'phare'
  | 'pivot'
  | 'entrave'
  | 'echo'
  | 'ecueil'
  | 'pisteur'
  | 'eventail'
  | 'aureole'
  | 'devin'
  | 'projecteur'
  | 'vitrail'
  | 'bucher'
  | 'dedouble'
  | 'trappe'
  | 'tourniquet'
  | 'glu'
  | 'verglas'
  | 'voute'
  | 'crible'
  | 'entonnoir'
  | 'bride'
  | 'chapelle'
  | 'etau'
  | 'argus'
  | 'ciseaux'
  | 'girandole'
  | 'niche'
  | 'basilic'
  | 'ressac'
  | 'etreinte'
  | 'siphon'
  | 'tison'
  | 'filet'
  | 'van'
  | 'seve'
  | 'etoupe'
  | 'secousse'
  | 'muet'
  | 'lice'
  | 'boulet'
  | 'meneur'
  | 'planton'
  | 'charognard'
  | 'feinte'
  | 'rancune'
  | 'dime'
  | 'cortege'
  | 'poigne'
  | 'palet'
  | 'nourrice'
  | 'faraud'
  | 'bielle'
  | 'coulis'
  | 'repons'
  | 'declic'
  | 'avance'
  | 'eteint'
  | 'revenant'
  | 'calque'
  | 'baillant'
  | 'vrille'
  | 'renvoi'
  | 'rale'
  | 'unique'
  | 'laminoir'
  | 'gueuse'
  | 'carreau'
  | 'blinde'
  | 'nasse'
  | 'amorce'
  | 'contretemps'
  | 'vigie'
  | 'cendre'
  | 'guetapens'
  | 'coffre'
  | 'glas'
  | 'pantheon'
  | 'persienne'
  | 'montee'
  | 'sifflet'
  | 'salle'
  | 'sentinelle'
  | 'target'
  | 'boss';

/** Espèce ordinaire du bestiaire (hors cible d'entraînement, boss et sentinelle mini-boss). */
export type RegularEnemyType = Exclude<EnemyType, 'target' | 'boss' | 'sentinelle' | 'salle'>;

export interface EnemyRosterEntry {
  type: RegularEnemyType;
  name: string;
  /** Rôle de combat court (tire de loin, charge, explose, vole, invoque...). */
  role: string;
  /** Accroche de la fiche d'espèce affichée dans le jeu. */
  tag: string;
  /** Comportement détaillé (guide + fiche). */
  behavior: string;
  /** Contre ou faiblesse à retenir. */
  counter: string;
  /** Vague de la Survie où l'espèce rejoint le réservoir (0 = dès la vague 1). */
  survivalWave: number;
  /** Chapitre (0..5) où l'espèce commence à apparaître dans les salles. */
  fromChapter: number;
  /** Code du premier niveau d'apparition (repère d'affichage). */
  since: string;
  /** Statistiques de base, lues par la table CFG du jeu. */
  hp: number;
  speed: number;
  radius: number;
  height: number;
  headY: number;
  headR: number;
  color: number;
  corpseColor: number;
  heal: number;
  points: number;
  ranged: number;
  /** Espèce ajoutée par la vague v1.16. */
  newcomer?: boolean;
  /** Vague d'ajout des espèces nouvelles (absent = v1.16). */
  wave?: 'v1.16' | 'v1.18' | 'v1.21' | 'v1.22' | 'v1.24' | 'v1.26' | 'v1.27' | 'v1.29' | 'v1.31' | 'v1.32' | 'v1.42' | 'v1.43' | 'v1.44' | 'v1.46' | 'v1.47' | 'v1.48' | 'v1.51' | 'v1.53' | 'v1.54' | 'v1.55' | 'v1.58' | 'v1.59' | 'v1.60' | 'v1.61' | 'v1.63' | 'v1.64' | 'v1.65' | 'v1.66' | 'v1.67' | 'v1.68' | 'v1.69' | 'v1.70' | 'v1.72' | 'v1.73' | 'v1.74' | 'v1.75' | 'v1.76' | 'v1.77' | 'v1.78' | 'v1.79' | 'v1.80' | 'v1.81' | 'v1.82' | 'v1.83' | 'v1.84' | 'v1.85' | 'v1.86' | 'v1.87' | 'v1.88' | 'v1.89' | 'v1.90' | 'v1.91' | 'v1.92' | 'v1.93' | 'v1.94' | 'v1.95' | 'v1.96';
}

// Les 10 espèces historiques, puis les 5 nouvelles (v1.16).
export const ENEMY_ROSTER: EnemyRosterEntry[] = [
  {
    type: 'filth',
    name: 'FILTH',
    role: 'Mêlée rapide',
    tag: 'CHAIR EN FUSION — RAPIDE, FAIBLE',
    behavior: 'Court droit sur le joueur et mord au contact. Un tir ou un coup suffit.',
    counter: 'Tir au corps, saut ou dash pour l’ignorer.',
    survivalWave: 0,
    fromChapter: 0,
    since: '1-01',
    hp: 5, speed: 8.2, radius: 0.48, height: 1.55, headY: 1.22, headR: 0.3,
    color: 0xb45a44, corpseColor: 0x7d3226, heal: 10, points: 100, ranged: 0,
  },
  {
    type: 'stray',
    name: 'STRAY',
    role: 'Tireur lent',
    tag: 'ÉCORCHÉ ARMÉ — TIRE DE LOIN',
    behavior: 'Garde ses distances et tire un projectile lent, parryable.',
    counter: 'Renvoie le projectile à la parade ou dash sur le côté.',
    survivalWave: 0,
    fromChapter: 0,
    since: '1-01',
    hp: 5, speed: 4.4, radius: 0.44, height: 1.95, headY: 1.72, headR: 0.28,
    color: 0x9aa0aa, corpseColor: 0x5c6068, heal: 12, points: 150, ranged: 22,
  },
  {
    type: 'schism',
    name: 'SCHISM',
    role: 'Tireur double',
    tag: 'PRÊTRE À DEUX TÊTES — ORBES',
    behavior: 'Tire des orbes rapides et liés, en marchant latéralement.',
    counter: 'Parade les orbes : chaque renvoi soigne.',
    survivalWave: 0,
    fromChapter: 0,
    since: '1-01',
    hp: 10, speed: 5.6, radius: 0.52, height: 1.9, headY: 1.68, headR: 0.32,
    color: 0xa46a50, corpseColor: 0x6c3c2c, heal: 14, points: 200, ranged: 26,
  },
  {
    type: 'streetcleaner',
    name: 'STREETCLEANER',
    role: 'Souffleur court',
    tag: 'EXTERMINATEUR — SOUFFLE DE FLAMME',
    behavior: 'Avance puis crache un jet de flamme court, parryable pendant le jet.',
    counter: 'Parade pendant le jet : il explose. Sinon recule ou saute.',
    survivalWave: 2,
    fromChapter: 0,
    since: '1-06',
    hp: 14, speed: 6.4, radius: 0.62, height: 1.85, headY: 1.6, headR: 0.34,
    color: 0x748a70, corpseColor: 0x46523c, heal: 16, points: 250, ranged: 7,
  },
  {
    type: 'malicious',
    name: 'MALICIOUS FACE',
    role: 'Visage flottant',
    tag: 'VISAGE DE PIERRE — VISE LA FACE',
    behavior: 'Flotte hors de portée, tire des orbes et trace un laser au sol.',
    counter: 'Vise la face (tête) : le corps ne prend presque aucun dégât.',
    survivalWave: 5,
    fromChapter: 0,
    since: '1-05',
    hp: 24, speed: 4.2, radius: 0.9, height: 2.2, headY: 1.7, headR: 0.55,
    color: 0xc8bca8, corpseColor: 0x847a6c, heal: 20, points: 350, ranged: 24,
  },
  {
    type: 'cerberus',
    name: 'CERBERUS',
    role: 'Sauteur',
    tag: 'CHIEN D’ENFER — CHARGE BRUTALE',
    behavior: 'Saute sur le joueur et écrase le sol en retombant (dégâts de zone).',
    counter: 'Recule pendant le saut, frappe pendant la récupération.',
    survivalWave: 5,
    fromChapter: 0,
    since: '1-04',
    hp: 45, speed: 5.2, radius: 0.95, height: 2.6, headY: 2.3, headR: 0.45,
    color: 0x966a58, corpseColor: 0x5a382c, heal: 26, points: 500, ranged: 0,
  },
  {
    type: 'soldier',
    name: 'SOLDIER',
    role: 'Rafale',
    tag: 'GARDE DE LA MINE — RAFALES',
    behavior: 'Tire des rafales de trois projectiles en visant devant le joueur.',
    counter: 'Dash latéral pendant la rafale ou parade.',
    survivalWave: 2,
    fromChapter: 0,
    since: '1-06',
    hp: 12, speed: 5.2, radius: 0.5, height: 1.9, headY: 1.65, headR: 0.3,
    color: 0x8a7658, corpseColor: 0x5a4a38, heal: 14, points: 220, ranged: 24,
  },
  {
    type: 'drone',
    name: 'DRONE',
    role: 'Volant kamikaze',
    tag: 'MACHINE VOLANTE — EXPLOSE AU CONTACT',
    behavior: 'Fonce sur le joueur et explose au contact après une courte mèche.',
    counter: 'Abats-le à distance : son explosion blesse aussi les autres ennemis.',
    survivalWave: 2,
    fromChapter: 0,
    since: '1-06',
    hp: 4, speed: 9, radius: 0.35, height: 0.9, headY: 0.55, headR: 0.25,
    color: 0x8a9098, corpseColor: 0x4a5058, heal: 8, points: 120, ranged: 0,
  },
  {
    type: 'sentry',
    name: 'SENTRY',
    role: 'Tourelle fixe',
    tag: 'TOURELLE — TIR DE PRÉCISION',
    behavior: 'Immobile, arme longuement un tir rapide et précis.',
    counter: 'Coupe la ligne de vue derrière un couvert ou un pilier.',
    survivalWave: 5,
    fromChapter: 0,
    since: '1-05',
    hp: 18, speed: 0, radius: 0.55, height: 2, headY: 1.7, headR: 0.3,
    color: 0x6a7a88, corpseColor: 0x3a4650, heal: 15, points: 280, ranged: 34,
  },
  {
    type: 'croise',
    name: 'CROISÉ',
    role: 'Bouclier frontal',
    tag: 'CROISÉ — BOUCLIER FRONTAL : FRAPPE PAR DERRIÈRE, AU CORPS À CORPS OU À L’EXPLOSIF',
    behavior: 'Avance lentement derrière un bouclier qui bloque les tirs de face (5 tirs le brisent).',
    counter: 'Prends-le de flanc, au corps à corps, à la railcannon ou à l’explosif.',
    survivalWave: 8,
    fromChapter: 2,
    since: '3-06',
    hp: 30, speed: 3.6, radius: 0.7, height: 2.3, headY: 2.0, headR: 0.32,
    color: 0x8a8f98, corpseColor: 0x4a4f58, heal: 20, points: 400, ranged: 0,
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.16)
  {
    type: 'guepe',
    name: 'GUÊPE',
    role: 'Volante en orbite',
    tag: 'GUÊPE DE FER — TOURNE ET PIQUE',
    behavior: 'Tourne autour du joueur en hauteur et tire des rafales de deux dards rapides.',
    counter: 'Parade les dards ou saute pour la prendre au corps à corps.',
    survivalWave: 3,
    fromChapter: 0,
    since: '1-01',
    hp: 9, speed: 8.5, radius: 0.42, height: 0.95, headY: 0.62, headR: 0.28,
    color: 0xd8b048, corpseColor: 0x6a5420, heal: 10, points: 230, ranged: 26,
    newcomer: true,
  },
  {
    type: 'martyr',
    name: 'MARTYR',
    role: 'Explosif à retardement',
    tag: 'MARTYR — LA MÈCHE EST COURTE',
    behavior: 'Avance lentement. Blessé ou proche du joueur, il allume une mèche : il explose après 1,1 s.',
    counter: 'Recule ou dash dès que la mèche s’allume ; l’explosion blesse aussi les autres ennemis.',
    survivalWave: 4,
    fromChapter: 0,
    since: '1-01',
    hp: 12, speed: 3.0, radius: 0.6, height: 1.85, headY: 1.45, headR: 0.35,
    color: 0xc09050, corpseColor: 0x6a4a24, heal: 18, points: 280, ranged: 0,
    newcomer: true,
  },
  {
    type: 'ballista',
    name: 'BALISTE',
    role: 'Sniper à faisceau',
    tag: 'BALISTE — LE POINT ROUGE TE CHERCHE',
    behavior: 'Garde ses distances, peint une ligne rouge sur le joueur puis tire un trait perforant très rapide.',
    counter: 'Bouge ou dash après le verrouillage, ou cache-toi derrière un pilier.',
    survivalWave: 5,
    fromChapter: 1,
    since: '2-01',
    hp: 16, speed: 3.2, radius: 0.55, height: 2.15, headY: 1.85, headR: 0.32,
    color: 0x8f9ab8, corpseColor: 0x4a5270, heal: 16, points: 320, ranged: 34,
    newcomer: true,
  },
  {
    type: 'belier',
    name: 'BÉLIER',
    role: 'Chargeur',
    tag: 'BÉLIER — CHARGE DROIT, S’ÉTOURDIT SUR LES MURS',
    behavior: 'Rabat la tête, charge en ligne droite et traverse l’arène ; s’il frappe un mur, il est étourdi.',
    counter: 'Esquive sur le côté : sa charge dans un mur l’offre à tes tirs.',
    survivalWave: 6,
    fromChapter: 1,
    since: '2-07',
    hp: 55, speed: 3.4, radius: 1.05, height: 2.4, headY: 2.0, headR: 0.45,
    color: 0x8a5a40, corpseColor: 0x4a2e20, heal: 30, points: 550, ranged: 0,
    newcomer: true,
  },
  {
    type: 'tisseur',
    name: 'TISSEUR',
    role: 'Invocateur protégé',
    tag: 'TISSEUR — IL COUD SES FILS, PUIS IL POND',
    behavior: 'Se tient à distance, invoque des Filths (deux au maximum) et un voile absorbe une partie des dégâts.',
    counter: 'L’explosif, la railcannon ou le corps à corps brisent le voile ; tue-le d’abord.',
    survivalWave: 7,
    fromChapter: 2,
    since: '3-01',
    hp: 26, speed: 3.8, radius: 0.55, height: 2.05, headY: 1.8, headR: 0.32,
    color: 0x5a6a9a, corpseColor: 0x2e3854, heal: 22, points: 450, ranged: 20,
    newcomer: true,
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.18)
  {
    type: 'bombardier',
    name: 'BOMBARDIER',
    role: 'Mortier à retardement',
    tag: 'BOMBARDIER — SES ORBES TOMBENT DU PLAFOND',
    behavior: 'Garde ses distances, recule si tu approches et sème des orbes enflammés qui tombent du plafond autour de ta position après un court délai.',
    counter: 'Bouge dès que les orbes apparaissent au-dessus de toi, ou renvoie-les à la parade : il recule vite mais encaisse peu au corps à corps.',
    survivalWave: 5,
    fromChapter: 1,
    since: '2-08',
    hp: 20, speed: 4.6, radius: 0.58, height: 2.05, headY: 1.8, headR: 0.34,
    color: 0xc8783a, corpseColor: 0x6a3c1c, heal: 16, points: 330, ranged: 30,
    newcomer: true, wave: 'v1.18',
  },
  {
    type: 'lameur',
    name: 'LAMEUR',
    role: 'Assassin qui se téléporte',
    tag: 'LAMEUR — IL FRAPPE DANS TON DOS',
    behavior: 'Disparaît dans une gerbe d’étincelles et réapparaît à trois mètres de toi, lame levée ; sa frappe est parayable. Après l’attaque, il se replie en se téléportant.',
    counter: 'Parade pendant son armement : la frappe renvoyée l’étourdit et il reste sans défense juste après.',
    survivalWave: 7,
    fromChapter: 2,
    since: '3-05',
    hp: 22, speed: 6.4, radius: 0.5, height: 1.95, headY: 1.68, headR: 0.3,
    color: 0x7a5aa8, corpseColor: 0x38284e, heal: 18, points: 380, ranged: 0,
    newcomer: true, wave: 'v1.18',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.21)
  {
    type: 'mineur',
    name: 'MINEUR',
    role: 'Poseur de mines',
    tag: 'MINEUR — IL SÈME DES MINES DE CUIVRE AU SOL',
    behavior: 'Marche vers toi, s’arrête pour poser une mine de cuivre au sol (elle s’arme après un court délai, puis explose quand tu t’en approches) et se replie. Ses mines blessent aussi les autres ennemis.',
    counter: 'Tire dessus à distance ou dash avant qu’une mine ne s’arme ; une mine qui explose nettoie aussi ses alliés.',
    survivalWave: 5,
    fromChapter: 1,
    since: '2-08',
    hp: 16, speed: 4.4, radius: 0.52, height: 1.9, headY: 1.62, headR: 0.3,
    color: 0xb07a4a, corpseColor: 0x5a3a20, heal: 14, points: 340, ranged: 0,
    newcomer: true, wave: 'v1.21',
  },
  {
    type: 'bobine',
    name: 'BOBINE',
    role: 'Arc électrique continu',
    tag: 'BOBINE — NE RESTE PAS DANS SON ARC',
    behavior: 'Télégraphie puis accroche un arc électrique continu sur le joueur : tant que la ligne de vue tient et que tu restes à portée, l’arc te brûle par à-coups. Brise la ligne de vue, éloigne-toi ou abats-la.',
    counter: 'Cache-toi derrière un pilier ou sors de sa portée (16 m) pour rompre l’arc ; un dash traverse ses décharges.',
    survivalWave: 9,
    fromChapter: 5,
    since: '6-07',
    hp: 24, speed: 3.6, radius: 0.58, height: 2.05, headY: 1.8, headR: 0.34,
    color: 0x3ab8b0, corpseColor: 0x1c4644, heal: 20, points: 430, ranged: 16,
    newcomer: true, wave: 'v1.21',
  },
  {
    type: 'fouisseur',
    name: 'FOUISSEUR',
    role: 'Fouisseur embusqué',
    tag: 'FOUISSEUR — IL CREUSE SOUS TES PIEDS',
    behavior: 'Il file sous le sol (seule une bosse de terre le trahit), s’arrête pour verrouiller l’endroit où tu te trouves — un cercle d’alerte se trace au sol — puis jaillit à cet endroit et éclate en éclaboussures de terre. Reste ensuite exposé le temps de se replonger.',
    counter: 'Change de place dès que le cercle d’alerte apparaît sous tes pieds, ou dash au dernier moment ; une fois sorti, il est vulnérable.',
    survivalWave: 4,
    fromChapter: 1,
    since: '2-06',
    hp: 13, speed: 7.6, radius: 0.55, height: 1.7, headY: 1.35, headR: 0.32,
    color: 0x8a6a4a, corpseColor: 0x4a3524, heal: 15, points: 300, ranged: 0,
    newcomer: true, wave: 'v1.22',
  },
  {
    type: 'sosie',
    name: 'SOSIE',
    role: 'Dédoubleur',
    tag: 'SOSIE — IL SE DÉDOUBLE EN MOURANT',
    behavior: 'Il avance masqué et frappe d’un coup de lame court, parryable. S’il meurt d’une balle au corps ou d’une arme légère, il se dédouble en deux sosies mineurs (7 PV chacun) ; une balle à la tête ou une explosion l’empêche de se dédoubler.',
    counter: 'Vise la tête ou tue-le à l’explosif pour éviter le dédoublement ; pare son coup de lame pour l’étourdir.',
    survivalWave: 6,
    fromChapter: 2,
    since: '3-07',
    hp: 15, speed: 5.4, radius: 0.5, height: 1.85, headY: 1.58, headR: 0.3,
    color: 0x9a8ab8, corpseColor: 0x51446a, heal: 15, points: 310, ranged: 0,
    newcomer: true, wave: 'v1.22',
  },
  {
    type: 'aimant',
    name: 'AIMANT',
    role: 'Aspirateur',
    tag: 'AIMANT — NE LE LAISSE PAS T’ASPIRER',
    behavior: 'Il flotte à distance, télégraphie puis ouvre un champ magnétique : tant que tu restes en vue et à portée, tu es tiré vers lui et brûlé par petites touches. Le champ se rompt si tu sors de sa ligne de vue ou si tu t’approches trop près, et il reste immobile pendant tout le canal.',
    counter: 'Dash à contre-sens, casse la ligne de vue derrière un pilier ou abats-le pendant qu’il canalise.',
    survivalWave: 7,
    fromChapter: 4,
    since: '5-06',
    hp: 26, speed: 3.4, radius: 0.6, height: 2.1, headY: 1.9, headR: 0.36,
    color: 0xc8a44a, corpseColor: 0x6a5320, heal: 20, points: 400, ranged: 16,
    newcomer: true, wave: 'v1.22',
  },
  {
    type: 'carillon',
    name: 'CARILLON',
    role: 'Onde de choc',
    tag: 'CARILLON — SAUTE PAR-DESSUS SON ANNEAU',
    behavior: 'Il flotte en arrière-plan, télégraphie puis fait éclater un anneau de choc turquoise qui grandit au sol dans une onde circulaire. L’anneau blesse au passage s’il te touche au sol ; un saut ou un dash passe au-dessus.',
    counter: 'Saute ou dash pour franchir l’anneau, puis abats-le à distance (ou casse sa ligne de vue pour retarder son tir).',
    survivalWave: 10,
    fromChapter: 5,
    since: '6-08',
    hp: 28, speed: 3.2, radius: 0.62, height: 2.15, headY: 1.95, headR: 0.36,
    color: 0x4ab8b0, corpseColor: 0x1e504a, heal: 22, points: 450, ranged: 15,
    newcomer: true, wave: 'v1.22',
  },
  // ----------------------------------------------------------- NOUVELLE ESPÈCE (v1.24)
  {
    type: 'fondeur',
    name: 'FONDEUR',
    role: 'Lanceur de cuivre en fusion',
    tag: 'FONDEUR — IL VERSE LE CUIVRE DU PLAFOND',
    behavior: 'Ouvrier-fondeur du chapitre 7 : il se tient à distance (9 à 13 m), télégraphie puis verse deux giclées de cuivre en fusion qui tombent du plafond sur deux cercles au sol (10 dégâts chacune, parables). Il recule si tu approches et tourne autour de toi entre deux lancers.',
    counter: 'Change de place dès que les deux cercles apparaissent, ou renvoie une giclée au parry ; une fois au contact, il recule et reste vulnérable.',
    survivalWave: 11,
    fromChapter: 6,
    since: '7-01',
    hp: 28, speed: 4.2, radius: 0.58, height: 2.05, headY: 1.82, headR: 0.34,
    color: 0xd98a4a, corpseColor: 0x6a3c1e, heal: 20, points: 420, ranged: 22,
    newcomer: true, wave: 'v1.24',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.26)
  {
    type: 'harpon',
    name: 'HARPON',
    role: 'Contrôle : attire le joueur',
    tag: 'HARPON — IL TE FERRE ET TE TIRE À LUI',
    behavior: 'Tireur à ligne des chapitres 5 à 7 : il garde 7 à 13 m, télégraphie 0,8 s (trait de visée rouge et anneau qui se referme sur lui), puis lance son harpon et tire le joueur vers lui à 5,5 m/s pendant 1 s (6 dégâts à l’accroche). La corde casse au dash ou dès qu’un mur s’interpose.',
    counter: 'Un dash au moment de l’accroche (ou juste avant) casse la corde ; se mettre derrière un pilier ou un couvert coupe la ligne. Une fois la corde cassée, il recharge 2,5 s : c’est la fenêtre.',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-04',
    hp: 30, speed: 3.8, radius: 0.58, height: 2.1, headY: 1.85, headR: 0.34,
    color: 0x4a8ad8, corpseColor: 0x25406a, heal: 22, points: 460, ranged: 14,
    newcomer: true, wave: 'v1.26',
  },
  {
    type: 'pendu',
    name: 'PENDU',
    role: 'Plafond : chute verticale',
    tag: 'PENDU — IL RAMPE AU PLAFOND PUIS TOMBE',
    behavior: 'Bête de plafond des chapitres 5 à 7 : elle se déplace collée au plafond au-dessus du joueur (hors de portée de la plupart des tirs), s’arrête, télégraphie 0,7 s (cercle au sol de 2,2 m à l’aplomb), puis se laisse tomber : 14 dégâts dans le cercle. Elle reste ensuite au sol 1,2 s, vulnérable, avant de remonter.',
    counter: 'Quitte le cercle au sol dès qu’il apparaît puis tire-la pendant sa récupération au sol (1,2 s) ; un tir à la tête pendant la chute la tue avant l’impact.',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-06',
    hp: 24, speed: 4.6, radius: 0.6, height: 1.9, headY: 1.55, headR: 0.34,
    color: 0x8a9a4a, corpseColor: 0x444d22, heal: 20, points: 430, ranged: 0,
    newcomer: true, wave: 'v1.26',
  },
  {
    type: 'ricocheur',
    name: 'RICOCHEUR',
    role: 'Projectile rebondissant',
    tag: 'RICOCHEUR — SES ORBES REBONDISSENT SUR LES MURS',
    behavior: 'Tireur des chapitres 5 à 7 : il garde 9 à 15 m, télégraphie 0,55 s (lueur à sa bouche), puis tire une orbe rapide (8 dégâts, 15 m/s, parryable) qui rebondit jusqu’à 3 fois sur les murs et le décor avant de s’éteindre au bout de 6 s. Il recule si tu approches.',
    counter: 'L’orbe est parryable à tout moment, même après un rebond ; un couvert bas ou un pilier la fait ricocher loin de toi. Au corps à corps, il n’a aucune défense.',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-02',
    hp: 18, speed: 4.8, radius: 0.5, height: 2.0, headY: 1.72, headR: 0.3,
    color: 0x3ac8a0, corpseColor: 0x1c5a48, heal: 16, points: 400, ranged: 26,
    newcomer: true, wave: 'v1.26',
  },
  {
    type: 'pavios',
    name: 'PAVIOS',
    role: 'Bouclier frontal à casser par derrière',
    tag: 'PAVIOS — FRAPPE-LE DANS LE DOS',
    behavior: 'Porte-bouclier des chapitres 6 et 7 : il avance lentement derrière un grand pavois qui bloque tous les tirs venant de face et de flanc, et frappe au contact (parryable). Trois coups portés dans son dos brisent le pavois : il est étourdi 2,4 s et devient totalement vulnérable.',
    counter: 'Passe derrière lui (il pivote lentement) ou utilise une explosion, la railcannon ou le corps à corps : trois touches dans le dos cassent le bouclier et l’étourdissent.',
    survivalWave: 12,
    fromChapter: 5,
    since: '6-04',
    hp: 36, speed: 2.9, radius: 0.68, height: 2.25, headY: 1.98, headR: 0.32,
    color: 0x7a8496, corpseColor: 0x3a4250, heal: 22, points: 460, ranged: 0,
    newcomer: true, wave: 'v1.26',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.27)
  {
    type: 'gemeau',
    name: 'GÉMEAU',
    role: 'Dédoublement lié',
    tag: 'GÉMEAU — DEUX MOITIÉS, UNE SEULE MORT',
    behavior: 'Créature fendue des chapitres 6 et 7 : elle avance et frappe d’un coup de couture parryable (télégraphe 0,5 s, 9 dégâts dans 2,8 m). À sa mort, elle se sépare en deux moitiés (12 PV chacune) qui partagent un seul compte de vie : tout dégât porté à l’une retombe aussitôt sur l’autre, et elles tombent ensemble. Chacune frappe au contact (6 dégâts).',
    counter: 'Un tir ou une explosion au centre de la bête (les deux moitiés partagent les dégâts) ; une fois séparées, une seule moitié à abattre suffit à tuer les deux, mais chacune peut te frapper.',
    survivalWave: 14,
    fromChapter: 5,
    since: '6-02',
    hp: 30, speed: 5.2, radius: 0.55, height: 1.95, headY: 1.66, headR: 0.32,
    color: 0xc86ad8, corpseColor: 0x5e2c6a, heal: 20, points: 480, ranged: 0,
    newcomer: true, wave: 'v1.27',
  },
  {
    type: 'ouvreur',
    name: 'OUVREUR',
    role: 'Portail : fait sortir une bestiole',
    tag: 'OUVREUR — SON PORTAIL VOMIT UNE AUTRE BÊTE',
    behavior: 'Invocateur-des-portes des chapitres 6 et 7 : il garde 10 à 16 m, télégraphie 0,9 s (cercle violet au sol à 4 m de lui), puis ouvre un portail pendant 0,9 s d’où sort une bestiole tirée au sort (FILTH, STRAY ou GUÊPE). Il referme, recule, et recommence après 4,5 à 5,5 s ; jamais plus de deux bestioles vivantes à la fois et trois par OUVREUR.',
    counter: 'Abats-le avant que le portail ne s’ouvre, ou pendant qu’il canalise (il ne bouge pas) ; une explosion au niveau du cercle nettoie la bestiole qui en sort.',
    survivalWave: 14,
    fromChapter: 5,
    since: '6-03',
    hp: 34, speed: 3.2, radius: 0.62, height: 2.15, headY: 1.88, headR: 0.36,
    color: 0x8a5ad8, corpseColor: 0x3e2a66, heal: 22, points: 520, ranged: 20,
    newcomer: true, wave: 'v1.27',
  },
  {
    type: 'epine',
    name: 'ÉPINE',
    role: 'Riposte au corps à corps',
    tag: 'ÉPINE — CHAQUE COUP AU CORPS LA FAIT ÉCLATER',
    behavior: 'Bête hérissée des chapitres 6 et 7 : elle fonce et mord (télégraphe 0,5 s, 9 dégâts dans 2,9 m, parryable). Chaque fois qu’on la touche au corps à corps (poing, parade, mêlée), elle éclate en une couronne de pointes de 3,2 m : 8 dégâts si tu restes à moins de 3,4 m. Les tirs, explosions et la railcannon ne déclenchent rien.',
    counter: 'Tire-la à distance ou dash hors de sa couronne après ton coup de poing ; ne l’enchaîne pas au corps à corps sans reculer d’un pas.',
    survivalWave: 14,
    fromChapter: 5,
    since: '6-05',
    hp: 26, speed: 4.8, radius: 0.55, height: 1.85, headY: 1.6, headR: 0.32,
    color: 0xb8a03a, corpseColor: 0x4e4418, heal: 18, points: 450, ranged: 0,
    newcomer: true, wave: 'v1.27',
  },
  {
    type: 'nocturne',
    name: 'NOCTURNE',
    role: 'Éteint la lumière autour d’elle',
    tag: 'NOCTURNE — ELLE SOUFFLE TA LAMPE',
    behavior: 'Chasseuse des chapitres 6 et 7 : elle avance vite et frappe d’un coup de serpe parryable (télégraphe 0,45 s, 9 dégâts dans 2,4 m). Tant qu’elle vit, la lumière s’éteint autour d’elle (rayon 8 m) : lampe, soleil et ambiance baissent jusqu’à 78 % et son corps devient une silhouette noire sans lueur. Plus tu t’approches, plus tu la perds de vue ; seuls ses télégraphes restent visibles.',
    counter: 'Garde-la à distance et repère-la à ses yeux pâles avant que la nuit ne tombe ; dash à travers elle pour la faire sortir de ta lampe, ou éclaire-la d’une explosion.',
    survivalWave: 14,
    fromChapter: 5,
    since: '6-07',
    hp: 22, speed: 5.8, radius: 0.52, height: 1.92, headY: 1.66, headR: 0.3,
    color: 0x2a2a3c, corpseColor: 0x14141e, heal: 16, points: 470, ranged: 0,
    newcomer: true, wave: 'v1.27',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.29)
  {
    type: 'rafale',
    name: 'RAFALE',
    role: 'Tireur en rafale',
    tag: 'RAFALE — TROIS ORBES, PAS UNE',
    behavior: 'Tireur des chapitres 1 à 4 : il garde 9 à 15 m, télégraphie 0,8 s (cercle orange à ses pieds), puis tire une rafale de trois orbes parables (5 dégâts chacune, 17 m/s, 0,16 s d’écart). Il recule si tu approches à moins de 9 m et recharge 2,4 à 3,0 s.',
    counter: 'Les trois orbes se parent ou s’esquivent d’un pas ; avance pendant la recharge, ou explose-le pendant qu’il vise.',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-06',
    hp: 30, speed: 3.6, radius: 0.55, height: 1.95, headY: 1.66, headR: 0.32,
    color: 0xd85a3a, corpseColor: 0x5e2414, heal: 20, points: 480, ranged: 22,
    newcomer: true, wave: 'v1.29',
  },
  {
    type: 'souriciere',
    name: 'SOURICIÈRE',
    role: 'Pose un piège au sol',
    tag: 'SOURICIÈRE — NE MARCHE PAS SUR SON PIÈGE',
    behavior: 'Poseuse de pièges des chapitres 1 à 4 : elle garde 5 à 9 m, télégraphie 0,9 s (cercle orange à l’endroit verrouillé), puis arme un piège au sol de 2 m pendant 7 s (deux actifs au plus). Le piège blesse de 10 dégâts et ralentit tant qu’on reste dedans. Elle referme et recommence après 2,6 à 3,4 s.',
    counter: 'Le cercle montre où le piège va s’armer : change de place ; un tir ou une explosion au centre du piège le neutralise, ou attends qu’il expire.',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-08',
    hp: 26, speed: 4.2, radius: 0.52, height: 1.7, headY: 1.42, headR: 0.3,
    color: 0x3ac8b0, corpseColor: 0x14544a, heal: 18, points: 450, ranged: 0,
    newcomer: true, wave: 'v1.29',
  },
  {
    type: 'bouclier',
    name: 'BOUCLIER',
    role: 'Se protège d’un côté',
    tag: 'BOUCLIER — PRENDS-LE PAR LA GAUCHE',
    behavior: 'Porteur de pavois des chapitres 1 à 4 : il avance lentement, son grand bouclier sur le flanc droit, et frappe au contact (télégraphe 0,5 s, 9 dégâts dans 2,9 m, parryable). Les tirs venant de son côté droit sont bloqués ; son côté gauche et son dos sont nus. Il tourne lentement : tourne autour de lui pour passer à gauche.',
    counter: 'Contourne-le par la gauche ou passe derrière ; explosions, railcannon et corps à corps passent le bouclier.',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-05',
    hp: 36, speed: 3.0, radius: 0.62, height: 2.0, headY: 1.72, headR: 0.33,
    color: 0x6a8ac8, corpseColor: 0x2a3a5e, heal: 22, points: 500, ranged: 0,
    newcomer: true, wave: 'v1.29',
  },
  {
    type: 'soufflet',
    name: 'SOUFFLET',
    role: 'Souffle qui repousse',
    tag: 'SOUFFLET — SON SOUFFLE TE JETTE EN ARRIÈRE',
    behavior: 'Souffleur des chapitres 1 à 4 : il approche à 4,5–7 m, télégraphie 0,8 s (cercle bleu qui grandit jusqu’à 6 m), puis souffle dans un cône frontal de 6 m : 4 dégâts et une poussée de 15 m/s qui te jette en arrière. Il recharge 2,6 à 3,4 s.',
    counter: 'Recule hors des 6 m pendant le télégraphe, ou passe sur son flanc et dans son dos : son souffle ne porte que devant.',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-07',
    hp: 28, speed: 3.4, radius: 0.58, height: 1.85, headY: 1.6, headR: 0.32,
    color: 0x8ab0c8, corpseColor: 0x34485a, heal: 19, points: 470, ranged: 0,
    newcomer: true, wave: 'v1.29',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.31)
  {
    type: 'jouteur',
    name: 'JOUTEUR',
    role: 'Chargeur en ligne droite',
    tag: 'JOUTEUR — IL CHARGE DROIT DANS TA LIGNE',
    behavior: 'Chargeur des chapitres 4 à 7 : il s’immobilise, télégraphie 0,7 s (trait rouge au sol dans l’axe verrouillé), puis charge en ligne droite à 21 m/s sur 24 m au plus (16 dégâts au contact, poussée de 13 m/s). La trajectoire ne se corrige plus après le verrouillage : un pas de côté suffit. S’il frappe un mur, il s’arrête net et récupère 0,9 s ; recharge 2,2 à 3,0 s.',
    counter: 'Sors de la ligne rouge pendant le télégraphe, d’un pas ou d’un dash : la charge passe à côté. Pendant sa récupération (0,9 s) ou après un mur, il est sans défense.',
    survivalWave: 10,
    fromChapter: 3,
    since: '4-03',
    hp: 46, speed: 3.2, radius: 0.85, height: 2.35, headY: 2.0, headR: 0.42,
    color: 0x8a6ad8, corpseColor: 0x32265a, heal: 26, points: 520, ranged: 0,
    newcomer: true, wave: 'v1.31',
  },
  {
    type: 'jeteur',
    name: 'JETEUR',
    role: 'Tireur en cloche',
    tag: 'JETEUR — IL LANCE PAR-DESSUS, QUITTE LE CERCLE',
    behavior: 'Tireur des chapitres 4 à 7 : il garde 8 à 14 m, télégraphie 0,8 s (cercle orange verrouillé au sol), puis lance une orbe en cloche qui retombe sur le cercle 1,05 s plus tard : 12 dégâts dans 2,2 m. L’orbe n’est pas parable, il faut quitter le cercle. Il reste immobile pendant le lancer, recule si tu approches et recharge 2,4 à 3,2 s.',
    counter: 'Le cercle montre le point d’impact : change de place dès qu’il apparaît, ou dash hors des 2,2 m. Au corps à corps, il recule et reste vulnérable pendant son lancer.',
    survivalWave: 10,
    fromChapter: 3,
    since: '4-02',
    hp: 26, speed: 4.0, radius: 0.56, height: 2.05, headY: 1.8, headR: 0.34,
    color: 0xd89a4a, corpseColor: 0x6a441e, heal: 18, points: 450, ranged: 24,
    newcomer: true, wave: 'v1.31',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.32)
  {
    type: 'rempart',
    name: 'REMPART',
    role: 'Tireur à pavois : tir chargé',
    tag: 'REMPART — SON BOUCLIER S’OUVRE APRÈS LE TIR',
    behavior: 'Tireur à pavois des chapitres 5 à 7 : il garde 9 à 15 m, pavois frontal levé, et prépare un tir lourd (télégraphe 1,4 s, rayon de visée bleu et anneau qui se referme sur lui ; la visée se fige à 0,9 s). Le tir est une orbe rapide de 16 dégâts (22 m/s, parable). Le pavois bloque tous les tirs légers venant de face tant qu’il charge ou avance ; juste après le tir, il surchauffe et s’ouvre 1,7 s : tous les tirs passent, tête comprise. Recharge 2,8 à 3,6 s.',
    counter: 'Esquive ou pare l’orbe lourde, puis tire-lui dessus pendant la surchauffe de 1,7 s où le pavois est ouvert ; les explosions, la railcannon et le corps à corps passent le pavois à tout moment, comme pour les autres boucliers.',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-08',
    hp: 34, speed: 3.0, radius: 0.66, height: 2.3, headY: 2.0, headR: 0.36,
    color: 0x4a86a8, corpseColor: 0x22404f, heal: 22, points: 520, ranged: 24,
    newcomer: true, wave: 'v1.32',
  },
  {
    type: 'ventouse',
    name: 'VENTOUSE',
    role: 'Se colle au joueur et explose',
    tag: 'VENTOUSE — ELLE SE COLLE À TOI ET EXPLOSE',
    behavior: 'Bête rampante des chapitres 5 à 7 : elle file vers toi, saute (télégraphe 0,35 s, anneau au sol) et s’agrippe à ton torse. Une fois collée, la mèche est allumée : 1,1 s avant une explosion de 3,4 m (18 dégâts au centre, dégâts de zone dégressifs). Un dash la décroche (elle retombe au sol, étourdie 0,9 s) ; l’abattre pendant qu’elle est collée l’empêche d’exploser. L’explosion blesse aussi les autres ennemis.',
    counter: 'Dash dès qu’elle est collée pour la décrocher, puis tire-la pendant sa récupération ; sinon abats-la vite avant la fin de la mèche. Ne la laisse pas t’approcher pendant que tu es immobile.',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-04',
    hp: 22, speed: 5.4, radius: 0.5, height: 1.7, headY: 1.3, headR: 0.3,
    color: 0xa8b84a, corpseColor: 0x4a5220, heal: 18, points: 470, ranged: 0,
    newcomer: true, wave: 'v1.32',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.42)
  {
    type: 'soudeur',
    name: 'SOUDEUR',
    role: 'Chalumeau en cône court',
    tag: 'SOUDEUR — SON CHALUMEAU PORTE DEVANT LUI, PAS DERRIÈRE',
    behavior: 'Soudeur des chapitres 4 à 7 : il approche à 4,5–7,5 m, télégraphie 0,85 s (cercle et cône orange au sol), puis projette un jet de soudure dans un cône frontal de 8 m : 7 dégâts. Il recule si tu colles, reste immobile pendant le jet et recharge 2,5 à 3,3 s.',
    counter: 'Sors du cône pendant le télégraphe ou passe sur son flanc : le jet ne porte que devant lui. Pendant sa récupération, il ne bouge plus.',
    survivalWave: 12,
    fromChapter: 3,
    since: '4-05',
    hp: 30, speed: 3.5, radius: 0.58, height: 2.05, headY: 1.8, headR: 0.34,
    color: 0x4ac8c0, corpseColor: 0x1a4a48, heal: 20, points: 480, ranged: 0,
    newcomer: true, wave: 'v1.42',
  },
  {
    type: 'marteleur',
    name: 'MARTELEUR',
    role: 'Masse à frappe circulaire',
    tag: 'MARTELEUR — SON COUP DE MASSE FRAPPE AUTOUR DE LUI',
    behavior: 'Marteleur des chapitres 5 à 7 : lent, il s’approche jusqu’à 2,8 m, lève sa masse (télégraphe 0,75 s, anneau au sol), puis frappe en cercle sur 3,6 m : 13 dégâts. Il reste planté 0,7 s après la frappe et recharge 2,4 à 3,2 s.',
    counter: 'Recule ou dash hors de l’anneau pendant qu’il lève sa masse ; il est lent et sans défense pendant son relèvement de 0,7 s.',
    survivalWave: 14,
    fromChapter: 4,
    since: '5-05',
    hp: 52, speed: 2.6, radius: 0.8, height: 2.3, headY: 2.0, headR: 0.4,
    color: 0xc07a3e, corpseColor: 0x5a3416, heal: 26, points: 560, ranged: 0,
    newcomer: true, wave: 'v1.42',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.43)
  {
    type: 'bondisseur',
    name: 'BONDISSEUR',
    role: 'Sauteur par-dessus les couverts',
    tag: 'BONDISSEUR — IL SAUTE PAR-DESSUS LES COUVERTS',
    behavior: 'Sauteur des chapitres 1 à 3 : il garde 8 à 13 m, s’accroupit 0,55 s (anneau à ses pieds), puis saute en cloche jusqu’à 12 m et retombe sur le point verrouillé autour du joueur : 10 dégâts dans 3,2 m et poussée de 5 m/s. Le saut passe au-dessus du décor bas (caisses, piliers, galeries) ; il reste ensuite 0,9 s au sol, vulnérable.',
    counter: 'Quitte le cercle d’arrivée pendant le saut (un pas ou un dash) ; un couvert ne l’arrête pas, seule la distance compte. Pendant sa récupération (0,9 s), il est sans défense.',
    survivalWave: 10,
    fromChapter: 0,
    since: '1-06',
    hp: 34, speed: 4.8, radius: 0.62, height: 2.0, headY: 1.72, headR: 0.32,
    color: 0x8aa04a, corpseColor: 0x44502a, heal: 20, points: 480, ranged: 0,
    newcomer: true, wave: 'v1.43',
  },
  {
    type: 'lucarne',
    name: 'LUCARNE',
    role: 'Tireuse par ouverture',
    tag: 'LUCARNE — SON TIR SORT D’UNE AUTRE OUVERTURE',
    behavior: 'Tireuse des chapitres 1 à 3 : elle garde 9 à 14 m, télégraphie 0,8 s (cercle lumineux à 2,6 m sur le flanc du joueur), puis ouvre une lucarne à cet endroit et tire au travers une orbe rapide (9 dégâts, 20 m/s, parable). Le tir ne sort pas de son corps mais de l’ouverture : changer de côté ou bouger suffit à l’éviter. Elle reste immobile pendant l’ouverture et recharge 2,4 à 3,0 s.',
    counter: 'Le cercle lumineux montre où la lucarne s’ouvre et l’orbe part de là : sors de son axe ou dash latéralement ; l’orbe se pare au passage. Elle ne bouge pas pendant son ouverture.',
    survivalWave: 12,
    fromChapter: 0,
    since: '2-03',
    hp: 24, speed: 4.0, radius: 0.56, height: 1.95, headY: 1.72, headR: 0.32,
    color: 0xb86ac8, corpseColor: 0x5a2c64, heal: 18, points: 450, ranged: 20,
    newcomer: true, wave: 'v1.43',
  },
  {
    type: 'tenaille',
    name: 'TENAILLE',
    role: 'Pince-bouclier qui change de côté',
    tag: 'TENAILLE — SA PINCE CHANGE DE CÔTÉ APRÈS CHAQUE COUP',
    behavior: 'Porte-pince des chapitres 1 à 3 : il avance avec une grande pince tenue comme un bouclier d’un côté (les tirs venant de ce flanc sont bloqués). À portée, il ouvre la pince 0,6 s (frappe en arc frontal de 3,4 m, 11 dégâts, parable), puis la referme de l’autre côté pendant 1,2 s : le flanc qui était protégé devient nu, l’autre se couvre. Explosions, railcannon et corps à corps passent outre la pince.',
    counter: 'Vise le flanc opposé à la pince : il change de côté après chaque frappe. Un dash hors des 3,4 m pendant l’ouverture, ou une parade, annule le coup.',
    survivalWave: 12,
    fromChapter: 0,
    since: '3-04',
    hp: 38, speed: 3.1, radius: 0.66, height: 2.1, headY: 1.8, headR: 0.34,
    color: 0x4a9a86, corpseColor: 0x214a42, heal: 22, points: 520, ranged: 0,
    newcomer: true, wave: 'v1.43',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.44)
  {
    type: 'guetteur',
    name: 'GUETTEUR',
    role: 'Tireur à couvert',
    tag: 'GUETTEUR — IL TIRE, PUIS SE RECHARGE À COUVERT',
    behavior: 'Tireur des chapitres 4 à 7 : il garde 10 à 15 m, télégraphie 0,7 s (cercle bleu au bout de son canon), puis tire une orbe rapide parable (10 dégâts, 21 m/s). Juste après le tir, il se recharge 1,6 s derrière le plus proche obstacle qui coupe ta ligne de vue : à couvert, il ne peut plus tirer et reste vulnérable pendant qu’il recharge. S’il ne trouve aucun couvert, il recule en gardant ses distances. Recharge 2,4 à 3,2 s.',
    counter: 'Pendant sa recharge de 1,6 s, contourne le couvert ou tire dans le dos du bloc : il ne riposte pas. Pare ou esquive l’orbe, qui est parable.',
    survivalWave: 12,
    fromChapter: 3,
    since: '4-02',
    hp: 30, speed: 3.8, radius: 0.58, height: 2.05, headY: 1.8, headR: 0.34,
    color: 0x6a7ab8, corpseColor: 0x2c3550, heal: 20, points: 490, ranged: 24,
    newcomer: true, wave: 'v1.44',
  },
  {
    type: 'bourron',
    name: 'BOURRON',
    role: 'Sac qui éclate en deux',
    tag: 'BOURRON — À SA MORT, IL ÉCLATE EN DEUX PETITS',
    behavior: 'Bête à sac des chapitres 4 à 7 : elle avance jusqu’à 2,8 m, télégraphie 0,6 s (anneau au sol), puis frappe d’un coup de sac (10 dégâts, poussée de 4 m/s) et recharge 2,2 à 3,0 s. À sa mort, le sac éclate en deux BOURRONS MINEURS (12 PV chacun, plus petits et plus vifs) : un tir explosif, la railcannon ou un tir à la tête l’empêchent d’éclater. Chaque petit frappe à 2,4 m (7 dégâts).',
    counter: 'Abats-le d’une explosion, de la railcannon ou d’une balle dans la tête pour éviter les deux petits ; sinon, élimine-les vite : ils sont fragiles (12 PV) et rapides.',
    survivalWave: 12,
    fromChapter: 3,
    since: '4-03',
    hp: 44, speed: 3.5, radius: 0.7, height: 2.25, headY: 2.0, headR: 0.36,
    color: 0xb86a8a, corpseColor: 0x5a2c40, heal: 24, points: 540, ranged: 0,
    newcomer: true, wave: 'v1.44',
  },
  {
    type: 'crocheteur',
    name: 'CROCHETEUR',
    role: 'Grappin qui colle au joueur',
    tag: 'CROCHETEUR — UNE FOIS CROCHÉ, IL T’EMPÊCHE DE RECULER',
    behavior: 'Traqueur des chapitres 4 à 7 : il fonce sur toi à 4,6 m/s (3,1 m/s sous 3 m) et, à 3,4 m, télégraphie 0,55 s (cercle orange à ses pieds). Le croc part : 9 dégâts ; si tu es encore à moins de 3,6 m, tu restes CROCHÉ 1,2 s : il te colle à 1,9 m et annule toute vitesse qui t’éloigne de lui (impossible de reculer), mais un dash ou un pas de côté le rompt. Il reste ensuite planté 0,6 s, puis recharge 2,4 à 3,0 s.',
    counter: 'Un dash pendant les 0,55 s du télégraphe ou dans les 1,2 s du croc rompt le grappin ; sinon, avance ou tourne autour de lui plutôt que de reculer, et tire pendant sa récupération de 0,6 s.',
    survivalWave: 14,
    fromChapter: 3,
    since: '4-04',
    hp: 36, speed: 4.6, radius: 0.62, height: 2.0, headY: 1.75, headR: 0.32,
    color: 0xc07a4a, corpseColor: 0x5e3418, heal: 22, points: 510, ranged: 0,
    newcomer: true, wave: 'v1.44',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.46)
  {
    type: 'riveteur',
    name: 'RIVETEUR',
    role: 'Tourelle ancrée en rafale',
    tag: 'RIVETEUR — IL S’ANCRE AU SOL ET TIRE UNE RAFALE DE TROIS ORBES',
    behavior: 'Tourelle des chapitres 5 à 7 : il se plante au sol et ne bouge plus. Dès qu’il voit le joueur à 22 m, il télégraphie 0,6 s (cercle bleu clair à ses pieds), puis tire une rafale de trois orbes rapides et parables (7 dégâts chacune, 19 m/s) et recharge 2,2 à 2,9 s. Son point faible est la capsule lumineuse au sommet, qui dépasse de la tourelle et prend les tirs à la tête.',
    counter: 'La tourelle ne bouge pas : sers-toi des couverts ou tourne autour. Vise la capsule lumineuse du sommet (tirs à la tête) ou passe par un flanc pendant sa recharge.',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-02',
    hp: 40, speed: 0, radius: 0.66, height: 2.0, headY: 1.72, headR: 0.26,
    color: 0x8a94a8, corpseColor: 0x3a404c, heal: 26, points: 520, ranged: 24,
    newcomer: true, wave: 'v1.46',
  },
  {
    type: 'portesceau',
    name: 'PORTE-SCEAU',
    role: 'Aura de sceau sur deux alliés',
    tag: 'PORTE-SCEAU — SON SCEAU ABSORBE LES TIRS LÉGERS DE DEUX ALLIÉS',
    behavior: 'Porteur des chapitres 5 à 7 : il ne tire pas. Tant qu’il vit, il entoure jusqu’à deux alliés les plus proches dans 6 m d’un sceau qui absorbe les tirs légers (14 dégâts) ; une fois brisé, le sceau ne revient pas tant que le porteur reste en vie. Le tuer, l’éloigner de plus de 6 m ou porter un coup lourd (explosion, railcannon, corps à corps, tête) traverse le sceau.',
    counter: 'Abats le PORTE-SCEAU d’abord : tous ses sceaux tombent avec lui. Sinon, perce le sceau avec des tirs soutenus, ou utilise une explosion, la railcannon, le corps à corps ou un tir à la tête.',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-04',
    hp: 34, speed: 3.2, radius: 0.6, height: 2.15, headY: 1.75, headR: 0.32,
    color: 0x2f8a72, corpseColor: 0x16403a, heal: 22, points: 500, ranged: 0,
    newcomer: true, wave: 'v1.46',
  },
  {
    type: 'basculeur',
    name: 'BASCULEUR',
    role: 'Téléporteur dans le dos',
    tag: 'BASCULEUR — IL SE TÉLÉPORTE DANS TON DOS, PUIS IL RÉCUPÈRE',
    behavior: 'Traqueur des chapitres 5 à 7 : il orbite, puis se téléporte à 2,4 m dans le dos du joueur (anneau violet), télégraphie 0,55 s (cercle au sol), puis frappe (9 dégâts dans 3,3 m) et reste 1,4 s en récupération, immobile et vulnérable, avant de repartir.',
    counter: 'Un dash ou un demi-tour pendant les 0,55 s du télégraphe l’envoie dans le vide ; pendant sa récupération de 1,4 s, il ne bouge plus et prend tous les coups.',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-04',
    hp: 30, speed: 4.2, radius: 0.56, height: 2.0, headY: 1.72, headR: 0.32,
    color: 0x7a5aa8, corpseColor: 0x2e1e4a, heal: 20, points: 500, ranged: 0,
    newcomer: true, wave: 'v1.46',
  },
  {
    type: 'clairon',
    name: 'CLAIRON',
    role: 'Onde sonore en anneau lent',
    tag: 'CLAIRON — SON ONDE LARGE ET LENTE SE SAUTE AU DASH',
    behavior: 'Sonneur des chapitres 5 à 7 : il garde 8 à 13 m, télégraphie 0,7 s (cercle bleu pâle à ses pieds), puis sonne une onde sonore en anneau de 18 m qui met 2,4 s à se propager (7,5 m/s) : 9 dégâts au passage, un dash ou un saut passe au-dessus. Recharge 2,6 à 3,4 s.',
    counter: 'L’anneau est lent : un dash au moment où le front arrive passe au travers. Abats-le pendant sa récupération ou dès que tu es collé à lui.',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-05',
    hp: 28, speed: 3.4, radius: 0.62, height: 2.1, headY: 1.76, headR: 0.34,
    color: 0xc0a850, corpseColor: 0x5a4a1e, heal: 20, points: 500, ranged: 0,
    newcomer: true, wave: 'v1.46',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.47)
  {
    type: 'repiqueur',
    name: 'REPIQUEUR',
    role: 'Crabe des murs et des piliers',
    tag: 'REPIQUEUR — IL LONGE LES SURFACES ET TIRE UN TRAIT DROIT ET LENT',
    behavior: 'Rôdeur du chapitre 1 : il se déplace en crabe le long des murs et des piliers, collé à la surface la plus proche (il reste au sol : le moteur ne lui fait pas grimper les murs). Toutes les 1,6 à 2,2 s, il télégraphie 0,45 s (cercle vert pâle à ses pieds) puis tire un petit trait droit et lent (5 dégâts, 16 m/s). Un coup au corps à corps ou un tir le décroche : il tombe au sol et reste 1 s sans riposter avant de remonter. Survie vague 12 (2 au plus jusqu’à la vague 15, 3 dès la vague 16).',
    counter: 'Un tir ou une touche au corps à corps le décroche : il reste 1 s au sol, offert aux coups. Sinon, un pas de côté suffit pour laisser passer le trait, lent et droit.',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-02',
    hp: 26, speed: 3.0, radius: 0.55, height: 1.7, headY: 1.3, headR: 0.28,
    color: 0x4a9a6a, corpseColor: 0x1e4630, heal: 12, points: 380, ranged: 16,
    newcomer: true, wave: 'v1.47',
  },
  {
    type: 'soufflerie',
    name: 'LA SOUFFLERIE',
    role: 'Souffle de vapeur en cône',
    tag: 'LA SOUFFLERIE — ELLE GONFLE 0,9 s PUIS SOUFFLE UN CÔNE DE VAPEUR BRÛLANTE',
    behavior: 'Soufflet du chapitre 2 : immobile la plupart du temps, elle se traîne vers le joueur à 1,8 m/s quand il est à plus de 11 m. Elle gonfle 0,9 s (sa bouche s’illumine, télégraphe au sol en cône orienté vers le joueur au début de l’armement : elle ne peut pas se retourner pendant ce temps), puis envoie un cône de vapeur brûlante de 9 m de long sur 11 m de large (12 m/s, la vapeur) : 8 dégâts et une poussée qui repousse le joueur. Recharge 2,4 à 3,0 s. Survie vague 14 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter: 'Passe sur les flancs : elle ne peut pas se retourner vite. Ou attaque-la pendant qu’elle gonfle, elle reste immobile 0,9 s.',
    survivalWave: 14,
    fromChapter: 1,
    since: '2-02',
    hp: 48, speed: 1.8, radius: 0.72, height: 2.0, headY: 1.6, headR: 0.32,
    color: 0xb86a3a, corpseColor: 0x5a2f1a, heal: 26, points: 520, ranged: 9,
    newcomer: true, wave: 'v1.47',
  },
  {
    type: 'clou',
    name: 'LE CLOU',
    role: 'Chargeur qui se fait sauter',
    tag: 'LE CLOU — IL SE PLANTE À MOINS DE 2 m, TÉLÉGRAPHIE 0,8 s ET EXPLOSE',
    behavior: 'Chargeur du chapitre 3 : il court vers le joueur à 5,2 m/s. À moins de 2 m, il se plante au sol et télégraphie 0,8 s (cercle rouge de 2,6 m), puis explose : 18 dégâts dans le cercle, et il meurt. Tué avant de se planter, il ne fait rien. Il n’a pas d’autre attaque. Survie vague 12 (2 au plus jusqu’à la vague 13, 3 dès la vague 14).',
    counter: 'Tue-le pendant sa course, ou sors du cercle rouge de 2,6 m avant la fin des 0,8 s.',
    survivalWave: 12,
    fromChapter: 2,
    since: '3-02',
    hp: 22, speed: 5.2, radius: 0.5, height: 1.6, headY: 1.25, headR: 0.28,
    color: 0xb04a3a, corpseColor: 0x4a1e18, heal: 12, points: 360, ranged: 0,
    newcomer: true, wave: 'v1.47',
  },
  {
    type: 'tisserand',
    name: 'LE TISSERAND',
    role: 'Fil coupant mur à mur',
    tag: 'LE TISSERAND — IL TEND UN FIL QUI COUPE ET RALENTIT',
    behavior: 'Tisseur du chapitre 4 : il se poste à 7 à 12 m, s’immobilise et tend un fil entre deux murs de la salle (2,5 s pour le poser, télégraphe lumineux le long du trajet). Le fil coupe : 7 dégâts et le joueur est ralenti de moitié pendant 1,5 s s’il le traverse. Deux fils au maximum, en plus de sa marche à 2,6 m/s ; tous les fils tombent quand il meurt. Survie vague 14 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter: 'Tue-le vite : ses fils tombent avec lui. Sinon, passe par un endroit de la salle où il n’y a pas de fil, ou saute par-dessus.',
    survivalWave: 14,
    fromChapter: 3,
    since: '4-02',
    hp: 56, speed: 2.6, radius: 0.6, height: 2.1, headY: 1.7, headR: 0.32,
    color: 0x8a7ab8, corpseColor: 0x3a3058, heal: 28, points: 560, ranged: 12,
    newcomer: true, wave: 'v1.47',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.48)
  {
    type: 'prieure',
    name: 'LA PRIEURE',
    role: 'Prieure dorée qui soigne les autres',
    tag: 'LA PRIEURE — ELLE NE FRAPPE PAS : ELLE SOIGNE LES AUTRES, TÉLÉGRAPHE DORÉ 0,9 s',
    behavior: 'Prieure du chapitre 5 : elle ne frappe jamais. Elle garde ses distances : elle avance si le joueur est à plus de 13 m, recule s’il est à moins de 8 m, et tourne autour de lui entre les deux (2,9 m/s). Toutes les 3,2 à 3,8 s, elle s’arrête et lève les mains 0,9 s (cercle doré à ses pieds), puis soigne jusqu’à deux alliés vivants dans 9 m : 12 PV chacun, sans dépasser leur maximum (elle ne se soigne pas elle-même et ne soigne pas les gardiens de salle). Un coup reçu pendant qu’elle lève les mains ne l’interrompt pas. Seule, elle n’a plus aucune action offensive. Survie vague 14 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter: 'Tue-la d’abord : sans elle, les autres ne récupèrent plus rien. Son soin est petit (12 PV) et elle ne se soigne pas elle-même.',
    survivalWave: 14,
    fromChapter: 4,
    since: '5-02',
    hp: 34, speed: 2.9, radius: 0.55, height: 1.95, headY: 1.6, headR: 0.3,
    color: 0xd8b860, corpseColor: 0x6a5320, heal: 18, points: 420, ranged: 0,
    newcomer: true, wave: 'v1.48',
  },
  {
    type: 'volant',
    name: 'LE VOLANT',
    role: 'Volant d’engrenage à rayon tournant',
    tag: 'LE VOLANT — IL ARME 0,9 s, PUIS SON RAYON FAIT UN TOUR COMPLET EN 1,2 s',
    behavior: 'Volant du chapitre 6 : immobile la plupart du temps, il roule vers le joueur à 1,4 m/s quand il est à plus de 12 m. Toutes les 3,0 à 3,8 s, il arme 0,9 s (rayon turquoise au sol, 14 m, direction verrouillée vers le joueur au début de l’armement), puis son rayon fait un tour complet en 1,2 s (12 dégâts et une poussée, une seule fois par tour). Le moyeu est sûr : à moins de 1,3 m du volant, le rayon ne touche pas. Au-delà de 14 m, il ne porte pas non plus. Survie vague 14 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter: 'Recule à plus de 14 m, ou colle-toi au volant (moins de 1,3 m : le moyeu ne blesse pas). Sinon, décale-toi pendant les 0,9 s d’armement : le rayon part dans la direction verrouillée et tourne à vitesse fixe.',
    survivalWave: 14,
    fromChapter: 5,
    since: '6-02',
    hp: 62, speed: 1.4, radius: 0.7, height: 2.2, headY: 1.8, headR: 0.32,
    color: 0x5a94a8, corpseColor: 0x24404c, heal: 30, points: 600, ranged: 14,
    newcomer: true, wave: 'v1.48',
  },
  {
    type: 'sceleur',
    name: 'LE SCELLEUR',
    role: 'Pose un sceau de cuivre sous le joueur : rester dedans',
    tag: 'LE SCELLEUR — IL POSE UN SCEAU DE CUIVRE SOUS TOI : RESTE DEDANS 1,5 s OU IL ÉCLATE',
    behavior: 'Sceleur de la Porte de Cuivre : il garde 9 à 14 m (3,2 m/s), s’arrête, arme 0,7 s (cercle cuivré à ses pieds), puis pose un sceau de 1,0 m de rayon sous les pieds du joueur (télégraphe doré : la position est prise à la fin de l’armement, pas au début). Le sceau attend 1,5 s : si le joueur sort du cercle avant la fin, le sceau éclate (12 dégâts) ; s’il reste dedans jusqu’au bout, il s’efface sans rien faire. Un seul sceau à la fois, recharge 3,2 à 4,0 s. Survie vague 16 (1 au plus jusqu’à la vague 17, 2 dès la vague 18).',
    counter: 'Reste dans le cercle doré 1,5 s : le sceau s’efface. Ou tue le sceleur pendant qu’il arme.',
    survivalWave: 16,
    fromChapter: 6,
    since: '7-02',
    hp: 42, speed: 3.2, radius: 0.56, height: 1.9, headY: 1.55, headR: 0.3,
    color: 0xc87a3a, corpseColor: 0x5a3216, heal: 20, points: 460, ranged: 0,
    newcomer: true, wave: 'v1.48',
  },
  {
    type: 'coulee',
    name: 'LA COULÉE',
    role: 'Limace de métal qui laisse une traînée brûlante',
    tag: 'LA COULÉE — ELLE LAISSE UNE TRAÎNÉE DE MÉTAL FONDU QUI BRÛLE',
    behavior: 'Limace de métal, répartie sur les chapitres 5 à 7 : elle rampe vers le joueur à 2,0 m/s et laisse derrière elle une traînée de cuivre fondu qui reste 3,2 s au sol (une tache tous les 0,45 s, 1,7 m de large, télégraphe orange). Marcher dedans brûle : 4 dégâts toutes les 0,6 s tant qu’on y reste. À moins de 2,0 m, elle s’écrase au sol : 0,55 s de télégraphe (cercle rouge de 2,2 m), puis 9 dégâts dans le cercle, et elle ne laisse plus de traînée pendant 0,9 s. Survie vague 12 (2 au plus jusqu’à la vague 13, 3 dès la vague 14).',
    counter: 'Ne marche pas dans la traînée orange : contourne-la ou attends 3 s. Elle est lente : recule et tire. Son écrasement se lit 0,55 s à l’avance.',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-04',
    hp: 70, speed: 2.0, radius: 0.75, height: 1.5, headY: 1.1, headR: 0.3,
    color: 0xb8682a, corpseColor: 0x4a2812, heal: 26, points: 480, ranged: 0,
    newcomer: true, wave: 'v1.48',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.51)
  {
    type: 'repeteur',
    name: 'LE RÉPÉTEUR',
    role: 'Tireur à retard : frappe ton passé',
    tag: 'LE RÉPÉTEUR — IL NE VISE PAS OÙ TU ES : IL FRAPPE OÙ TU ÉTAIS IL Y A 1,2 s',
    behavior: 'Tireur de L’ABÎME (chapitre 4) : il garde 8 à 14 m, s’arrête et télégraphie 0,8 s (cercle violet de 2,0 m de rayon qui marque la position que tu occupais il y a 1,2 s), puis une orbe en cloche tombe sur cette position : 12 dégâts dans le cercle, non parable. Le cercle est toujours ton passé : il te suit à 1,2 s de retard et te rattrape si tu t’arrêtes ou si tu reviens en arrière. Recharge 3,0 à 3,8 s. Survie vague 12 (2 au plus jusqu’à la vague 13, 3 dès la vague 14).',
    counter: 'Continue d’avancer dans la même direction pendant les 0,8 s : le cercle est ton passé et reste derrière toi. Ne t’arrête pas et ne reviens pas sur tes pas.',
    survivalWave: 12,
    fromChapter: 3,
    since: '4-02',
    hp: 30, speed: 3.6, radius: 0.56, height: 2.0, headY: 1.72, headR: 0.32,
    color: 0xb46cff, corpseColor: 0x3e2a66, heal: 20, points: 470, ranged: 24,
    newcomer: true, wave: 'v1.51',
  },
  {
    type: 'perforateur',
    name: 'LE PERFORATEUR',
    role: 'Tireur dont l’orbe traverse les murs et les couverts',
    tag: 'LE PERFORATEUR — SON ORBE TRAVERSE LES MURS, LES PILIERS ET LES COUVERTS',
    behavior: 'Tireur du PANTHÉON (chapitre 5) : il garde 9 à 15 m et n’a pas besoin de te voir, télégraphie 0,75 s (cercle ivoire à ses pieds), puis lance une orbe lente (12 m/s, 10 dégâts, non parable) qui traverse tous les murs, piliers et couverts sur 22 m sans s’arrêter. Seul le fait de bouger l’évite. Recharge 2,8 à 3,6 s. Survie vague 14 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter: 'Le couvert ne te protège pas : ne reste pas dans l’axe. L’orbe est lente et ne se pare pas : un pas de côté suffit.',
    survivalWave: 14,
    fromChapter: 4,
    since: '5-02',
    hp: 30, speed: 3.2, radius: 0.58, height: 2.05, headY: 1.78, headR: 0.33,
    color: 0xf0e0c0, corpseColor: 0x6a5f4a, heal: 20, points: 490, ranged: 24,
    newcomer: true, wave: 'v1.51',
  },
  {
    type: 'accumulateur',
    name: 'L’ACCUMULATEUR',
    role: 'Tireur à salve qui grossit à chaque tir',
    tag: 'L’ACCUMULATEUR — SA SALVE COMPTE UNE ORBE DE PLUS À CHAQUE TIR : 1, 2, 3, 4, 5',
    behavior: 'Tireur de LA MACHINE-MONDE (chapitre 6) : il garde 9 à 15 m, télégraphie 0,75 s (cercle ambre à ses pieds, d’autant plus grand que sa salve est forte), puis tire une salve d’orbes parables (6 dégâts chacune, 17 m/s, une orbe toutes les 0,14 s). La première salve compte 1 orbe, la deuxième 2, puis 3, 4 et 5 au maximum : le compte ne redescend jamais. Recharge 2,6 à 3,4 s. Survie vague 14 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter: 'Coupe-le vite : sa salve monte à cinq orbes et n’en redescend plus. Chaque orbe se pare ou s’esquive d’un pas ; recharge entre deux salves.',
    survivalWave: 14,
    fromChapter: 5,
    since: '6-02',
    hp: 34, speed: 3.4, radius: 0.58, height: 2.05, headY: 1.8, headR: 0.34,
    color: 0xd8a03a, corpseColor: 0x5a3f16, heal: 22, points: 520, ranged: 24,
    newcomer: true, wave: 'v1.51',
  },
  {
    type: 'graveur',
    name: 'LE GRAVEUR',
    role: 'Grave une croix de cuivre au sol',
    tag: 'LE GRAVEUR — IL GRAVE UNE CROIX DE CUIVRE SOUS TES PIEDS : SORS DES DEUX TRAITS',
    behavior: 'Graveur de LA PORTE DE CUIVRE (chapitre 7) : il garde 8 à 14 m, s’arrête et télégraphie 0,9 s en gravant au sol une croix de cuivre centrée sur l’endroit où tu te trouves : deux traits perpendiculaires de 9 m chacun, 1,8 m de large, dessinés par neuf cercles au sol. À la fin des 0,9 s, les traits éclatent : 12 dégâts si tu restes sur l’un d’eux, non parable. Les quatre coins, en diagonale, sont sûrs. Recharge 2,8 à 3,6 s. Survie vague 16 (1 au plus jusqu’à la vague 17, 2 dès la vague 18).',
    counter: 'Ne reste pas sur l’axe : le centre et les deux traits sont mortels. Un pas en diagonale, dans un des quatre coins, te met à l’abri.',
    survivalWave: 16,
    fromChapter: 6,
    since: '7-04',
    hp: 36, speed: 3.0, radius: 0.6, height: 2.1, headY: 1.85, headR: 0.34,
    color: 0xd07a3a, corpseColor: 0x5c3418, heal: 22, points: 530, ranged: 0,
    newcomer: true, wave: 'v1.51',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.53)
  {
    type: 'balayeur',
    name: 'LE BALAYEUR',
    role: 'Rideau de courant qui balaie la salle',
    tag: 'LE BALAYEUR — SON RIDEAU DE COURANT BALAIE LA SALLE VERS L’ENTRÉE : RECULE OU TRAVERSE AU DASH',
    behavior: 'Machine de LA MACHINE-MONDE (chapitre 6) : il garde 8 à 14 m, s’arrête et télégraphie 0,9 s (six cercles turquoise au sol, sur la largeur de la salle, à sa ligne de départ), puis un rideau de courant de 28 m de large part de lui et balaie la salle vers l’entrée (du côté où le joueur entre) à 9,5 m/s pendant 3,2 s : 12 dégâts si le rideau te traverse, non parable, un dash passe au travers. Recharge 2,8 à 3,6 s. Survie vague 14 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter: 'Recule devant le rideau ou traverse-le au dash : il ne s’arrête pas et ne se pare pas. Abats-le pendant sa recharge ou pendant les 3,2 s où il reste immobile.',
    survivalWave: 14,
    fromChapter: 5,
    since: '6-02',
    hp: 36, speed: 2.6, radius: 0.7, height: 2.2, headY: 1.9, headR: 0.36,
    color: 0x4fe0d0, corpseColor: 0x1c4a48, heal: 22, points: 520, ranged: 0,
    newcomer: true, wave: 'v1.53',
  },
  {
    type: 'cloison',
    name: 'LA CLOISON',
    role: 'Dresse une cloison de cuivre qui coupe la ligne de vue',
    tag: 'LA CLOISON — ELLE DRESSE UNE CLOISON DE CUIVRE QUI COUPE LES TIRS ET LA LIGNE DE VUE',
    behavior: 'Ouvrière de LA PORTE DE CUIVRE (chapitre 7) : elle ne frappe pas. Elle garde 7 à 13 m, télégraphie 0,9 s (cercle cuivre au sol, à 2,6 m devant elle sur la ligne vers le joueur), puis dresse une cloison de cuivre de 2,6 m de large sur 1,9 m de haut qui reste 6 s : les tirs du joueur comme ceux des autres ennemis s’arrêtent dessus, et elle ne voit plus le joueur tant qu’elle tient. Recharge 2,2 à 3,0 s après la pose ; jamais deux cloisons à la fois par elle. Survie vague 16 (1 au plus jusqu’à la vague 17, 2 dès la vague 18).',
    counter: 'Contourne la cloison (2,6 m de large) ou abats-la pendant qu’elle télégraphie : la cloison tombe avec elle. Le corps à corps, le contournement ou une position de flanc passent à côté du mur.',
    survivalWave: 16,
    fromChapter: 6,
    since: '7-02',
    hp: 38, speed: 2.8, radius: 0.66, height: 2.15, headY: 1.88, headR: 0.36,
    color: 0xc8843a, corpseColor: 0x5a3418, heal: 22, points: 520, ranged: 0,
    newcomer: true, wave: 'v1.53',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.54)
  {
    type: 'miroir',
    name: 'LE MIROIR',
    role: 'Glace à tirs : renvoie les balles',
    tag: 'LE MIROIR — QUAND SA GLACE EST LEVÉE, TES BALLES TE REVIENNENT',
    behavior: 'Automate de LE COFFRE (chapitre 2) : il garde 9 à 14 m, s’arrête et télégraphie 0,9 s (cercle doré à ses pieds et trois cercles dorés le long de la ligne vers le joueur), puis tient sa glace 1,3 s : les tirs légers qui l’atteignent de face ne le blessent pas, ils repartent vers le joueur en orbe dorée parable (7 dégâts, 18 m/s, une seule par 0,2 s). Les explosions, la railcannon, le corps à corps et le dos passent toujours. Recharge 2,8 à 3,6 s.',
    counter: 'Ne tire pas sur sa glace pendant les 1,3 s où elle est levée : attends qu’elle retombe ou tire-lui dans le dos. Une explosion, la railcannon ou un coup au corps à corps passent la glace à tout moment ; l’orbe renvoyée se pare.',
    survivalWave: 12,
    fromChapter: 1,
    since: '2-03',
    hp: 34, speed: 3.2, radius: 0.58, height: 2.05, headY: 1.78, headR: 0.32,
    color: 0xc8b060, corpseColor: 0x5a4a1e, heal: 20, points: 480, ranged: 0,
    newcomer: true, wave: 'v1.54',
  },
  {
    type: 'loupe',
    name: 'LA LOUPE',
    role: 'Foyer qui brûle l’endroit où tu restes',
    tag: 'LA LOUPE — ELLE CONCENTRE LA FOURNAISE LÀ OÙ TU RESTES : SORS DU CERCLE',
    behavior: 'Fournaise de LA FOURNAISE (chapitre 3) : elle garde 9 à 14 m, s’arrête et verrouille pendant 0,9 s un foyer de 2,4 m de rayon au sol, là où tu te trouves (cercle orange). Si tu restes dans le cercle jusqu’au bout, le foyer éclate : 12 dégâts, non parable. Si tu sors du cercle avant la fin des 0,9 s, le foyer s’éteint sans blesser et elle récupère 0,5 s. Recharge 2,8 à 3,6 s.',
    counter: 'Bouge dès que le cercle orange apparaît sous tes pieds : sortir des 2,4 m avant la fin des 0,9 s éteint le foyer sans dégât. Elle ne bouge pas pendant qu’elle arme.',
    survivalWave: 12,
    fromChapter: 2,
    since: '3-02',
    hp: 40, speed: 3.0, radius: 0.6, height: 2.0, headY: 1.75, headR: 0.32,
    color: 0xe07a30, corpseColor: 0x5a2c12, heal: 22, points: 500, ranged: 0,
    newcomer: true, wave: 'v1.54',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.55)
  {
    type: 'peseor',
    name: 'LE PESE-OR',
    role: 'Balance d’or : pèse tes pas',
    tag: 'LE PESE-OR — IL PÈSE TES PAS : SI TU RESTES OU SI TU RECULES, IL FRAPPE',
    behavior: 'Balance du PANTHÉON (chapitre 5) : elle garde 9 à 15 m, s’arrête et télégraphie 0,9 s deux cercles jaune-vert (0xf4ff4a) : un cercle sous tes pieds au verrouillage (rayon 1,4 → 2,0 m) et un grand cercle derrière toi, tangent sous tes pieds (rayon 4,4 → 5,6 m), centré à 5,6 m de toi sur l’axe qui va de la balance à toi (il va donc jusqu’à 11,2 m derrière toi). À la fin des 0,9 s, elle pèse tes pas : si tu es encore dans le cercle sous tes pieds (tu n’as pas bougé) ou dans le grand cercle derrière toi (tu as reculé), elle frappe : 12 dégâts non parables. Avancer vers elle de plus de 2,0 m ou te décaler de plus de 2,0 m sur le côté sans reculer t’en sort ; par l’arrière, seul un dash ou une glissade franchit les 11,2 m. Recharge 2,8 à 3,6 s. Survie vague 16 (1 au plus jusqu’à la vague 17, 2 dès la vague 18).',
    counter: 'Ne reste pas planté et ne recule pas : plus de 2,0 m vers la balance ou plus de 2,0 m sur le côté (sans reculer) pendant les 0,9 s te sort des deux cercles. Le grand cercle va jusqu’à 11,2 m derrière toi : un dash ou une glissade peut le franchir par l’arrière. Elle ne bouge pas pendant qu’elle arme.',
    survivalWave: 16,
    fromChapter: 4,
    since: '5-04',
    hp: 38, speed: 3.1, radius: 0.62, height: 2.15, headY: 1.62, headR: 0.34,
    color: 0xd8b048, corpseColor: 0x5a4a1e, heal: 22, points: 520, ranged: 0,
    newcomer: true, wave: 'v1.55',
  },
  {
    type: 'soupape',
    name: 'LA SOUPAPE',
    role: 'Buse à vapeur : frappe le sol, pas les airs',
    tag: 'LA SOUPAPE — ELLE FRAIT LE SOL SOUS TES PIEDS : SAUTE, QUITTE LE CERCLE OU MONTE',
    behavior: 'Buse de LA MACHINE-MONDE (chapitre 6) : elle garde 9 à 14 m, s’arrête et verrouille pendant 0,9 s un cercle magenta (0xff3ad0) de 3,2 m de rayon au sol là où tu te trouves, doublé d’un petit cercle central de 1,0 m (la buse). À la fin des 0,9 s, la vapeur jaillit du sol : 12 dégâts non parables à qui se tient au sol dans les 3,2 m. Un saut, un dash ou un appui sur un bloc surélevé (pieds à 0,6 m ou plus au-dessus du sol) passe au-dessus ; hors du cercle aussi. Recharge 2,8 à 3,6 s. Survie vague 16 (1 au plus jusqu’à la vague 17, 2 dès la vague 18).',
    counter: 'Saute au bon moment, quitte les 3,2 m ou grimpe sur un bloc : la vapeur ne frappe que les pieds au sol. Elle ne bouge pas pendant qu’elle arme.',
    survivalWave: 16,
    fromChapter: 5,
    since: '6-02',
    hp: 44, speed: 3.4, radius: 0.64, height: 2.1, headY: 1.72, headR: 0.34,
    color: 0x6a5a62, corpseColor: 0x30262c, heal: 22, points: 540, ranged: 0,
    newcomer: true, wave: 'v1.55',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.58)
  {
    type: 'enrayeur',
    name: 'L’ENRAYEUR',
    role: 'Frein de cuivre : ralentit tes jambes',
    tag: 'L’ENRAYEUR — RESTE DANS SON CERCLE ET IL TE COLLE AU SOL : SORS-EN PENDANT LES 0,95 s',
    behavior: 'Frein de LA PORTE DE CUIVRE (chapitre 7) : il garde 8 à 14 m, s’arrête et verrouille pendant 0,95 s un cercle bleu (0x6ab8ff) de 3,0 m de rayon au sol là où tu te trouves. À la fin des 0,95 s, il enraye : si tu es dans le cercle (3,0 m ou moins du point verrouillé), tu prends 8 dégâts non parables et tes jambes sont freinées : vitesse ×0,45 pendant 3,0 s ; hors du cercle, clic sans dégât. Recharge 2,8 à 3,6 s. Survie vague 18 (1 au plus jusqu’à la vague 19, 2 dès la vague 20).',
    counter: 'Sors du cercle de 3,0 m pendant les 0,95 s (plus de 3,0 m du point verrouillé) : le cercle ne bouge plus après le verrouillage. Un dash traverse les 3,0 m sans être enrayé. Enrayé, tu avances à ×0,45 pendant 3,0 s : évite les autres cercles pendant ce temps.',
    survivalWave: 18,
    fromChapter: 6,
    since: '7-02',
    hp: 40, speed: 3.2, radius: 0.62, height: 2.25, headY: 1.86, headR: 0.3,
    color: 0x9a6a3a, corpseColor: 0x4a3018, heal: 22, points: 530, ranged: 0,
    newcomer: true, wave: 'v1.58',
  },
  {
    type: 'suintement',
    name: 'LE SUINTEMENT',
    role: 'Flaque vivante : laisse un cercle qui brûle',
    tag: 'LE SUINTEMENT — IL LAISSE UNE FLAQUE AU SOL : SORS-EN, ELLE BRÛLE 4,5 s',
    behavior: 'Flaque de L’ABÎME (chapitre 4) : il garde 9 à 15 m, s’arrête et verrouille pendant 0,95 s un cercle vert (0x9aff6a) de 2,4 m de rayon au sol là où tu te trouves. À la fin des 0,95 s, le cercle devient une flaque persistante de 2,4 m qui reste 4,5 s : tant que tu y restes, tu prends 8 dégâts non parables toutes les 0,6 s (le premier coup tombe dès que tu es dedans). Recharge 3,2 à 4,0 s. Survie vague 18 (1 au plus jusqu’à la vague 19, 2 dès la vague 20).',
    counter: 'Sors du cercle de 2,4 m pendant les 0,95 s, ou sors de la flaque dès qu’elle se pose : elle reste 4,5 s et frappe toutes les 0,6 s tant que tu es dedans. La flaque juge la distance au sol, pas la hauteur : sauter ne suffit pas, sors du cercle.',
    survivalWave: 18,
    fromChapter: 3,
    since: '4-02',
    hp: 48, speed: 2.8, radius: 0.66, height: 1.9, headY: 1.54, headR: 0.32,
    color: 0x5a8a52, corpseColor: 0x1c2c1c, heal: 22, points: 560, ranged: 0,
    newcomer: true, wave: 'v1.58',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.59)
  {
    type: 'boutoir',
    name: 'LE BOUTOIR',
    role: 'Charge en couloir : verrouille une voie droite',
    tag: 'LE BOUTOIR — UN COULOIR ROUGE DROIT DEVANT TOI : SORS-EN PENDANT LES 0,95 s',
    behavior: 'Bélier de LA FOURNAISE (chapitre 3) : il garde 8 à 14 m, s’arrête et verrouille pendant 0,95 s un couloir rouge (0xff5a3c) à liseré sombre au sol, droit devant lui jusqu’à 16 m (six cercles de 1,0 à 1,5 m de rayon, centrés de 2,4 à 15,4 m). À la fin des 0,95 s, il charge droit devant lui à 19 m/s sur 16 m : quiconque est à 1,9 m ou moins de lui pendant la charge prend 15 dégâts non parables et est repoussé ; hors du couloir, la charge passe. S’il frappe un mur, il s’arrête ; sinon il s’arrête au bout des 16 m. Il reste ensuite 1,0 s sans bouger, vulnérable. Recharge 3,0 à 3,8 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter: 'Sors du couloir rouge pendant les 0,95 s : le couloir ne bouge plus après le verrouillage. Un pas de côté de plus de 1,5 m suffit ; le dash traverse le couloir. Pendant la charge il ne tourne pas : contourne-le par le flanc. Après la charge, il reste 1,0 s immobile.',
    survivalWave: 12,
    fromChapter: 2,
    since: '3-03',
    hp: 52, speed: 3.0, radius: 0.66, height: 2.2, headY: 1.94, headR: 0.34,
    color: 0xb0543a, corpseColor: 0x4a2418, heal: 22, points: 540, ranged: 0,
    newcomer: true, wave: 'v1.59',
  },
  {
    type: 'ronde',
    name: 'LA RONDE',
    role: 'Triple verrou : trois cercles sous tes pieds, un par 0,95 s',
    tag: 'LA RONDE — TROIS CERCLES SOUS TES PIEDS, UN PAR 0,95 s : BOUGE SANS ARRÊT',
    behavior: 'Sentinelle de LA MACHINE-MONDE (chapitre 6) : elle garde 9 à 14 m, s’arrête et verrouille un premier cercle violet (0xc9a0ff) à liseré sombre au sol, sur ta position, pendant 0,95 s (rayon 1,4 → 2,4 m). À la fin des 0,95 s, si tu es dans les 2,4 m, tu prends 8 dégâts non parables. Elle verrouille aussitôt un deuxième cercle sur ta nouvelle position, 0,95 s, 8 dégâts s’il se referme sur toi, puis un troisième : trois cercles d’affilée, un par 0,95 s. Après le troisième, elle reste 0,35 s sans bouger, puis recharge 3,0 à 3,8 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter: 'Ne t’arrête jamais pendant la ronde : chaque cercle est verrouillé là où tu te trouves au moment où le précédent se referme, et ne bouge plus. Marche ou dash hors des 2,4 m à chaque battement : un cercle manqué ne fait aucun dégât. Elle ne bouge pas pendant les trois battements.',
    survivalWave: 12,
    fromChapter: 5,
    since: '6-02',
    hp: 44, speed: 2.9, radius: 0.6, height: 2.05, headY: 1.64, headR: 0.32,
    color: 0x7a6ab0, corpseColor: 0x2c2448, heal: 22, points: 560, ranged: 0,
    newcomer: true, wave: 'v1.59',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.60)
  {
    type: 'mortier',
    name: 'LE MORTIER',
    role: 'Artillerie en cloche : pilonne par-dessus le couvert',
    tag: 'LE MORTIER — SON OBUS PASSE PAR-DESSUS LE COUVERT ET TOMBE SUR LE CERCLE : BOUGE',
    behavior: 'Artillerie de L’ABÎME (chapitre 4) : il garde 10 à 18 m et n’a pas besoin de te voir — il verrouille ta position tant que tu es à 24 m ou moins, même derrière un pilier ou un bloc. Il s’arrête et télégraphie 1,05 s (cercle ambre 0xffb040 à liseré sombre au sol, rayon 2,8 m, sur l’endroit verrouillé), puis tire un obus en cloche qui retombe 0,75 s plus tard sur ce cercle : 16 dégâts au centre, qui diminuent avec la distance jusqu’à 10,4 au bord, non parables. L’obus passe au-dessus des murs et des couverts. Recharge 3,0 à 3,8 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter: 'Change de place dès que le cercle ambre apparaît : il est verrouillé sur ta position d’alors et ne bouge plus. Un pas de plus de 2,8 m suffit ; le couvert ne t’abrite pas, l’obus passe par-dessus. Il ne bouge pas pendant qu’il arme et télégraphie.',
    survivalWave: 12,
    fromChapter: 3,
    since: '4-02',
    hp: 44, speed: 2.6, radius: 0.68, height: 2.2, headY: 1.86, headR: 0.34,
    color: 0xc87830, corpseColor: 0x5a3214, heal: 22, points: 550, ranged: 24,
    newcomer: true, wave: 'v1.60',
  },
  {
    type: 'chantre',
    name: 'LE CHANTRE',
    role: 'Soutien : renforce les ennemis proches',
    tag: 'LE CHANTRE — SON CHANT DORE UN ANNEAU AUX ENNEMIS PROCHES : COUPE-LE VITE',
    behavior: 'Soutien du PANTHÉON (chapitre 5) : il ne frappe pas. Il garde 9 à 15 m et, dès qu’un allié à 7,0 m ou moins n’est pas encore renforcé, s’arrête et télégraphie 1,0 s (cercle doré 0xffe070 à liseré sombre au sol, rayon 2,0 → 7,0 m, autour de lui). À la fin des 1,0 s, le chant lie jusqu’à quatre alliés vivants dans les 7,0 m : chacun reçoit un RENFORT de 24 points qui absorbe les dégâts suivants et dure 6,0 s, marqué par un anneau doré à ses pieds. Un allié déjà renforcé ne le reçoit pas ; lui-même n’est jamais renforcé. Recharge 4,0 à 5,0 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter: 'Coupe le chantre en premier : sans lui, les autres n’ont pas de renfort. L’anneau doré sous un ennemi montre les 24 points de renfort et leurs 6,0 s : un renfort tombé à zéro ne revient qu’au prochain chant. Le cercle de 7,0 m montre la portée du chant.',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-02',
    hp: 42, speed: 3.0, radius: 0.62, height: 2.15, headY: 1.84, headR: 0.34,
    color: 0xe0c060, corpseColor: 0x5c4a1c, heal: 22, points: 560, ranged: 0,
    newcomer: true, wave: 'v1.60',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.61)
  {
    type: 'rodeur',
    name: 'LE RODEUR',
    role: 'Embuscade invisible : approche masqué, frappe en se montrant',
    tag: 'LE RODEUR — INVISIBLE, IL NE SE MONTRE QUE POUR FRAPPER : SON CERCLE VIOLET EST VERROUILLÉ, BOUGE',
    behavior: 'Rôdeur du COFFRE (chapitre 2) : il approche invisibilité faite — seul un petit anneau violet 0x6a5cc8 à ses pieds, rayon 0,55 m, signale sa présence. Entre 4 et 9 m du joueur, il se montre, s’arrête et télégraphie 1,0 s un cercle violet 0x9a8cff à liseré sombre au sol, rayon 1,6 → 2,8 m, centré sur l’endroit où tu te tenais. À la fin des 1,0 s, le cercle frappe : jusqu’à 14 dégâts non parables au centre, dégressifs avec la distance (4 au bord). Il reste visible 0,45 s pendant la frappe puis 0,7 s en récupération, recule un peu, et redevient invisible après 0,7 s de traque. Recharge 2,4 à 3,2 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter: 'Le cercle est verrouillé sur ta position au moment où il apparaît et ne bouge plus : un pas de côté de plus de 2,8 m suffit. Pendant les 0,7 s de récupération il est visible et vulnérable : c’est le moment de le tuer. L’anneau violet de 0,55 m montre où il rôde même invisible ; il n’attaque jamais sans s’être montré 1,0 s.',
    survivalWave: 12,
    fromChapter: 1,
    since: '2-02',
    hp: 40, speed: 3.6, radius: 0.55, height: 1.95, headY: 1.66, headR: 0.3,
    color: 0x7a68c8, corpseColor: 0x2e2650, heal: 22, points: 540, ranged: 0,
    newcomer: true, wave: 'v1.61',
  },
  {
    type: 'phare',
    name: 'LE PHARE',
    role: 'Projecteur : rayon continu cyan qu’il faut quitter ou casser par un mur',
    tag: 'LE PHARE — RAYON CONTINU SUR UN AXE VERROUILLÉ : SORS DE LA LIGNE OU PASSE DERRIÈRE UN MUR',
    behavior: 'Projecteur de LA PORTE DE CUIVRE (chapitre 7) : il garde 8 à 14 m, à vue. Depuis 4 à 16 m et tant qu’il te voit, il s’arrête et télégraphie 1,0 s : cinq cercles cyan 0x38d8e8 à liseré sombre au sol (rayon 0,9 m, centrés de 2,5 à 14,5 m) marquent l’axe verrouillé. La visée suit le joueur pendant les 0,6 premières secondes ; l’axe se fige ensuite. À la fin des 1,0 s, il tire un rayon continu cyan 0x38d8e8 de 16 m pendant 2,2 s le long de cet axe : une touche de 6 dégâts non parables toutes les 0,7 s (trois touches au plus, 18 dégâts) si tu restes à moins de 0,75 m de l’axe, sans mur entre lui et toi. Reculer, se décaler de plus de 0,75 m ou passer derrière un mur ou un bloc casse le rayon ; la visée ne bouge plus pendant le tir. Récupération 0,8 s, recharge 3,2 à 4,0 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter: 'Dès les cinq cercles cyan, sors de la ligne marquée : l’axe ne tourne plus après 0,6 s d’armement. Un pas de côté de 0,8 m ou un mur entre lui et toi suffit, et le rayon s’arrête si la ligne est coupée. Il ne bouge pas pendant l’armement ni pendant le tir : frappe-le pendant la récupération de 0,8 s.',
    survivalWave: 12,
    fromChapter: 6,
    since: '7-02',
    hp: 46, speed: 2.4, radius: 0.6, height: 2.25, headY: 2.0, headR: 0.34,
    color: 0x38c8d8, corpseColor: 0x144a52, heal: 22, points: 570, ranged: 16,
    newcomer: true, wave: 'v1.61',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.63)
  {
    type: 'pivot',
    name: 'LE PIVOT',
    role: 'Échangeur de place',
    tag: 'LE PIVOT — SON CERCLE TE RENVOIE LÀ OÙ IL ÉTAIT : SORS-EN',
    behavior:
      'Échangeur des salles procédurales (chapitres 2 à 7, forcé en 2-03, 3-03, 4-03 et 7-05) : il garde 8 à 13 m à vue. Depuis 5 à 18 m, il s’arrête et télégraphie 1,0 s un cercle magenta 0xe060ff à liseré sombre de 2,9 m verrouillé sur ta position, plus un anneau magenta de 1,3 m à ses propres pieds. À la fin des 1,0 s, si tu es encore dans le cercle : 6 dégâts non parables et ÉCHANGE DE PLACE — tu te retrouves là où il se tenait, lui là où tu étais ; un pas hors du cercle ou un dash qui en sort l’annule. Récupération 0,8 s, recharge 2,6 à 3,4 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Sors du cercle magenta pendant les 1,0 s : sans cible dans le cercle, il ne se passe rien. Pendant sa récupération de 0,8 s, il ne bouge pas et prend tous les coups.',
    survivalWave: 12,
    fromChapter: 1,
    since: '2-03',
    hp: 46, speed: 4.2, radius: 0.56, height: 2.0, headY: 1.72, headR: 0.32,
    color: 0xc05ad8, corpseColor: 0x5a2a6a, heal: 20, points: 480, ranged: 0,
    newcomer: true, wave: 'v1.63',
  },
  {
    type: 'entrave',
    name: 'L’ENTRAVE',
    role: 'Enchaîne le joueur sur place',
    tag: 'L’ENTRAVE — SON CERCLE T’ENCHAÎNE AU SOL : TUE-LA POUR ROMPRE LA CHAÎNE',
    behavior:
      'Enchaîneuse des salles procédurales (chapitres 1 à 5, forcée en 1-08, 2-06, 3-07 et 5-07) : elle garde 7 à 12 m à vue. Depuis 5 à 16 m, elle s’arrête et télégraphie 1,0 s un cercle vert 0x6aff9a à liseré sombre de 2,6 m verrouillé sur ta position. À la fin des 1,0 s, si tu es encore dans le cercle : 5 dégâts non parables et tu restes ENCHAÎNÉ 2,0 s au point verrouillé — la chaîne te retient dans un rayon de 2,6 m autour de ce point, toute vitesse qui t’en éloigne est annulée et un dash ne la rompt pas. La chaîne se rompt à la fin des 2,0 s ou dès que L’ENTRAVE meurt. Récupération 0,8 s, recharge 3,0 à 3,8 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Sors du cercle vert pendant les 1,0 s, ou dash hors des 2,6 m ; une fois enchaîné, abats L’ENTRAVE (50 PV) : sa mort rompt la chaîne. Pendant sa récupération de 0,8 s, elle ne bouge pas.',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-08',
    hp: 50, speed: 3.6, radius: 0.62, height: 2.15, headY: 1.85, headR: 0.34,
    color: 0x4ad88a, corpseColor: 0x1e5a3a, heal: 22, points: 500, ranged: 0,
    newcomer: true, wave: 'v1.63',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.64)
  {
    type: 'echo',
    name: 'L’ÉCHO',
    role: 'Copie tes pas, décalé de 7 m',
    tag: 'L’ÉCHO — IL COPIE TES PAS DÉCALÉS : SON CERCLE SE VERROUILLE SUR TOI, BOUGE',
    behavior:
      'Copieur des salles procédurales (chapitres 2 à 7, forcé en 2-05 ARCHIVES FROIDES, 3-08 SCORIES, 4-09 LA DERNIÈRE PORTE et 6-08 LA DYNAMO) : il ne te poursuit pas. Il garde à tes côtés un décalage fixe de 6 à 8 m et refait tes pas à l’identique — si tu avances, il avance ; si tu tournes à gauche, il tourne à gauche. Depuis 3,5 à 10 m et à vue, il s’arrête et télégraphie 1,0 s un cercle cyan 0x36c8b8 à liseré sombre de 2,7 m verrouillé sur ta position. À la fin des 1,0 s, si tu es encore dans le cercle : 5 dégâts non parables, puis il change de côté (le décalage s’inverse). Récupération 0,8 s, recharge 2,8 à 3,6 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Sors du cercle cyan pendant les 1,0 s. Comme il copie tes pas avec 7 m de décalage, mène-le contre un mur ou un bloc : bloqué, il ne peut pas te suivre et reste hors de portée de tir.',
    survivalWave: 12,
    fromChapter: 1,
    since: '2-05',
    hp: 44, speed: 3.4, radius: 0.55, height: 1.95, headY: 1.66, headR: 0.32,
    color: 0x36c8b8, corpseColor: 0x14524a, heal: 20, points: 490, ranged: 0,
    newcomer: true, wave: 'v1.64',
  },
  {
    type: 'ecueil',
    name: 'L’ÉCUEIL',
    role: 'Dresse un cercle solide qui bloque le passage',
    tag: 'L’ÉCUEIL — SON CERCLE DEVIENT UN BLOC PLEIN 3,0 s : CONTOURNE-LE',
    behavior:
      'Dresseur de mur des salles procédurales (chapitres 1 à 7, forcé en 1-05 LE DÉTROIT, 3-02 LES BRAISES, 5-03 LE CHŒUR DE MARBRE et 7-02 LES PASSAGES) : il garde 6 à 10 m à vue. Depuis 4 à 14 m, il s’arrête et télégraphie 1,0 s un cercle ardoise 0x7a9ab8 à liseré sombre de 3,0 m verrouillé sur ta position. À la fin des 1,0 s : si tu es dans le cercle, 4 dégâts non parables et tu es repoussé au bord ; puis le cercle devient SOLIDE 3,0 s — impossible d’y entrer, il barre le passage (tes tirs le traversent). Un écueil ne garde qu’un seul cercle solide à la fois (aiEcueil exige wardT ≤ 0 pour en poser un nouveau) ; deux écueils peuvent exister en Survie dès la vague 16 (plafond 2), et chacun peut alors avoir son propre cercle solide. Récupération 0,8 s, recharge 2,6 à 3,4 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Sors du cercle ardoise pendant les 1,0 s. Pendant les 3,0 s où il est solide, contourne-le ou attends ; il ne peut pas en poser un autre tant que celui-ci tient.',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-05',
    hp: 56, speed: 2.8, radius: 0.64, height: 2.1, headY: 1.8, headR: 0.34,
    color: 0x7a9ab8, corpseColor: 0x2e3e4e, heal: 24, points: 520, ranged: 0,
    newcomer: true, wave: 'v1.64',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.65)
  {
    type: 'pisteur',
    name: 'LE PISTEUR',
    role: 'Cercle qui poursuit le joueur',
    tag: 'LE PISTEUR — SON CERCLE TE SUIT 1,2 s : COURS OU DASH POUR EN SORTIR',
    behavior:
      'Traqueur des salles procédurales (chapitres 1 à 3 et 6, forcé en 1-02 LES CENDRES, 2-04 LE GRAND LIVRE, 3-05 LA COULÉE et 5-04 LA NEF BLANCHE) : il garde 8 à 13 m à vue (2,8 m/s). Depuis 6 à 15 m et à vue, il s’arrête et traque 1,2 s un cercle rose 0xe060a0 à liseré sombre dont le rayon se referme de 3,2 à 2,4 m : son centre n’est PAS verrouillé, il se déplace vers toi à 4,0 m/s pendant les 1,2 s (les murs ne l’arrêtent pas). À la fin des 1,2 s, si tu es encore à 2,4 m ou moins du centre du cercle : 7 dégâts non parables ; sinon, clic sans dégât. Frappe 0,45 s, récupération 0,8 s, recharge 2,6 à 3,4 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Cours ou dash pendant les 1,2 s pour rester à plus de 2,4 m du centre : le cercle te suit à 4,0 m/s et frappe là où il se trouve à la fin, pas là où tu étais au début. Il ne bouge pas pendant qu’il traque.',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-02',
    hp: 46, speed: 2.8, radius: 0.58, height: 2.05, headY: 1.78, headR: 0.32,
    color: 0xe060a0, corpseColor: 0x5a2442, heal: 22, points: 510, ranged: 0,
    newcomer: true, wave: 'v1.65',
  },
  {
    type: 'eventail',
    name: 'L’ÉVENTAIL',
    role: 'Éventail de cinq cercles au sol',
    tag: 'L’ÉVENTAIL — CINQ CERCLES EN ÉVENTAIL SUR L’AXE VERROUILLÉ VERS TOI : SORS-EN, AVANCE OU RECULE',
    behavior:
      'Tireur en éventail des salles procédurales (chapitres 1 à 3 et 6, forcé en 1-03 LE CONVOYEUR, 2-06 LE PÉAGE, 3-07 LE MARTEAU et 6-04 LE CONVOYEUR CÉLESTE) : il garde 9 à 14 m à vue (2,6 m/s). Depuis 6 à 14 m et à vue, il s’arrête et télégraphie 1,1 s cinq cercles verts 0x9ae04a à liseré sombre, de 2,0 m de rayon (1,5 → 2,0 m), alignés en éventail sur l’axe verrouillé vers toi au début de l’armement : un cercle tous les 0,36 rad, du −0,72 rad au +0,72 rad autour de cet axe, chacun centré à la distance où tu te trouves au début de l’armement (entre 5 et 14 m de lui). À la fin des 1,1 s, chaque cercle éclate : 8 dégâts non parables si tu es dans l’un d’eux, un seul coup même si deux cercles te couvrent. Frappe 0,45 s, récupération 0,8 s, recharge 2,8 à 3,6 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Avance vers lui de plus de 2,0 m ou recule de plus de 2,0 m le long de l’axe pendant les 1,1 s : les cinq cercles sont à la même distance et un pas sur le côté te fait entrer dans un cercle voisin. Un dash hors de l’éventail passe aussi. Il ne bouge pas et ne tourne plus pendant l’armement : l’axe est verrouillé au début.',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-03',
    hp: 52, speed: 2.6, radius: 0.62, height: 2.15, headY: 1.86, headR: 0.34,
    color: 0x9ae04a, corpseColor: 0x3a5a1e, heal: 24, points: 530, ranged: 0,
    newcomer: true, wave: 'v1.65',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.66)
  {
    type: 'aureole',
    name: 'L’AURÉOLE',
    role: 'Couronne creuse : le bord blesse, le centre et le dehors sont sûrs',
    tag: 'L’AURÉOLE — COURONNE CREUSE : LE BORD BLESSE, LE CENTRE ET LE DEHORS SONT SÛRS',
    behavior:
      'Dresseur de couronne des salles procédurales (forcé en 1-04 SALLE DES PISTONS, 2-08 LA CHAMBRE FORTE, 3-02 LES BRAISES et 6-02 LES GRANDS ROUAGES) : il garde 7 à 12 m à vue (2,9 m/s). L’armement se fait de 5 à 14 m et à vue : il s’arrête et télégraphie 1,0 s une couronne (anneau creux) dorée 0xf8c040 à liseré sombre, verrouillée sur ta position au début de l’armement, dont les deux rayons s’ouvrent pendant les 1,0 s de 1,2 à 1,8 m (bord intérieur) et de 2,8 à 4,2 m (bord extérieur). À la fin des 1,0 s, si tu es dans la couronne (à plus de 1,8 m et à 4,2 m ou moins du centre, |Δy| < 2,6 m) : 6 dégâts non parables ; le disque intérieur (1,8 m ou moins) et l’extérieur (plus de 4,2 m) sont sûrs. Frappe 0,45 s, récupération 0,8 s, recharge 2,6 à 3,4 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Reste sur place (1,8 m ou moins du centre) ou fuis au-delà de 4,2 m pendant les 1,0 s ; entre les deux, tu es dans la couronne. Le cercle est verrouillé sur ta position au début de l’armement : c’est ton propre déplacement qui te fait entrer dans l’anneau.',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-04',
    hp: 48, speed: 2.9, radius: 0.6, height: 2.02, headY: 1.74, headR: 0.32,
    color: 0xf8c040, corpseColor: 0x5c4212, heal: 22, points: 515, ranged: 0,
    newcomer: true, wave: 'v1.66',
  },
  {
    type: 'devin',
    name: 'LE DEVIN',
    role: 'Anticipe ta course : frappe là où tu allais',
    tag: 'LE DEVIN — SON CERCLE FRAPPE LÀ OÙ TU ALLAIS, PAS LÀ OÙ TU ES',
    behavior:
      'Anticipateur des salles procédurales (forcé en 1-07 LES FOURCHES, 2-02 SALLE DES COMPTES, 3-08 SCORIES et 5-06 LA COURONNE) : il garde 8 à 13 m à vue (3,0 m/s). Depuis 6 à 14 m et à vue, il s’arrête et calcule à l’armement le point où tu seras dans 1,0 s si tu gardes ta vitesse : ta position + ta vitesse × 1,0 s, décalage plafonné à 9,0 m. Il télégraphie 1,0 s un cercle cyan pâle 0x7ae0ff à liseré sombre, de rayon 1,4 → 2,2 m, centré sur ce point prévu (il ne suit plus le joueur pendant l’armement). À la fin des 1,0 s, si tu es à 2,2 m ou moins de ce point (|Δy| < 2,6 m) : 7 dégâts non parables ; sinon clic sans dégât. Frappe 0,45 s, récupération 0,8 s, recharge 2,8 à 3,6 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Arrête-toi, change de direction ou dash pendant les 1,0 s : le cercle reste au point prévu d’après ta vitesse du début, il ne te suit pas. Si tu étais immobile au début de l’armement, le point prévu est ta position.',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-07',
    hp: 44, speed: 3.0, radius: 0.56, height: 1.98, headY: 1.7, headR: 0.31,
    color: 0x7ae0ff, corpseColor: 0x24505c, heal: 21, points: 505, ranged: 0,
    newcomer: true, wave: 'v1.66',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.67)
  {
    type: 'projecteur',
    name: 'LE PROJECTEUR',
    role: 'Faisceau balayant : un trait au sol qui tourne autour de lui',
    tag: 'LE PROJECTEUR — SON FAISCEAU BALAIE LA SALLE : PASSE DERRIÈRE LUI OU SAUTE LE TRAIT',
    behavior:
      'Balayeur de faisceaux des salles procédurales (forcé en 1-03 LE CONVOYEUR, 2-05 ARCHIVES FROIDES, 3-03 LE CREUSET et 5-07 LE TRÔNE VIDE) : il garde 9 à 14 m à vue (2,6 m/s). L’armement se fait de 5 à 14 m et à vue : il s’arrête et télégraphie 1,0 s six cercles orange 0xff8a4a à liseré sombre alignés sur un trait de 11 m de chaque côté de lui, dans l’axe verrouillé vers toi au début de l’armement. Puis, pendant 1,3 s, le trait s’allume (faisceau orange 0xff8a4a) et balaie la salle de 100° (1,75 rad) autour de lui, dans le sens de son orbite : si tu es à 0,85 m ou moins du trait au moment où il passe (pieds à moins de 0,85 m du sol) : 6 dégâts non parables, une seule fois par balayage. Les murs arrêtent le trait. Récupération 0,8 s, recharge 2,8 à 3,6 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Sors du trait avant qu’il passe : le faisceau tourne de 100° en 1,3 s, un dash de l’autre côté ou un saut (pieds à 0,85 m ou plus) suffit ; un mur ou un bloc de couvert l’arrête. Il ne bouge plus pendant l’armement et le balayage.',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-03',
    hp: 52, speed: 2.6, radius: 0.62, height: 2.12, headY: 1.84, headR: 0.34,
    color: 0xff7a3c, corpseColor: 0x5a2410, heal: 23, points: 525, ranged: 0,
    newcomer: true, wave: 'v1.67',
  },
  {
    type: 'vitrail',
    name: 'LE VITRAIL',
    role: 'Bulle de protection : absorbe les tirs légers autour d’elle ou d’un allié',
    tag: 'LE VITRAIL — SA BULLE ABSORBE LES TIRS LÉGERS : BRISE-LA AU CORPS À CORPS, AU RAIL OU À L’EXPLOSIF',
    behavior:
      'Protecteur des salles procédurales (forcé en 1-08 LE VENTRE, 2-03 COFFRE-FORT 02, 3-07 LE MARTEAU et 6-08 LA DYNAMO) : il garde 9 à 13 m à vue (2,9 m/s). Toutes les 4,5 à 5,5 s, il s’arrête et télégraphie 0,9 s un cercle lavande 0xc8a0ff à liseré sombre qui grandit de 1,2 à 2,8 m autour de lui ou de l’allié vivant le plus proche dans 8 m (hors gardiens, boss et sentinelles). À la fin des 0,9 s, une bulle de 2,8 m se referme sur ce porteur et absorbe jusqu’à 30 dégâts de tirs légers (revolver, fusil à pompe, clous, pièces, scie, feu) pendant 14,0 s : tant qu’elle tient, les dégâts légers touchent la bulle, pas le porteur. Un coup lourd (rail, roquette, explosion, mêlée, arc, fouet, renvoi, environnement) perce la bulle et frappe le porteur ; une fois la bulle à 0 ou expirée, il faut 4,5 à 5,5 s pour en poser une autre. Le VITRAIL ne frappe pas. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Vise le VITRAIL d’abord (46 PV) ou brise sa bulle : 30 dégâts de tirs légers la percent, un seul coup lourd (rail, roquette, mêlée) la fait éclater et passe. La bulle protège un porteur à la fois ; quand elle est sur un allié, le VITRAIL lui-même est sans protection.',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-08',
    hp: 46, speed: 2.9, radius: 0.6, height: 2.04, headY: 1.76, headR: 0.32,
    color: 0xc8a0ff, corpseColor: 0x40305c, heal: 21, points: 510, ranged: 0,
    newcomer: true, wave: 'v1.67',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.68)
  {
    type: 'bucher',
    name: 'LE BÛCHER',
    role: 'Mur de feu : coupe la salle d’une nappe enflammée temporaire',
    tag: 'LE BÛCHER — SON MUR DE FEU TRAVERSE LA SALLE 3,0 s : CONTOURNE-LE OU RESTE À PLUS DE 0,75 m',
    behavior:
      'Brasier des salles procédurales (forcé en 1-05 LE DÉTROIT, 2-04 LE GRAND LIVRE, 3-05 LA COULÉE et 6-02 LES GRANDS ROUAGES) : il garde 8 à 13 m à vue (2,7 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,0 s une nappe de sept cercles orange-rouge 0xff5a28 à liseré sombre (rayon 0,75 m, centres espacés de 0,85 m sur 5,1 m) : un mur de 6,6 m de large, perpendiculaire à l’axe verrouillé vers toi au début de l’armement, à 4,0 m de lui. À la fin des 1,0 s, le mur s’embrase 3,0 s : 5 dégâts non parables toutes les 0,5 s tant que tu restes à 0,75 m ou moins du mur (|Δy| < 2,6 m). Récupération 0,8 s, recharge 3,2 à 4,0 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Contourne le mur par un flanc (6,6 m de large, les côtés de la salle restent ouverts) ou reste à plus de 0,75 m de la nappe pendant les 3,0 s : le mur ne bloque ni les tirs ni les déplacements, et ne brûle pas au-dessus de 2,6 m du sol. Il ne bouge plus pendant l’armement ni tant que le mur brûle : frappe-le à ce moment-là.',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-05',
    hp: 54, speed: 2.7, radius: 0.6, height: 2.1, headY: 1.82, headR: 0.33,
    color: 0xff5a28, corpseColor: 0x5a1e0a, heal: 24, points: 530, ranged: 0,
    newcomer: true, wave: 'v1.68',
  },
  {
    type: 'dedouble',
    name: 'LE DÉDOUBLÉ',
    role: 'Se dédouble une fois quand tu le touches',
    tag: 'LE DÉDOUBLÉ — TOUCHÉ SANS MOURIR, IL SE DÉDOUBLE : ACHEVE-LE EN UN COUP OU FINIS-LE PENDANT LES 0,9 s',
    behavior:
      'Double des salles procédurales (forcé en 1-02 LES CENDRES, 2-03 COFFRE-FORT 02, 3-07 LE MARTEAU et 5-02 LES COLONNES) : il garde 8 à 13 m à vue (3,0 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 0,95 s un cercle menthe 0x6affc0 à liseré sombre de 1,4 → 2,2 m verrouillé sur ta position ; à la fin des 0,95 s, si tu es à 2,2 m ou moins (|Δy| < 2,6 m) : 5 dégâts non parables. Frappe 0,45 s, récupération 0,8 s, recharge 2,6 à 3,4 s. DÉDOUBLEMENT : la première fois qu’un coup le laisse vivant, il s’arrête et télégraphie 0,90 s un cercle menthe pâle 0x9affd0 autour de lui qui grandit de 1,0 à 2,2 m (sans dégâts) ; à la fin des 0,90 s, une copie identique de 24 PV (la moitié de ses 48 PV) apparaît à 1,8 m sur son flanc. Un coup qui le tue, ou qui l’achève pendant les 0,90 s, l’empêche de se dédoubler ; la copie ne se dédouble jamais (un seul dédoublement par DÉDOUBLÉ). Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Un coup qui le tue net (rail, roquette, mêlée appuyée ou plusieurs tirs groupés) l’empêche de se dédoubler ; sinon, profite des 0,90 s où il ne bouge plus pour l’achever avant la copie. La copie a 24 PV et ne se dédouble pas : abats-la d’abord si tu ne peux pas l’éviter.',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-02',
    hp: 48, speed: 3.0, radius: 0.58, height: 2.02, headY: 1.74, headR: 0.32,
    color: 0x4ae0a0, corpseColor: 0x1a4a36, heal: 21, points: 515, ranged: 0,
    newcomer: true, wave: 'v1.68',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.69)
  {
    type: 'trappe',
    name: 'LA TRAPPE',
    role: 'Trappe : ne se referme que si tu restes immobile',
    tag: 'LA TRAPPE — SON CERCLE TE SUIT : VIF, IL SE REFERME SUR TOI ; ÉTEINT, TU AS BOUGÉ ASSEZ VITE',
    behavior:
      'Trappe des salles procédurales (forcée en 2-05 ARCHIVES FROIDES, 4-02 LES FOSSES, 5-04 LA NEF BLANCHE et 7-04 LE PONT DE LAMES) : elle garde 8 à 13 m à vue (3,2 m/s). Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 1,0 s un cercle rose vif 0xff5ad0 à liseré sombre de 1,6 m qui suit ta position en continu ; à la fin des 1,0 s, la trappe se referme si tu as parcouru moins de 1,6 m pendant les 0,40 dernières secondes : 6 dégâts non parables (|Δy| < 2,6 m), sinon rien. Le cercle est rose vif quand tu es immobile (tu seras touché) et rose éteint 0x9a5a78 quand tu as assez bougé (tu es à l’abri) ; il reste rose vif tant que tu n’as pas parcouru 1,6 m. Frappe 0,25 s, récupération 0,8 s, recharge 2,8 à 3,6 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Bouge : il faut avoir parcouru 1,6 m dans les 0,40 s qui précèdent la fermeture. Le cercle devient rose éteint dès que c’est gagné : continue de courir ou de strafer, ne t’arrête pas pour tirer ; un saut ou un dash compte aussi. Elle ne bouge plus pendant son armement : profites-en pour la frapper.',
    survivalWave: 12,
    fromChapter: 0,
    since: '2-05',
    hp: 50, speed: 3.2, radius: 0.62, height: 1.86, headY: 1.6, headR: 0.32,
    color: 0xff5ad0, corpseColor: 0x5a1e44, heal: 22, points: 520, ranged: 0,
    newcomer: true, wave: 'v1.69',
  },
  {
    type: 'tourniquet',
    name: 'LE TOURNIQUET',
    role: 'Bouclier tournant : orbite autour de toi et bloque les tirs légers tant qu’il tourne',
    tag: 'LE TOURNIQUET — TANT QU’IL TOURNE, SON BOUCLIER BLOQUE LES TIRS LÉGERS : FRAPPE PENDANT SA RIPOSTE OU AU COUP LOURD',
    behavior:
      'Bouclier tournant des salles procédurales (forcé en 1-04 SALLE DES PISTONS, 3-03 LE CREUSET, 4-06 SANS FOND et 6-04 LE CONVOYEUR CÉLESTE) : il tourne autour de toi à 4,2 m/s en gardant son bouclier face à toi, à 6,5 m (il se rapproche au-delà de 7,5 m, recule en dessous de 5,5 m, sinon il orbite). Tant qu’il tourne (et pendant son apparition), son bouclier bloque les tirs légers (revolver, fusil à pompe, clous, pièces, scie, feu) : ils l’éclaboussent sans dégât ; un coup lourd (rail, roquette, explosion, mêlée, arc, fouet, renvoi, environnement) passe toujours. Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 0,95 s un cercle bleu 0x58c8ff à liseré sombre de 1,2 → 2,0 m verrouillé sur ta position : à la fin, 5 dégâts non parables si tu es à 2,0 m ou moins (|Δy| < 2,6 m). Pendant l’armement, la frappe (0,45 s) et la récupération (0,8 s), son bouclier est baissé : tous les tirs passent. Recharge 2,8 à 3,6 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Attends qu’il cesse de tourner pour tirer au revolver : pendant l’armement (0,95 s), la frappe (0,45 s) et la récupération (0,8 s), le bouclier est baissé et tous les tirs passent. Sinon, un coup lourd (rail, roquette, explosion, mêlée, arc, fouet, renvoi) traverse le bouclier à tout moment.',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-04',
    hp: 46, speed: 4.2, radius: 0.6, height: 1.94, headY: 1.66, headR: 0.32,
    color: 0x58c8ff, corpseColor: 0x1a3a5c, heal: 21, points: 520, ranged: 0,
    newcomer: true, wave: 'v1.69',
  },
  // ----------------------------------------------------------- NOUVELLE ESPÈCE (v1.70)
  {
    type: 'glu',
    name: 'LA GLU',
    role: 'Flaque de colle : un cercle au sol qui ralentit tes pas de moitié pendant le combat de salle',
    tag: 'LA GLU — SON CERCLE SE POSE EN FLAQUE COLLANTE : DEDANS, TU AVANCES À MOITIÉ VITESSE PENDANT 3,5 S, SANS DÉGÂT',
    behavior:
      'Glu des salles procédurales (forcée en 2-06 LE PÉAGE, 3-05 LA COULÉE, 6-08 LA DYNAMO et 7-05 LA SALLE DES SERRURES) : elle garde 8 à 13 m à vue (3,4 m/s). Depuis 4 à 14 m et à vue, elle s’arrête et télégraphie 0,85 s un cercle jaune-vert 0xe2f05a à liseré sombre qui grandit de 0,8 à 1,9 m sur ta position verrouillée au début de l’armement ; à la fin des 0,85 s, la glu se pose au sol en une flaque de 1,9 m qui reste 3,5 s, sans aucun dégât : tant que tu te tiens dans la flaque, ta vitesse de déplacement est réduite de moitié. Les flaques disparaissent à la mort de la glu. Frappe 0,4 s, récupération 0,7 s, recharge 2,4 à 3,2 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Sors du cercle pendant les 0,85 s d’armement : le verrou se pose au début de l’armement, un pas de côté suffit. Une flaque ne blesse pas mais divise ta vitesse par deux : ne traverse pas une flaque pour échapper au gardien de salle, contourne-la. La glu ne bouge plus pendant son armement : c’est le moment de la tuer.',
    survivalWave: 12,
    fromChapter: 1,
    since: '2-06',
    hp: 44, speed: 3.4, radius: 0.6, height: 1.72, headY: 1.48, headR: 0.32,
    color: 0xd8e24a, corpseColor: 0x4a4a1c, heal: 21, points: 520, ranged: 0,
    newcomer: true, wave: 'v1.70',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.72)
  {
    type: 'verglas',
    name: 'LE VERGLAS',
    role: 'Gèle le dash : un cercle au sol qui, sans dégât, t’empêche de dasher pendant 3 s',
    tag: 'LE VERGLAS — SON CERCLE TE GÈLE LE DASH 3 S : DEDANS À LA FIN DU TÉLÉGRAPHE, PLUS AUCUN DASH PENDANT 3 S, SANS DÉGÂT',
    behavior:
      'Verre gelé des chapitres 5 à 7 (forcé en 5-02 LES COLONNES, 6-05 L’HORLOGE MÈRE et 7-07 LE LABYRINTHE D’ÉTAIN) : il garde 7 à 12 m à vue (3,6 m/s). Depuis 4 à 14 m et à vue, il s’arrête et télégraphie 0,9 s un cercle bleu pâle 0xaef0ff à liseré sombre qui grandit de 0,9 à 2,4 m sur ta position verrouillée au début de l’armement ; à la fin des 0,9 s, il ne fait aucun dégât : si tu es dans le cercle, ton dash est gelé pendant 3,0 s (tu peux marcher, sauter, tirer et parer, mais pas dasher ; les charges reprennent leur recharge normale). En coop, le gel du dash s’applique aussi à l’invité. Frappe 0,35 s, récupération 0,6 s, recharge 2,4 à 3,2 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Sors du cercle pendant les 0,9 s d’armement : le verrou se pose au début, un pas de côté suffit, et le dash lui-même marche encore pour sortir. Un gel ne blesse pas mais te prive de dash 3 s : ne le prends pas juste avant un gardien de salle ou une charge. Le verglas ne bouge plus pendant son armement : c’est le moment de le tuer.',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-02',
    hp: 38, speed: 3.6, radius: 0.58, height: 1.85, headY: 1.6, headR: 0.32,
    color: 0xbfe8ff, corpseColor: 0x3a5266, heal: 20, points: 480, ranged: 0,
    newcomer: true, wave: 'v1.72',
  },
  {
    type: 'voute',
    name: 'LA VOÛTE',
    role: 'Onde basse : ne blesse que ce qui est en l’air',
    tag: 'LA VOÛTE — SON ONDE NE BLESSE QUE CE QUI EST EN L’AIR : RESTE AU SOL, NE SAUTE PAS',
    behavior:
      'Voûte des chapitres 5 à 7 (forcée en 5-07 LE TRÔNE VIDE, 6-08 LA DYNAMO et 7-08 LA FORGE DES PORTES) : elle garde 8 à 13 m à vue (3,4 m/s). Depuis 4 à 14 m et à vue, elle s’arrête et télégraphie 0,9 s un cercle rose-lilas 0xe0b0f0 à liseré sombre sous elle, qui grandit de 0,8 à 1,8 m ; à la fin des 0,9 s, un anneau part de ses pieds et balaie la salle de 1,5 à 14,5 m en 0,8 s (16,25 m/s) : 11 dégâts non parables, une seule touche par onde, mais SEULEMENT si tu es en l’air au passage du front (|distance − rayon| < 1,2 m). Au sol, l’onde passe sans rien faire. Frappe 0,8 s, récupération 0,7 s, recharge 2,6 à 3,4 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Reste au sol quand l’onde passe : c’est l’inverse d’un anneau à sauter. Ne saute pas, ne monte pas sur un bloc au moment du front, et garde tes dashes (un dash ne blesse pas ici, il sert seulement à sortir de portée avant le front). La voûte ne bouge plus pendant son armement : tire-la pendant les 0,9 s.',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-07',
    hp: 34, speed: 3.4, radius: 0.6, height: 2.0, headY: 1.72, headR: 0.34,
    color: 0xd0b0e8, corpseColor: 0x453055, heal: 20, points: 500, ranged: 0,
    newcomer: true, wave: 'v1.72',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.73)
  // CE QU’IL FAIT : il télégraphie 1,2 s une grille de 3 × 3 cases autour de ta position verrouillée ; huit cases sont
  // des cercles ocre de 1,2 m, la neuvième (tirée au hasard à chaque armement) reste creuse. À la fin, 9 dégâts dans les
  // huit cases pleines seulement. / COMMENT LE CONTRE : tiens-toi dans la case creuse (aucun cercle n’y est dessiné) ou
  // sors de la grille ; il ne bouge plus pendant son armement. / OÙ ON LE RENCONTRE : forcé en 1-02 LES CENDRES,
  // 3-03 LE CREUSET et 7-07 LE LABYRINTHE D’ÉTAIN ; Survie à partir de la vague 12.
  {
    type: 'crible',
    name: 'LE CRIBLE',
    role: 'Grille à trou : huit cercles au sol, une seule case creuse où se tenir',
    tag: 'LE CRIBLE — SA GRILLE DE HUIT CERCLES LAISSE UNE SEULE CASE CREUSE : TIENS-TOI DEDANS OU HORS DE LA GRILLE',
    behavior:
      'Crible des salles procédurales (forcé en 1-02 LES CENDRES, 3-03 LE CREUSET et 7-07 LE LABYRINTHE D’ÉTAIN) : il garde 8 à 13 m à vue (3,3 m/s). Depuis 4 à 14 m et à vue, il s’arrête et télégraphie 1,2 s une grille de 3 × 3 cases centrée sur ta position verrouillée au début de l’armement : huit cercles ocre 0xffc24a à liseré sombre de 1,2 m, centrés à 2,4 m les uns des autres (de −2,4 à +2,4 m autour du point verrouillé), qui grandissent de 0,8 à 1,2 m ; la neuvième case, tirée au hasard à chaque armement, reste creuse et n’est pas dessinée. À la fin des 1,2 s, 9 dégâts non parables une seule fois si tu te tiens dans une des huit cases pleines (distance au centre d’un cercle ≤ 1,2 m, |Δy| < 2,6 m) ; la case creuse et tout ce qui est hors de la grille ne craignent rien. Frappe 0,3 s, récupération 0,9 s, recharge 2,8 à 3,6 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Repère la case vide et tiens-toi dedans : huit cases sont dessinées, la neuvième est le trou ; un pas de 2,4 m suffit pour passer d’une case voisine au trou. Sinon, sors de la grille : elle s’arrête à 3,6 m du point verrouillé. Le crible ne bouge plus pendant son armement : c’est le moment de le tuer.',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-02',
    hp: 54, speed: 3.3, radius: 0.6, height: 1.95, headY: 1.66, headR: 0.32,
    color: 0xe0a84a, corpseColor: 0x4a3620, heal: 22, points: 540, ranged: 0,
    newcomer: true, wave: 'v1.73',
  },
  // CE QU’IL FAIT : il télégraphie 1,0 s un cercle turquoise sous lui qui grandit jusqu’à 9,0 m, puis un front repart de
  // 9,0 m et se referme vers lui jusqu’à 2,4 m en 1,8 s : 12 dégâts au passage du front. / COMMENT LE CONTRE : cours
  // vers lui et colle-toi à moins de 1,8 m, ou laisse le front te dépasser en allant vers lui : le front ne revient
  // jamais en arrière. / OÙ ON LE RENCONTRE : forcé en 4-03 LE LAC NOIR, 5-06 LA COURONNE et 7-08 LA FORGE DES PORTES ;
  // Survie à partir de la vague 12.
  {
    type: 'entonnoir',
    name: 'L’ENTONNOIR',
    role: 'Ressac : un front qui revient de 9 m vers lui, il faut se coller à lui',
    tag: 'L’ENTONNOIR — SON FRONT REVIENT DE 9 M VERS LUI : COURS VERS LUI ET COLLE-TOI À MOINS DE 1,8 M',
    behavior:
      'Entonnoir des salles procédurales (forcé en 4-03 LE LAC NOIR, 5-06 LA COURONNE et 7-08 LA FORGE DES PORTES) : il garde 8 à 13 m à vue (3,2 m/s). Depuis 4 à 14 m et à vue, il s’arrête et télégraphie 1,0 s un cercle turquoise 0x4ae0c8 à liseré sombre sous lui, qui grandit de 0,8 à 9,0 m. À la fin des 1,0 s, le front repart de 9,0 m et se referme vers lui jusqu’à 2,4 m en 1,8 s (3,67 m/s) : 12 dégâts non parables, une seule touche par attaque, si le front passe sur toi (|distance − rayon| ≤ 0,6 m, |Δy| < 2,6 m). À moins de 1,8 m de lui, ou à l’intérieur du front (il suffit de courir vers lui), rien ne t’atteint. Frappe 1,8 s, récupération 0,8 s, recharge 2,8 à 3,6 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Ne recule pas : c’est l’inverse d’un anneau à esquiver. Cours vers l’entonnoir et reste à moins de 1,8 m, ou laisse le front te dépasser en allant vers lui : le front se referme toujours vers l’intérieur et ne revient jamais en arrière. Un dash vers lui marche aussi. Il ne bouge plus pendant l’armement et la fermeture (2,8 s au total) : c’est la fenêtre pour le tuer.',
    survivalWave: 12,
    fromChapter: 3,
    since: '4-03',
    hp: 50, speed: 3.2, radius: 0.62, height: 1.85, headY: 1.6, headR: 0.32,
    color: 0x4ae0c8, corpseColor: 0x1c4a44, heal: 21, points: 520, ranged: 0,
    newcomer: true, wave: 'v1.73',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.74)
  // CE QU’IL FAIT : elle télégraphie 1,1 s un cercle rose verrouillé sur ta position (0,8 → 4,6 m). À la fin : 10 dégâts
  // si tu es dans le cercle OU si tu as dashé pendant l’armement à moins de 16 m d’elle. / COMMENT LE CONTRE : sors du
  // cercle à pied (marche ou sprint) et garde ton dash pour après la fin de l’armement. / OÙ ON LA RENCONTRE : forcée en
  // 5-02 LES COLONNES, 5-07 LE TRÔNE VIDE, 6-05 L’HORLOGE MÈRE et 7-05 LA SALLE DES SERRURES ; Survie à partir de la vague 12.
  {
    type: 'bride',
    name: 'LA BRIDE',
    role: 'Cercle verrouillé : ne pas dasher pendant l’armement',
    tag: 'LA BRIDE — NE DASHE PAS PENDANT SON ARMEMENT : LE CERCLE TE SUIT, LE DASH TE DÉNONCE',
    behavior:
      'Bride des salles procédurales (forcée en 5-02 LES COLONNES, 5-07 LE TRÔNE VIDE, 6-05 L’HORLOGE MÈRE et 7-05 LA SALLE DES SERRURES) : elle garde 8 à 13 m à vue (3,4 m/s). Depuis 4 à 14 m et à vue, elle s’arrête et télégraphie 1,1 s un cercle rose 0xff5a8a à liseré sombre verrouillé sur ta position au début de l’armement, qui grandit de 0,8 à 4,6 m. À la fin des 1,1 s, 10 dégâts non parables une seule fois si tu es dans le cercle (distance au point verrouillé ≤ 4,6 m, |Δy| < 2,6 m) ou si tu as dashé pendant l’armement à moins de 16 m d’elle : sortir du cercle à pied est le seul contre. Frappe 0,35 s, récupération 0,8 s, recharge 2,8 à 3,6 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Sors du cercle à pied, en marchant ou en sprintant : un dash pour en sortir te dénonce et te fait frapper même hors du cercle. Garde ton dash pour la fin de l’armement. Elle ne bouge plus pendant son armement : c’est le moment de la tuer.',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-02',
    hp: 46, speed: 3.4, radius: 0.58, height: 1.85, headY: 1.6, headR: 0.32,
    color: 0xd85a78, corpseColor: 0x5a1e2e, heal: 20, points: 490, ranged: 0,
    newcomer: true, wave: 'v1.74',
  },
  // CE QU’IL FAIT : elle télégraphie 1,4 s un grand cercle rouge de 15,0 m centré sur elle et un petit cercle vert de
  // 1,7 m à 6,0 m d’elle ; à la fin, 12 dégâts dans tout le grand cercle sauf dans le petit. / COMMENT LE CONTRE : cours
  // dans le petit cercle vert et tiens-t’y. / OÙ ON LA RENCONTRE : forcée en 5-04 LA NEF BLANCHE, 6-08 LA DYNAMO,
  // 7-02 LES PASSAGES et 7-09 LE GRAND PASSAGE ; Survie à partir de la vague 12.
  {
    type: 'chapelle',
    name: 'LA CHAPELLE',
    role: 'Grand cercle létal : un seul refuge, le petit cercle vert',
    tag: 'LA CHAPELLE — TOUT LE GRAND CERCLE EST LÉTAL SAUF LE PETIT CERCLE VERT',
    behavior:
      'Chapelle des salles procédurales (forcée en 5-04 LA NEF BLANCHE, 6-08 LA DYNAMO, 7-02 LES PASSAGES et 7-09 LE GRAND PASSAGE) : elle garde 8 à 13 m à vue (3,3 m/s). Depuis 4 à 14 m et à vue, elle s’arrête et télégraphie 1,4 s un grand cercle rouge 0xff5a7a centré sur elle qui grandit de 0,8 à 15,0 m, et un petit cercle vert 0x7dffb0 de 1,7 m à 6,0 m d’elle (côté entrée ; s’il tombe dans un mur, un pilier ou hors de la salle, elle essaie le côté fond, les flancs puis les obliques), qui grandit de 0,8 à 1,7 m. À la fin des 1,4 s, 12 dégâts non parables une seule fois si tu es dans le grand cercle (distance à elle ≤ 15,0 m, |Δy| < 2,6 m) sans être dans le petit (distance à son centre > 1,7 m). Frappe 0,35 s, récupération 0,9 s, recharge 2,8 à 3,6 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Cours vers le petit cercle vert et tiens-toi dedans : tout le reste du grand cercle frappe, même à l’autre bout de la salle. Le petit cercle est à 6,0 m d’elle, toujours du même côté : il se trouve en moins d’une seconde de sprint. Elle ne bouge plus pendant l’armement : c’est la fenêtre pour la tuer.',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-04',
    hp: 56, speed: 3.3, radius: 0.6, height: 2.0, headY: 1.72, headR: 0.34,
    color: 0xb0a0e8, corpseColor: 0x40386a, heal: 22, points: 560, ranged: 0,
    newcomer: true, wave: 'v1.74',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.75)
  // CE QU’IL FAIT : il télégraphie 1,0 s deux cercles fixes de 2,8 m de part et d’autre de toi, à 2,2 m sur les flancs
  // (une barre transversale) ; à la fin, 11 dégâts dans l’un des deux cercles. / COMMENT LE CONTRE : avance vers lui ou
  // recule loin de lui le long de l’axe : ne t’écarte pas de côté. / OÙ ON LE RENCONTRE : forcé en 2-02 SALLE DES
  // COMPTES, 3-02 LES BRAISES et 4-03 LE LAC NOIR ; Survie à partir de la vague 12.
  {
    type: 'etau',
    name: 'L’ÉTAU',
    role: 'Deux cercles fixes sur tes flancs : avance ou recule le long de l’axe',
    tag: 'L’ÉTAU — DEUX CERCLES FIXES SUR TES FLANCS : NE T’ÉCARTE PAS DE CÔTÉ, AVANCE OU RECULE',
    behavior:
      'Étau des salles procédurales (forcé en 2-02 SALLE DES COMPTES, 3-02 LES BRAISES et 4-03 LE LAC NOIR) : il garde 8 à 13 m à vue (3,1 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,0 s deux cercles or 0xffc85a à liseré sombre de rayon fixe 2,8 m, centrés à 2,2 m du point verrouillé (ta position au début de l’armement) sur la perpendiculaire à l’axe lui → toi : ils se recouvrent au centre et forment une barre transversale de 10,0 m de large. Le rayon ne bouge pas. À la fin des 1,0 s, 11 dégâts non parables une seule fois si tu es dans l’un des deux cercles (distance au centre ≤ 2,8 m, |Δy| < 2,6 m). Frappe 0,35 s, récupération 0,8 s, recharge 2,8 à 3,6 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Avance vers lui ou recule loin de lui le long de l’axe : à 1,75 m du point verrouillé sur l’axe, tu es déjà hors des deux disques, alors que rester sur place ou t’écarter de côté te laisse dans la barre de 10,0 m. Il ne bouge plus pendant son armement : c’est le moment de le tuer.',
    survivalWave: 12,
    fromChapter: 1,
    since: '2-02',
    hp: 54, speed: 3.1, radius: 0.6, height: 1.95, headY: 1.7, headR: 0.33,
    color: 0xe0b048, corpseColor: 0x5a4418, heal: 21, points: 530, ranged: 0,
    newcomer: true, wave: 'v1.75',
  },
  // CE QU’IL FAIT : il télégraphie 1,1 s un cercle fixe de 4,6 m verrouillé sur toi ; à la fin, 10 dégâts seulement si tu
  // es dans le cercle ET si sa ligne de vue est intacte. / COMMENT LE CONTRE : sors du cercle ou mets un solide entre vous.
  // / OÙ ON LE RENCONTRE : forcé en 1-04 SALLE DES PISTONS, 5-03 LE CHŒUR DE MARBRE et 7-02 LES PASSAGES ; Survie à
  // partir de la vague 12.
  {
    type: 'argus',
    name: 'L’ARGUS',
    role: 'Cercle fixe verrouillé : ne frappe que si la ligne de vue tient',
    tag: 'L’ARGUS — SORS DU CERCLE OU ROMPTS LA LIGNE DE VUE : LE SOLIDE ANNULE LE COUP',
    behavior:
      'Argus des salles procédurales (forcé en 1-04 SALLE DES PISTONS, 5-03 LE CHŒUR DE MARBRE et 7-02 LES PASSAGES) : il garde 8 à 13 m à vue (3,2 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,1 s un cercle cyan 0x58c8e8 à liseré sombre de rayon fixe 4,6 m verrouillé sur ta position au début de l’armement. Le rayon ne bouge pas. À la fin des 1,1 s, 10 dégâts non parables une seule fois si tu es dans le cercle (distance au point verrouillé ≤ 4,6 m, |Δy| < 2,6 m) et si sa ligne de vue est intacte : un pilier, un bloc ou un mur entre lui et toi annule le coup. Frappe 0,35 s, récupération 0,85 s, recharge 2,8 à 3,6 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Deux façons d’annuler le coup : sortir du cercle à pied, ou passer derrière un solide (pilier, bloc de la salle) pour rompre la ligne de vue avant la fin de l’armement. Il ne bouge plus pendant son armement : c’est la fenêtre pour le tuer.',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-04',
    hp: 52, speed: 3.2, radius: 0.58, height: 1.9, headY: 1.66, headR: 0.32,
    color: 0x58c8e8, corpseColor: 0x1c4450, heal: 21, points: 520, ranged: 0,
    newcomer: true, wave: 'v1.75',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.76)
  // CE QU’IL FAIT : il télégraphie 1,1 s deux cercles violets de 3,0 m qui se croisent (l’un sur ta position verrouillée,
  // l’autre à 1,6 m derrière toi sur l’axe) ; à la fin, 11 dégâts seulement si tu es dans les DEUX cercles à la fois.
  // / COMMENT LE CONTRE : sors de la lentille : avance de 1,5 m vers lui ou écarte-toi de 2,6 m sur le côté. / OÙ ON LE
  // RENCONTRE : forcé en 2-04 LE GRAND LIVRE, 4-06 SANS FOND et 7-08 LA FORGE DES PORTES ; Survie à partir de la vague 12.
  {
    type: 'ciseaux',
    name: 'LES CISEAUX',
    role: 'Deux cercles croisés : seul le recouvrement frappe',
    tag: 'LES CISEAUX — DEUX CERCLES CROISÉS : SEUL LE RECOUVREMENT FRAPPE',
    behavior:
      'Ciseaux des salles procédurales (forcés en 2-04 LE GRAND LIVRE, 4-06 SANS FOND et 7-08 LA FORGE DES PORTES) : ils gardent 8 à 13 m à vue (3,0 m/s). Depuis 5 à 14 m et à vue, ils s’arrêtent et télégraphient 1,1 s deux cercles violets 0x9a6ae0 à liseré sombre de rayon fixe 3,0 m : le premier centré sur ta position verrouillée (ta position au début de l’armement), le second centré à 1,6 m de ce point sur l’axe qui va d’eux à toi (donc derrière toi, plus loin d’eux). Le rayon ne bouge pas : les deux disques se recouvrent en une lentille. À la fin des 1,1 s, 11 dégâts non parables une seule fois si tu es dans les DEUX cercles à la fois (distance à chacun des deux centres ≤ 3,0 m, |Δy| < 2,6 m) : être dans un seul des deux cercles ne suffit pas à te protéger si tu restes dans la lentille. Frappe 0,35 s, récupération 0,85 s, recharge 2,8 à 3,6 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Sors de la lentille : avance de 1,5 m vers eux (tu sors du second cercle) ou écarte-toi de 2,6 m sur le côté (tu sors du second cercle tout en restant dans le premier) ; reculer loin derrière ne te sort que du premier cercle, pas du second. Ils ne bougent plus pendant leur armement : c’est la fenêtre pour les tuer.',
    survivalWave: 12,
    fromChapter: 1,
    since: '2-04',
    hp: 50, speed: 3.0, radius: 0.56, height: 1.9, headY: 1.66, headR: 0.32,
    color: 0x9a6ae0, corpseColor: 0x3c2a66, heal: 21, points: 540, ranged: 0,
    newcomer: true, wave: 'v1.76',
  },
  // CE QU’IL FAIT : il télégraphie 1,1 s trois disques orange de 1,5 m centrés à 3,0 m du point verrouillé, à 120°, qui
  // tournent à 60°/s puis se figent ; à la fin, 12 dégâts si tu es dans l’un des trois. / COMMENT LE CONTRE : reste au
  // centre (à moins de 1,5 m du point verrouillé), sors à plus de 4,5 m, ou glisse-toi dans un creux entre deux disques.
  // / OÙ ON LE RENCONTRE : forcée en 1-05 LE DÉTROIT, 3-05 LA COULÉE et 5-06 LA COURONNE ; Survie à partir de la vague 12.
  {
    type: 'girandole',
    name: 'LA GIRANDOLE',
    role: 'Trois disques qui tournent : glisse dans un creux',
    tag: 'LA GIRANDOLE — TROIS DISQUES QUI TOURNENT AUTOUR DE TOI : CENTRE, EXTÉRIEUR OU CREUX',
    behavior:
      'Girandole des salles procédurales (forcée en 1-05 LE DÉTROIT, 3-05 LA COULÉE et 5-06 LA COURONNE) : elle garde 8 à 13 m à vue (3,1 m/s). Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 1,1 s trois disques orange 0xff9a3c à liseré sombre de rayon fixe 1,5 m, centrés à 3,0 m du point verrouillé (ta position au début de l’armement), à 120° l’un de l’autre ; ils tournent autour du point verrouillé à 60°/s pendant l’armement, puis se figent. À la fin des 1,1 s, 12 dégâts non parables une seule fois si tu es dans l’un des trois disques (distance à un centre ≤ 1,5 m, |Δy| < 2,6 m). Frappe 0,35 s, récupération 0,9 s, recharge 2,8 à 3,6 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Trois refuges : reste au centre (à moins de 1,5 m du point verrouillé), sors du rayon de 4,5 m, ou glisse-toi dans un creux entre deux disques (un creux tous les 60°, à 3,0 m du point verrouillé). Les disques tournent pendant l’armement : bouge avec les creux, ou tiens le centre. Elle ne bouge plus pendant son armement : c’est la fenêtre pour la tuer.',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-05',
    hp: 48, speed: 3.1, radius: 0.58, height: 1.92, headY: 1.68, headR: 0.31,
    color: 0xff9a3c, corpseColor: 0x5a2c10, heal: 22, points: 550, ranged: 0,
    newcomer: true, wave: 'v1.76',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.77)
  // CE QU’IL FAIT : elle télégraphie 1,1 s un cercle-refuge turquoise de 2,6 m centré à 4,0 m du point verrouillé, sur la
  // perpendiculaire à l’axe (à ta gauche) ; à la fin, 12 dégâts si tu es HORS de ce cercle. / COMMENT LE CONTRE : entre dans
  // le cercle turquoise avant la fin des 1,1 s (son bord le plus proche est à 1,4 m de ton point de départ). / OÙ ON LA
  // RENCONTRE : forcée en 1-07 LES FOURCHES, 3-10 CŒUR DU FOUR et 7-09 LE GRAND PASSAGE ; Survie à partir de la vague 12.
  {
    type: 'niche',
    name: 'LA NICHE',
    role: 'Cercle-refuge : reste dans le cercle, dehors tout blesse',
    tag: 'LA NICHE — CERCLE-REFUGE : RESTE DANS LE CERCLE TURQUOISE, DEHORS TOUT BLESSE',
    behavior:
      'Niche des salles procédurales (forcée en 1-07 LES FOURCHES, 3-10 CŒUR DU FOUR et 7-09 LE GRAND PASSAGE) : elle garde 8 à 13 m à vue (3,0 m/s). Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 1,1 s un cercle-refuge turquoise 0x3ae8c0 à liseré sombre de rayon fixe 2,6 m, centré à 4,0 m du point verrouillé (ta position au début de l’armement) sur la perpendiculaire à l’axe elle → toi, à ta gauche (si ce centre tombe dans un solide ou derrière la herse, il passe à droite). À la fin des 1,1 s, 12 dégâts non parables une seule fois si tu es HORS du cercle (distance au centre du refuge > 2,6 m, |Δy| < 2,6 m) : le cercle est le seul abri, tout le reste de la salle est frappé. Frappe 0,35 s, récupération 0,9 s, recharge 2,8 à 3,6 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Entre dans le cercle turquoise avant la fin des 1,1 s : il est à 4,0 m de ton point de départ, à ta gauche, et son bord le plus proche est à 1,4 m de toi. Rester sur place, reculer ou s’écarter à droite ne suffit pas : dehors, tout blesse. Elle ne bouge plus pendant son armement : c’est la fenêtre pour la tuer.',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-07',
    hp: 52, speed: 3.0, radius: 0.58, height: 1.92, headY: 1.66, headR: 0.31,
    color: 0x3ae8c0, corpseColor: 0x14483c, heal: 21, points: 530, ranged: 0,
    newcomer: true, wave: 'v1.77',
  },
  // CE QU’IL FAIT : il télégraphie 1,0 s un cercle vert de 3,0 m verrouillé sur toi ; à la fin, 11 dégâts seulement si tu
  // es dans le cercle ET si tu le regardes (ton regard dans un cône de 50° vers lui). / COMMENT LE CONTRE : sors du cercle
  // ou tourne le dos au basilic avant la fin des 1,0 s. / OÙ ON LE RENCONTRE : forcé en 4-02 LES FOSSES, 2-10 LE BUTIN et
  // 6-04 LE CONVOYEUR CÉLESTE ; Survie à partir de la vague 12.
  {
    type: 'basilic',
    name: 'LE BASILIC',
    role: 'Cercle verrouillé : détourne les yeux, ne le regarde pas',
    tag: 'LE BASILIC — CERCLE VERROUILLÉ : NE LE REGARDE PAS PENDANT L’ARMEMENT',
    behavior:
      'Basilic des salles procédurales (forcé en 4-02 LES FOSSES, 2-10 LE BUTIN et 6-04 LE CONVOYEUR CÉLESTE) : il garde 8 à 13 m à vue (3,2 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,0 s un cercle vert 0x8ee04a à liseré sombre de rayon fixe 3,0 m centré sur ta position au début de l’armement. À la fin des 1,0 s, 11 dégâts non parables une seule fois si tu es dans le cercle (distance au centre ≤ 3,0 m, |Δy| < 2,6 m) ET si tu le regardes : ton regard est dans un cône de 50° autour de la direction qui va de toi à lui. Sortir du cercle ou détourner les yeux annule le coup. Frappe 0,35 s, récupération 0,85 s, recharge 2,8 à 3,6 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Deux façons d’annuler le coup : sors du cercle, ou tourne le dos au basilic (regarde à plus de 50° de lui) avant la fin des 1,0 s : un regard détourné ne pétrifie pas. Il ne bouge plus pendant son armement : c’est la fenêtre pour le tuer.',
    survivalWave: 12,
    fromChapter: 3,
    since: '4-02',
    hp: 46, speed: 3.2, radius: 0.55, height: 1.88, headY: 1.64, headR: 0.30,
    color: 0x8ee04a, corpseColor: 0x2c4a16, heal: 20, points: 520, ranged: 0,
    newcomer: true, wave: 'v1.77',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.78)
  // CE QU’IL FAIT : il télégraphie 1,0 s un demi-cercle bleu de 4,0 m centré sur le point verrouillé, ouvert du côté
  // opposé à lui ; à la fin, 12 dégâts si tu es dans cette moitié arrière (derrière la ligne perpendiculaire à l’axe lui →
  // toi). / COMMENT LE CONTRE : avance d’un pas vers lui pour passer de son côté de la ligne, ou sors du rayon de 4,0 m.
  // / OÙ ON LE RENCONTRE : forcé en 1-05 LE DÉTROIT, 3-07 LE MARTEAU et 5-03 LE CHŒUR DE MARBRE ; Survie à partir de la vague 12.
  {
    type: 'ressac',
    name: 'LE RESSAC',
    role: 'Demi-cercle arrière : avance vers lui, ne recule pas',
    tag: 'LE RESSAC — DEMI-CERCLE DERRIÈRE TOI : AVANCE VERS LUI, NE RECULE PAS',
    behavior:
      'Ressac des salles procédurales (forcé en 1-05 LE DÉTROIT, 3-07 LE MARTEAU et 5-03 LE CHŒUR DE MARBRE) : il garde 8 à 13 m à vue (3,0 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,0 s un demi-cercle bleu 0x5ac8ff à liseré sombre de rayon fixe 4,0 m, centré sur le point verrouillé (ta position au début de l’armement) et ouvert du côté opposé à lui : la moitié du cercle qui est derrière toi, de l’autre côté de la ligne perpendiculaire à l’axe lui → toi. À la fin des 1,0 s, 12 dégâts non parables une seule fois si tu es dans cette moitié arrière (distance au point verrouillé ≤ 4,0 m, (toi − point verrouillé) · (point verrouillé − lui) ≤ 0, |Δy| < 2,6 m). Frappe 0,35 s, récupération 0,9 s, recharge 2,8 à 3,6 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Avance d’un pas vers lui : dès que tu passes de son côté de la ligne perpendiculaire à l’axe, tu es dans la moitié sûre, même à 12 m. Rester sur place ou reculer te laisse dans le demi-cercle ; un dash de plus de 4,0 m vers l’arrière ou sur le côté t’en sort aussi. Il ne bouge plus pendant son armement : c’est la fenêtre pour le tuer.',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-05',
    hp: 50, speed: 3.0, radius: 0.60, height: 2.0, headY: 1.72, headR: 0.32,
    color: 0x5ac8ff, corpseColor: 0x1c3c50, heal: 21, points: 540, ranged: 0,
    newcomer: true, wave: 'v1.78',
  },
  // CE QU’ELLE FAIT : elle télégraphie 1,2 s un cercle violet centré sur ton point verrouillé, qui se referme de 6,0 m à
  // 2,0 m ; à la fin, 12 dégâts si tu es Hors du cercle final (distance à ton point de départ > 2,0 m). / COMMENT LE
  // CONTRE : reste près de ton point de départ, dans les 2,0 m. / OÙ ON LA RENCONTRE : forcée en 2-02 SALLE DES COMPTES,
  // 4-09 LA DERNIÈRE PORTE et 6-05 L’HORLOGE MÈRE ; Survie à partir de la vague 12.
  {
    type: 'etreinte',
    name: 'L’ÉTREINTE',
    role: 'Cercle qui se referme : reste près de ton point de départ',
    tag: 'L’ÉTREINTE — LE CERCLE SE REFERME : RESTE PRÈS DE TON POINT DE DÉPART',
    behavior:
      'Étreinte des salles procédurales (forcée en 2-02 SALLE DES COMPTES, 4-09 LA DERNIÈRE PORTE et 6-05 L’HORLOGE MÈRE) : elle garde 8 à 13 m à vue (2,8 m/s). Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 1,2 s un cercle violet 0xd86aff à liseré sombre centré sur ta position au début de l’armement, dont le rayon se referme de 6,0 m à 2,0 m pendant l’armement. À la fin des 1,2 s, 12 dégâts non parables une seule fois si tu es HORS du cercle final (distance à ton point de départ > 2,0 m, |Δy| < 2,6 m) : tout le reste de la salle est frappé. Rester dans les 2,0 m de ton point de départ annule le coup. Frappe 0,35 s, récupération 0,9 s, recharge 2,8 à 3,6 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Reste près de ton point de départ : le cercle se referme de 6,0 m à 2,0 m autour de l’endroit où tu te tenais au début de l’armement, et seuls les 2,0 m du centre sont sûrs. Courir vers le bord ou fuir au loin te met dehors. Elle ne bouge plus pendant son armement : c’est la fenêtre pour la tuer.',
    survivalWave: 12,
    fromChapter: 1,
    since: '2-02',
    hp: 56, speed: 2.8, radius: 0.64, height: 2.1, headY: 1.80, headR: 0.34,
    color: 0xd86aff, corpseColor: 0x3a1c4a, heal: 22, points: 560, ranged: 0,
    newcomer: true, wave: 'v1.78',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.79)
  // CE QU’IL FAIT : il télégraphie 0,95 s un cercle carmin 0xe84a6a de 2,8 m centré sur ta position ; à la fin, s’il t’atteint,
  // 10 dégâts ET il se soigne de 12 PV (sans dépasser ses PV max) : son attaque lui rend de la vie. / COMMENT LE CONTRE : sors
  // du cercle pendant les 0,95 s : sans cible dedans, il ne se soigne pas. / OÙ ON LE RENCONTRE : forcé en 1-08 LE VENTRE,
  // 3-07 LE MARTEAU et 6-04 LE CONVOYEUR CÉLESTE ; Survie à partir de la vague 12.
  {
    type: 'siphon',
    name: 'LE SIPHON',
    role: 'Vampire : son cercle te vole des PV et le soigne',
    tag: 'LE SIPHON — SON CERCLE VOLE TES PV ET LE SOIGNE : SORS-EN PENDANT 0,95 s',
    behavior:
      'Siphon des salles procédurales (forcé en 1-08 LE VENTRE, 3-07 LE MARTEAU et 6-04 LE CONVOYEUR CÉLESTE) : il garde 8 à 13 m à vue (3,2 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 0,95 s un cercle carmin 0xe84a6a à liseré sombre de rayon fixe 2,8 m centré sur le point verrouillé (ta position au début de l’armement), doublé d’un anneau carmin de 1,1 m à ses propres pieds. À la fin des 0,95 s, si tu es dans le cercle (distance au centre ≤ 2,8 m, |Δy| < 2,6 m), tu prends 10 dégâts non parables et LE SIPHON se soigne de 12 PV, sans dépasser ses PV max (anneau carmin à ses pieds). Hors du cercle, clic sans dégât et sans soin. En coop, le coéquipier pris dans le cercle prend 10 dégâts et le siphon se soigne aussi. Frappe 0,35 s, récupération 0,85 s, recharge 2,8 à 3,6 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Sors du cercle de 2,8 m pendant les 0,95 s : le cercle est verrouillé sur ta position d’alors et ne bouge plus. Chaque coup qu’il place le soigne de 12 PV : ne le laisse pas te toucher, ou tue-le vite (44 PV). Il ne bouge pas pendant son armement : c’est la fenêtre pour le tuer.',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-08',
    hp: 44, speed: 3.2, radius: 0.60, height: 2.05, headY: 1.74, headR: 0.32,
    color: 0xe84a6a, corpseColor: 0x4a1626, heal: 22, points: 540, ranged: 0,
    newcomer: true, wave: 'v1.79',
  },
  // CE QU’IL FAIT : il télégraphie 0,95 s un cercle orange 0xffb24a de 3,4 m à ses propres pieds ; à la fin, sa couronne
  // s’allume 2,4 s et il marche vers toi à 4,6 m/s avec le cercle létal : la première fois qu’il te touche (distance ≤ 3,4 m),
  // 12 dégâts et la couronne s’éteint ; sinon elle s’éteint au bout des 2,4 s. / COMMENT LE CONTRE : ne reste pas à moins
  // de 3,4 m à la fin de l’armement, puis cours ou dash : il avance à 4,6 m/s, moins vite que toi. / OÙ ON LE RENCONTRE :
  // forcé en 2-10 LE BUTIN, 4-02 LES FOSSES et 7-08 LA FORGE DES PORTES ; Survie à partir de la vague 12.
  {
    type: 'tison',
    name: 'LE TISON',
    role: 'Braise qui marche : sa couronne de feu te poursuit',
    tag: 'LE TISON — SA COURONNE DE FEU S’ALLUME À SES PIEDS PUIS LE SUIT 2,4 s : FUIS HORS DES 3,4 m',
    behavior:
      'Tison des salles procédurales (forcé en 2-10 LE BUTIN, 4-02 LES FOSSES et 7-08 LA FORGE DES PORTES) : il garde 8 à 13 m à vue (3,1 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 0,95 s un cercle orange 0xffb24a à liseré sombre centré sur lui, dont le rayon s’ouvre de 2,2 à 3,4 m. À la fin des 0,95 s, la couronne s’allume : le cercle de 3,4 m reste létal 2,4 s et le tison marche vers toi à 4,6 m/s en la portant. La première fois qu’il te touche (distance ≤ 3,4 m, |Δy| < 2,6 m), tu prends 12 dégâts non parables et la couronne s’éteint aussitôt ; s’il ne te touche pas, elle s’éteint au bout des 2,4 s. Un seul coup par allumage. En coop, le coéquipier touché prend 12 dégâts et la couronne s’éteint de même (calculé par l’hôte). Récupération 0,9 s, recharge 2,8 à 3,6 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'À la fin des 0,95 s, sois à plus de 3,4 m de lui : la couronne s’allume sous ses pieds, pas sous les tiens. Ensuite il marche vers toi à 4,6 m/s avec le cercle : cours ou dash pour rester hors des 3,4 m pendant 2,4 s, ou laisse-le te toucher une fois (12 dégâts) : la couronne s’éteint aussitôt. Il ne bouge pas pendant l’armement : c’est la fenêtre pour le tuer.',
    survivalWave: 12,
    fromChapter: 1,
    since: '2-10',
    hp: 52, speed: 3.1, radius: 0.64, height: 2.1, headY: 1.74, headR: 0.34,
    color: 0xffb24a, corpseColor: 0x5a2a10, heal: 22, points: 550, ranged: 0,
    newcomer: true, wave: 'v1.79',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.80)
  // CE QU'IL FAIT : il télégraphie 1,1 s un cercle indigo 0x8a7aff de 2,6 m centré sur ta position, mais le cercle GLISSE vers
  // toi à 2,6 m/s pendant tout l'armement (il te suit) ; à la fin, 11 dégâts si tu es dans le cercle. / COMMENT LE CONTRE :
  // ne reste pas immobile : le cercle va moins vite que toi, cours ou dash pour le semer. / OÙ ON LE RENCONTRE : forcé en
  // 2-03 COFFRE-FORT 02, 4-03 LE LAC NOIR et 6-08 LA DYNAMO ; Survie à partir de la vague 12.
  {
    type: 'filet',
    name: 'LE FILET',
    role: 'Cercle traqueur : il glisse vers toi pendant l’armement',
    tag: 'LE FILET — SON CERCLE TE SUIT PENDANT 1,1 s : NE RESTE PAS IMMOBILE',
    behavior:
      'Filet des salles procédurales (forcé en 2-03 COFFRE-FORT 02, 4-03 LE LAC NOIR et 6-08 LA DYNAMO) : il garde 8 à 13 m à vue (3,0 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,1 s un cercle indigo 0x8a7aff à liseré sombre de rayon fixe 2,6 m, posé sur ta position au début de l’armement. Le cercle n’est pas figé : il glisse vers toi à 2,6 m/s pendant tout l’armement, en ligne droite, et s’arrête à 1,1 s. À la fin de l’armement, 11 dégâts non parables une seule fois si tu es dans le cercle (distance au centre mobile ≤ 2,6 m, |Δy| < 2,6 m). Frappe 0,35 s, récupération 0,85 s, recharge 2,8 à 3,6 s. En coop, le coéquipier pris dans le cercle prend 11 dégâts (calculé par l’hôte). Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Bouge : le cercle te suit à 2,6 m/s, bien moins vite que ta course. Un pas de côté, un dash de plus de 2,6 m ou une course de 1,1 s te laisse devant un centre qui n’a pas suivi. Rester immobile ou reculer trop lentement te garde dedans. Il ne bouge pas pendant son armement : c’est la fenêtre pour le tuer.',
    survivalWave: 12,
    fromChapter: 1,
    since: '2-03',
    hp: 48, speed: 3.0, radius: 0.60, height: 2.0, headY: 1.72, headR: 0.32,
    color: 0x8a7aff, corpseColor: 0x2a2450, heal: 21, points: 545, ranged: 0,
    newcomer: true, wave: 'v1.80',
  },
  // CE QU'IL FAIT : il télégraphie 1,0 s un petit cercle fuchsia 0xff6ad8 de 0,9 m à ses pieds ; puis il lâche un anneau qui
  // s'agrandit de 0,9 à 5,6 m en 0,9 s (5,2 m/s) : tu es blessé AU PASSAGE de l'anneau (12 dégâts, une fois par lâcher).
  // / COMMENT LE CONTRE : après le passage de l'anneau à ta distance, dash vers lui ou reste au-delà de 5,6 m ; saute par-dessus
  // ne suffit pas (|Δy| < 2,6 m). / OÙ ON LE RENCONTRE : forcé en 3-02 LES BRAISES, 5-02 LES COLONNES et 7-07 LE LABYRINTHE D'ÉTAIN.
  {
    type: 'van',
    name: 'LE VAN',
    role: 'Anneau balayeur : l’onde t’atteint au passage, pas à la fin',
    tag: 'LE VAN — SON ANNEAU S’AGRANDIT ET BLESSE AU PASSAGE : PASSE DERRIÈRE OU RESTE AU-DELÀ',
    behavior:
      'Van des salles procédurales (forcé en 3-02 LES BRAISES, 5-02 LES COLONNES et 7-07 LE LABYRINTHE D’ÉTAIN) : il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,0 s un petit cercle fuchsia 0xff6ad8 à liseré sombre de 0,9 m centré sur lui. À la fin des 1,0 s, il lâche un anneau qui part de 0,9 m et s’agrandit jusqu’à 5,6 m en 0,9 s (environ 5,2 m/s). Tu es blessé AU MOMENT où l’anneau passe sur toi, pas à la fin : 12 dégâts non parables une seule fois par lâcher si ta distance à lui est à 0,55 m près du rayon courant (|distance − rayon| ≤ 0,55 m, |Δy| < 2,6 m). Une fois l’anneau passé devant toi, tu es hors de danger pour ce lâcher ; au bout des 5,6 m, tout ce qui est plus loin est sûr. En coop, le coéquipier est touché de même (calculé par l’hôte). Récupération 0,9 s, recharge 2,8 à 3,6 s. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'L’anneau balaie la salle du centre vers l’extérieur : après son passage à ta distance, dashed ou cours vers lui pour passer derrière le front, ou tiens-toi au-delà de 5,6 m. Reculer en même temps que l’anneau le laisse collé à toi. Il ne bouge pas pendant son armement ni pendant le lâcher : c’est la fenêtre pour le tuer.',
    survivalWave: 12,
    fromChapter: 2,
    since: '3-02',
    hp: 54, speed: 2.9, radius: 0.66, height: 2.12, headY: 1.78, headR: 0.34,
    color: 0xff6ad8, corpseColor: 0x4a1648, heal: 22, points: 555, ranged: 0,
    newcomer: true, wave: 'v1.80',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.81)
  // CE QU'IL FAIT : il ne frappe pas. Toutes les 4 à 5 s, il s’arrête et télégraphie 0,85 s un anneau vert 0x6ae05a qui
  // s’ouvre jusqu’à 8,0 m autour de lui, puis sa sève rend 10 PV à CHAQUE autre ennemi vivant dans les 8,0 m (sans dépasser
  // ses PV max) ; lui-même n’est jamais soigné. / COMMENT LE CONTRE : tue-la d’abord, ou vide la salle de ses alliés avant
  // qu’elle ne pulse : une sève rendue à un ennemi blessé s’annule si tu le tues. Elle fuit quand tu approches (moins de 7 m).
  // / OÙ ON LA RENCONTRE : forcée en 1-05 LE DÉTROIT, 2-02 SALLE DES COMPTES et 5-06 LA COURONNE ; Survie à partir de la vague 12.
  {
    type: 'seve',
    name: 'LA SÈVE',
    role: 'Soigneuse : sa sève rend des PV aux autres ennemis',
    tag: 'LA SÈVE — SA SÈVE SOIGNE LES AUTRES ENNEMIS : TUE-LA D’ABORD',
    behavior:
      'Sève des salles procédurales (forcée en 1-05 LE DÉTROIT, 2-02 SALLE DES COMPTES et 5-06 LA COURONNE) : elle ne frappe pas. Elle garde 7 à 12 m à vue (3,3 m/s), fuit si tu approches à moins de 7 m et orbite entre les deux. Dès qu’un autre ennemi vivant dans les 8,0 m a perdu des PV, elle s’arrête et télégraphie 0,85 s un anneau vert 0x6ae05a qui s’ouvre jusqu’à 8,0 m autour d’elle (rayon 1,0 → 8,0 m). À la fin des 0,85 s, sa sève pulse : chaque autre ennemi vivant dans les 8,0 m (|Δy| < 2,5 m, gardiens, boss, sentinelles et cible exclus) récupère 10 PV, sans dépasser ses PV max ; elle-même n’est jamais soignée. Un anneau vert et des étincelles vertes marquent chaque allié soigné. Récupération 0,35 s, recharge 4,0 à 5,0 s. En coop, les PV des ennemis sont ceux de l’hôte (le soin est calculé par l’hôte). Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Tue-la d’abord : c’est elle qui rend 10 PV à chaque allié dans les 8,0 m. Pendant son armement de 0,85 s, elle ne bouge pas : c’est la fenêtre. Elle fuit dès que tu approches à moins de 7 m et n’a aucune attaque : un dash ou une course la rattrape vite (46 PV).',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-05',
    hp: 46, speed: 3.3, radius: 0.62, height: 2.02, headY: 1.72, headR: 0.32,
    color: 0x6ae05a, corpseColor: 0x285a20, heal: 21, points: 540, ranged: 0,
    newcomer: true, wave: 'v1.81',
  },
  // CE QU'IL FAIT : il enraye tes armes sans te blesser : il télégraphie 0,95 s un cercle lilas 0xc0a0e0 de 2,8 m sur ta
  // position ; à la fin, si tu es dedans, tes armes à feu (et le LANCE-CUIVRE) ne tirent plus pendant 3,0 s ; le poing reste.
  // / COMMENT LE CONTRE : sors du cercle de 2,8 m pendant les 0,95 s ; enrayé, ton poing (F) et tes déplacements restent intacts.
  // / OÙ ON LE RENCONTRE : forcée en 2-04 LE GRAND LIVRE, 3-03 LE CREUSET et 5-07 LE TRÔNE VIDE ; Survie à partir de la vague 12.
  {
    type: 'etoupe',
    name: 'L’ÉTOUPE',
    role: 'Bouche-fusil : enraye tes armes 3 s sans te blesser',
    tag: 'L’ÉTOUPE — SON CERCLE ENRAYE TES ARMES 3 s SANS TE BLESSER : SORS-EN',
    behavior:
      'Étoupe des procédurales (forcée en 2-04 LE GRAND LIVRE, 3-03 LE CREUSET et 5-07 LE TRÔNE VIDE) : elle ne blesse pas. Elle garde 8 à 13 m à vue (3,1 m/s). Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 0,95 s un cercle lilas 0xc0a0e0 à liseré sombre de rayon fixe 2,8 m posé sur ta position au début de l’armement. À la fin des 0,95 s, si tu es dans le cercle (distance au centre ≤ 2,8 m, |Δy| < 2,6 m), tu ne prends aucun dégât mais tes armes à feu et le LANCE-CUIVRE sont enrayés 3,0 s : impossible de tirer, ni en visée ni en alternatif ; le poing, le fouet et tous les déplacements restent intacts. Un message « ARME ENRAYÉE — 3,0 s · LE POING RESTE » s’affiche. Hors du cercle : clic sans effet. Frappe 0,35 s, récupération 0,85 s, recharge 2,8 à 3,6 s. En coop, le coéquipier pris dans le cercle est enrayé de même (calculé par l’hôte). Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Sors du cercle de 2,8 m pendant les 0,95 s : le cercle est verrouillé sur ta position d’alors et ne bouge plus. Si tu es enrayé, tu ne perds rien : recule, garde tes distances, frappe au poing (F) ou attends les 3,0 s. Elle ne bouge pas pendant son armement : c’est la fenêtre pour la tuer (50 PV).',
    survivalWave: 12,
    fromChapter: 1,
    since: '2-04',
    hp: 50, speed: 3.1, radius: 0.60, height: 2.05, headY: 1.78, headR: 0.32,
    color: 0xc0a0e0, corpseColor: 0x4a3c5a, heal: 22, points: 550, ranged: 0,
    newcomer: true, wave: 'v1.81',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.82)
  // CE QU'IL FAIT : elle ne frappe que les pieds au sol. Elle télégraphie 0,9 s un cercle paille 0xd8c05a de rayon fixe 3,0 m
  // posé sur ta position ; à la fin, 13 dégâts si tu es dans le cercle ET que tes pieds touchent encore le sol. En l'air, rien.
  // / COMMENT LE CONTRE : saute juste avant la fin des 0,9 s (ou sors du cercle de 3,0 m) ; un saut suffit, le double saut laisse plus de marge.
  // / OÙ ON LA RENCONTRE : forcée en 1-07 LES FOURCHES, 3-07 LE MARTEAU et 5-03 LE CHŒUR DE MARBRE ; Survie à partir de la vague 12.
  {
    type: 'secousse',
    name: 'LA SECOUSSE',
    role: 'Onde tellurique : son cercle ne blesse que les pieds au sol',
    tag: 'LA SECOUSSE — SON CERCLE NE BLESSE QUE LES PIEDS AU SOL : SAUTEZ PENDANT LES 0,9 s',
    behavior:
      'Secousse des salles procédurales (forcée en 1-07 LES FOURCHES, 3-07 LE MARTEAU et 5-03 LE CHŒUR DE MARBRE) : elle garde 8 à 13 m à vue (3,2 m/s). Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 0,9 s (SECOUSSE_WINDUP) un cercle paille 0xd8c05a à liseré sombre de rayon FIXE 3,0 m (SECOUSSE_R) centré sur le point verrouillé (ta position au début de l’armement). À la fin des 0,9 s, si tu es dans le cercle (distance au centre ≤ 3,0 m, |Δy| < 2,6 m) ET que tes pieds sont à moins de 0,6 m au-dessus du sol (SECOUSSE_AIR), tu prends 13 dégâts non parables (SECOUSSE_DMG). Si tu es en l’air au moment de la frappe (saut ou double saut), tu ne prends rien. Frappe 0,35 s (SECOUSSE_STRIKE), récupération 0,85 s (SECOUSSE_RECOVER), recharge 2,8 à 3,6 s. En coop, le coéquipier est touché de même, sauf s’il est en l’air au moment de la frappe (calculé par l’hôte). Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Saute pendant les 0,9 s et sois en l’air à la fin de l’armement : le cercle ne blesse que les pieds au sol. Tu peux aussi sortir du cercle de 3,0 m à pied ou d’un dash. Elle ne bouge pas pendant son armement : c’est la fenêtre pour la tuer (48 PV).',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-07',
    hp: 48, speed: 3.2, radius: 0.64, height: 2.04, headY: 1.74, headR: 0.32,
    color: 0xd8c05a, corpseColor: 0x4a4020, heal: 21, points: 545, ranged: 0,
    newcomer: true, wave: 'v1.82',
  },
  // CE QU'IL FAIT : il compte tes tirs. Il télégraphie 0,95 s un cercle bleu glacier 0x8ad0e0 de rayon fixe 2,9 m posé sur ta position ;
  // chaque tir d'arme à feu ou du LANCE-CUIVRE déclenché DANS le cercle pendant l'armement est compté ; à la fin, 14 dégâts si tu es
  // encore dans le cercle ET qu'au moins un tir a été compté. Ne pas tirer (poing et fouet ne comptent pas) ou sortir : aucun dégât.
  // / COMMENT LE CONTRE : ne tire pas pendant les 0,95 s (le poing et le fouet restent muets pour lui), ou sors du cercle de 2,9 m.
  // / OÙ ON LE RENCONTRE : forcé en 3-03 LE CREUSET, 4-09 LA DERNIÈRE PORTE et 7-02 LES PASSAGES ; Survie à partir de la vague 12.
  {
    type: 'muet',
    name: 'LE MUET',
    role: 'Garde-feu : son cercle te frappe si tu tires pendant l’armement',
    tag: 'LE MUET — SON CERCLE TE FRAPPE SI TU TIRES DEDANS PENDANT LES 0,95 s : NE TIRE PAS OU SORS-EN',
    behavior:
      'Muet des salles procédurales (forcé en 3-03 LE CREUSET, 4-09 LA DERNIÈRE PORTE et 7-02 LES PASSAGES) : il garde 8 à 13 m à vue (3,0 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 0,95 s (MUET_WINDUP) un cercle bleu glacier 0x8ad0e0 à liseré sombre de rayon FIXE 2,9 m (MUET_R) centré sur le point verrouillé (ta position au début de l’armement). Pendant ces 0,95 s, chaque tir d’arme à feu ou du LANCE-CUIVRE que tu déclenches EN ÉTANT DANS LE CERCLE (distance au centre ≤ 2,9 m, |Δy| < 2,6 m) est compté ; le poing, le fouet et tous les déplacements ne comptent pas. À la fin des 0,95 s, si tu es encore dans le cercle ET qu’au moins un tir a été compté, tu prends 14 dégâts non parables (MUET_DMG) ; sinon, aucun dégât : un tir parti avant l’armement ou hors du cercle ne compte pas, et sortir du cercle avant la fin annule tout. Frappe 0,35 s (MUET_STRIKE), récupération 0,85 s (MUET_RECOVER), recharge 2,8 à 3,6 s. En coop, le coéquipier pris dans le cercle est frappé selon la même règle : son compteur de tirs est transmis à l’hôte avec sa position, et l’hôte compte ses tirs dans le cercle. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Ne tire pas pendant les 0,95 s tant que tu es dans le cercle : sans tir compté, la frappe ne fait rien. Tu peux aussi sortir du cercle de 2,9 m : il est verrouillé sur ta position d’alors. Le poing et le fouet ne l’arment pas. Il ne bouge pas pendant son armement : c’est la fenêtre pour le tuer (52 PV).',
    survivalWave: 12,
    fromChapter: 2,
    since: '3-03',
    hp: 52, speed: 3.0, radius: 0.62, height: 2.06, headY: 1.76, headR: 0.32,
    color: 0x8ad0e0, corpseColor: 0x2a4450, heal: 22, points: 555, ranged: 0,
    newcomer: true, wave: 'v1.82',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.83)
  // CE QU'IL FAIT : elle verrouille un cercle vert lime 0xd8ff5a de rayon fixe 3,0 m sur ta position et télégraphie 1,0 s ;
  // à la fin, 13 dégâts si tu es dans le cercle ET que tu t'es rapproché d'elle d'au moins 0,5 m depuis le début de l'armement.
  // Rester sur place, reculer ou s'écarter latéralement : aucun dégât.
  // / COMMENT LE CONTRE : ne t'approche pas pendant les 1,0 s (recule, reste sur place ou contourne) ; sortir du cercle suffit aussi.
  // / OÙ ON LA RENCONTRE : forcée en 5-06 LA COURONNE, 6-05 LE CARILLON et 7-09 LE GRAND PASSAGE ; Survie à partir de la vague 12.
  {
    type: 'lice',
    name: 'LA LICE',
    role: 'Cercle d’arène : elle ne frappe que si tu avances vers elle pendant l’armement',
    tag: 'LA LICE — SON CERCLE TE FRAPPE SI TU T’APPROCHES D’ELLE PENDANT LES 1,0 s : RECULE OU RESTE SUR PLACE',
    behavior:
      'Lice des salles procédurales (forcée en 5-06 LA COURONNE, 6-05 LE CARILLON et 7-09 LE GRAND PASSAGE) : elle garde 8 à 13 m à vue (3,1 m/s). Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 1,0 s (LICE_WINDUP) un cercle vert lime 0xd8ff5a à liseré sombre de rayon FIXE 3,0 m (LICE_R) centré sur ta position au début de l’armement (lockX / lockZ). Au début de l’armement, elle note ta distance à elle (gDist0) ; à la fin des 1,0 s, si tu es encore dans le cercle (distance au centre ≤ 3,0 m, |Δy| < 2,6 m) ET que tu t’es rapproché d’elle d’au moins 0,5 m (ta distance à elle ≤ distance notée − 0,5 m, LICE_APPROACH), tu prends 13 dégâts non parables (LICE_DMG). Rester sur place, reculer ou s’écarter latéralement ne rapproche pas : aucun dégât. Frappe 0,35 s (LICE_STRIKE), récupération 0,85 s (LICE_RECOVER), recharge 2,8 à 3,6 s. En coop, le coéquipier est frappé selon la même règle, avec sa propre distance notée au début de l’armement (gMateDist0, calculée par l’hôte). Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Ne t’approche pas d’elle pendant les 1,0 s : reste sur place, recule ou contourne, et la frappe ne fait rien même si tu es dans le cercle. Tu peux aussi sortir du cercle de 3,0 m : il est verrouillé sur ta position d’alors. Elle ne bouge pas pendant son armement : c’est la fenêtre pour la tuer (50 PV).',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-06',
    hp: 50, speed: 3.1, radius: 0.64, height: 2.06, headY: 1.76, headR: 0.32,
    color: 0xd8ff5a, corpseColor: 0x3a4418, heal: 21, points: 550, ranged: 0,
    newcomer: true, wave: 'v1.83',
  },
  // CE QU'IL FAIT : il télégraphie 0,75 s puis lance un boulet de cuivre 0xf0a03a qui roule au ras du sol (0,35 m au-dessus du sol,
  // 9 m/s) droit devant lui ; 15 dégâts au contact. Un saut au-dessus du boulet le laisse passer sous toi.
  // / COMMENT LE CONTRE : saute juste avant qu'il n'arrive (ou décale-toi sur le côté, ou pare-le au fouet/épée).
  // / OÙ ON LE RENCONTRE : forcé en 5-10 L'ŒIL DE DIEU, 6-08 LA DYNAMO et 7-02 LES PASSAGES ; Survie à partir de la vague 12.
  {
    type: 'boulet',
    name: 'LE BOULET',
    role: 'Boulet roulant au ras du sol : sautez par-dessus',
    tag: 'LE BOULET — SON BOULET ROULE AU RAS DU SOL : SAUTEZ PAR-DESSUS OU DÉCALEZ-VOUS',
    behavior:
      'Boulet des salles procédurales (forcé en 5-10 L’ŒIL DE DIEU, 6-08 LA DYNAMO et 7-02 LES PASSAGES) : il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 0,75 s (BOULET_WINDUP), puis lance un boulet de cuivre 0xf0a03a (projectile « orb » à échelle 2,1, rayon de collision 0,59 m) qui roule AU RAS DU SOL à 0,35 m au-dessus du sol, à 9 m/s (BOULET_SPEED), dans la direction verrouillée au début de l’armement (il ne corrige plus sa trajectoire) ; le boulet suit le sol et se brise sur le premier mur ou obstacle. Au contact : 15 dégâts (BOULET_DMG), parables (le pare-feu le renvoie). Le boulet passe SOUS un joueur en l’air : la collision ne prend que de −0,3 m à +1,9 m autour des pieds de la cible, donc un saut de plus de 0,65 m le laisse passer. Frappe 0,35 s (BOULET_STRIKE), récupération 0,6 s (BOULET_RECOVER), recharge 2,4 à 3,2 s. En coop, le coéquipier est touché par le même projectile (calculé par l’hôte). Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Saute par-dessus le boulet au moment où il arrive (au-delà de 0,65 m du sol, il passe sous toi), ou décale-toi sur le côté : il roule droit dans la direction verrouillée et se brise sur un mur. Le fouet ou l’épée peuvent aussi le renvoyer. Il ne bouge pas pendant son armement : c’est la fenêtre pour le tuer (46 PV).',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-10',
    hp: 46, speed: 2.9, radius: 0.70, height: 2.00, headY: 1.70, headR: 0.34,
    color: 0xf0a03a, corpseColor: 0x4a3018, heal: 21, points: 550, ranged: 0,
    newcomer: true, wave: 'v1.83',
  },
  // CE QU'IL FAIT : il ne frappe jamais. Son aura bleu-roi 0x6a8aff de 9,0 m accélère la recharge des autres ennemis vivants dedans
  // (leur recharge s’écoule 1,6 fois plus vite) et les relie par un petit anneau.
  // / COMMENT LE CONTRE : tue-le d'abord : sans lui, les autres reprennent leur cadence normale. Il fuit à 3,3 m/s (42 PV).
  // / OÙ ON LE RENCONTRE : forcé en 5-02 LES COLONNES, 6-10 LE CŒUR DE LA MACHINE et 7-07 LE LABYRINTHE D'ÉTAIN ; Survie à partir de la vague 12.
  {
    type: 'meneur',
    name: 'LE MENEUR',
    role: 'Meneur d’aura : accélère la recharge des autres ennemis dans 9,0 m, ne frappe pas',
    tag: 'LE MENEUR — SON AURA ACCÉLÈRE LA RECHARGE DES AUTRES ENNEMIS DANS 9,0 m : TUEZ-LE D’ABORD',
    behavior:
      'Meneur des salles procédurales (forcé en 5-02 LES COLONNES, 6-10 LE CŒUR DE LA MACHINE et 7-07 LE LABYRINTHE D’ÉTAIN) : il ne frappe jamais et ne blesse pas. Il garde 8 à 12 m de toi (3,3 m/s) et orbite. Tant qu’il vit, chaque autre ennemi ordinaire vivant dans son aura de 9,0 m (MENEUR_AURA, |Δy| < 3,0 m ; hors gardien de salle, boss, cible et sentinelle, hors autres MENEURS) voit sa recharge d’attaque s’écouler plus vite : 0,6 s de recharge en moins par seconde (MENEUR_HASTE), soit 1,6 fois plus vite. Un anneau bleu-roi 0x6a8aff de 9,0 m marque l’aura autour de lui, et un petit anneau marque chaque ennemi accéléré (six au plus). Il n’a pas d’armement, pas de frappe, pas de récupération. En coop, l’aura est calculée par l’hôte pour tous les ennemis. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Tue-le en premier (42 PV, 3,3 m/s) : son aura disparaît avec lui et les autres ennemis reprennent leur cadence normale. Il ne riposte pas et ne télégraphie rien : il fuit et orbite.',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-02',
    hp: 42, speed: 3.3, radius: 0.60, height: 2.08, headY: 1.78, headR: 0.32,
    color: 0x6a8aff, corpseColor: 0x1c2a4a, heal: 20, points: 540, ranged: 0,
    newcomer: true, wave: 'v1.83',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.84)
  // CE QU'IL FAIT : il verrouille un cercle vert d'eau 0x8ce8d0 de rayon fixe 3,0 m sur ta position et télégraphie 1,0 s ;
  // à la fin, 13 dégâts si tu es dans le cercle ET que tu t'es DÉPLACÉ de plus de 1,2 m depuis le début de l'armement.
  // Rester planté sur place : aucun dégât.
  // / COMMENT LE CONTRE : reste immobile pendant les 1,0 s (ou sors du cercle) ; la moindre course d'un mètre déclenche le cercle.
  // / OÙ ON LE RENCONTRE : forcé en 3-02 LES BRAISES, 4-09 LA DERNIÈRE PORTE et 6-08 LA DYNAMO ; Survie à partir de la vague 12.
  {
    type: 'planton',
    name: 'LE PLANTON',
    role: 'Cercle de faction : ne frappe que si tu bouges pendant les 1,0 s — reste planté',
    tag: 'LE PLANTON — SON CERCLE TE FRAPPE SI TU BOUGES PENDANT LES 1,0 s : RESTE PLANTÉ',
    behavior:
      'Planton des salles procédurales (forcé en 3-02 LES BRAISES, 4-09 LA DERNIÈRE PORTE et 6-08 LA DYNAMO) : il garde 8 à 13 m à vue (3,0 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,0 s (PLANTON_WINDUP) un cercle vert d’eau 0x8ce8d0 à liseré sombre de rayon FIXE 3,0 m (PLANTON_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin des 1,0 s, si tu es encore dans le cercle (distance au centre ≤ 3,0 m, |Δy| < 2,6 m) ET que tu t’es DÉPLACÉ de plus de 1,2 m (PLANTON_MOVE) depuis ta position verrouillée, tu prends 13 dégâts non parables (PLANTON_DMG). Rester immobile sur place : aucun dégât, même dans le cercle. Frappe 0,35 s (PLANTON_STRIKE), récupération 0,9 s (PLANTON_RECOVER), recharge 2,8 à 3,6 s. En coop, le coéquipier est frappé selon la même règle, avec son propre point de départ mémorisé (gMateLockX / gMateLockZ). Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Reste planté sur place pendant les 1,0 s : bouger de plus de 1,2 m dans le cercle déclenche les 13 dégâts, rester immobile ne les déclenche pas. Tu peux aussi sortir du cercle de 3,0 m : il est verrouillé sur ta position d’alors. Il ne bouge pas pendant son armement : c’est la fenêtre pour le tuer (48 PV).',
    survivalWave: 12,
    fromChapter: 2,
    since: '3-02',
    hp: 48, speed: 3.0, radius: 0.66, height: 2.02, headY: 1.72, headR: 0.32,
    color: 0x8ce8d0, corpseColor: 0x24443c, heal: 21, points: 550, ranged: 0,
    newcomer: true, wave: 'v1.84',
  },
  // CE QU'IL FAIT : il verrouille un cercle rouge braise 0xff8a6a de rayon fixe 3,2 m sur ta position et télégraphie 1,05 s ;
  // à la fin, 15 dégâts si tu es dans le cercle ET que tu as moins de la moitié de tes PV. Au-dessus de la moitié : aucun dégât.
  // / COMMENT LE CONTRE : garde plus de la moitié de tes PV (soigne-toi) ou sors du cercle ; tue-le d'abord (44 PV, 3,2 m/s).
  // / OÙ ON LE RENCONTRE : forcé en 3-03 LE CREUSET, 4-02 LES FOSSES et 6-05 L'HORLOGE MÈRE ; Survie à partir de la vague 12.
  {
    type: 'charognard',
    name: 'LE CHAROGNARD',
    role: 'Cercle d’aubaine : ne frappe que si tu as moins de la moitié de tes PV — soigne-toi ou sors',
    tag: 'LE CHAROGNARD — SON CERCLE NE FRAPPE QUE SI TU AS MOINS DE LA MOITIÉ DE TES PV : SOIGNE-TOI OU SORS-EN',
    behavior:
      'Charognard des salles procédurales (forcé en 3-03 LE CREUSET, 4-02 LES FOSSES et 6-05 L’HORLOGE MÈRE) : il garde 8 à 13 m à vue (3,2 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,05 s (CHAROGNARD_WINDUP) un cercle rouge braise 0xff8a6a à liseré sombre de rayon FIXE 3,2 m (CHAROGNARD_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin des 1,05 s, si tu es encore dans le cercle (distance au centre ≤ 3,2 m, |Δy| < 2,6 m) ET que tu as moins de la moitié de tes PV (health < 0,5 × maxHealth, CHAROGNARD_FRAC), tu prends 15 dégâts non parables (CHAROGNARD_DMG). Au-dessus de la moitié de tes PV : aucun dégât, même dans le cercle. Frappe 0,35 s (CHAROGNARD_STRIKE), récupération 0,9 s (CHAROGNARD_RECOVER), recharge 2,8 à 3,6 s. En coop, la condition est lue sur les PV du joueur de l’hôte ; le coéquipier dans le cercle est frappé quand elle est remplie. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Reste au-dessus de la moitié de tes PV (soigne-toi avant la fin de l’armement) ou sors du cercle de 3,2 m : le cercle ne frappe que si tu es blessé à moins de la moitié ET dedans. Il ne bouge pas pendant son armement : c’est la fenêtre pour le tuer (44 PV).',
    survivalWave: 12,
    fromChapter: 2,
    since: '3-03',
    hp: 44, speed: 3.2, radius: 0.62, height: 2.00, headY: 1.72, headR: 0.32,
    color: 0xff8a6a, corpseColor: 0x4a2620, heal: 20, points: 545, ranged: 0,
    newcomer: true, wave: 'v1.84',
  },
  // CE QU'IL FAIT : il verrouille un cercle violet 0xd07aff de rayon fixe 3,2 m et télégraphie DEUX TEMPS au même point :
  // 0,9 s de feinte sans aucun dégât, puis 0,55 s de second temps qui frappe 15 dégâts à la fin si tu es dans le cercle.
  // / COMMENT LE CONTRE : ne rentre pas dans le cercle avant la fin du second temps ; tue-la pendant la feinte (45 PV).
  // / OÙ ON LA RENCONTRE : forcée en 2-03 COFFRE-FORT 02, 5-03 LE CHŒUR DE MARBRE et 7-09 LE GRAND PASSAGE ; Survie vague 12.
  {
    type: 'feinte',
    name: 'LA FEINTE',
    role: 'Double détente : le premier cercle est une feinte, le second frappe 0,55 s plus tard au même point',
    tag: 'LA FEINTE — SON CERCLE EST D’ABORD UNE FEINTE SANS DÉGÂT, PUIS IL FRAPPE 0,55 s PLUS TARD AU MÊME POINT',
    behavior:
      'Feinte des salles procédurales (forcée en 2-03 COFFRE-FORT 02, 5-03 LE CHŒUR DE MARBRE et 7-09 LE GRAND PASSAGE) : elle garde 8 à 13 m à vue (3,1 m/s). Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie DEUX TEMPS au même point verrouillé (lockX / lockZ), un cercle violet 0xd07aff à liseré sombre de rayon FIXE 3,2 m (FEINTE_R) : d’abord 0,9 s de FEINTE (FEINTE_TIME) où le cercle est dessiné mais où RIEN ne frappe à la fin ; puis, sans temps mort, 0,55 s de SECOND TEMPS (FEINTE_BEAT) où le même cercle reste au sol et frappe cette fois à la fin : 15 dégâts non parables (FEINTE_DMG) si tu es dans le cercle (distance au centre ≤ 3,2 m, |Δy| < 2,6 m). La feinte ne blesse jamais, même si tu restes dedans ; seul le second temps blesse. Récupération 0,8 s (FEINTE_RECOVER), recharge 2,6 à 3,4 s. En coop, le coéquipier est frappé de même au second temps. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Le premier cercle est une feinte : ne t’y fie pas. Sors du cercle pendant les 0,55 s du second temps, ou reste en dehors jusqu’à la fin : c’est le second temps qui frappe, au même endroit que la feinte. Elle ne bouge pas pendant ses deux temps : c’est la fenêtre pour la tuer (45 PV).',
    survivalWave: 12,
    fromChapter: 1,
    since: '2-03',
    hp: 45, speed: 3.1, radius: 0.62, height: 2.06, headY: 1.78, headR: 0.32,
    color: 0xd07aff, corpseColor: 0x3a2452, heal: 20, points: 560, ranged: 0,
    newcomer: true, wave: 'v1.84',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.85)
  // CE QU'IL FAIT : il verrouille un cercle rose 0xff4a7a de rayon fixe 3,0 m sur ta position et télégraphie 1,0 s ;
  // à la fin, 13 dégâts si tu es dans le cercle ET que tu l'as BLESSÉE pendant l'armement. Ne pas la toucher : aucun dégât.
  // / COMMENT LE CONTRE : ne la frappe pas pendant les 1,0 s de l'armement (ou sors du cercle) ; un seul coup reçu arme le cercle.
  // / OÙ ON LA RENCONTRE : forcée en 5-03 LE CHŒUR DE MARBRE, 6-10 LE CŒUR DE LA MACHINE et 7-02 LES PASSAGES ; Survie à partir de la vague 12.
  {
    type: 'rancune',
    name: 'LA RANCUNE',
    role: 'Cercle de revanche : ne frappe que si tu l’as blessée pendant les 1,0 s — retiens tes tirs',
    tag: 'LA RANCUNE — SON CERCLE NE FRAPPE QUE SI TU L’AS BLESSÉE PENDANT LES 1,0 s : NE LA TOUCHE PAS',
    behavior:
      'Rancune des salles procédurales (forcée en 5-03 LE CHŒUR DE MARBRE, 6-10 LE CŒUR DE LA MACHINE et 7-02 LES PASSAGES) : elle garde 8 à 13 m à vue (3,1 m/s). Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 1,0 s (RANCUNE_WINDUP) un cercle rose 0xff4a7a à liseré sombre de rayon FIXE 3,0 m (RANCUNE_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin des 1,0 s, si tu es encore dans le cercle (distance au centre ≤ 3,0 m, |Δy| < 2,6 m) ET que tu l’as blessée pendant l’armement (au moins un coup reçu, tous types confondus), tu prends 13 dégâts non parables (RANCUNE_DMG). Si tu ne l’as pas touchée : aucun dégât, même dans le cercle. Frappe 0,35 s (RANCUNE_STRIKE), récupération 0,9 s (RANCUNE_RECOVER), recharge 2,8 à 3,6 s. En coop, un coup du coéquipier arme aussi le cercle ; le coéquipier dans le cercle est frappé quand la condition est remplie. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Ne la frappe pas pendant l’armement : un seul coup reçu, au corps à corps ou à distance, arme le cercle et les 13 dégâts partent si tu restes dedans. Tu peux aussi sortir du cercle de 3,0 m. Elle ne bouge pas pendant son armement : c’est la fenêtre pour tourner autour sans tirer, puis la tuer après la frappe (47 PV).',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-04',
    hp: 47, speed: 3.1, radius: 0.64, height: 2.04, headY: 1.76, headR: 0.32,
    color: 0xff4a7a, corpseColor: 0x4a1828, heal: 21, points: 555, ranged: 0,
    newcomer: true, wave: 'v1.85',
  },
  // CE QU'IL FAIT : il verrouille un cercle or pâle 0xffe066 de rayon fixe 3,2 m sur ta position et télégraphie 1,05 s ;
  // à la fin, 15 dégâts si tu es dans le cercle ET que tu as REGAGNÉ des PV depuis le début de l'armement (soin, sang, élimination).
  // / COMMENT LE CONTRE : ne te soigne pas pendant les 1,05 s (ou sors du cercle) ; tue-la d'abord (46 PV, 3,0 m/s).
  // / OÙ ON LA RENCONTRE : forcée en 5-02 LES COLONNES, 6-04 LE CONVOYEUR CÉLESTE et 7-07 LE LABYRINTHE D'ÉTAIN ; Survie vague 12.
  {
    type: 'dime',
    name: 'LA DÎME',
    role: 'Cercle de dîme : ne frappe que si tu as regagné des PV pendant les 1,05 s — ne te soigne pas',
    tag: 'LA DÎME — SON CERCLE NE FRAPPE QUE SI TU AS REGAGNÉ DES PV PENDANT LES 1,05 s : NE TE SOIGNE PAS',
    behavior:
      'Dîme des salles procédurales (forcée en 5-02 LES COLONNES, 6-04 LE CONVOYEUR CÉLESTE et 7-07 LE LABYRINTHE D’ÉTAIN) : elle garde 8 à 13 m à vue (3,0 m/s). Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 1,05 s (DIME_WINDUP) un cercle or pâle 0xffe066 à liseré sombre de rayon FIXE 3,2 m (DIME_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin des 1,05 s, si tu es encore dans le cercle (distance au centre ≤ 3,2 m, |Δy| < 2,6 m) ET que tes PV ont augmenté depuis le début de l’armement (soin, sang, élimination, checkpoint : toute hausse des PV), tu prends 15 dégâts non parables (DIME_DMG). Sans hausse de PV : aucun dégât, même dans le cercle. Frappe 0,35 s (DIME_STRIKE), récupération 0,9 s (DIME_RECOVER), recharge 2,8 à 3,6 s. En coop, la condition est lue sur les PV du joueur de l’hôte ; le coéquipier dans le cercle est frappé quand elle est remplie. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Ne regagne pas de PV pendant les 1,05 s : un soin, une gorgée de sang ou une élimination qui te rend des PV arme le cercle et les 15 dégâts partent si tu restes dedans. Tu peux aussi sortir du cercle de 3,2 m. Elle ne bouge pas pendant son armement : c’est la fenêtre pour la tuer (46 PV).',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-02',
    hp: 46, speed: 3.0, radius: 0.62, height: 2.02, headY: 1.74, headR: 0.32,
    color: 0xffe066, corpseColor: 0x4a3c14, heal: 20, points: 550, ranged: 0,
    newcomer: true, wave: 'v1.85',
  },
  // CE QU'IL FAIT : il verrouille un cercle cyan 0x5ac8ff de rayon fixe 3,2 m sur ta position et télégraphie 1,05 s ;
  // à la fin, 15 dégâts si tu es dans le cercle ET qu'un AUTRE ennemi ordinaire vivant se trouve dans 8,0 m de lui.
  // / COMMENT LE CONTRE : isole-le (tue les autres ennemis ordinaires à moins de 8,0 m) ou sors du cercle ; tue-le d'abord (49 PV).
  // / OÙ ON LE RENCONTRE : forcé en 5-07 LE TRÔNE VIDE, 6-08 LA DYNAMO et 7-09 LE GRAND PASSAGE ; Survie vague 12.
  {
    type: 'cortege',
    name: 'LE CORTÈGE',
    role: 'Cercle de meute : ne frappe que si un autre ennemi ordinaire vit dans 8,0 m — isole-le',
    tag: 'LE CORTÈGE — SON CERCLE NE FRAPPE QUE SI UN AUTRE ENNEMI ORDINAIRE VIT DANS 8,0 m : ISOLE-LE',
    behavior:
      'Cortège des salles procédurales (forcé en 5-07 LE TRÔNE VIDE, 6-08 LA DYNAMO et 7-09 LE GRAND PASSAGE) : il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,05 s (CORTEGE_WINDUP) un cercle cyan 0x5ac8ff à liseré sombre de rayon FIXE 3,2 m (CORTEGE_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin des 1,05 s, si tu es encore dans le cercle (distance au centre ≤ 3,2 m, |Δy| < 2,6 m) ET qu’au moins un autre ennemi ordinaire vivant (hors gardien de salle, boss, cible et sentinelle, hors lui-même) se trouve à 8,0 m ou moins de lui (CORTEGE_MATE, |Δy| < 3,0 m), tu prends 15 dégâts non parables (CORTEGE_DMG). Seul, sans autre ennemi ordinaire dans 8,0 m : aucun dégât, même dans le cercle. Frappe 0,35 s (CORTEGE_STRIKE), récupération 0,9 s (CORTEGE_RECOVER), recharge 2,8 à 3,6 s. En coop, la condition est calculée par l’hôte pour tous les ennemis ; le coéquipier dans le cercle est frappé quand elle est remplie. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Tue d’abord les autres ennemis ordinaires à moins de 8,0 m de lui (ou éloigne-les) : seul, son cercle ne blesse plus. Tu peux aussi sortir du cercle de 3,2 m. Il ne bouge pas pendant son armement : c’est la fenêtre pour l’isoler puis le tuer (49 PV).',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-07',
    hp: 49, speed: 2.9, radius: 0.66, height: 2.08, headY: 1.78, headR: 0.32,
    color: 0x5ac8ff, corpseColor: 0x183848, heal: 21, points: 560, ranged: 0,
    newcomer: true, wave: 'v1.85',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.86)
  // CE QU'ELLE FAIT : mêlée rapprochée, elle fonce sur toi (3,2 m/s), s'arrête à moins de 6,0 m et télégraphie 1,0 s
  // un cercle rouge 0xff2e2e de rayon 2,8 m CENTRÉ SUR ELLE, sans tourner ; à la fin, 13 dégâts si tu es dans le cercle
  // ET dans son arc frontal (65° de part et d'autre de son regard au début de l'armement) : passe derrière elle ou sors.
  { type: 'poigne',
    name: 'LA POIGNE',
    role: 'Mêlée rapprochée : cercle sur elle, ne frappe que si tu es devant elle pendant les 1,0 s — contourne-la',
    tag: 'LA POIGNE — SON CERCLE NE FRAPPE QUE SI TU ES DEVANT ELLE PENDANT LES 1,0 s : CONTOURNE-LA',
    behavior:
      'Bras armé des salles procédurales (forcée en 5-07 LE TRÔNE VIDE, 6-03 LA CHAUDIÈRE et 7-07 LE LABYRINTH D’ÉTAIN) : espèce de mêlée rapprochée, elle avance droit sur toi (3,0 m/s × COLERE de chapitre, 3,2 m/s ici) et ne garde pas ses distances. Dès qu’elle est à 6,0 m ou moins et à vue et que sa recharge est finie, elle s’arrête, verrouille son regard sur toi (yaw) et télégraphie 1,0 s (POIGNE_WINDUP) un cercle rouge 0xff2e2e à liseré sombre de rayon FIXE 2,8 m (POIGNE_R) CENTRÉ SUR ELLE (pas sur toi). Pendant les 1,0 s elle ne bouge plus et ne se retourne plus. À la fin, tu prends 13 dégâts non parables (POIGNE_DMG) si tu es à 2,8 m ou moins d’elle (|Δy| < 2,6 m) ET dans son arc frontal : à 65° près de part et d’autre de la direction de son regard (POIGNE_ARC, cos 65°) au moment de l’armement. Si tu es derrière elle, aucun dégât, même collé à elle. Frappe 0,35 s (POIGNE_STRIKE), récupération 0,9 s (POIGNE_RECOVER), recharge 2,6 à 3,4 s. En coop, l’hôte calcule pour tous ; le coéquipier est frappé sous les mêmes conditions (cercle et arc frontal). Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Pendant les 1,0 s, elle est figée : fais un pas de côté pour sortir du cercle de 2,8 m, ou passe derrière elle (son arc frontal ne fait que 130°) : son coup ne touche que devant. Elle ne se retourne pas pendant l’armement, c’est la fenêtre pour la tuer (50 PV) ou la contourner.',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-07',
    hp: 50, speed: 3.2, radius: 0.66, height: 2.02, headY: 1.76, headR: 0.32,
    color: 0xff2e2e, corpseColor: 0x481212, heal: 21, points: 555, ranged: 0,
    newcomer: true, wave: 'v1.86',
  },
  // CE QU'IL FAIT : il verrouille un cercle vert 0x8aff3a de rayon fixe 2,8 m sur ta position et télégraphie 1,05 s ;
  // à la fin, SI TU ES ENCORE DANS LE CERCLE, il lance un palet lent (5,0 m/s) et parryable vers le centre verrouillé
  // (14 dégâts au contact ; dévié à la parade, il repart et blesse les ennemis). Sorti du cercle : aucun palet.
  { type: 'palet',
    name: 'LE PALET',
    role: 'Cercle d’élan : ne lance son palet lent que si tu es encore dans le cercle à la fin des 1,05 s — sors du cercle, ou pare le palet',
    tag: 'LE PALET — SON CERCLE NE LANCE UN PALET QUE SI TU Y ES ENCORE À LA FIN DES 1,05 s : SORS DU CERCLE',
    behavior:
      'Lanceur de palet des salles procédurales (forcé en 5-02 LES COLONNES, 6-05 L’HORLOGE MÈRE et 7-02 LES PASSAGES) : il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,05 s (PALET_WINDUP) un cercle vert 0x8aff3a à liseré sombre de rayon FIXE 2,8 m (PALET_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin des 1,05 s : si tu es encore dans le cercle (distance au centre ≤ 2,8 m, |Δy| < 2,6 m), il lance vers le centre verrouillé un PALET lent (5,0 m/s, PALET_SPEED) : orbe vert 0x8aff3a, 14 dégâts (PALET_DMG), PARABLE — une parade le renvoie et il blesse les ennemis. Si tu es sorti du cercle pendant l’armement, il ne lance rien. Frappe 0,35 s (PALET_STRIKE), récupération 0,9 s (PALET_RECOVER), recharge 2,8 à 3,6 s. En coop, la condition est lue sur le joueur de l’hôte ; le palet est répliqué et peut toucher le coéquipier. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Sors du cercle de 2,8 m avant la fin des 1,05 s : aucun palet ne part. S’il est déjà parti, le palet est lent : esquive-le ou pare-le au corps à corps pour le renvoyer sur les ennemis. Il ne bouge pas pendant son armement : tue-le (46 PV).',
    survivalWave: 12,
    fromChapter: 5,
    since: '6-05',
    hp: 46, speed: 2.9, radius: 0.62, height: 2.04, headY: 1.76, headR: 0.32,
    color: 0x8aff3a, corpseColor: 0x28480e, heal: 20, points: 550, ranged: 0,
    newcomer: true, wave: 'v1.86',
  },
  // CE QU'ELLE FAIT : soutien — elle choisit l'ennemi ordinaire blessé le plus proche dans 10,0 m, télégraphie 1,0 s un
  // cercle rose 0xff8fd0 de 3,0 m sur lui, puis le soigne de 20 PV ; le soin éclate et fait 14 dégâts si tu es dans le cercle.
  { type: 'nourrice',
    name: 'LA NOURRICE',
    role: 'Soutien : soigne l’allié blessé le plus proche (+20 PV) ; le cercle rose de 3,0 m sur l’allié frappe 14 dégâts à la fin des 1,0 s',
    tag: 'LA NOURRICE — SON CERCLE SE POSE SUR L’ALLIÉ QU’ELLE SOIGNE : 14 DÉGÂTS SI TU Y ES À LA FIN DES 1,0 s',
    behavior:
      'Soutien des salles procédurales (forcée en 5-09 LE SANCTUAIRE, 6-08 LA DYNAMO et 7-03 LA FONTE DES CLOCHES) : elle garde 8 à 13 m à vue (2,9 m/s) et ne te vise pas. Dès que sa recharge est finie, elle cherche l’ennemi ordinaire vivant et blessé (PV < PV max, hors gardien de salle, boss, cible et sentinelle, hors elle-même) le plus proche dans 10,0 m (NOURRICE_MATE) ; s’il n’y en a pas, elle continue de tourner. Elle s’arrête et télégraphie 1,0 s (NOURRICE_WINDUP) un cercle rose 0xff8fd0 à liseré sombre de rayon FIXE 3,0 m (NOURRICE_R) centré sur la position de l’allié choisi (lockX / lockZ). À la fin des 1,0 s, si l’allié est toujours vivant et à 10,0 m ou moins : il regagne 20 PV (NOURRICE_HEAL, plafonné à ses PV max) et le soin éclate — 14 dégâts non parables (NOURRICE_DMG) si tu es dans le cercle (distance ≤ 3,0 m, |Δy| < 2,6 m). Si l’allié est mort ou parti : le soin échoue et personne n’est touché. Frappe 0,35 s (NOURRICE_STRIKE), récupération 0,9 s (NOURRICE_RECOVER), recharge 3,0 à 3,8 s. En coop, l’hôte calcule pour tous ; le coéquipier est frappé sous les mêmes conditions. Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter:
      'Le cercle se pose sur l’allié soigné, pas sur toi : éloigne-toi de l’ennemi blessé qu’elle vise (plus de 3,0 m) ou tue-la d’abord (48 PV). Sans allié blessé à 10,0 m, elle n’attaque pas ; et si tu tues l’allié pendant les 1,0 s, le soin et le cercle échouent tous les deux.',
    survivalWave: 12,
    fromChapter: 6,
    since: '7-03',
    hp: 48, speed: 2.9, radius: 0.64, height: 2.02, headY: 1.75, headR: 0.32,
    color: 0xff8fd0, corpseColor: 0x4a2438, heal: 21, points: 560, ranged: 0,
    newcomer: true, wave: 'v1.86',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.87)
  // CE QU'IL FAIT : cercle d'orgueil — il garde 8 à 13 m à vue (2,9 m/s), s'arrête de 5 à 14 m et télégraphie 1,0 s un
  // cercle or 0xffd23a de rayon fixe 3,0 m au point verrouillé ; à la fin, 13 dégâts SEULEMENT SI la cible est dans le
  // cercle ET n'a aucune blessure (tous ses PV) : une égratignure le désarme, sinon sors du cercle.
  { type: 'faraud',
    name: 'LE FARAUD',
    role: 'Cercle d’orgueil : ne frappe que si tu n’as aucune blessure (tous tes PV) pendant les 1,0 s — fais-toi entamer ou sors',
    tag: 'LE FARAUD — SON CERCLE NE FRAPPE QUE SI TU ES INTACT (TOUS TES PV) PENDANT LES 1,0 s : FAIS-TOI ENTAMER OU SORS',
    behavior:
      'Orgueilleux des salles du Panthéon (forcé en 5-02 LES COLONNES, 5-03 LE CHŒUR DE MARBRE, 5-07 LE TRÔNE VIDE et 5-10 L’ŒIL DE DIEU) : il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,0 s un cercle or 0xffd23a de rayon FIXE 3,0 m centré sur ta position au début de l’armement. À la fin : 13 dégâts non parables SEULEMENT si tu es encore dans le cercle (≤ 3,0 m, |Δy| < 2,6 m) ET que tu n’as aucune blessure : tous tes PV pleins. Une seule égratignure, et son cercle ne fait rien. Frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s. En Survie, il rejoint le réservoir à la vague 12 (un au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous.',
    counter:
      'Deux solutions : sors du cercle de 3,0 m pendant les 1,0 s, ou fais-toi entamer avant la fin de l’armement (une touche d’un autre ennemi, une flaque, une mine) : dès que tes PV ne sont plus pleins, son cercle est sans effet. À PV pleins, ne reste pas dedans : il frappe à la fin des 1,0 s, mais un dash au bon moment te sort aussi du cercle.',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-02',
    hp: 45, speed: 2.9, radius: 0.62, height: 2.02, headY: 1.75, headR: 0.32,
    color: 0xffd23a, corpseColor: 0x4a3a12, heal: 20, points: 545, ranged: 0,
    newcomer: true, wave: 'v1.87',
  },
  // CE QU'ELLE FAIT : elle verrouille un cercle bleu acier 0x6ab8ff de rayon fixe 3,0 m sur ta position et télégraphie
  // 1,0 s ; à la fin, le cercle se fend en deux disques de 1,4 m qui filent de part et d'autre le long de l'axe
  // bielle → point verrouillé (10,0 m/s, 6,0 m chacun en 0,6 s) : 14 dégâts au premier contact pendant la course.
  { type: 'bielle',
    name: 'LA BIELLE',
    role: 'Cercle qui se fend : après 1,0 s, le cercle de 3,0 m se fend en deux disques de 1,4 m qui filent de part et d’autre le long de l’axe et frappent pendant 0,6 s',
    tag: 'LA BIELLE — SON CERCLE SE FEND EN DEUX DISQUES QUI FILENT DE PART ET D’AUTRE LE LONG DE L’AXE : ÉCARTE-TOI SUR LE CÔTÉ',
    behavior:
      'Piston des salles de la Machine-Monde (forcée en 6-02 LES GRANDS ROUAGES, 6-04 LE CONVOYEUR CÉLESTE, 6-05 L’HORLOGE MÈRE et 6-08 LA DYNAMO) : elle garde 8 à 13 m à vue (2,8 m/s). Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 1,0 s un cercle bleu acier 0x6ab8ff de rayon FIXE 3,0 m centré sur ta position au début de l’armement. À la fin des 1,0 s, le cercle se fend : deux disques de 1,4 m partent du centre verrouillé, de part et d’autre le long de l’axe bielle → point verrouillé, à 10,0 m/s, et parcourent 6,0 m chacun en 0,6 s. Pendant cette course : 14 dégâts non parables au premier contact (≤ 1,4 m d’un disque, |Δy| < 2,6 m ; une seule fois par attaque). Le centre est balayé au tout début de la course : écarte-toi sur le côté, perpendiculairement à l’axe. Puis 0,9 s de récupération, recharge 2,8 à 3,6 s. En Survie, elle rejoint le réservoir à la vague 12 (une au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous.',
    counter:
      'Ne recule pas dans l’axe : les deux disques filent justement le long de l’axe bielle → toi, de part et d’autre de ton point verrouillé. Fais un pas de côté (perpendiculaire à l’axe) dès le début des 0,6 s de course, ou dash dedans : le dash te rend intouchable. Après la course, elle reste 0,9 s sans rien faire.',
    survivalWave: 12,
    fromChapter: 5,
    since: '6-02',
    hp: 52, speed: 2.8, radius: 0.64, height: 2.06, headY: 1.78, headR: 0.32,
    color: 0x6ab8ff, corpseColor: 0x18304a, heal: 21, points: 560, ranged: 0,
    newcomer: true, wave: 'v1.87',
  },
  // CE QU'IL FAIT : trait latéral — il garde 8 à 13 m à vue (2,9 m/s), s'arrête de 5 à 14 m et télégraphie 1,0 s une
  // rangée de onze disques de 1,0 m en travers de la salle, perpendiculaire à l'axe coulis → toi, centrée sur ta position
  // verrouillée ; à la fin, 13 dégâts si tu es à 1,0 m ou moins de l'un des disques : avance ou recule d'un pas.
  { type: 'coulis',
    name: 'LE COULIS',
    role: 'Trait latéral : onze disques de 1,0 m en travers de la salle, à hauteur de ta position verrouillée ; 1,0 s, 13 dégâts dans la bande — avance ou recule',
    tag: 'LE COULIS — SON TRAIT TRAVERSE LA SALLE À TA HAUTEUR : AVANCE OU RECULE D’UN PAS POUR LE PASSER, LE TRAIT EST LATÉRAL',
    behavior:
      'Fondeur des salles de la Porte de Cuivre (forcé en 7-02 LES PASSAGES, 7-05 LA SALLE DES SERRURES, 7-08 LA FORGE DES PORTES et 7-10 LA PORTE DE CUIVRE) : il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,0 s un trait latéral : onze disques 0xf0f0ff de 1,0 m, espacés de 1,8 m, alignés perpendiculairement à l’axe coulis → toi, centrés sur ta position au début de l’armement (le disque central est sous tes pieds). À la fin : 13 dégâts non parables si tu es à 1,0 m ou moins du centre de l’un des onze disques (|Δy| < 2,6 m). Le trait barre la salle dans la largeur, pas dans la profondeur : un pas vers lui ou un pas à l’opposé te sort de la bande. Frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s. En Survie, il rejoint le réservoir à la vague 12 (un au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous.',
    counter:
      'Le trait est perpendiculaire à l’axe coulis → toi : il passe sous tes pieds et s’étend à gauche et à droite, jusqu’aux murs. Avance vers lui ou recule pendant les 1,0 s (un pas de 1,5 m suffit) : tu passes entre deux disques, hors de la bande. Ne cherche pas à sortir par le côté : le trait va jusqu’aux murs.',
    survivalWave: 12,
    fromChapter: 6,
    since: '7-02',
    hp: 49, speed: 2.9, radius: 0.62, height: 2.02, headY: 1.75, headR: 0.32,
    color: 0xf0f0ff, corpseColor: 0x34343a, heal: 20, points: 555, ranged: 0,
    newcomer: true, wave: 'v1.87',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.88)
  // CE QU'IL FAIT : cercle à deux temps — il garde 8 à 13 m à vue (2,9 m/s), s'arrête de 5 à 14 m et télégraphie 0,95 s un
  // cercle or blanc 0xfff0c8 de rayon fixe 3,0 m au point verrouillé ; à la fin, 13 dégâts dans le cercle, puis le même cercle
  // reprend aussitôt 0,55 s au même point et frappe une seconde fois (13 dégâts) : reste dehors pour les deux temps.
  { type: 'repons',
    name: 'LE RÉPONS',
    role: 'Cercle à deux temps : frappe à 0,95 s, puis reprend 0,55 s au même point et frappe encore — reste dehors pour les deux',
    tag: 'LE RÉPONS — SON CERCLE FRAPPE DEUX FOIS AU MÊME POINT (0,95 s PUIS 0,55 s PLUS TARD) : NE REVIENS PAS DEDANS TROP VITE',
    behavior:
      'Chantre des salles du Panthéon (forcé en 5-04 LA NEF BLANCHE, 5-05 LES GRANDES ORGUES, 5-08 LES MARCHES D’OR et 5-09 LE SANCTUAIRE) : il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 0,95 s un cercle or blanc 0xfff0c8 de rayon FIXE 3,0 m centré sur ta position au début de l’armement. À la fin du premier temps : 13 dégâts non parables si tu es dans le cercle (≤ 3,0 m, |Δy| < 2,6 m). Le cercle ne s’efface pas : il reprend aussitôt 0,55 s au même point verrouillé et frappe une seconde fois, 13 dégâts, au même endroit. Frappe 0,35 s, puis récupération 0,9 s, recharge 2,6 à 3,4 s. En Survie, il rejoint le réservoir à la vague 12 (un au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous.',
    counter:
      'Deux temps, un seul réflexe : reste dehors jusqu’à la fin du second. Le piège est de revenir dans le cercle dès le premier coup passé : le second temps frappe 0,55 s plus tard, au même point. Attends que le second cercle s’éteigne (0,9 s de récupération) pour retraverser, ou fais le tour par l’extérieur.',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-04',
    hp: 47, speed: 2.9, radius: 0.62, height: 2.02, headY: 1.75, headR: 0.32,
    color: 0xfff0c8, corpseColor: 0x4a4028, heal: 20, points: 550, ranged: 0,
    newcomer: true, wave: 'v1.88',
  },
  // CE QU'ELLE FAIT : elle garde 4 à 7 m à vue (2,8 m/s), s'arrête et télégraphie 1,0 s un cercle vert d'eau 0xa8ffd8 de rayon
  // fixe 3,0 m au point verrouillé ; le cercle se pare : dès 0,6 s d'armement, un coup de mêlée (F) porté face à elle et à moins
  // de 3,6 m l'étourdit ; sinon, 14 dégâts à la fin si la cible est dans le cercle.
  { type: 'declic',
    name: 'LE DÉCLIC',
    role: 'Cercle parryable : reste dedans, fais face et pare dans la fenêtre (0,6 s) pour l’étourdir — sinon sors du cercle',
    tag: 'LE DÉCLIC — SON CERCLE SE PARE : RESTE DEDANS, FAIS FACE ET PARE DANS LA FENÊTRE POUR L’ÉTOURDIR, SINON SORS',
    behavior:
      'Machine à déclic des salles de la Machine-Monde (forcée en 6-03 LA CHAUDIÈRE, 6-07 LE PILON, 6-09 LE VERROU et 6-10 LE CŒUR DE LA MACHINE) : elle garde 4 à 7 m à vue (2,8 m/s), plus près que les autres. Depuis 4 à 8 m et à vue, elle s’arrête et télégraphie 1,0 s un cercle vert d’eau 0xa8ffd8 de rayon FIXE 3,0 m centré sur ta position au début de l’armement. Le cercle est PARABLE : à partir de 0,6 s d’armement, un coup de mêlée (F) porté face à elle et à moins de 3,6 m l’étourdit et l’annule. Sinon, à la fin des 1,0 s : 14 dégâts non parables si tu es dans le cercle (≤ 3,0 m, |Δy| < 2,6 m). Frappe 0,35 s, récupération 0,9 s, recharge 2,4 à 3,2 s. En Survie, elle rejoint le réservoir à la vague 12 (une au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous.',
    counter:
      'Deux solutions. La simple : sors du cercle de 3,0 m pendant les 1,0 s. La récompense : reste dedans, approche-toi à moins de 3,6 m, regarde-la et pare (F) pendant la fenêtre qui s’ouvre à 0,6 s — le coup déclenche la parade, l’étourdit 2,4 s et lui coûte 8 PV. Un dash au dernier moment te sort aussi du cercle.',
    survivalWave: 12,
    fromChapter: 5,
    since: '6-03',
    hp: 50, speed: 2.8, radius: 0.64, height: 2.06, headY: 1.78, headR: 0.32,
    color: 0xa8ffd8, corpseColor: 0x1c3a30, heal: 21, points: 560, ranged: 0,
    newcomer: true, wave: 'v1.88',
  },
  // CE QU'IL FAIT : cercle à nourrir — il garde 8 à 13 m à vue (2,9 m/s), s'arrête de 5 à 14 m et télégraphie 0,95 s un cercle
  // cuivre rouge 0xff8a4a de rayon fixe 3,0 m au point verrouillé ; à la fin, 13 dégâts SI tu es dans le cercle ET que tu ne lui
  // as porté aucun coup pendant l'armement ; un seul coup au but désarme le cercle.
  { type: 'avance',
    name: 'L’AVANCE',
    role: 'Cercle à nourrir : ne frappe que si tu ne lui as porté aucun coup pendant les 0,95 s — touche-la pour désarmer le cercle',
    tag: 'L’AVANCE — SON CERCLE NE FRAPPE QUE SI TU NE LUI AS PORTÉ AUCUN COUP PENDANT LES 0,95 s : TOUCHE-LA',
    behavior:
      'Avanceur des salles de la Porte de Cuivre (forcé en 7-03 LA FONTE DES CLOCHES, 7-04 LE PONT DE LAMES, 7-06 LES GOULOTTES et 7-07 LE LABYRINTHE D’ÉTAIN) : il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 0,95 s un cercle cuivre rouge 0xff8a4a de rayon FIXE 3,0 m centré sur ta position au début de l’armement. À la fin : 13 dégâts non parables SI tu es dans le cercle (≤ 3,0 m, |Δy| < 2,6 m) ET qu’il n’a perdu aucun PV pendant l’armement. Un seul coup au but (balle, mêlée, explosif) pendant les 0,95 s vide le cercle : il ne fait rien, mais l’AVANCE ne perd pas de PV supplémentaire. Frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s. En Survie, il rejoint le réservoir à la vague 12 (un au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous.',
    counter:
      'Touche-la pendant les 0,95 s : un seul coup au but suffit, il n’a pas de bouclier. C’est l’inverse de LA RANCUNE, qui frappe si tu l’as blessée. Sans coup au but, sors du cercle de 3,0 m comme d’habitude. Attention : six L’AVANCE côte à côte demandent six touches différentes — si tu n’as qu’une cible par tir, sors du cercle plutôt que de compter sur le coup.',
    survivalWave: 12,
    fromChapter: 6,
    since: '7-03',
    hp: 48, speed: 2.9, radius: 0.62, height: 2.02, headY: 1.75, headR: 0.32,
    color: 0xff8a4a, corpseColor: 0x4a2414, heal: 20, points: 555, ranged: 0,
    newcomer: true, wave: 'v1.88',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.89)
  // CE QU'IL FAIT : coque de lumière — tant que la lumière de la salle est allumée, tous les coups ricochent (aucun dégât). Il garde 8 à 13 m
  // à vue (2,9 m/s) ; depuis 5 à 14 m et à vue, il télégraphie 1,0 s un cercle indigo 0x7c6cff de rayon fixe 3,0 m au point verrouillé ;
  // à la fin, 12 dégâts dans le cercle ET la salle s'éteint 5,0 s : pendant ces 5,0 s sa coque tombe (tous les coups portent), puis elle se referme.
  { type: 'eteint',
    name: 'L’ÉTEINT',
    role: 'Éteint la lumière : cercle indigo puis la salle s’éteint 5,0 s — il n’est vulnérable que dans le noir',
    tag: 'L’ÉTEINT — TANT QUE LA LUMIÈRE EST ALLUMÉE, TOUS TES COUPS RICOCHENT ; LAISSE-LE ÉTEINDRE LA SALLE POUR LE BLESSER',
    behavior:
      'Veilleur noir des salles de l’Abîme (forcé en 4-02 LES FOSSES, 4-03 LE LAC NOIR, 4-09 LA DERNIÈRE PORTE et 4-10 LE CŒUR DE L’ABÎME) : il garde 8 à 13 m à vue (2,9 m/s). Sa coque de lumière le protège : tant que la lumière de la salle est allumée (aucun instant d’extinction en cours), tous les coups ricochent — balles, mêlée, explosifs — sans lui faire perdre un seul PV. Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,0 s un cercle indigo 0x7c6cff de rayon FIXE 3,0 m centré sur ta position au début de l’armement. À la fin des 1,0 s : 12 dégâts non parables si tu es dans le cercle (≤ 3,0 m, |Δy| < 2,6 m) et la salle s’éteint : la lumière tombe à 36 % de sa force pendant 5,0 s. Pendant ces 5,0 s, sa coque est baissée : tous les coups portent normalement. Dès que la lumière revient, la coque se referme et il n’arme pas de nouveau cercle avant (il tourne à distance en attendant). Frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s. En Survie, il rejoint le réservoir à la vague 12 (un au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous et l’obscurité est envoyée à l’invité.',
    counter:
      'Ne tire pas sur sa coque quand la salle est allumée : chaque coup ricoche. Laisse-le finir son cercle (sors des 3,0 m pour éviter les 12 dégâts) : la salle s’éteint 5,0 s et il devient vulnérable tout du long. Profites-en pour vider ton chargeur ou ton rail, puis remets-toi à distance quand la lumière revient. Deux L’ÉTEINT ensemble n’allongent pas le noir : la minuterie repart à 5,0 s à chaque nouveau cercle mené à son terme.',
    survivalWave: 12,
    fromChapter: 3,
    since: '4-02',
    hp: 52, speed: 2.9, radius: 0.64, height: 2.04, headY: 1.76, headR: 0.32,
    color: 0x7c6cff, corpseColor: 0x2a2450, heal: 21, points: 560, ranged: 0,
    newcomer: true, wave: 'v1.89',
  },
  // CE QU'IL FAIT : il ne meurt pas au premier coup — la première fois qu'un coup le met à 0 PV, il s'agenouille 2,5 s (état recover, anneau
  // doré 0xffe08a autour de lui) : un seul coup au but pendant ces 2,5 s l'achève ; sinon il se relève à PV pleins (50) et ne se relève plus.
  { type: 'revenant',
    name: 'LE REVENANT',
    role: 'Ne meurt pas au premier coup : il s’agenouille 2,5 s et se relève à PV pleins — finis-le au sol pendant qu’il est à genoux',
    tag: 'LE REVENANT — À GENOUX 2,5 S APRÈS LE PREMIER COUP MORTEL : TOUCHE-LE AU SOL POUR L’ACHEVER, SINON IL SE RELÈVE',
    behavior:
      'Ressuscité des salles du Panthéon (forcé en 5-02 LES COLONNES, 5-03 LE CHŒUR DE MARBRE, 5-07 LE TRÔNE VIDE et 5-10 L’ŒIL DE DIEU) : il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,0 s un cercle or pâle 0xfff0a8 de rayon FIXE 3,0 m centré sur ta position au début de l’armement ; à la fin, 13 dégâts non parables si tu es dans le cercle (≤ 3,0 m, |Δy| < 2,6 m). Frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s. Surtout : la PREMIÈRE fois qu’un coup le met à 0 PV, il ne meurt pas — il tombe à genoux 2,5 s (état à genoux, anneau doré 0xffe08a autour de lui qui grandit de 1,4 à 2,2 m), immobile, sans attaque. Un seul coup au but (balle, mêlée, explosif) pendant ces 2,5 s l’achève pour de bon. S’il n’en reçoit aucun, il se relève au bout des 2,5 s avec tous ses PV (50) et ne se relèvera plus : le coup mortel suivant le tue. En Survie, il rejoint le réservoir à la vague 12 (un au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous.',
    counter:
      'Garde une cartouche ou un coup de poing pour son agenouillement : dès qu’il tombe à genoux, touche-le une fois pendant les 2,5 s et il meurt sans se relever. Si tu es à sec ou trop loin, éloigne-toi : à son relèvement il a tous ses PV, mais il ne se relèvera plus une seconde fois — le prochain coup mortel sera le bon. L’anneau doré à ses pieds indique le temps restant (plus il est large, plus le relèvement approche).',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-02',
    hp: 50, speed: 2.9, radius: 0.62, height: 2.02, headY: 1.75, headR: 0.32,
    color: 0xfff0a8, corpseColor: 0x4a4024, heal: 20, points: 560, ranged: 0,
    newcomer: true, wave: 'v1.89',
  },
  // CE QU'IL FAIT : il copie la dernière arme utilisée par le joueur — il garde 8 à 13 m à vue (2,9 m/s), s'arrête de 5 à 14 m et télégraphie
  // 1,0 s un anneau violet 0xd0a0ff de 2,4 m AUTOUR DE LUI (aucun dégât de zone), puis tire vers le joueur la copie de la dernière famille utilisée.
  { type: 'calque',
    name: 'LE CALQUE',
    role: 'Copie ta dernière arme utilisée et te la renvoie en projectiles parables',
    tag: 'LE CALQUE — IL TIRE LA COPIE DE TA DERNIÈRE ARME UTILISÉE : PARE SES TIRS POUR LES RENVOYER',
    behavior:
      'Miroir des salles de la Machine-Monde (forcé en 6-04 LE CONVOYEUR CÉLESTE, 6-05 L’HORLOGE MÈRE, 6-08 LA DYNAMO et 6-10 LE CŒUR DE LA MACHINE) : il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,0 s un anneau violet 0xd0a0ff de rayon 2,4 m autour de lui — aucun dégât de zone, l’anneau dit seulement qu’il charge. À la fin des 1,0 s, il tire vers toi la COPIE de la dernière arme que tu as utilisée (arme à feu, LANCE-CUIVRE ou bras), en projectiles parables (un coup de mêlée F au bon moment les renvoie vers les ennemis) : REVOLVER un orbe, 10 dégâts, 16 m/s ; SHOTGUN trois orbes en éventail, 5 dégâts chacun, 15 m/s ; NAILGUN deux orbes, 4 dégâts chacun, 21 m/s ; RAILCANNON un orbe rapide, 16 dégâts, 30 m/s ; LANCE-ROQUETTES un orbe lent et large, 12 dégâts, 9 m/s ; ARC trois orbes, 6 dégâts chacun, 22 m/s ; LANCE-CUIVRE un orbe, 9 dégâts, 13 m/s ; BRAS (poing, fouet) un orbe lourd, 12 dégâts, 11 m/s. Sans aucun tir depuis son apparition, il copie le REVOLVER. Frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s. En Survie, il rejoint le réservoir à la vague 12 (un au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous.',
    counter:
      'Tu choisis ce qu’il te lance : si tu viens de tirer au RAILCANNON, attends-toi à un orbe rapide et à 16 dégâts — pare-le ou dash. Le LANCE-ROQUETTES est le plus lent et le plus facile à parer. L’anneau violet est autour de LUI, pas sur toi : aucun besoin de sortir d’un cercle, mais l’orbite tirée arrive juste après. Un tir paré repart vers les ennemis et le blesse lui-même.',
    survivalWave: 12,
    fromChapter: 5,
    since: '6-04',
    hp: 46, speed: 2.9, radius: 0.62, height: 2.04, headY: 1.76, headR: 0.32,
    color: 0xd0a0ff, corpseColor: 0x3a2a52, heal: 20, points: 555, ranged: 0,
    newcomer: true, wave: 'v1.89',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.90)
  // CE QU'IL FAIT : coquille fermée hors armement — tant qu'il n'attaque pas, tous les coups ricochent (aucun dégât). Il garde 8 à 13 m
  // à vue (2,6 m/s) ; depuis 5 à 14 m et à vue, il télégraphie 0,9 s un cercle ambre 0xffd27a de rayon fixe 3,0 m au point verrouillé :
  // sa coquille s'ouvre pendant tout l'armement (seule fenêtre où il prend des dégâts). À la fin : 11 dégâts dans le cercle et la coquille se referme.
  { type: 'baillant',
    name: 'LE BÂILLANT',
    role: 'Coquille fermée hors armement : tous les coups ricochent tant qu’il n’attaque pas — il n’ouvre sa coquille que pendant les 0,9 s de son cercle',
    tag: 'LE BÂILLANT — COQUILLE FERMÉE HORS ARMEMENT : TOUS TES COUPS RICOCHENT ; TIRE PENDANT LES 0,9 s DE SON CERCLE, PUIS SORS-EN',
    behavior:
      'Huître de bronze des salles du Coffre (forcé en 2-02 SALLE DES COMPTES, 2-03 COFFRE-FORT 02, 2-05 ARCHIVES FROIDES et 2-10 LE BUTIN) : il garde 8 à 13 m à vue (2,6 m/s). Sa coquille reste fermée tant qu’il n’attaque pas : tous les coups ricochent (aucun dégât). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 0,9 s un cercle ambre 0xffd27a de rayon fixe 3,0 m centré sur ta position au début de l’armement — pendant ces 0,9 s sa coquille s’ouvre : c’est la seule fenêtre où il prend des dégâts. À la fin de l’armement : 11 dégâts non parables si une cible est dans le cercle (≤ 3,0 m, |Δy| < 2,6 m) et la coquille se referme. Frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s. En Survie, il rejoint le réservoir à la vague 12 (un au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous.',
    counter:
      'Ne tire pas sur sa coquille entre deux attaques : chaque balle ricoche. Attends qu’il s’arrête et que le cercle ambre 0xffd27a de 3,0 m apparaisse : sa coquille est ouverte pendant 0,9 s, vide-le à ce moment-là puis sors du cercle avant la fin des 0,9 s pour éviter les 11 dégâts. Une fois refermé, il recharge 2,6 à 3,4 s : profites-en pour te replacer.',
    survivalWave: 12,
    fromChapter: 1,
    since: '2-02',
    hp: 44, speed: 2.6, radius: 0.60, height: 1.9, headY: 1.66, headR: 0.30,
    color: 0xffd27a, corpseColor: 0x4a3a1c, heal: 18, points: 540, ranged: 0,
    newcomer: true, wave: 'v1.90',
  },
  // CE QU'IL FAIT : mécanique de position — il garde 8 à 13 m à vue (2,7 m/s) ; depuis 5 à 14 m et à vue, il télégraphie 1,1 s un disque
  // vert d'eau 0x9be8c8 de rayon fixe 5,0 m au point verrouillé. À la fin : 13 dégâts dans le disque SAUF si la cible est à 2,0 m ou moins de
  // l'ennemi lui-même : le seul refuge est collé à lui.
  { type: 'vrille',
    name: 'LA VRILLE',
    role: 'Disque de 5,0 m au point verrouillé, 13 dégâts — sauf si tu te colles à elle (2,0 m ou moins) : le refuge est contre elle',
    tag: 'LA VRILLE — DISQUE VERT D’EAU 0x9be8c8 DE 5,0 m, 1,1 s, 13 DÉGÂTS SAUF SI TU ES À 2,0 m OU MOINS D’ELLE : COURS TE COLLER À ELLE',
    behavior:
      'Foreuse des salles de la Fournaise (forcé en 3-02 LES BRAISES, 3-03 LE CREUSET, 3-07 LE MARTEAU et 3-09 LA CHEMINÉE) : elle garde 8 à 13 m à vue (2,7 m/s). Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 1,1 s un disque vert d’eau 0x9be8c8 de rayon fixe 5,0 m centré sur ta position au début de l’armement. À la fin : 13 dégâts non parables dans le disque (≤ 5,0 m du point verrouillé, |Δy| < 2,6 m) SAUF si la cible se tient à 2,0 m ou moins de l’ennemi lui-même : collé à elle, le disque ne blesse pas. Frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s. En Survie, elle rejoint le réservoir à la vague 12 (une au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous.',
    counter:
      'Le disque est verrouillé là où tu te trouvais au début de l’armement : ne reste pas sur place, cours vers elle et colle-toi à moins de 2,0 m pendant les 1,1 s. Le disque ne frappe que ce qui est à plus de 2,0 m d’elle : à son contact, tu es dans l’angle mort. Elle ne bouge pas pendant l’armement, tu as le temps de traverser les 5,0 m.',
    survivalWave: 12,
    fromChapter: 2,
    since: '3-02',
    hp: 50, speed: 2.7, radius: 0.62, height: 2.02, headY: 1.74, headR: 0.31,
    color: 0x9be8c8, corpseColor: 0x173b34, heal: 20, points: 555, ranged: 0,
    newcomer: true, wave: 'v1.90',
  },
  // CE QU'IL FAIT : plaques à réflexion — seul un projectile renvoyé par la parade (source 'reflect', 12 dégâts) le blesse ; tout autre coup
  // (balle, mêlée, explosif, LANCE-CUIVRE, bras) ricoche. Il garde 8 à 13 m à vue (2,7 m/s) ; depuis 5 à 14 m et à vue, il télégraphie 0,8 s
  // un anneau bleu 0xc8e0ff de 2,4 m AUTOUR DE LUI (aucun dégât), puis tire un orbe lent et PARABLE (10 dégâts, 12 m/s) : pare-le pour le lui renvoyer.
  { type: 'renvoi',
    name: 'LE RENVOI',
    role: 'Plaques à réflexion : seul un projectile renvoyé par la parade le blesse — tous tes autres coups ricochent',
    tag: 'LE RENVOI — SEUL UN PROJECTILE RENVOYÉ PAR LA PARADE LE BLESSE ; PARE L’ORBE BLEU QU’IL TIRE POUR LE LUI RENVOYER',
    behavior:
      'Miroir blindé des salles de la Machine-Monde (forcé en 6-03 LA CHAUDIÈRE, 6-05 L’HORLOGE MÈRE, 6-07 LE PILON et 6-09 LE VERROU) : il garde 8 à 13 m à vue (2,7 m/s). Ses plaques à réflexion renvoient tout : balles, mêlée, explosifs, LANCE-CUIVRE et bras ricochent (aucun dégât) ; seul un projectile renvoyé par la parade (coup de mêlée F au bon moment sur un orbe parable) le blesse, 12 dégâts par orbe renvoyé. Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 0,8 s un anneau bleu 0xc8e0ff de rayon 2,4 m autour de lui (aucun dégât, l’anneau dit seulement qu’il charge), puis tire vers toi un orbe lent et PARABLE : 10 dégâts, 12 m/s. Frappe 0,35 s, récupération 0,5 s, recharge 2,4 à 3,2 s. 42 PV : quatre orbes renvoyés suffisent. En Survie, il rejoint le réservoir à la vague 12 (un au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous.',
    counter:
      'N’y va pas au fusil ni à la mêlée : ses plaques renvoient tout ce qui n’est pas un projectile paré. Attends son orbe bleu 0xc8e0ff, fais face et pare-le (F) au bon moment : l’orbe repart vers l’ennemi le plus proche et le blesse de 12 dégâts, quatre fois. L’anneau bleu autour de lui ne blesse pas : il annonce seulement l’orbe. Un orbe paré soigne 6 PV.',
    survivalWave: 12,
    fromChapter: 5,
    since: '6-03',
    hp: 42, speed: 2.7, radius: 0.62, height: 2.0, headY: 1.74, headR: 0.31,
    color: 0xc8e0ff, corpseColor: 0x25324a, heal: 17, points: 550, ranged: 1,
    newcomer: true, wave: 'v1.90',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.91)
  // CE QU'IL FAIT : rafale de trois disques re-verrouillés — il garde 8 à 13 m à vue (2,8 m/s) ; depuis 5 à 14 m et à vue, il enchaîne
  // trois frappes de 0,6 s, chacune avec un disque 0x9a8cff de 3,0 m centré sur ta position au DÉBUT de cette frappe (re-verrouillé à chaque
  // fois) : 10 dégâts dans le disque à la fin de chaque 0,6 s. Ne pas s'arrêter après le premier disque.
  { type: 'rale',
    name: 'LE RÂLE',
    role: 'Rafale de trois disques re-verrouillés : chaque disque de 3,0 m se pose là où tu es au début de sa frappe — continue de courir',
    tag: 'LE RÂLE — TROIS DISQUES DE 3,0 m RE-VERROUILLÉS SUR TA POSITION À CHAQUE FRAPPE, 0,6 s CHACUN, 10 DÉGÂTS : NE T’ARRÊTE PAS APRÈS LE PREMIER',
    behavior:
      'Spectre des salles de l’Abîme (forcé en 4-02 LES FOSSES, 4-03 LE LAC NOIR, 4-09 LA DERNIÈRE PORTE et 4-10 LE CŒUR DE L’ABÎME) : il garde 8 à 13 m à vue (2,8 m/s). Depuis 5 à 14 m et à vue, il s’arrête et enchaîne trois frappes de 0,6 s chacune : au début de chaque frappe, un disque 0x9a8cff de rayon fixe 3,0 m est centré sur ta position (le point est re-verrouillé à chaque frappe). À la fin de chacune des 0,6 s : 10 dégâts non parables dans le disque (≤ 3,0 m, |Δy| < 2,6 m). Après la troisième frappe : frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s. En Survie, il rejoint le réservoir à la vague 12 (un au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous.',
    counter:
      'Ne t’arrête pas après avoir esquivé le premier disque : chaque disque est re-verrouillé sur ta position au début de sa propre frappe. Continue de courir pendant les trois, ou sors du rayon de 3,0 m avant chaque fin de 0,6 s. Après la troisième frappe il récupère 0,9 s : c’est la fenêtre pour le vider.',
    survivalWave: 12,
    fromChapter: 3,
    since: '4-02',
    hp: 46, speed: 2.8, radius: 0.62, height: 1.98, headY: 1.72, headR: 0.30,
    color: 0x9a8cff, corpseColor: 0x241c4a, heal: 20, points: 545, ranged: 0,
    newcomer: true, wave: 'v1.91',
  },
  // CE QU'IL FAIT : isolement — il garde 8 à 13 m à vue (2,6 m/s) ; depuis 5 à 14 m et à vue, disque 0xffb8d8 de 3,0 m au point verrouillé,
  // 1,0 s, 13 dégâts SEULEMENT s'il est seul : aucun autre ennemi ordinaire vivant à 6,0 m ou moins de lui à la fin de l'armement.
  { type: 'unique',
    name: 'L’UNIQUE',
    role: 'Isolement : son cercle de 3,0 m ne frappe que s’il est seul — aucun autre ennemi ordinaire à 6,0 m ou moins de lui',
    tag: 'L’UNIQUE — SON CERCLE NE FRAPPE QUE S’IL EST SEUL (AUCUN AUTRE ENNEMI À 6,0 m) : RESTE PRÈS D’UN AUTRE ENNEMI',
    behavior:
      'Statue des salles du Panthéon (forcé en 5-02 LES COLONNES, 5-03 LE CHŒUR DE MARBRE, 5-07 LE TRÔNE VIDE et 5-10 L’ŒIL DE DIEU) : il garde 8 à 13 m à vue (2,6 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,0 s un disque 0xffb8d8 de rayon fixe 3,0 m centré sur ta position au début de l’armement. À la fin : 13 dégâts non parables dans le disque (≤ 3,0 m, |Δy| < 2,6 m) SEULEMENT s’il est seul : si aucun autre ennemi ordinaire vivant n’est à 6,0 m ou moins de lui à cet instant (les gardiens de salle, boss, cibles et sentinelles ne comptent pas). Sinon le cercle s’éteint sans dégât. Frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s. En Survie, il rejoint le réservoir à la vague 12 (un au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous.',
    counter:
      'Reste près d’un autre ennemi ordinaire, à 6,0 m ou moins de L’UNIQUE : le cercle ne frappe pas tant qu’un voisin vit dans cette distance. S’il est seul avec toi, sors du disque de 3,0 m avant la fin de la seconde d’armement. 48 PV : une rafale courte suffit.',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-02',
    hp: 48, speed: 2.6, radius: 0.60, height: 1.9, headY: 1.66, headR: 0.30,
    color: 0xffb8d8, corpseColor: 0x3a1c2e, heal: 19, points: 550, ranged: 0,
    newcomer: true, wave: 'v1.91',
  },
  // CE QU'IL FAIT : cône directionnel verrouillé — il garde 8 à 13 m à vue (2,9 m/s) ; depuis 5 à 14 m et à vue, il verrouille la direction
  // vers ta position, puis télégraphie 1,0 s un cône 0x8cf0c0 de 7,0 m et 60° (demi-angle 30°). À la fin : 13 dégâts dans le cône.
  { type: 'laminoir',
    name: 'LE LAMINOIR',
    role: 'Cône directionnel verrouillé de 7,0 m et 60° : la direction est verrouillée au début de l’armement — sors de l’axe',
    tag: 'LE LAMINOIR — CÔNE VERROUILLÉ DE 7,0 m ET 60°, 1,0 s, 13 DÉGÂTS : SORS DE L’AXE OU PASSE DERRIÈRE LUI',
    behavior:
      'Rouleau des salles de la Machine-Monde (forcé en 6-02 LES GRANDS ROUAGES, 6-03 LA CHAUDIÈRE, 6-07 LE PILON et 6-09 LE VERROU) : il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m et à vue, il s’arrête, verrouille la direction qui va de lui à ta position au début de l’armement, et télégraphie 1,0 s un cône 0x8cf0c0 de 7,0 m de portée et de 60° (demi-angle 30°), tracé au sol par un éventail de neuf cercles. À la fin : 13 dégâts non parables à toute cible dans le cône (≤ 7,0 m de lui, angle ≤ 30° avec la direction verrouillée, |Δy| < 2,6 m). Derrière lui et sur ses côtés, hors du cône, on ne prend rien. Frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s. En Survie, il rejoint le réservoir à la vague 12 (un au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous.',
    counter:
      'Ne reste pas dans l’axe verrouillé : la direction ne bouge plus après le début de l’armement. Marche de côté pour sortir du cône de 60°, ou passe derrière lui pendant la seconde d’armement. 52 PV : c’est l’espèce la plus résistante des trois.',
    survivalWave: 12,
    fromChapter: 5,
    since: '6-02',
    hp: 52, speed: 2.9, radius: 0.66, height: 2.06, headY: 1.76, headR: 0.32,
    color: 0x8cf0c0, corpseColor: 0x183038, heal: 21, points: 560, ranged: 0,
    newcomer: true, wave: 'v1.91',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.92)
  // CE QU'IL FAIT : projectile lent et lourd — il garde 8 à 13 m à vue (2,2 m/s) ; depuis 6 à 16 m et à vue, il s'arrête et télégraphie
  // 1,4 s un anneau 0xd8bc78 de 2,0 m à ses pieds ; à la fin il lance UNE grosse orbe 0xd8c890 (échelle 2,0, non parable), lente (8,5 m/s),
  // 20 dégâts : elle vise ta position au départ, pas ton futur trajet — un pas de côté suffit.
  { type: 'gueuse',
    name: 'LA GUEUSE',
    role: 'Projectile lourd : grosse orbe 0xd8c890 lente (8,5 m/s, non parable, 20 dégâts) après un télégraphe de 1,4 s — bouge',
    tag: 'LA GUEUSE — GROSSE ORBE LENTE 0xd8c890 (8,5 m/s, 20 DÉGÂTS, NON PARABLE). TÉLÉGRAPHE DE 1,4 s : BOUGE',
    behavior:
      'Boulet des salles de l’Abîme (forcé en 4-04 LES CLOCHES, 4-05 LE LABYRINTHE, 4-07 LE SILENCE et 4-08 LES NOYÉS) : il garde 8 à 13 m à vue (2,2 m/s). Depuis 6 à 16 m, à vue et recharge finie, il s’arrête et télégraphie 1,4 s (anneau 0xd8bc78 de 2,0 m à ses pieds). À la fin : une grosse orbe 0xd8c890 (échelle 2,0, non parable) part vers ta position à cet instant, à 8,5 m/s ; elle inflige 20 dégâts. Elle ne corrige pas sa trajectoire : un pas de côté l’évite. Frappe 0,35 s, récupération 0,9 s, recharge 3,0 à 3,8 s. En Survie, il rejoint le réservoir à la vague 12 (un au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous.',
    counter:
      'Bouge dès que l’anneau 0xd8bc78 s’allume à ses pieds : l’orbe part vers l’endroit où tu étais à la fin des 1,4 s, et elle est lente (8,5 m/s). Elle n’est pas parable : ne reste pas sur sa trajectoire, un pas de côté suffit. 54 PV : une rafale courte suffit.',
    survivalWave: 12,
    fromChapter: 3,
    since: '4-04',
    hp: 54, speed: 2.2, radius: 0.72, height: 2.1, headY: 1.76, headR: 0.34,
    color: 0xd8bc78, corpseColor: 0x2e2618, heal: 22, points: 555, ranged: 1,
    newcomer: true, wave: 'v1.92',
  },
  // CE QU'IL FAIT : géométrie, carré au sol — il garde 8 à 13 m à vue (2,4 m/s) ; depuis 5 à 14 m et à vue, il télégraphie 1,2 s
  // un carré 0xfff4d0 de 4,6 m de côté (demi-côté 2,3 m) centré sur ta position au début de l'armement ; à la fin, 16 dégâts dans le carré.
  { type: 'carreau',
    name: 'LE CARREAU',
    role: 'Géométrie : un carré au sol 0xfff4d0 de 4,6 m de côté se dessine 1,2 s avant de frapper (16 dégâts) — sors du carré',
    tag: 'LE CARREAU — UN CARRÉ AU SOL 0xfff4d0 DE 4,6 m DE CÔTÉ, 1,2 s, 16 DÉGÂTS : SORS DU CARRÉ, PAS DU CERCLE',
    behavior:
      'Dalle des salles du Panthéon (forcé en 5-04 LA NEF BLANCHE, 5-05 LES GRANDES ORGUES, 5-08 LES MARCHES D’OR et 5-09 LE SANCTUAIRE) : il garde 8 à 13 m à vue (2,4 m/s). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 1,2 s un CARRÉ 0xfff4d0 de 4,6 m de côté (demi-côté 2,3 m), tracé au sol par un cadre carré, centré sur ta position au début de l’armement. À la fin : 16 dégâts non parables à toute cible dans le carré (|Δx| ≤ 2,3 m et |Δz| ≤ 2,3 m autour du point verrouillé, |Δy| < 2,6 m). Frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s. En Survie, il rejoint le réservoir à la vague 12 (un au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous.',
    counter:
      'Le carré est large (4,6 m de côté) mais ses coins se voient au sol : le cadre carré 0xfff4d0 est dessiné pendant 1,2 s avant la frappe. Sors du carré, ou passe par un coin : le carré ne tourne pas et ne se déplace plus après le début de l’armement. 50 PV.',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-04',
    hp: 50, speed: 2.4, radius: 0.64, height: 2.0, headY: 1.7, headR: 0.32,
    color: 0xfff4d0, corpseColor: 0x3a3428, heal: 20, points: 550, ranged: 0,
    newcomer: true, wave: 'v1.92',
  },
  // CE QU'IL FAIT : soutien, bouclier temporaire — il garde 9 à 15 m à vue (2,7 m/s) et ne frappe pas ; dès qu'un allié ordinaire à 6,5 m
  // ou moins n'a pas de bouclier, il s'arrête et télégraphie 0,8 s, puis donne un RENFORT de 18 points pendant 8,0 s à trois alliés au plus
  // dans 6,5 m (anneau doré). Recharge 5,0 à 6,2 s.
  { type: 'blinde',
    name: 'LE BLINDEUR',
    role: 'Soutien : bouclier temporaire de 18 points pendant 8,0 s à trois alliés ordinaires dans 6,5 m, recharge 5,0 à 6,2 s — tue-le d’abord',
    tag: 'LE BLINDEUR — BOUCLIER TEMPORAIRE (18 POINTS, 8,0 s) À TROIS ALLIÉS DANS 6,5 m, RECHARGE 5,0 À 6,2 s : TUE-LE D’ABORD',
    behavior:
      'Blindeur des salles de la Machine-Monde (forcé en 6-02 LES GRANDS ROUAGES, 6-03 LA CHAUDIÈRE, 6-07 LE PILON et 6-09 LE VERROU) : il garde 9 à 15 m à vue (2,7 m/s) et ne vise jamais le joueur. Dès que sa recharge est finie et qu’un allié ordinaire vivant (hors gardien de salle, boss, cible et sentinelle, hors lui-même) à 6,5 m ou moins de lui n’a pas déjà de bouclier, il s’arrête et télégraphie 0,8 s (anneau 0x9ae8ff de 3,0 m à ses pieds). À la fin : il donne à trois alliés au plus dans 6,5 m un bouclier temporaire de 18 points pendant 8,0 s (champ renfort, anneau doré 0xffe070 sous chaque allié protégé). Le bouclier absorbe les dégâts avant les PV et retombe au bout de 8,0 s. Frappe 0,35 s, recharge 5,0 à 6,2 s. En Survie, il rejoint le réservoir à la vague 12 (un au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous.',
    counter:
      'Tire-le d’abord : 44 PV, et il ne frappe pas. Pendant les 0,8 s de son anneau 0x9ae8ff, abats-le ou éloigne-toi de ses alliés : le bouclier ne sort que dans les 6,5 m autour de lui. Un allié protégé porte un anneau doré 0xffe070 : son bouclier absorbe 18 points avant ses PV, puis retombe au plus tard après 8,0 s.',
    survivalWave: 12,
    fromChapter: 5,
    since: '6-02',
    hp: 44, speed: 2.7, radius: 0.6, height: 1.95, headY: 1.68, headR: 0.3,
    color: 0x58d8f0, corpseColor: 0x16303a, heal: 19, points: 550, ranged: 0,
    newcomer: true, wave: 'v1.92',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.93)
  // CE QU'IL FAIT : zone qui se referme — il garde 9 à 14 m à vue (1,8 m/s, l'espèce la plus lente des trois). Depuis 5 à 14 m,
  // à vue et recharge finie, il s'arrête et jette une NASSE de 2,4 s : un anneau 0xc8a8ff se referme de 6,0 m à 0,8 m autour de ta
  // position verrouillée au début de l'armement. À la fin, 18 dégâts non parables à toute cible encore dans les 6,0 m du point verrouillé.
  { type: 'nasse',
    name: 'LA NASSE',
    role: 'Zone qui se referme : un anneau 0xc8a8ff se referme de 6,0 m à 0,8 m en 2,4 s ; 18 dégâts dans les 6,0 m — sors de la nasse',
    tag: 'LA NASSE — ANNEAU 0xc8a8ff QUI SE REFERME DE 6,0 m À 0,8 m EN 2,4 s, 18 DÉGÂTS DANS LES 6,0 m : SORS DE LA NASSE',
    behavior:
      'Fileuse des salles du Panthéon (forcé en 5-04 LA NEF BLANCHE, 5-06 LA COURONNE, 5-08 LES MARCHES D’OR et 5-10 L’ŒIL DE DIEU) : elle garde 9 à 14 m à vue (1,8 m/s). Depuis 5 à 14 m, à vue et recharge finie, elle s’arrête et télégraphie 2,4 s une NASSE : un anneau 0xc8a8ff centré sur ta position au début de l’armement se referme de 6,0 m à 0,8 m (le rayon suit le temps restant). À la fin : 18 dégâts non parables à toute cible encore dans les 6,0 m du point verrouillé (|Δy| < 2,6 m) ; dehors, aucun dégât. Frappe 0,35 s, récupération 1,0 s, recharge 3,6 à 4,4 s. En Survie, elle rejoint le réservoir à la vague 12 (une au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous.',
    counter:
      'La nasse se referme lentement (2,4 s) autour de l’endroit où tu étais : marche ou dash hors des 6,0 m avant la fin. L’anneau 0xc8a8ff montre le rayon qui diminue ; il ne se déplace plus après le début de l’armement. 52 PV, et elle est lente (1,8 m/s) : une rafale courte suffit.',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-04',
    hp: 52, speed: 1.8, radius: 0.62, height: 1.9, headY: 1.62, headR: 0.3,
    color: 0xd0a8ff, corpseColor: 0x2a2040, heal: 21, points: 550, ranged: 0,
    newcomer: true, wave: 'v1.93',
  },
  // CE QU'IL FAIT : tir chargé — il garde 9 à 14 m à vue (2,5 m/s). Depuis 6 à 15 m, à vue et recharge finie, il s'arrête et charge
  // 1,6 s (anneau 0xffd870 qui grandit à ses pieds) ; à la fin il tire UN trait 0xffe070 à 16 m/s, PARABLE, 15 dégâts. Fenêtre de
  // parade : le trait est parable ; fenêtre d'esquive : 1,6 s de charge visible.
  { type: 'amorce',
    name: 'L’AMORCE',
    role: 'Tir chargé : 1,6 s de charge visible (anneau 0xffd870) puis un trait 0xffe070 parable à 16 m/s (15 dégâts) — pare ou esquive',
    tag: 'L’AMORCE — 1,6 s DE CHARGE VISIBLE PUIS UN TRAIT 0xffe070 PARABLE À 16 m/s (15 DÉGÂTS) : PARE OU ESQUIVE',
    behavior:
      'Amorceuse des salles de la Machine-Monde (forcée en 6-04 LE CONVOYEUR CÉLESTE, 6-05 L’HORLOGE MÈRE, 6-08 LA DYNAMO et 6-10 LE CŒUR DE LA MACHINE) : elle garde 9 à 14 m à vue (2,5 m/s). Depuis 6 à 15 m, à vue et recharge finie, elle s’arrête et charge 1,6 s : un anneau 0xffd870 grandit à ses pieds de 0,8 m à 1,8 m. À la fin : un trait 0xffe070 (échelle 1,2) part à 16 m/s vers ta position avec une légère avance (0,2 s), 15 dégâts, PARABLE. Frappe 0,3 s, récupération 0,9 s, recharge 2,8 à 3,6 s. En Survie, elle rejoint le réservoir à la vague 12 (une au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous.',
    counter:
      'La charge de 1,6 s est la fenêtre : l’anneau 0xffd870 grandit à ses pieds, puis le trait part. Fais face et pare au bon moment pour le renvoyer (il est parable), ou dash de côté : il vise la position de la fin de la charge, pas ton futur trajet. 46 PV.',
    survivalWave: 12,
    fromChapter: 5,
    since: '6-04',
    hp: 46, speed: 2.5, radius: 0.58, height: 2.0, headY: 1.72, headR: 0.3,
    color: 0xffd870, corpseColor: 0x3a2e14, heal: 19, points: 555, ranged: 1,
    newcomer: true, wave: 'v1.93',
  },
  // CE QU'IL FAIT : mêlée à deux temps — il fonce (3,0 m/s) jusqu'à 3,4 m, arme une FEINTE de 0,45 s (anneau 0xffb0e0, AUCUN dégât),
  // puis la vraie frappe de 0,55 s (anneau 0xff4ab8) : 18 dégâts dans 2,8 m. Le rythme change : ne bouge pas sur la feinte.
  { type: 'contretemps',
    name: 'LE CONTRETEMPS',
    role: 'Mêlée à deux temps : feinte de 0,45 s sans dégât (anneau 0xffb0e0) puis vraie frappe de 0,55 s (anneau 0xff4ab8, 18 dégâts dans 2,8 m)',
    tag: 'LE CONTRETEMPS — FEINTE 0,45 s SANS DÉGÂT PUIS VRAIE FRAPPE 0,55 s (18 DÉGÂTS DANS 2,8 m) : LE RYTHME CHANGE',
    behavior:
      'Duelliste des salles de la Porte de Cuivre (forcé en 7-03 LA FONTE DES CLOCHES, 7-05 LA SALLE DES SERRURES, 7-07 LE LABYRINTHE D’ÉTAIN et 7-08 LA FORGE DES PORTES) : il fonce sur toi à 3,0 m/s. À 3,4 m ou moins, il s’arrête et joue en deux temps : d’abord une FEINTE de 0,45 s (anneau 0xffb0e0 de 2,8 m, AUCUN dégât), puis la vraie frappe de 0,55 s (anneau 0xff4ab8 de 2,8 m) qui inflige 18 dégâts non parables dans les 2,8 m (|Δy| < 2,6 m). Frappe 0,3 s, récupération 0,9 s, recharge 1,8 à 2,4 s. En Survie, il rejoint le réservoir à la vague 12 (un au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous.',
    counter:
      'La feinte change de couleur : anneau 0xffb0e0 pendant 0,45 s, aucun dégât ; la vraie frappe passe à l’anneau 0xff4ab8 pendant 0,55 s. Ne dash pas sur la feinte : garde ton dash pour la frappe, ou recule hors des 2,8 m. 56 PV, mais 3,0 m/s : tue-le à distance.',
    survivalWave: 12,
    fromChapter: 6,
    since: '7-03',
    hp: 56, speed: 3.0, radius: 0.66, height: 2.1, headY: 1.8, headR: 0.32,
    color: 0xff8ad8, corpseColor: 0x3a1c30, heal: 22, points: 560, ranged: 0,
    newcomer: true, wave: 'v1.93',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.94)
  // CE QU'IL FAIT : cercle qui ne frappe que dans ton dos — elle garde 9 à 14 m à vue (2,6 m/s). Depuis 5 à 14 m, à vue et recharge finie,
  // elle s'arrête et télégraphie 1,25 s un disque 0x9fe8a0 de 3,6 m centré sur ta position verrouillée. À la fin : 16 dégâts non parables
  // à toute cible encore dans les 3,6 m SEULEMENT si elle ne la regarde plus (tu lui tournes le dos) ; de face, aucun dégât.
  { type: 'vigie',
    name: 'LA VIGIE',
    role: 'Cercle dans ton dos : disque 0x9fe8a0 de 3,6 m, 1,25 s ; 16 dégâts seulement si tu lui tournes le dos — garde-la face à toi',
    tag: 'LA VIGIE — DISQUE 0x9fe8a0 DE 3,6 m, 1,25 s, 16 DÉGÂTS SEULEMENT SI TU LUI TOURNES LE DOS : GARDE-LA FACE À TOI',
    behavior:
      'Guetteuse du Prélude (forcée en 1-02 LES CENDRES, 1-05 LE DÉTROIT, 1-07 LES FOURCHES et 1-08 LE VENTRE) : elle garde 9 à 14 m à vue (2,6 m/s). Depuis 5 à 14 m, à vue et recharge finie, elle s’arrête et télégraphie 1,25 s un disque 0x9fe8a0 de 3,6 m centré sur ta position au début de l’armement. À la fin : 16 dégâts non parables à toute cible encore dans les 3,6 m (|Δy| < 2,6 m) qui ne la regarde plus — pour le joueur, son regard (hémisphère de 180° devant lui) ne contient plus LA VIGIE ; de face, aucun dégât. Frappe 0,35 s, récupération 0,9 s, recharge 3,0 à 3,8 s. En Survie, elle rejoint le réservoir à la vague 12 (une au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous.',
    counter:
      'Le disque 0x9fe8a0 se pose à l’endroit où tu étais : tant que tu gardes LA VIGIE dans ton champ de vision à la fin des 1,25 s, il ne te fait rien, même si tu restes dedans. Ne lui tourne pas le dos pendant l’armement : recule en marche arrière ou sors des 3,6 m. 44 PV.',
    survivalWave: 12,
    fromChapter: 0,
    since: '1-02',
    hp: 44, speed: 2.6, radius: 0.56, height: 1.85, headY: 1.6, headR: 0.28,
    color: 0x9fe8a0, corpseColor: 0x1e3a24, heal: 19, points: 545, ranged: 0,
    newcomer: true, wave: 'v1.94',
  },
  // CE QU'IL FAIT : télégraphe qui s'éteint avant la frappe — elle garde 9 à 14 m à vue (2,0 m/s). Depuis 5 à 14 m, à vue et recharge finie,
  // elle s'arrête et télégraphie 1,1 s un disque 0xffb070 de 3,8 m au point verrouillé ; le disque s'éteint sans blesser, puis 0,5 s plus tard
  // la frappe tombe au même endroit : 17 dégâts dans les 3,8 m — ne reviens pas dans le cercle éteint.
  { type: 'cendre',
    name: 'LA CENDRE',
    role: 'Cercle éteint puis frappe en retard : disque 0xffb070 de 3,8 m, 1,1 s ; le disque s’éteint, 0,5 s plus tard 17 dégâts au même endroit — ne reviens pas dedans',
    tag: 'LA CENDRE — DISQUE 0xffb070 DE 3,8 m, 1,1 s, PUIS LE DISQUE S’ÉTEINT ET LA FRAPPE TOMBE 0,5 s PLUS TARD (17 DÉGÂTS) : NE REVIENS PAS DANS LE CERCLE',
    behavior:
      'Braise de la Fournaise (forcée en 3-02 LES BRAISES, 3-03 LE CREUSET, 3-07 LE MARTEAU et 3-10 CŒUR DU FOUR) : elle garde 9 à 14 m à vue (2,0 m/s). Depuis 5 à 14 m, à vue et recharge finie, elle s’arrête et télégraphie 1,1 s un disque 0xffb070 de 3,8 m centré sur ta position au début de l’armement. À la fin des 1,1 s, le disque s’éteint sans blesser personne ; 0,5 s plus tard, la frappe tombe au même endroit : 17 dégâts non parables à toute cible encore dans les 3,8 m du point verrouillé (|Δy| < 2,6 m). Frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s. En Survie, elle rejoint le réservoir à la vague 12 (une au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous.',
    counter:
      'Le cercle qui s’éteint ne veut pas dire « fini » : c’est le piège. Après l’extinction du disque 0xffb070, attends encore 0,5 s avant de revenir dans les 3,8 m, ou reste dehors. 50 PV, 2,0 m/s : une rafale courte suffit.',
    survivalWave: 12,
    fromChapter: 2,
    since: '3-02',
    hp: 50, speed: 2.0, radius: 0.6, height: 1.95, headY: 1.66, headR: 0.3,
    color: 0xffb070, corpseColor: 0x3a2412, heal: 20, points: 555, ranged: 0,
    newcomer: true, wave: 'v1.94',
  },
  // CE QU'IL FAIT : cercle qui ne frappe que si tu te caches — il garde 9 à 14 m à vue (3,1 m/s). Depuis 5 à 14 m, à vue et recharge finie,
  // il s'arrête et télégraphie 1,35 s un disque 0xffe0b0 de 3,8 m au point verrouillé. À la fin : 18 dégâts non parables dans les 3,8 m
  // SEULEMENT si la ligne de vue entre lui et toi est coupée (obstacle, mur, pilier) ; à découvert, aucun dégât.
  { type: 'guetapens',
    name: 'LE GUET-APENS',
    role: 'Cercle qui frappe si tu te caches : disque 0xffe0b0 de 3,8 m, 1,35 s ; 18 dégâts seulement si la ligne de vue est coupée entre lui et toi — reste à découvert',
    tag: 'LE GUET-APENS — DISQUE 0xffe0b0 DE 3,8 m, 1,35 s, 18 DÉGÂTS SEULEMENT SI LA LIGNE DE VUE EST COUPÉE : RESTE À DÉCOUVERT',
    behavior:
      'Traître de la Porte de Cuivre (forcé en 7-02 LES PASSAGES, 7-04 LE PONT DE LAMES, 7-09 LE GRAND PASSAGE et 7-10 LA PORTE DE CUIVRE) : il garde 9 à 14 m à vue (3,1 m/s). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 1,35 s un disque 0xffe0b0 de 3,8 m centré sur ta position au début de l’armement. À la fin : 18 dégâts non parables à toute cible encore dans les 3,8 m (|Δy| < 2,6 m) SEULEMENT si la ligne de vue entre lui et la cible est coupée à cet instant (mur, pilier, bloc ou décor solide) ; à découvert, aucun dégât. Frappe 0,35 s, récupération 0,9 s, recharge 3,0 à 3,8 s. En Survie, il rejoint le réservoir à la vague 12 (un au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous.',
    counter:
      'Le disque 0xffe0b0 ne frappe que ceux qui se cachent : reste dans sa ligne de vue jusqu’à la fin des 1,35 s, même dans le disque, et il ne te fera rien. Si un mur ou un pilier coupe la vue, sors des 3,8 m avant la frappe. 54 PV, 3,1 m/s : tue-le à distance.',
    survivalWave: 12,
    fromChapter: 6,
    since: '7-02',
    hp: 54, speed: 3.1, radius: 0.6, height: 2.0, headY: 1.72, headR: 0.3,
    color: 0xffe0b0, corpseColor: 0x3a2a18, heal: 22, points: 565, ranged: 0,
    newcomer: true, wave: 'v1.94',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.95)
  // CE QU'IL FAIT : cercle à briser — il garde 9 à 14 m à vue (2,3 m/s). Depuis 5 à 14 m, à vue et recharge finie, il
  // s'arrête et télégraphie 1,4 s un disque 0x5ac8ff de 3,4 m centré sur ta position verrouillée. Pendant l'armement, le
  // joueur peut briser le disque : s'il tire (player.shotSeq) en visant le centre du disque (écart de 12° au plus entre
  // son regard et la direction du centre, 16 m au plus), le disque éclate sans blesser personne. Sinon, à la fin : 15
  // dégâts non parables à toute cible encore dans les 3,4 m (|Δy| < 2,6 m).
  { type: 'coffre',
    name: 'LE COFFRE',
    role: 'Cercle à briser : disque 0x5ac8ff de 3,4 m, 1,4 s ; 15 dégâts — vise le centre du disque et tire pendant l’armement pour le briser',
    tag: 'LE COFFRE — DISQUE 0x5ac8ff DE 3,4 m, 1,4 s, 15 DÉGÂTS : VISE LE DISQUE ET TIRE PENDANT L’ARMEMENT POUR LE BRISER',
    behavior:
      'Coffre-fort du Coffre (forcé en 2-02 SALLE DES COMPTES, 2-05 ARCHIVES FROIDES, 2-06 LE PÉAGE et 2-10 LE BUTIN) : il garde 9 à 14 m à vue (2,3 m/s). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 1,4 s un disque 0x5ac8ff de 3,4 m centré sur ta position au début de l’armement. Pendant ces 1,4 s, le disque peut être brisé : au premier tir du joueur (player.shotSeq) dont le regard, à cet instant, pointe vers le centre du disque à 12° près (et à 16 m au plus), la serrure saute et le disque éclate sans blesser personne. Sans tir valable, à la fin des 1,4 s : 15 dégâts non parables à toute cible encore dans les 3,4 m (|Δy| < 2,6 m). Frappe 0,35 s, récupération 0,9 s, recharge 2,8 à 3,6 s. En Survie, il rejoint le réservoir à la vague 12 (un au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous ; un disque brisé ne blesse ni l’hôte ni l’invité.',
    counter:
      'Le disque 0x5ac8ff a une serrure : pendant les 1,4 s, vise son centre et tire une balle pour le briser (aucun dégât pour personne). Sinon, sors des 3,4 m avant la fin. 48 PV, 2,3 m/s : deux ou trois balles bien placées et il tombe.',
    survivalWave: 12,
    fromChapter: 1,
    since: '2-02',
    hp: 48, speed: 2.3, radius: 0.58, height: 1.9, headY: 1.6, headR: 0.29,
    color: 0x5ac8ff, corpseColor: 0x1c3a4a, heal: 20, points: 545, ranged: 0,
    newcomer: true, wave: 'v1.95',
  },
  // CE QU'IL FAIT : géométrie, un LOSANGE — il garde 9 à 14 m à vue (2,2 m/s). Depuis 5 à 14 m, à vue et recharge finie,
  // il s'arrête et télégraphie 1,25 s un losange 0xc0a0ff de 5,4 m de diagonale (demi-diagonale 2,7 m) centré sur ta
  // position verrouillée : à la fin 16 dégâts non parables dans le losange (|Δx| + |Δz| ≤ 2,7 m) ; les coins du carré de
  // 5,4 m de côté sont sûrs.
  { type: 'glas',
    name: 'LE GLAS',
    role: 'Géométrie : un LOSANGE 0xc0a0ff de 5,4 m de diagonale (2,7 m sur chaque axe), 1,25 s, 16 dégâts — les coins du carré de 5,4 m sont sûrs',
    tag: 'LE GLAS — LOSANGE 0xc0a0ff DE 5,4 m DE DIAGONALE, 1,25 s, 16 DÉGÂTS : LES COINS DU CARRÉ DE 5,4 m SONT SÛRS',
    behavior:
      'Cloche de L’Abîme (forcé en 4-02 LES FOSSES, 4-03 LE LAC NOIR, 4-09 LA DERNIÈRE PORTE et 4-10 LE CŒUR DE L’ABÎME) : il garde 9 à 14 m à vue (2,2 m/s). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 1,25 s un losange 0xc0a0ff de 5,4 m de diagonale (2,7 m du centre sur chaque axe) centré sur ta position au début de l’armement ; le télégraphe est un cadre carré de 3,8 m de côté tourné de 45° (7e champ = 3 dans groundRings). À la fin : 16 dégâts non parables à toute cible dans le losange (|x − lockX| + |z − lockZ| ≤ 2,7 m, |Δy| < 2,6 m). Les coins du carré de 5,4 m de côté qui contient le losange (à plus de 2,7 m sur x ou z) sont sûrs. Frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s. En Survie, il rejoint le réservoir à la vague 12 (un au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous et le losange est diffusé par tg.',
    counter:
      'Le losange se lit : le danger forme un losange, pas un carré. Recule sur un axe (x ou z) jusqu’à 2,7 m du centre : c’est dehors. Ou place-toi dans un coin du carré circonscrit (2,7 m sur x ET 2,7 m sur z) : le coin est sûr. 46 PV, 2,2 m/s.',
    survivalWave: 12,
    fromChapter: 3,
    since: '4-02',
    hp: 46, speed: 2.2, radius: 0.58, height: 1.9, headY: 1.6, headR: 0.29,
    color: 0xc0a0ff, corpseColor: 0x2a1c44, heal: 21, points: 555, ranged: 0,
    newcomer: true, wave: 'v1.95',
  },
  // CE QU'IL FAIT : onde d'orgueil — il garde 9 à 14 m à vue (2,6 m/s). Depuis 5 à 14 m, à vue et recharge finie, il
  // s'arrête et télégraphie 1,3 s un disque 0xffe08a de 4,0 m au point verrouillé. À la fin : 16 dégâts non parables dans
  // les 4,0 m, sauf au joueur qui glisse (glissade, player.sliding) à cet instant : l'onde passe au-dessus de lui.
  { type: 'pantheon',
    name: 'LE PANTHÉON',
    role: 'Onde d’orgueil : disque 0xffe08a de 4,0 m, 1,3 s, 16 dégâts — glisse (glissade) au moment de la frappe pour passer dessous',
    tag: 'LE PANTHÉON — ONDE D’ORGUEIL : DISQUE 0xffe08a DE 4,0 m, 1,3 s, 16 DÉGÂTS ; GLISSE (GLISSADE) AU MOMENT DE LA FRAPPE POUR PASSER DESSOUS',
    behavior:
      'Statue du Panthéon (forcé en 5-02 LES COLONNES, 5-03 LE CHŒUR DE MARBRE, 5-07 LE TRÔNE VIDE et 5-10 L’ŒIL DE DIEU) : elle garde 9 à 14 m à vue (2,6 m/s). Depuis 5 à 14 m, à vue et recharge finie, elle s’arrête et télégraphie 1,3 s un disque 0xffe08a de 4,0 m centré sur ta position au début de l’armement. À la fin : 16 dégâts non parables à toute cible encore dans les 4,0 m (|Δy| < 2,6 m), sauf au joueur en pleine glissade à cet instant (player.sliding : l’onde passe au-dessus de lui) — l’invité, qui ne glisse pas pour l’hôte, est touché s’il est dans le disque. Frappe 0,35 s, récupération 0,9 s, recharge 3,0 à 3,8 s. En Survie, elle rejoint le réservoir à la vague 12 (une au plus par vague, deux dès la vague 16). En coop, l’hôte calcule pour tous ; le disque est diffusé par tg.',
    counter:
      'L’onde 0xffe08a de 4,0 m balaie à hauteur d’homme : au moment de la frappe, entre en glissade (maintiens la glissade lancée à plus de 3,2 m/s) et elle passe au-dessus de toi, même au centre du disque. Sinon, sors des 4,0 m. 56 PV, 2,6 m/s : la plus résistante des trois.',
    survivalWave: 12,
    fromChapter: 4,
    since: '5-02',
    hp: 56, speed: 2.6, radius: 0.6, height: 2.0, headY: 1.72, headR: 0.3,
    color: 0xffe08a, corpseColor: 0x3a2e14, heal: 23, points: 560, ranged: 0,
    newcomer: true, wave: 'v1.95',
  },
  // ----------------------------------------------------------- NOUVELLES ESPÈCES (v1.96)
  // CE QU'IL FAIT : bandes à l'échelle de la salle — elle garde 9 à 14 m à vue (2,4 m/s). Depuis 5 à 14 m, à vue et recharge
  // finie, elle s'arrête et télégraphie 1,5 s deux bandes 0xff7a5a de 2,2 m de large qui traversent toute la salle sur x
  // (demi-longueur 14 m), centrées sur ta position verrouillée, avec un couloir sûr de 2,4 m au centre. À la fin : 14 dégâts
  // non parables dans l'une des deux bandes (1,2 m ≤ |Δz| ≤ 3,4 m, |Δy| < 2,6 m).
  { type: 'persienne',
    name: 'LA PERSIENNE',
    role: 'Bandes plein mur : deux bandes 0xff7a5a de 2,2 m de large traversent la salle sur x, 1,5 s, 14 dégâts — le couloir sûr de 2,4 m au centre',
    tag: 'LA PERSIENNE — DEUX BANDES 0xff7a5a DE 2,2 m DE LARGE SUR TOUTE LA SALLE, 1,5 s, 14 DÉGÂTS : LE COULOIR DE 2,4 m AU CENTRE EST SÛR',
    behavior:
      'Persienne du Prélude (forcée en 1-02 LES CENDRES, 1-05 LE DÉTROIT, 1-07 LES FOURCHES et 1-08 LE VENTRE) : elle garde 9 à 14 m à vue (2,4 m/s). Depuis 5 à 14 m, à vue et recharge finie, elle s’arrête et télégraphie 1,5 s deux bandes 0xff7a5a de 2,2 m de large qui traversent toute la salle sur x (demi-longueur 14 m), centrées sur ta position au début de l’armement : elles laissent un couloir sûr de 2,4 m au centre (|Δz| < 1,2 m par rapport au point verrouillé). À la fin : 14 dégâts non parables à toute cible dans l’une des deux bandes (1,2 m ≤ |Δz| ≤ 3,4 m, |Δy| < 2,6 m). Frappe 0,35 s, récupération 0,9 s, recharge 2,8 à 3,6 s. En Survie, elle rejoint le réservoir à la vague 13. En coop, l’hôte calcule pour tous ; les deux bandes sont diffusées par tg.',
    counter:
      'Reste dans le couloir de 2,4 m au centre (|Δz| < 1,2 m) ou sors au-delà de 3,4 m de part et d’autre du point verrouillé : les bandes ne touchent que de 1,2 à 3,4 m. 50 PV, 2,4 m/s.',
    survivalWave: 13,
    fromChapter: 0,
    since: '1-02',
    hp: 50, speed: 2.4, radius: 0.58, height: 1.95, headY: 1.65, headR: 0.3,
    color: 0xff7a5a, corpseColor: 0x3a1e18, heal: 21, points: 550, ranged: 0,
    newcomer: true, wave: 'v1.96',
  },
  // CE QU'IL FAIT : zone qui grandit — elle garde 9 à 14 m à vue (2,2 m/s). Depuis 5 à 14 m, à vue et recharge finie, elle
  // s'arrête et télégraphie 1,6 s un disque 0x9fd8ff centré sur ta position verrouillée, dont le rayon grandit de 1,2 m à
  // 4,8 m. À la fin : 15 dégâts non parables à toute cible encore dans les 4,8 m (|Δy| < 2,6 m).
  { type: 'montee',
    name: 'LA MONTÉE',
    role: 'Zone qui grandit : disque 0x9fd8ff qui passe de 1,2 m à 4,8 m de rayon en 1,6 s, 15 dégâts — sors des 4,8 m avant la fin',
    tag: 'LA MONTÉE — DISQUE 0x9fd8ff QUI GRANDIT DE 1,2 m À 4,8 m DE RAYON EN 1,6 s, 15 DÉGÂTS : SORS DES 4,8 m AVANT LA FIN',
    behavior:
      'Marche du Panthéon (forcée en 5-02 LES COLONNES, 5-03 LE CHŒUR DE MARBRE, 5-07 LE TRÔNE VIDE et 5-10 L’ŒIL DE DIEU) : elle garde 9 à 14 m à vue (2,2 m/s). Depuis 5 à 14 m, à vue et recharge finie, elle s’arrête et télégraphie 1,6 s un disque 0x9fd8ff centré sur ta position au début de l’armement, dont le rayon grandit de 1,2 m à 4,8 m pendant les 1,6 s. À la fin : 15 dégâts non parables à toute cible encore dans les 4,8 m (|Δy| < 2,6 m). Frappe 0,35 s, récupération 0,9 s, recharge 3,0 à 3,8 s. En Survie, elle rejoint le réservoir à la vague 13. En coop, l’hôte calcule pour tous ; le disque est diffusé par tg.',
    counter:
      'Le disque grandit jusqu’à 4,8 m : recule ou dash hors des 4,8 m avant la fin des 1,6 s. Le centre n’est jamais sûr. 54 PV, 2,2 m/s.',
    survivalWave: 13,
    fromChapter: 4,
    since: '5-02',
    hp: 54, speed: 2.2, radius: 0.58, height: 1.95, headY: 1.65, headR: 0.3,
    color: 0x9fd8ff, corpseColor: 0x1c3040, heal: 22, points: 555, ranged: 0,
    newcomer: true, wave: 'v1.96',
  },
  // CE QU'IL FAIT : pulsations répétées — il garde 9 à 14 m à vue (2,6 m/s). Depuis 5 à 14 m, à vue et recharge finie, il
  // s'arrête et enchaîne trois pulsations d'anneau 0x7dffc8 de 3,0 m de rayon centrées sur lui : chacune s'arme 0,55 s puis
  // inflige 9 dégâts non parables dans les 3,0 m (|Δy| < 2,6 m) ; 0,5 s séparent deux pulsations.
  { type: 'sifflet',
    name: 'LE SIFFLET',
    role: 'Pulsations répétées : trois anneaux 0x7dffc8 de 3,0 m de rayon, 0,55 s d’armement chacun, 9 dégâts, 0,5 s d’écart entre deux pulsations',
    tag: 'LE SIFFLET — TROIS PULSATIONS D’ANNEAU 0x7dffc8 DE 3,0 m DE RAYON, 0,55 s D’ARMEMENT, 9 DÉGÂTS, 0,5 s D’ÉCART',
    behavior:
      'Sifflet de la Machine-Monde (forcé en 6-02 LES GRANDS ROUAGES, 6-03 LA CHAUDIÈRE, 6-05 L’HORLOGE MÈRE et 6-08 LA DYNAMO) : il garde 9 à 14 m à vue (2,6 m/s). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et enchaîne trois pulsations d’anneau 0x7dffc8 de 3,0 m de rayon centrées sur lui : chacune s’arme 0,55 s, puis inflige 9 dégâts non parables à toute cible dans les 3,0 m (|Δy| < 2,6 m) ; 0,5 s séparent deux pulsations, sans anneau armé. Après la troisième : récupération 0,9 s de frappe pleinement ouverte, recharge 2,6 à 3,4 s. En Survie, il rejoint le réservoir à la vague 13. En coop, l’hôte calcule pour tous ; l’anneau est diffusé par tg.',
    counter:
      'Trois pulsations de suite : reste hors des 3,0 m autour de lui pendant les trois armements ; les 0,5 s d’écart ne blessent pas. 46 PV, 2,6 m/s.',
    survivalWave: 13,
    fromChapter: 5,
    since: '6-02',
    hp: 46, speed: 2.6, radius: 0.58, height: 1.85, headY: 1.55, headR: 0.28,
    color: 0x7dffc8, corpseColor: 0x183a30, heal: 20, points: 545, ranged: 0,
    newcomer: true, wave: 'v1.96',
  },
];

export const ENEMY_ROSTER_BY_TYPE: Record<RegularEnemyType, EnemyRosterEntry> = ENEMY_ROSTER.reduce(
  (acc, entry) => {
    acc[entry.type] = entry;
    return acc;
  },
  {} as Record<RegularEnemyType, EnemyRosterEntry>,
);

/** Les 9 espèces ajoutées par les vagues v1.16, v1.18 et v1.21 (marquées `newcomer`). */
export const NEW_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.newcomer).map((e) => e.type);

/** Les 2 espèces ajoutées par la vague v1.18. */
export const V118_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.18').map((e) => e.type);

/** Les 2 espèces ajoutées par la vague v1.21 (MINEUR et BOBINE). */
export const V121_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.21').map((e) => e.type);

/** Les 4 espèces ajoutées par la vague v1.22 (FOUISSEUR, SOSIE, AIMANT, CARILLON). */
export const V122_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.22').map((e) => e.type);

/** v1.24 — L'espèce ajoutée par la vague v1.24 (FONDEUR, La Porte de Cuivre). */
export const V124_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.24').map((e) => e.type);

/** v1.26 — Les quatre espèces ajoutées par la vague v1.26 (HARPON, PENDU, RICOCHEUR, PAVIOS). */
export const V126_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.26').map((e) => e.type);

/** v1.27 — Les quatre espèces ajoutées par la vague v1.27 (GÉMEAU, OUVREUR, ÉPINE, NOCTURNE). */
export const V127_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.27').map((e) => e.type);

/** v1.29 — Les quatre espèces ajoutées par la vague v1.29 (RAFALE, SOURICIÈRE, BOUCLIER, SOUFFLET). */
export const V129_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.29').map((e) => e.type);

/** v1.31 — Les deux espèces ajoutées par la vague v1.31 (JOUTEUR, JETEUR). */
export const V131_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.31').map((e) => e.type);

/** v1.32 — Les deux espèces ajoutées par la vague v1.32 (REMPART, VENTOUSE). */
export const V132_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.32').map((e) => e.type);

/** v1.42 — Les deux espèces ajoutées par la vague v1.42 (SOUDEUR, MARTELEUR). */
export const V142_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.42').map((e) => e.type);

/** v1.43 — Les trois espèces ajoutées par la vague v1.43 (BONDISSEUR, LUCARNE, TENAILLE). */
export const V143_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.43').map((e) => e.type);

/** v1.44 — Les trois espèces ajoutées par la vague v1.44 (GUETTEUR, BOURRON, CROCHETEUR). */
export const V144_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.44').map((e) => e.type);

/** v1.46 — Les quatre espèces ajoutées par la vague v1.46 (RIVETEUR, PORTE-SCEAU, BASCULEUR, CLAIRON). */
export const V146_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.46').map((e) => e.type);

/** v1.47 — Les quatre espèces ajoutées par la vague v1.47 (REPIQUEUR, LA SOUFFLERIE, LE CLOU, LE TISSERAND). */
export const V147_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.47').map((e) => e.type);

/** v1.48 — Les quatre espèces ajoutées par la vague v1.48 (LA PRIEURE, LE VOLANT, LE SCELLEUR, LA COULÉE). */
export const V148_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.48').map((e) => e.type);

/** v1.51 — Les quatre espèces ajoutées par la vague v1.51 (LE RÉPÉTEUR, LE PERFORATEUR, L’ACCUMULATEUR, LE GRAVEUR). */
export const V151_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.51').map((e) => e.type);

/** v1.53 — Les deux espèces ajoutées par la vague v1.53 (LE BALAYEUR, LA CLOISON). */
export const V153_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.53').map((e) => e.type);

/** v1.54 — Les deux espèces ajoutées par la vague v1.54 (LE MIROIR, LA LOUPE). */
export const V154_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.54').map((e) => e.type);

/** v1.55 — Les deux espèces ajoutées par la vague v1.55 (LE PESE-OR, LA SOUPAPE). */
export const V155_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.55').map((e) => e.type);

/** v1.58 — Les deux espèces ajoutées par la vague v1.58 (L’ENRAYEUR, LE SUINTEMENT). */
export const V158_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.58').map((e) => e.type);

/** v1.59 — Les deux espèces ajoutées par la vague v1.59 (LE BOUTOIR, LA RONDE). */
export const V159_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.59').map((e) => e.type);

/** v1.60 — Les deux espèces ajoutées par la vague v1.60 (LE MORTIER, LE CHANTRE). */
export const V160_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.60').map((e) => e.type);

/** v1.61 — Les deux espèces ajoutées par la vague v1.61 (LE RODEUR, LE PHARE). */
export const V161_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.61').map((e) => e.type);

/** v1.63 — Les deux espèces ajoutées par la vague v1.63 (LE PIVOT, L’ENTRAVE). */
export const V163_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.63').map((e) => e.type);

/** v1.64 — Les deux espèces ajoutées par la vague v1.64 (L’ÉCHO, L’ÉCUEIL). */
export const V164_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.64').map((e) => e.type);

/** v1.65 — Les deux espèces ajoutées par la vague v1.65 (LE PISTEUR, L’ÉVENTAIL). */
export const V165_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.65').map((e) => e.type);

/** v1.66 — Les deux espèces ajoutées par la vague v1.66 (L’AURÉOLE, LE DEVIN). */
export const V166_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.66').map((e) => e.type);

/** v1.67 — Les deux espèces ajoutées par la vague v1.67 (LE PROJECTEUR, LE VITRAIL). */
export const V167_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.67').map((e) => e.type);

/** v1.68 — Les deux espèces ajoutées par la vague v1.68 (LE BÛCHER, LE DÉDOUBLÉ). */
export const V168_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.68').map((e) => e.type);

/** v1.69 — Les deux espèces ajoutées par la vague v1.69 (LA TRAPPE, LE TOURNIQUET). */
export const V169_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.69').map((e) => e.type);

/** v1.70 — L'espèce ajoutée par la vague v1.70 (LA GLU). */
export const V170_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.70').map((e) => e.type);

/** v1.72 — Les deux espèces ajoutées par la vague v1.72 (LE VERGLAS, LA VOÛTE). */
export const V172_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.72').map((e) => e.type);

/** v1.73 — Les deux espèces ajoutées par la vague v1.73 (LE CRIBLE, L’ENTONNOIR). */
export const V173_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.73').map((e) => e.type);

/** v1.74 — Les deux espèces ajoutées par la vague v1.74 (LA BRIDE, LA CHAPELLE). */
export const V174_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.74').map((e) => e.type);

/** v1.75 — Les deux espèces ajoutées par la vague v1.75 (L’ÉTAU, L’ARGUS). */
export const V175_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.75').map((e) => e.type);

/** v1.76 — Les deux espèces ajoutées par la vague v1.76 (LES CISEAUX, LA GIRANDOLE). */
export const V176_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.76').map((e) => e.type);

/** v1.77 — Les deux espèces ajoutées par la vague v1.77 (LA NICHE, LE BASILIC). */
export const V177_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.77').map((e) => e.type);

/** v1.78 — Les deux espèces ajoutées par la vague v1.78 (LE RESSAC, L’ÉTREINTE). */
export const V178_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.78').map((e) => e.type);

/** v1.79 — Les deux espèces ajoutées par la vague v1.79 (LE SIPHON, LE TISON). */
export const V179_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.79').map((e) => e.type);

/** v1.80 — Les deux espèces ajoutées par la vague v1.80 (LE FILET, LE VAN). */
export const V180_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.80').map((e) => e.type);

/** v1.81 — Les deux espèces ajoutées par la vague v1.81 (LA SÈVE, L’ÉTOUPE). */
export const V181_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.81').map((e) => e.type);

/** v1.82 — Les deux espèces ajoutées par la vague v1.82 (LA SECOUSSE, LE MUET). */
export const V182_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.82').map((e) => e.type);

/** v1.83 — Les trois espèces ajoutées par la vague v1.83 (LA LICE, LE BOULET, LE MENEUR). */
export const V183_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.83').map((e) => e.type);

/** v1.84 — Les trois espèces ajoutées par la vague v1.84 (LE PLANTON, LE CHAROGNARD, LA FEINTE). */
export const V184_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.84').map((e) => e.type);

/** v1.85 — Les trois espèces ajoutées par la vague v1.85 (LA RANCUNE, LA DÎME, LE CORTÈGE). */
export const V185_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.85').map((e) => e.type);

/** v1.86 — Les trois espèces ajoutées par la vague v1.86 (LA POIGNE, LE PALET, LA NOURRICE). */
export const V186_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.86').map((e) => e.type);

/** v1.87 — Les trois espèces ajoutées par la vague v1.87 (LE FARAUD, LA BIELLE, LE COULIS). */
export const V187_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.87').map((e) => e.type);

/** v1.88 — Les trois espèces ajoutées par la vague v1.88 (LE RÉPONS, LE DÉCLIC, L’AVANCE). */
export const V188_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.88').map((e) => e.type);

/** v1.89 — Les trois espèces ajoutées par la vague v1.89 (L’ÉTEINT, LE REVENANT, LE CALQUE). */
export const V189_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.89').map((e) => e.type);

/** v1.90 — Les trois espèces ajoutées par la vague v1.90 (LE BÂILLANT, LA VRILLE, LE RENVOI). */
export const V190_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.90').map((e) => e.type);

/** v1.91 — Les trois espèces ajoutées par la vague v1.91 (LE RÂLE, L’UNIQUE, LE LAMINOIR). */
export const V191_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.91').map((e) => e.type);

/** v1.92 — Les trois espèces ajoutées par la vague v1.92 (LA GUEUSE, LE CARREAU, LE BLINDEUR). */
export const V192_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.92').map((e) => e.type);

/** v1.93 — Les trois espèces ajoutées par la vague v1.93 (LA NASSE, L’AMORCE, LE CONTRETEMPS). */
export const V193_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.93').map((e) => e.type);

/** v1.94 — Les trois espèces ajoutées par la vague v1.94 (LA VIGIE, LA CENDRE, LE GUET-APENS). */
export const V194_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.94').map((e) => e.type);

/** v1.95 — Les trois espèces ajoutées par la vague v1.95 (LE COFFRE, LE GLAS, LE PANTHÉON). */
export const V195_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.95').map((e) => e.type);

/** v1.96 — Les trois espèces ajoutées par la vague v1.96 (LA PERSIENNE, LA MONTÉE, LE SIFFLET). */
export const V196_ENEMY_TYPES: RegularEnemyType[] = ENEMY_ROSTER.filter((e) => e.wave === 'v1.96').map((e) => e.type);

/** Libellés courts des chapitres pour le roster (0..6) : les sept chapitres, Porte de Cuivre comprise. */
export const ROSTER_CHAPTER_NAMES = ['PRÉLUDE', 'LE COFFRE', 'LA FOURNAISE', 'L’ABÎME', 'LE PANTHÉON', 'LA MACHINE-MONDE', 'LA PORTE DE CUIVRE'] as const;

/** Chapitres (0..6) où une espèce peut apparaître dans les salles : de fromChapter au dernier chapitre. */
export function chaptersForEnemy(type: RegularEnemyType): number[] {
  const entry = ENEMY_ROSTER_BY_TYPE[type];
  const from = entry ? entry.fromChapter : 0;
  const out: number[] = [];
  for (let ch = from; ch < ROSTER_CHAPTER_NAMES.length; ch++) out.push(ch);
  return out;
}

/** Source unique du roster pour le guide : nombre d'espèces historiques et nouvelles. */
export const ENEMY_ROSTER_STATS = {
  total: ENEMY_ROSTER.length,
  classic: ENEMY_ROSTER.filter((e) => !e.newcomer).length,
  newcomers: ENEMY_ROSTER.filter((e) => e.newcomer).length,
  v118: ENEMY_ROSTER.filter((e) => e.wave === 'v1.18').length,
  v121: ENEMY_ROSTER.filter((e) => e.wave === 'v1.21').length,
  v122: ENEMY_ROSTER.filter((e) => e.wave === 'v1.22').length,
  v124: ENEMY_ROSTER.filter((e) => e.wave === 'v1.24').length,
  v126: ENEMY_ROSTER.filter((e) => e.wave === 'v1.26').length,
  v127: ENEMY_ROSTER.filter((e) => e.wave === 'v1.27').length,
  v129: ENEMY_ROSTER.filter((e) => e.wave === 'v1.29').length,
  v131: ENEMY_ROSTER.filter((e) => e.wave === 'v1.31').length,
  v132: ENEMY_ROSTER.filter((e) => e.wave === 'v1.32').length,
  v142: ENEMY_ROSTER.filter((e) => e.wave === 'v1.42').length,
  v143: ENEMY_ROSTER.filter((e) => e.wave === 'v1.43').length,
  v144: ENEMY_ROSTER.filter((e) => e.wave === 'v1.44').length,
  v146: ENEMY_ROSTER.filter((e) => e.wave === 'v1.46').length,
  v147: ENEMY_ROSTER.filter((e) => e.wave === 'v1.47').length,
  v148: ENEMY_ROSTER.filter((e) => e.wave === 'v1.48').length,
  v151: ENEMY_ROSTER.filter((e) => e.wave === 'v1.51').length,
  v153: ENEMY_ROSTER.filter((e) => e.wave === 'v1.53').length,
  v154: ENEMY_ROSTER.filter((e) => e.wave === 'v1.54').length,
  v155: ENEMY_ROSTER.filter((e) => e.wave === 'v1.55').length,
  v158: ENEMY_ROSTER.filter((e) => e.wave === 'v1.58').length,
  v159: ENEMY_ROSTER.filter((e) => e.wave === 'v1.59').length,
  v160: ENEMY_ROSTER.filter((e) => e.wave === 'v1.60').length,
  v161: ENEMY_ROSTER.filter((e) => e.wave === 'v1.61').length,
  v163: ENEMY_ROSTER.filter((e) => e.wave === 'v1.63').length,
  v164: ENEMY_ROSTER.filter((e) => e.wave === 'v1.64').length,
  v165: ENEMY_ROSTER.filter((e) => e.wave === 'v1.65').length,
  v166: ENEMY_ROSTER.filter((e) => e.wave === 'v1.66').length,
  v167: ENEMY_ROSTER.filter((e) => e.wave === 'v1.67').length,
  v168: ENEMY_ROSTER.filter((e) => e.wave === 'v1.68').length,
  v169: ENEMY_ROSTER.filter((e) => e.wave === 'v1.69').length,
  v170: ENEMY_ROSTER.filter((e) => e.wave === 'v1.70').length,
  v172: ENEMY_ROSTER.filter((e) => e.wave === 'v1.72').length,
  v173: ENEMY_ROSTER.filter((e) => e.wave === 'v1.73').length,
  v174: ENEMY_ROSTER.filter((e) => e.wave === 'v1.74').length,
  v175: ENEMY_ROSTER.filter((e) => e.wave === 'v1.75').length,
  v176: ENEMY_ROSTER.filter((e) => e.wave === 'v1.76').length,
  v177: ENEMY_ROSTER.filter((e) => e.wave === 'v1.77').length,
  v178: ENEMY_ROSTER.filter((e) => e.wave === 'v1.78').length,
  v179: ENEMY_ROSTER.filter((e) => e.wave === 'v1.79').length,
  v180: ENEMY_ROSTER.filter((e) => e.wave === 'v1.80').length,
  v181: ENEMY_ROSTER.filter((e) => e.wave === 'v1.81').length,
  v182: ENEMY_ROSTER.filter((e) => e.wave === 'v1.82').length,
  v183: ENEMY_ROSTER.filter((e) => e.wave === 'v1.83').length,
  v184: ENEMY_ROSTER.filter((e) => e.wave === 'v1.84').length,
  v185: ENEMY_ROSTER.filter((e) => e.wave === 'v1.85').length,
  v186: ENEMY_ROSTER.filter((e) => e.wave === 'v1.86').length,
  v187: ENEMY_ROSTER.filter((e) => e.wave === 'v1.87').length,
  v188: ENEMY_ROSTER.filter((e) => e.wave === 'v1.88').length,
  v189: ENEMY_ROSTER.filter((e) => e.wave === 'v1.89').length,
  v190: ENEMY_ROSTER.filter((e) => e.wave === 'v1.90').length,
  v191: ENEMY_ROSTER.filter((e) => e.wave === 'v1.91').length,
  v192: ENEMY_ROSTER.filter((e) => e.wave === 'v1.92').length,
  v193: ENEMY_ROSTER.filter((e) => e.wave === 'v1.93').length,
  v194: ENEMY_ROSTER.filter((e) => e.wave === 'v1.94').length,
  v195: ENEMY_ROSTER.filter((e) => e.wave === 'v1.95').length,
  v196: ENEMY_ROSTER.filter((e) => e.wave === 'v1.96').length,
};
