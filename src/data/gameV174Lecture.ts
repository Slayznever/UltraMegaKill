// Lecture v1.74 : pour chaque nouveauté, CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE,
// la fiche de LE TREUIL, la 40e disposition LE CALVAIRE et les réparations.
// Tous les chiffres sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, game.ts, version.ts). Aucune partie ni aucun script en jeu dans ce lot :
// aucun chiffre de session, aucune mesure de trame.

export interface V174Check {
  id: string;
  num: string;
  name: string;
  badge: string;
  where: string;
  role: string;
  stats: string;
  does: string;
  counter: string;
  note: string;
  source: string;
}

export const V174_CHECKS: V174Check[] = [
  {
    id: 'bride',
    num: '01',
    name: 'LA BRIDE — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE',
    badge: '98e ESPÈCE · 46 PV (69 EN COOP À ×1,5)',
    where: '5-02 LES COLONNES (41) · 5-07 LE TRÔNE VIDE (46) · 6-05 L’HORLOGE MÈRE (54) · 7-05 LA SALLE DES SERRURES (64) · CHAPITRE 5 PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type bride, vague v1.74) · enemies.ts (aiBride, groundRings, netSnapshotEnemies, netApplyEnemies)',
    stats: '46 PV · 3,4 m/s · rayon 0,58 m · hauteur 1,85 m · couleur 0xd85a78 · cadavre 0x5a1e2e · soin 20 · 490 points · garde 8 à 13 m',
    does:
      'Depuis 4 à 14 m et à vue, elle s’arrête et télégraphie 1,1 s un cercle rose 0xff5a8a à liseré sombre verrouillé sur la position du joueur au début de l’armement (lockX / lockZ), qui grandit de 0,8 à 4,6 m. À la fin des 1,1 s, 10 dégâts non parables une seule fois si le joueur est dans le cercle (distance au point verrouillé ≤ 4,6 m, |Δy| < 2,6 m) OU s’il a dashé pendant l’armement à 16 m ou moins d’elle (BRIDE_DASH_RANGE = 16, distance ≤ 16 m). Frappe 0,35 s, récupération 0,8 s, recharge 2,8 à 3,6 s.',
    counter:
      'Sors du cercle à pied, en marchant ou en sprintant : un dash pour en sortir te dénonce et te fait frapper même hors du cercle. Garde ton dash pour la fin de l’armement, ou pour après. Elle ne bouge plus pendant son armement (1,1 s) : c’est la fenêtre pour la tuer. Un dash à plus de 16 m d’elle ne déclenche pas la frappe par le dash : seul le fait d’être dans le cercle à la fin blesse.',
    note:
      'Où la trouver : forcée en 5-02 LES COLONNES (41, à p.x − 8,0), 5-07 LE TRÔNE VIDE (46), 6-05 L’HORLOGE MÈRE (54) et 7-05 LA SALLE DES SERRURES (64), à (p.x + 7,8 ; −8,5). Aucun pool de chapitre ne la contient ; elle entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-bride.',
    source: 'game-src/src/game/enemyRoster.ts (bride) ; enemies/enemies.ts (aiBride, groundRings, BRIDE_R0, BRIDE_R1, BRIDE_WINDUP, BRIDE_DMG, BRIDE_DASH_RANGE) ; level/level.ts (V174_FORCED_BRIDE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'chapelle',
    num: '02',
    name: 'LA CHAPELLE — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE',
    badge: '99e ESPÈCE · 56 PV (84 EN COOP À ×1,5)',
    where: '5-04 LA NEF BLANCHE (43) · 6-08 LA DYNAMO (57) · 7-02 LES PASSAGES (61) · 7-09 LE GRAND PASSAGE (68) · CHAPITRE 5 PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type chapelle, vague v1.74) · enemies.ts (aiChapelle, chapelleRefuge, groundRings, netSnapshotEnemies, netApplyEnemies)',
    stats: '56 PV · 3,3 m/s · rayon 0,60 m · hauteur 2,00 m · couleur 0xb0a0e8 · cadavre 0x40386a · soin 22 · 560 points · garde 8 à 13 m',
    does:
      'Depuis 4 à 14 m et à vue, elle s’arrête et télégraphie 1,4 s un grand cercle rouge 0xff5a7a centré sur elle, qui grandit de 0,8 à 15,0 m, et un petit cercle vert 0x7dffb0 de 0,8 à 1,7 m placé à 6,0 m d’elle (CHAPELLE_SAFE_OFF). Le refuge est choisi par chapelleRefuge : douze directions dans l’ordre entrée (0°), fond (180°), +x (90°), −x (−90°), puis les obliques 30°, −30°, 150°, −150°, 60°, −60°, 120°, −120° ; une direction est retenue si le point est à z ≤ −1,0 et libre avec 1,5 m de marge (CHAPELLE_SAFE_R − 0,2), sinon le refuge se replie à 6,0 m vers le fond. À la fin des 1,4 s, 12 dégâts non parables une seule fois si le joueur est dans le grand cercle (distance à elle ≤ 15,0 m, |Δy| < 2,6 m) sans être dans le petit (distance à son centre > 1,7 m). Frappe 0,35 s, récupération 0,9 s, recharge 2,8 à 3,6 s.',
    counter:
      'Cours vers le petit cercle vert et tiens-toi dedans : tout le reste du grand cercle frappe, même à l’autre bout de la salle. Le refuge est à 6,0 m d’elle, toujours du même côté pendant l’armement : il se trouve en moins d’une seconde de sprint. Elle ne bouge plus pendant l’armement (1,4 s) : c’est la fenêtre pour la tuer.',
    note:
      'Où la trouver : forcée en 5-04 LA NEF BLANCHE (43), 6-08 LA DYNAMO (57) et 7-02 LES PASSAGES (61), à (p.x − 7,8 ; −8,5), et en 7-09 LE GRAND PASSAGE (68), à (p.x − 4,6 ; −8,5). Aucun pool de chapitre ne la contient ; elle entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-chapelle.',
    source: 'game-src/src/game/enemyRoster.ts (chapelle) ; enemies/enemies.ts (aiChapelle, chapelleRefuge, groundRings, CHAPELLE_R0, CHAPELLE_R1, CHAPELLE_SAFE_R0, CHAPELLE_SAFE_R, CHAPELLE_SAFE_OFF) ; level/level.ts (V174_FORCED_CHAPELLE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'treuil',
    num: '03',
    name: 'LE TREUIL — 23e GARDIEN DE SALLE, FICHE COMPLÈTE',
    badge: '290 PV (435 EN COOP À ×1,5) · CODE COOP 23',
    where: '1-03 LE CONVOYEUR (niveau 2) · CHAPITRE 1 LE PRÉLUDE · HERSE zDoor = −0,34 × longueur · RÉCOMPENSE SOIN +40 PV',
    role: 'bossData.ts (ROOM_BOSSES, id treuil) · enemies.ts (aiSalleTreuil, groundRings, roomBossVariantCode) · game.ts (updateRoomBoss, onRoomBossKilled)',
    stats: '290 PV · type zone · type d’attaque : zone · soin +40 PV · 1 500 points (CFG.salle) · garde 0,55 × la vitesse de CFG.salle',
    does:
      'Quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe (zDoor = −0,34 × longueur = −9,52 en 1-03, longueur 28) et LE TREUIL surgit à (x ; zDoor + 5 m) = (312 ; −4,52). DEUX ATTAQUES ALTERNÉES. LA CORDE (nextAtk 1, premier armement) : armement 1,0 s, six cercles bleu acier 0x8ad8ff à liseré sombre de 1,4 m (ils grandissent de 0,8 à 1,4 m), centrés à 3,6 m de lui tous les 60° ; 12 dégâts non parables si tu restes dans un des six cercles (distance au centre ≤ 1,4 m, |Δy| < 2,6 m) ; un cercle dont le centre est au-delà de la herse (z < zDoor + 0,55) ou à z > −0,4, ou dans un solide (marge 0,2 m), est écarté : ni dessiné ni blessant ; le centre (à 2,2 m de lui ou moins) et l’extérieur (à plus de 5,0 m) ne craignent rien. LA MANILLE (nextAtk 0) : armement 0,95 s, un cercle 0x8ad8ff de 2,6 m centré sous lui (1,8 → 2,6 m) et un cercle de 3,0 m sur la position du joueur verrouillée au début de l’armement (1,6 → 3,0 m) ; 13 dégâts non parables si tu es dans l’un des deux à la fin (|Δy| < 2,6 m). Frappe 0,35 s, récupération 1,3 s (dégâts subis ×1,5), recharge 1,5 à 2,0 s. À sa mort, la herse se rouvre et le soin +40 PV est donné.',
    counter:
      'LA CORDE : reste collé à lui (à 2,2 m ou moins : le centre est sûr) ou recule au-delà de 5,0 m ; les six cercles sont à 3,6 m, il y a un trou entre chacun. LA MANILLE : sors du cercle verrouillé et éloigne-toi de plus de 2,6 m de lui, ou dash hors du cercle. Pendant la récupération de 1,3 s, il subit ×1,5 : c’est la fenêtre pour tirer.',
    note:
      'Où le trouver : 1-03 LE CONVOYEUR (niveau 2), chapitre 1 LE PRÉLUDE. LE PRÉLUDE passe de deux à trois gardiens (1-03 LE TREUIL, 1-06 LE FOURCHEUR, 1-09 LE BRASIER) ; les six autres chapitres comptent 3 (LE COFFRE, LA FOURNAISE, LE PANTHÉON, LA PORTE DE CUIVRE) et 4 (L’ABÎME, LA MACHINE-MONDE) gardiens. Fiche du gardien de salle : #sim-room-boss-treuil.',
    source: 'game-src/src/game/bossData.ts (ROOM_BOSSES, treuil) ; enemies/enemies.ts (aiSalleTreuil, groundRings, TREUIL_CORD_R, TREUIL_CORD_D, TREUIL_CORD_N, TREUIL_MAN_R1, TREUIL_MAN_RP1) ; game.ts (updateRoomBoss, onRoomBossKilled, setCoopHostMode) ; museum.ts (roomSeen, roomDefeated).',
  },
  {
    id: 'calvaire',
    num: '04',
    name: 'LE CALVAIRE — 40e DISPOSITION DE SALLE',
    badge: '5 BLOCS SOLIDES · 4-08 ET 7-03',
    where: '4-08 LES NOYÉS (37, L’ABÎME) · 7-03 LA FONTE DES CLOCHES (62, LA PORTE DE CUIVRE)',
    role: 'level/level.ts (RoomLayout calvaire, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV174Layout)',
    stats: '5 blocs solides · noyau 2,2 × 0,95 × 2,2 m · 4 bras 2,7 × 1,6 × 1,5 m à 2,45 m du centre · croix de 7,6 m d’un bout à l’autre · z = −0,56 l',
    does:
      'Une croix de cinq blocs SOLIDES au centre de la salle, à z = −0,56 × longueur : un noyau de 2,2 m de côté sur 0,95 m de haut et quatre bras de 2,7 m sur 1,5 m (1,6 m de haut) placés à 2,45 m du centre sur les quatre côtés ; le bord intérieur des bras touche le noyau (2,45 − 1,35 = 1,10 m = demi-noyau) : la croix s’étend de 1,1 à 3,8 m du centre, soit 7,6 m d’un bout à l’autre. Deux niveaux seulement l’utilisent : 4-08 LES NOYÉS (37, largeur 11, longueur 32, x 2616, zDoor = −10,88, zc = −17,92) et 7-03 LA FONTE DES CLOCHES (62, largeur 10, longueur 32, x 5256, zDoor = −10,88, zc = −17,92). Dans les deux salles, la croix est derrière la herse. Décor non solide (dressV174Layout) : liserés d’or en croix sur le noyau (1,9 m) et sur la crête des quatre bras (2,5 m), halos braise au bout des bras et au-dessus du noyau, faisceau d’ivoire, arche de marbre, brume dorée, deux lampes. En 4-08, L’ŒIL DE LA FAILLE du décor est au fond de l’arène, devant la herse (zDoor + 0,9 = −9,98) ; la croix, elle, est derrière la herse (z −17,92).',
    counter:
      'La croix barre l’axe central de la salle sur 7,6 m de large, derrière la herse : contourne par les flancs, entre l’extrémité des bras et les murs (1,7 m de passage de chaque côté en 4-08, 1,2 m en 7-03). Les blocs sont solides : on ne les traverse pas.',
    note:
      'Où la trouver : 4-08 LES NOYÉS (37) et 7-03 LA FONTE DES CLOCHES (62) seulement ; aucun autre niveau ne l’utilise. La capture v174-c montre la croix en arrivant : le bloc central et le panneau masquent les deux autres bras.',
    source: 'game-src/src/game/level/level.ts (RoomLayout calvaire, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 37 et 62, layoutBlocks, dressV174Layout) ; src/data/gameLayouts.ts (LE CALVAIRE, 4-08 et 7-03).',
  },
  {
    id: 'reparations',
    num: '05',
    name: 'RÉPARATIONS — COMMENTAIRE DE LA FICHE DE LE BATTANT, CHEVAUCHEMENTS ET VOISINAGES TROP SERRÉS',
    badge: '11 EMPLACEMENTS DÉPLACÉS · AUCUN CHIFFRE NE CHANGE',
    where: 'enemies.ts (en-tête) · level/level.ts (blocs v1.67, v1.68, v1.69) · 1-03, 2-05, 3-03, 2-03, 3-07, 2-04, 6-02, 3-05, 4-06',
    role: 'enemies.ts (commentaire des gardiens de salle) · level/level.ts (V167_FORCED_PROJECTEUR, V167_FORCED_VITRAIL, V168_FORCED_BUCHER, V168_FORCED_DEDOUBLE, V169_FORCED_TOURNIQUET)',
    stats: '8 chevauchements caisse ou baril (1-03, 2-05, 3-03, 2-03 × 2, 3-07 × 2, 2-04) · 2 paires (6-02, 2-03) · 2 voisinages (3-05, 4-06) · même z, même type, même effectif',
    does:
      'Commentaire faux : la ligne de la v1.73 dans l’en-tête des gardiens de salle de enemies.ts annonçait « chapitre 6 (LA MACHINE-MONDE, index 5) en 7-04 » ; elle dit maintenant « chapitre 7 (LA PORTE DE CUIVRE, index 6) en 7-04 LE PONT DE LAMES (niveau 63) », comme bossData.ts. L’ÉQUERRE (v1.70) annonce « chapitre 6 (LA MACHINE-MONDE, index 5) en 6-02 LES GRANDS ROUAGES (niveau 51) » : c’est exact (bossData.ts : chapter 5, level 51), rien n’est changé pour elle. Chevauchements de caisse ou de baril : LE PROJECTEUR de 1-03 (2), 2-05 (14) et 3-03 (22) chevauchait un baril à +8,9 → −6,3, −4,0, −8,0 ; LE VITRAIL de 2-03 (12) chevauchait un baril → −6,0 et celui de 3-07 (26) deux caisses → +6,6 ; LE BÛCHER de 2-04 (13) chevauchait un baril → −8,0 ; LE DÉDOUBLÉ de 2-03 (12) chevauchait le même baril → −4,0 et celui de 3-07 (26) deux caisses → +5,0. Paires et voisinages : LE BÛCHER de 6-02 (51) était à 0,2 m de L’AURÉOLE → −8,0 ; LE DÉDOUBLÉ et LE VITRAIL de 2-03 (12) étaient à 0,1 m l’un de l’autre → −4,0 et −6,0 ; LE BÛCHER de 3-05 (24) était à 0,8 m du PISTEUR → −8,0 ; LE TOURNIQUET de 4-06 (35) était à 1,0 m du BOURRON (−0,99 ; −9,5) → −5,5. Même z (−5,5 ou −8,5), mêmes types, mêmes effectifs : aucun chiffre de jeu ne change.',
    counter:
      'Rien à faire en jeu : ces apparitions sont forcées par niveau et ne touchent ni les PV, ni les dégâts, ni les cadences. Deux écarts bénins restent, signalés et non demandés : en 1-04, L’AURÉOLE touche la galerie de la NEF (9,4) ; en 5-04, LA TRAPPE est à 1,25 m d’un CROISÉ (rayons 0,62 et 0,62 m).',
    note:
      'Les 11 positions déplacées sont écrites dans level/level.ts, aux blocs v1.67, v1.68 et v1.69 (constantes fx). Aucun test en jeu dans ce lot : ces positions sont lues dans le code.',
    source: 'game-src/src/game/enemies/enemies.ts (en-tête, lignes v1.70 à v1.74) ; game-src/src/game/level/level.ts (blocs V167, V168, V169) ; game-src/src/game/bossData.ts (equerre : chapter 5, level 51 ; battant : chapter 6, level 63 ; treuil : chapter 0, level 2).',
  },
];

