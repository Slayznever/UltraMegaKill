// VAGUE 77 — lecture v1.72 : deux espèces, un 21e gardien, une 38e disposition, télégraphes et coop,
// ce qui est vérifié (relevés), ce qui ne l’est pas, écarts et verdict.

export interface V172Check {
  id: string;
  num: string;
  name: string;
  hp: string;
  chapter: string;
  role: string;
  speed: string;
  does: string;
  counter: string;
  where: string;
  close: string;
  source: string;
}

export const V172_CHECKS: V172Check[] = [
  {
    id: 'verglas',
    num: '01',
    name: 'LE VERGLAS',
    hp: '38 PV (76 en 5-02)',
    chapter: '5-02 LES COLONNES (41), 6-05 L’HORLOGE MÈRE (54), 7-07 LE LABYRINTHE D’ÉTAIN (66)',
    role: 'enemies.ts, aiVerglas ; player.applyIce ; champ gi du snapshot',
    speed: '3,6 m/s · rayon 0,58 m · hauteur 1,85 m · 0xbfe8ff',
    does:
      'Garde 7 à 12 m ; armement 0,9 s avec un cercle 0xaef0ff de 0,9 à 2,4 m centré sur la position du joueur verrouillée au début de l’armement ; aucun dégât ; si le joueur est dans le cercle à la fermeture, gel du dash 3,0 s (le dash est refusé, la marche reste entière) ; frappe 0,35 s, récupération 0,6 s, recharge 2,4 à 3,2 s.',
    counter:
      'MESURÉ EN SOLO (5-02, script sur le build v1.72.0) : premier armement à 1,1 s de recharge, cercle unique centré sur le joueur (3884,5 ; −8,49), rayon 1,06 → 1,27 → 1,49 → 1,70 → 1,91 → 2,13 → 2,34 m, couleur 0xaef0ff (11464959) ; à la fermeture, état attack et iceT = 2,92 puis décompte 2,79 → 2,66 ; récupération puis second armement. Placements : 5-02 (p.x + 4,5 ; −8,5) = (3892,5 ; −8,49), 76 PV sur place (38 × 2, butin de chapitre).',
    where:
      'VÉRIFIÉ : relevé solo ci-dessus ; salle 5-02 menée jusqu’à « NIVEAU TERMINÉ » par script (interrupteurs par damageBox, boss par takeDamage, joueur téléporté au portail) ; en session à deux pages, cercle tg reçu chez l’invité (mêmes 2 cercles au plus, même centre, même couleur, rayon 2,29 contre 2,37) et son gel du dash appliqué par gi (iceT max 3,0 chez l’hôte, 2,9 chez l’invité). NON TESTÉ : un dash réellement tenté au clavier pendant le gel ; le gel d’un joueur qui entre dans le cercle après la fermeture (hors cercle à la fermeture = aucun gel).',
    close: 'VÉRIFIÉ AU RELEVÉ ET À DEUX PAGES ; DASH BLOQUÉ NON ESSAYÉ À LA MAIN.',
    source: 'game-src/src/game/enemies/enemies.ts (aiVerglas, netSnapshotEnemies), player/player.ts (applyIce).',
  },
  {
    id: 'voute',
    num: '02',
    name: 'LA VOÛTE',
    hp: '34 PV (51 en 5-07, 76,5 en coop à ×1,5)',
    chapter: '5-07 LE TRÔNE VIDE (46), 6-08 LA DYNAMO (57), 7-08 LA FORGE DES PORTES (67)',
    role: 'enemies.ts, aiVoute ; champ tg du snapshot',
    speed: '3,4 m/s · rayon 0,60 m · hauteur 2,0 m · 0xd0b0e8',
    does:
      'Armement 0,9 s avec un cercle 0xe0b0f0 sous elle (0,8 → 1,8 m), puis onde de 1,5 à 14,5 m en 0,8 s ; 11 dégâts une seule fois, seulement si la cible est en l’air et à moins de 1,2 m du front de l’onde ; récupération 0,7 s, recharge 2,6 à 3,4 s.',
    counter:
      'MESURÉ EN SOLO (5-07) : cercle sous elle (4244,55 ; −8,57), couleur 0xe0b0f0 (14725360), rayon 1,33 → 1,76 m à l’armement, puis 2,28 → 3,84 → 5,40 → 6,96 → 8,52 → 10,08 → 11,64 → 13,20 m pendant l’onde (0,8 s), récupération ; joueur AU SOL et immobile à 6,5 m : 100 → 100 PV à travers l’armement et l’onde ; joueur EN L’AIR (grounded false, Δy 0,26 m) : 100 → 89 PV (−11) et sweepHit passe à vrai. En coop : 51 PV (34 × 1,5) et même cercle tg chez l’invité (1 cercle, 0xe0b0f0, rayon 0,8).',
    where:
      'VÉRIFIÉ : relevés ci-dessus ; salle 5-07 menée jusqu’à « NIVEAU TERMINÉ » par script ; session à deux pages : tg identique des deux côtés (1 cercle au plus), états armement/attaque/récupération mirés, PV 51 des deux côtés. NON TESTÉ : un saut réel au clavier au-dessus de l’onde ; les dégâts au coéquipier en l’air (partner, 0,6 m < Δy < 3,0 m) non mesurés ; seuil exact des 1,2 m de tolérance non balayé.',
    close: 'VÉRIFIÉ AU RELEVÉ ET À DEUX PAGES ; SAUT RÉEL NON ESSAYÉ.',
    source: 'game-src/src/game/enemies/enemies.ts (aiVoute, partner dans aiVoute).',
  },
  {
    id: 'moulin',
    num: '03',
    name: 'LE MOULIN — 21e GARDIEN DE SALLE',
    hp: '300 PV (450 en coop, ×1,5)',
    chapter: '2-06 LE PÉAGE (15), chapitre 2 LE COFFRE',
    role: 'bossData.ts (ROOM_BOSSES) ; enemies.ts, aiSalleMoulin ; code coop 21',
    speed: '10 cercles 0xffd05a de 1,0 m · 1,2 rad/s pendant 2,4 s',
    does:
      'Herse fermée, gardien créé à (x ; zDoor + 5 m) quand le joueur vivant est à z ≤ zDoor + 2 m ; LES AILES : armement 1,0 s avec 10 cercles ambre en deux ailes alignées sur le joueur, puis rotation 2,4 s (environ 165°), 12 dégâts une fois par rotation, récupération 1,3 s (dégâts ×1,5, anneau doré 0xffe08a), recharge 1,3 à 1,8 s ; à sa mort, herse rouverte et soin +40 PV.',
    counter:
      'MESURÉ EN SOLO (2-06) : déclenchement à z = −12, herse fermée, gardien à (1175,9 ; −4,4) avec 300 PV ; armement puis attaque : 10 cercles 0xffd05a (16765018) de 1,0 m qui tournent (centres qui tournent en 2,4 s), un seul coup porté : 100 → 88 PV (sweepHit vrai), aucun second coup dans la même rotation ; récupération : 1 cercle doré 0xffe08a (16769162) ; mort par takeDamage : herse rouverte (closed false), roomBoss « done », gardien retiré. Soin : hôte 50 → 90, invité 40 → 80, gardien retiré des deux côtés, herse rouverte des deux côtés.',
    where:
      'VÉRIFIÉ : relevés ci-dessus ; salle 2-06 menée jusqu’à « NIVEAU TERMINÉ » par script (gardien tué, interrupteurs, boss, portail) ; session à deux pages : variante « moulin », nom « LE MOULIN », 450 PV et herse fermée des deux côtés, 10 cercles tg chez l’hôte comme chez l’invité, états entrée/armement/attaque/récupération/poursuite mirés, mort et soin +40 PV mirés. NON TESTÉ : partie au clavier ; dégâts du MOULIN au coéquipier (partnerSweep) non mesurés ; dégâts ×1,5 pendant la récupération non mesurés ; cercles coupés par un bloc ou par la herse (le relevé solo en a compté 10, celui de la capture 9).',
    close: 'VÉRIFIÉ AU RELEVÉ ET À DEUX PAGES ; JEU MANUEL NON FAIT.',
    source: 'game-src/src/game/bossData.ts (ROOM_BOSSES), enemies/enemies.ts (aiSalleMoulin), game.ts (onRoomBossKilled).',
  },
  {
    id: 'echiquier',
    num: '04',
    name: 'L’ÉCHIQUIER — 38e DISPOSITION',
    hp: '5 blocs solides de 0,95 m de haut et 1,9 m de côté',
    chapter: '3-06 MÉTAL EN FUSION (25), 5-05 LES GRANDES ORGUES (44)',
    role: 'level/level.ts, layoutBlocks (branche echiquier), dressV172Layout',
    speed: 'damier de 8,3 m de côté, z = −0,56 l ± 3,2 m, couloirs de 1,3 m',
    does:
      'Cinq piliers bas de pierre aux quatre coins et au centre d’un damier centré à z = −0,56 l, tous derrière la herse ; décor non solide par-dessus (liseré 0x9ae0d0, lanterne 0xffe6b0, halos, arche, brume, deux lampes).',
    counter:
      'VÉRIFIÉ PAR SCRIPT (shots/v172-info.mjs, build v1.72.0) : 25 = 3-06 MÉTAL EN FUSION « echiquier », 5 blocs, 0 bloc dans l’arène du gardien (inArena 0), emplacements (p.x ± 4,5 ; −8,5) libres (4,5:ok, −4,5:ok) ; 44 = 5-05 LES GRANDES ORGUES « echiquier », 5 blocs, inArena 0 ; les 36 autres niveaux gardent leur disposition (37 → 38, L’ÉCHIQUIER -> 3-06, 5-05 au fichier régénéré). Les deux niveaux ont été menés jusqu’à « NIVEAU TERMINÉ » par script avec leur gardien (LE FONDEUR, LA COURONNE) tué puis leur boss de niveau.',
    where:
      'VÉRIFIÉ : script de structure ci-dessus, régénération de gameLayouts.ts (38 dispositions), parties scriptées de 25 et 44 jusqu’au portail. NON VÉRIFIÉ : collision des cinq blocs au clavier (aucune marche réelle) ; aucun script ne mesure la montée sur un bloc ; L’ÉCHIQUIER n’apparaît sur AUCUNE des deux captures de ce lot (v172-a montre 5-02, v172-b montre 2-06) : son décor n’a donc pas été regardé en image.',
    close: 'VÉRIFIÉ PAR SCRIPT ET EN PARTIE SCRIPTÉE ; DÉCOR NON REGARDÉ EN IMAGE.',
    source: 'game-src/src/game/level/level.ts (layoutBlocks, FORCED_LAYOUT, ROOM_LAYOUT_NAMES), src/data/gameLayouts.ts.',
  },
  {
    id: 'coop',
    num: '05',
    name: 'SESSION À DEUX PAGES — TÉLÉGRAPHES tg ET GARDIEN',
    hp: 'tg : 2, 1 et 10 cercles au plus (plafond 18)',
    chapter: '5-02, 5-07 puis 2-06 — liaison locale de test ?test=1&local=1',
    role: 'deux pages du même navigateur, interface réelle (créer, code, rejoindre), BroadcastChannel',
    speed: 'Worker 16 ms (62 pas/s) sur les deux pages, rendu neutralisé ; onglet invité caché',
    does:
      'Parcours réel : l’hôte crée une partie (UMK-2M9B), l’invité tape le code en minuscules avec des espaces, les deux passent CONNECTÉ, l’hôte choisit CAMPAGNE puis CH. 5 5-02 (41), termine le niveau pour revenir au salon, puis 5-07 (46) et 2-06 (15).',
    counter:
      'VERGLAS en 5-02 : 2 cercles tg au plus des deux côtés (dont 1 du VERGLAS, 0xaef0ff, rayon 2,29 chez l’hôte contre 2,37 chez l’invité), états spawn/poursuite/armement/attaque/récupération des deux côtés, gel du dash : iceT max 3,0 hôte / 2,9 invité. VOÛTE en 5-07 : 1 cercle tg identique des deux côtés (0xe0b0e8, rayon 0,8), 51 PV, mêmes états. MOULIN en 2-06 (nouvelle session UMK-RMEV) : variante « moulin », nom « LE MOULIN », 450 PV, herse fermée, 10 cercles tg 0xffd05a des deux côtés (mêmes centres à 0,6 m près, rotation en cours), états entrée/armement/attaque/récupération/poursuite mirés ; mort du gardien : hôte 50 → 90 PV, invité 40 → 80, herse rouverte et gardien retiré des deux côtés. AUCUN tableau de trame nouveau.',
    where:
      'VÉRIFIÉ EN SESSION À DEUX PAGES (transport local de test BroadcastChannel, pas PeerJS/WebRTC ; l’interface, le code, le salon, le snapshot et la logique sont ceux du build v1.72.0 ; les parties sont pilotées par script dans la page : téléportations, damageBox, takeDamage, le reste du jeu tournant sur son ticker). NON TESTÉ : partie jouée à la main au clavier et à la souris ; toute liaison WebRTC réelle entre deux machines ; dégâts de la VOÛTE et du MOULIN au coéquipier en session (code hôte seulement, non mesuré) ; 1440 et 390 px mesurés sur la page du jeu pour ce lot (la mise en page du guide n’est pas touchée par la v1.72 hors section et lecture).',
    close: 'VÉRIFIÉ À DEUX PAGES EN LIAISON LOCALE DE TEST ; PAS UNE SESSION WebRTC.',
    source: 'session navigateur cloud, build v1.72.0 servi par vite preview (/game/?test=1&local=1).',
  },
  {
    id: 'limites',
    num: '06',
    name: 'PLAFOND, MÉCANIQUES PROCHES, ÉCARTS ET NON TESTÉ',
    hp: 'plafond tg : 18 cercles (inchangé)',
    chapter: '—',
    role: 'lecture de enemies.ts, enemyRoster.ts, bossData.ts',
    speed: '—',
    does:
      'Trois nouveautés, trois mécaniques distinctes de l’existant : gel du dash (VERGLAS), onde qui ne blesse qu’en l’air (VOÛTE), ailes tournantes autour du gardien (MOULIN).',
    counter:
      'Plafond tg : 18 cercles inchangé, 10 au plus pour LE MOULIN (9 si un bloc ou la herse coupe une aile), 1 pour LE VERGLAS, 1 pour LA VOÛTE : il suffit, avec 8 cercles de marge. Plus proches existants : LA GLU (zone au sol sans dégât, mais ralentit ×0,5) ; LE CARILLON / LE CLAIRON (anneau qui s’étend, esquivé en saut ou dash — ici l’inverse) ; L’ÉQUERRE (bandes de cercles alignés sur un axe — ici deux ailes qui tournent). Aucun chiffre existant touché : ni PV, ni dégât, ni cadence, ni vitesse, ni rayon, ni seuil, ni temps, ni plafond.',
    where:
      'NON TESTÉ : jeu manuel ; WebRTC ; mesure de trame v1.72 (aucun changement de rendu n’est mesuré, le tableau #render-perf-v172-table n’est pas créé ; la dernière mesure reste #render-perf-v170-table) ; captures des espèces en coop (les deux captures sont en solo).',
    close: 'PLAFOND 18 SUFFISANT ; NON TESTÉ LISTÉ.',
    source: 'game-src/src/game/enemies/enemies.ts, enemyRoster.ts, bossData.ts, level/level.ts (lecture).',
  },
];

export const V172_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '95 (93 → 95 : LE VERGLAS, LA VOÛTE)'],
  ['DISPOSITIONS', '38 (37 → 38 : L’ÉCHIQUIER)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '21 (20 → 21 : LE MOULIN, code coop 21)'],
  ['BOSS', '91 (70 + 21)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '21/21 (20/20 → 21/21)'],
  ['PLAFOND tg', '18 cercles (inchangé ; 10 au plus ici)'],
  ['VERSION', '1.72.0 — 2026-12-28'],
];

export const V172_VERDICT = {
  intro:
    'La v1.72.0 ajoute deux espèces (LE VERGLAS, LA VOÛTE ; 93 → 95), un 21e gardien de salle (LE MOULIN, 2-06 LE PÉAGE, LE COFFRE, 300 PV, soin +40 PV, code coop 21 ; musée 20/20 → 21/21) et une 38e disposition de salle (L’ÉCHIQUIER, 3-06 et 5-05). Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge ; le plafond de 18 cercles tg suffit (10 au plus pour LE MOULIN). Compteurs : 95 espèces, 38 dispositions, 70 niveaux, 21 gardiens, 91 boss, 57 crânes, musée 21/21. Version 1.72.0.',
  verified:
    'VÉRIFIÉ : npx tsc --noEmit et npm run build dans game-src (0 erreur) ; LE VERGLAS en solo 5-02 (cercle 0xaef0ff 1,06 → 2,34 m, gel iceT 2,92) ; LA VOÛTE en solo 5-07 (au sol 100 → 100 PV, en l’air 100 → 89 PV, cercle 0xe0b0f0 puis onde 2,28 → 13,20 m) ; LE MOULIN en solo 2-06 (300 PV, 10 cercles 0xffd05a, un coup 100 → 88, herse rouverte, soin) ; L’ÉCHIQUIER par script (5 blocs, 0 dans l’arène, 3-06 et 5-05) ; les salles 5-02, 5-07, 2-06, 3-06 et 5-05 menées jusqu’à « NIVEAU TERMINÉ » par script dans la page (téléportations, damageBox, takeDamage) ; session à deux pages en liaison locale de test ?test=1&local=1 (BroadcastChannel, pas WebRTC) : connexion UMK par code en minuscules avec espaces, 5-02 puis sortie de salle et retour au salon, 5-07, puis nouvelle session 2-06 — tg du VERGLAS, de la VOÛTE et du MOULIN mirés (2, 1 et 10 cercles au plus ; 10 identiques pour LE MOULIN), gel du dash transmis par gi (3,0 / 2,9), gardien 450 PV, variante 21, herse, mort, soin +40 PV (hôte 50 → 90, invité 40 → 80), 0 erreur JS relevée dans les pages du jeu pendant les session ; deux captures 1440×900 ouvertes avant légende (v172-a : LE VERGLAS et son cercle bleu pâle en 5-02 ; v172-b : LE MOULIN et ses anneaux ambre en 2-06).',
  notVerified:
    'NON TESTÉ : partie jouée à la main au clavier et à la souris (toutes les vérifications de jeu sont des relevés pilotés par script dans la page) ; toute liaison PeerJS/WebRTC réelle entre deux machines ou deux onglets ; dégâts de LA VOÛTE et du MOULIN au coéquipier (code de l’hôte seulement) ; dash réellement tenté pendant le gel ; saut réel au-dessus de l’onde ; collision des cinq blocs de L’ÉCHIQUIER au clavier ; rendu de L’ÉCHIQUIER sur image (aucune capture ne montre cette salle) ; mesure de trame v1.72 (aucun tableau #render-perf-v172-table ; la dernière mesure publiée reste la v1.70) ; contrôle 1440 et 390 px refait pour ce lot sur la page du jeu.',
  errata:
    'PRÉCISIONS : le transport des sessions est la liaison locale de test ?test=1&local=1 (BroadcastChannel), pas PeerJS/WebRTC ; les pages ont tourné avec un Worker de 16 ms à la place de la boucle de rendu (une capture par rendu réel de la scène), l’onglet invité caché ; le relevé « 10 cercles » du MOULIN est celui de la session et du test solo, la capture v172-b en montre 9 (un cercle coupé par la herse ou un montant). Le seul changement de l’existant : les pools de la Survie (LE VERGLAS, LA VOÛTE à la vague 12) et deux entrées de tirage en 3-06, 5-05 (L’ÉCHIQUIER), 5-02, 6-05, 7-07, 5-07, 6-08, 7-08 (espèce imposée à la place d’un emplacement existant).',
  verdict:
    'VERDICT : les trois nouveautés et la disposition sont dans le build v1.72.0, compilent et se vérifient au relevé et à deux pages en liaison locale de test. Le jeu manuel, le WebRTC réel, les dégâts au coéquipier de LA VOÛTE et du MOULIN et une image de L’ÉCHIQUIER restent non vérifiés. Aucun chiffre existant modifié, plafond tg de 18 suffisant, version 1.72.0.',
};