export const V174_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '99 (97 → 99 : LA BRIDE, LA CHAPELLE)'],
  ['DISPOSITIONS', '40 (39 → 40 : LE CALVAIRE)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '23 (22 → 23 : LE TREUIL, code coop 23)'],
  ['BOSS', '93 (70 + 23)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '23/23 (22/22 → 23/23)'],
  ['PLAFOND tg', '18 cercles (inchangé ; 1 au plus pour LA BRIDE, 2 pour LA CHAPELLE, 6 pour LE TREUIL)'],
  ['SURVIE', 'vague 12 pour LA BRIDE et LA CHAPELLE (1 jusqu’à la vague 15, 2 dès la vague 16)'],
  ['VERSION', '1.74.0 — 2026-12-28'],
];

export const V174_VERDICT = {
  intro:
    'La v1.74.0 ajoute deux espèces (LA BRIDE, LA CHAPELLE ; 97 → 99), un 23e gardien de salle (LE TREUIL, 1-03 LE CONVOYEUR, LE PRÉLUDE, 290 PV, soin +40 PV, code coop 23 ; musée 22/22 → 23/23) et une 40e disposition de salle (LE CALVAIRE, 4-08 LES NOYÉS et 7-03 LA FONTE DES CLOCHES). Elle répare aussi le commentaire faux de la fiche de LE BATTANT, 8 apparitions forcées v1.67–v1.69 qui chevauchaient une caisse ou un baril, et 2 paires trop serrées (LE BÛCHER / L’AURÉOLE en 6-02, LE VITRAIL / LE DÉDOUBLÉ en 2-03), plus 2 voisinages trop courts (LE BÛCHER / LE PISTEUR en 3-05, LE TOURNIQUET / LE BOURRON en 4-06). Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Seuls changements de l’existant : les deux espèces entrent dans survivalPool à la vague 12 (plafonnées à 1, 2 dès la vague 16), un emplacement de 5-02, 5-07, 6-05, 7-05, 5-04, 6-08, 7-02 et 7-09 change de type au profit des deux nouvelles espèces, 4-08 et 7-03 passent au CALVAIRE, 1-03 gagne un gardien de salle, et 11 emplacements forcés v1.67–v1.69 changent de x. Compteurs : 99 espèces, 40 dispositions, 70 niveaux, 23 gardiens, 93 boss (70 + 23), 57 crânes, musée 23/23. Version 1.74.0, GAME_UPDATED 2026-12-28.',
  source:
    'SOURCE : tous les chiffres de cette section sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts, level/level.ts, levels.ts, game.ts, version.ts), avec les compteurs recomptés dans le code (ENEMY_ROSTER.length = 99, ROOM_BOSSES.length = 23, ROOM_LAYOUT_NAMES = 40 clés, LEVEL_COUNT = 70, 57 crânes, GAME_VERSION = 1.74.0). Aucune partie ni aucun script en jeu dans ce lot : les valeurs sont des constantes lues dans game-src. Aucune trame n’a été remesurée : pas de tableau de trame v1.74.',
  gaps:
    'À SAVOIR : le commentaire faux corrigé était celui de LE BATTANT (v1.73), qui annonçait le chapitre 6 LA MACHINE-MONDE pour 7-04 alors que 7-04 est dans LA PORTE DE CUIVRE (chapitre 7) ; L’ÉQUERRE (v1.70) en 6-02 LES GRANDS ROUAGES, chapitre 6 LA MACHINE-MONDE (bossData.ts : chapter 5, level 51), était juste et son commentaire n’est pas touché. Le contrôle des caisses et barils a trouvé 8 chevauchements (LE PROJECTEUR en 1-03, 2-05 et 3-03 ; LE VITRAIL en 2-03 et 3-07 ; LE BÛCHER en 2-04 ; LE DÉDOUBLÉ en 2-03 et 3-07), plus les 2 paires (6-02, 2-03) et 2 voisinages trop courts (LE BÛCHER / LE PISTEUR en 3-05, LE TOURNIQUET / LE BOURRON en 4-06) déplacés aussi : 11 emplacements en tout. Deux écarts bénins restent, non demandés : en 1-04, L’AURÉOLE touche la galerie de la NEF (9,4) ; en 5-04, LA TRAPPE est à 1,25 m d’un CROISÉ (rayons 0,62 et 0,62 m). La coop n’a pas été rejouée à deux pour ce lot : la variante 23 de LE TREUIL et les télégraphes tg de LA BRIDE, de LA CHAPELLE et de LE TREUIL (par le champ tg existant) sont lus dans le code, pas mesurés en session. Aucune trame n’a été remesurée. Le jeu n’a pas été joué dans ce lot : ni partie au clavier, ni script en jeu.',
  verdict:
    'VERDICT : LA BRIDE (cercle verrouillé 0,8 → 4,6 m, 1,1 s, 10 dégâts, dash interdit pendant l’armement à 16 m ou moins), LA CHAPELLE (grand cercle 0,8 → 15,0 m et refuge vert de 1,7 m à 6,0 m, 1,4 s, 12 dégâts), LE TREUIL (23e gardien, 1-03 LE CONVOYEUR, 290 PV, LA CORDE puis LA MANILLE, soin +40 PV, code coop 23), LE CALVAIRE (40e disposition, croix de cinq blocs solides, 4-08 et 7-03) et les réparations (commentaire de LE BATTANT, 11 emplacements déplacés) sont dans game-src du build 1.74.0. Ces faits sont lus dans le code ; aucune partie ni aucun script en jeu dans ce lot. La coop n’a pas été rejouée à deux. Aucune trame remesurée : pas de tableau v1.74.',
};
