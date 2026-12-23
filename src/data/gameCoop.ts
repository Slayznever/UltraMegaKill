// Données de la COOP v1.17 / v1.18 / v1.21 / v1.22 / v1.23 / v1.24 / v1.25 / v1.26, vérifiées dans le module de jeu :
// game-src/src/game/net/coopNet.ts (transport, codes, délais, options de test),
// net/avatar.ts (avatar voxel), game.ts (session hôte / invité, 6 modes : campagne, Survie, Boss Rush,
// Faille, Défi du jour, Arène personnalisée, hôte parti, réanimation, HUD, overlays, stockage bloodisfuel.coop.v1).
// Le guide ne recopie que des faits mesurés sur ces sources.

import { GAME_VERSION } from '../../game-src/src/game/version';
import { LEVEL_COUNT } from '../../game-src/src/game/levels';

export const COOP_VERSION = GAME_VERSION;
export const COOP_KEY = 'bloodisfuel.coop.v1';

export const COOP_STATS = {
  players: 2,
  levels: LEVEL_COUNT,
  modes: 6,
  hostLeave: 'HÔTE PARTI',
  hpMul: 1.5,
  reviveSeconds: 3,
  reviveRadius: 2.4,
  reviveFrac: 0.6,
  guestMaxHp: 100,
  storedRecords: 0,
  offerLength: 673,
  answerLength: 676,
};

export const COOP_CODE = {
  offerPrefix: 'UMK1O',
  answerPrefix: 'UMK1A',
  format: 'JSON { t, s } → deflate-raw → base64url (repli : JSON brut)',
  hint: 'Les codes contiennent les adresses réseau locales et publiques des deux navigateurs : à échanger seulement avec son coéquipier, ils expirent avec la session.',
};

export const COOP_TRANSPORT = {
  channel: 'WebRTC DataChannel (ordonné, fiable)',
  signaling: 'manuel : copier / coller des deux codes, aucun serveur de signalisation à nous',
  stun: [
    'stun:stun.l.google.com:19302',
    'stun:stun1.l.google.com:19302',
    'stun:stun.cloudflare.com:3478',
  ],
  relay: 'aucun relais TURN',
  connectTimeoutS: 22,
  failTimeoutS: 6,
  gatherTimeoutS: 4.5,
  gatherFailS: 1.5,
  failureMessage:
    "ÉCHEC — ROUTE DIRECTE IMPOSSIBLE ENTRE LES DEUX NAVIGATEURS (STUN PUBLIC SEUL, AUCUN RELAIS). VÉRIFIEZ VOTRE RÉSEAU (VPN, PARE-FEU) OU ESSAYEZ UN AUTRE RÉSEAU / PARTAGE DE CONNEXION.",
  closeMessage:
    'PARTENAIRE DÉCONNECTÉ — X A QUITTÉ LA SESSION (ONGLET FERMÉ, RÉSEAU COUPÉ OU DÉCONNEXION). SANS RELAIS NI MIGRATION D’HÔTE, LA SESSION S’ARRÊTE ICI.',
  silenceS: 30,
  staleHostS: 5,
  staleGuestS: 4,
};

export const COOP_STATUS_LABELS: { id: string; label: string; when: string }[] = [
  { id: 'offline', label: 'HORS LIGNE', when: 'aucune session ; les boutons CRÉER UNE SESSION — HÔTE et REJOINDRE — INVITÉ sont disponibles.' },
  { id: 'waiting', label: 'EN ATTENTE', when: 'l’hôte a créé la session : le code UMK1O… est prêt à copier, puis le code de réponse UMK1A… de l’invité se colle et se valide.' },
  { id: 'connecting', label: 'CONNEXION…', when: 'les deux codes sont échangés, les navigateurs cherchent une route directe (STUN public).' },
  { id: 'connected', label: 'CONNECTÉ · PING n ms', when: 'le canal de données est ouvert ; le ping est mesuré toutes les 1,5 s. L’hôte choisit alors l’un des 6 modes coop (CAMPAGNE, SURVIE À VAGUES, BOSS RUSH, FAILLE, DÉFI DU JOUR ou ARÈNE PERSONNALISÉE) et lance la manche.' },
  { id: 'failed', label: 'ÉCHEC', when: 'aucune route directe trouvée dans le délai (22 s, ou 6 s avec ?test=1&coopfail=1) : message clair, retour HORS LIGNE.' },
  { id: 'lost', label: 'PARTENAIRE DÉCONNECTÉ', when: 'l’autre onglet s’est fermé, le réseau est coupé ou le silence dure plus de 10 s : la session s’arrête, en pleine manche comme au menu.' },
];

export const COOP_MODES: { id: string; name: string; rule: string; ending: string }[] = [
  {
    id: 'campaign',
    name: 'CAMPAGNE CLASSIQUE',
    rule: 'L’hôte choisit un des 70 niveaux de la campagne classique dans la grille du menu (chapitre 7 compris). L’invité reçoit l’ordre de départ, la même salle et les mêmes ennemis ; un clic sur l’écran donne la visée à l’invité.',
    ending: 'Portail ou boss franchi : écran NIVEAU TERMINÉ sur les deux écrans (temps, éliminations, nom du coéquipier) ; les deux au sol : ÉQUIPE À TERRE.',
  },
  {
    id: 'survival',
    name: 'SURVIE À VAGUES',
    rule: 'L’hôte clique sur LANCER LA SURVIE À VAGUES — COOP. Les vagues sans fin de la Survie arrivent dans l’arène du Prélude, avec les mêmes PV par vague qu’en solo, puis ×1,5 à deux ; un palier toutes les 3 vagues.',
    ending: 'Les deux au sol : overlay ÉQUIPE À TERRE sur les deux écrans — vague terminée, palier atteint, score à deux et éliminations. Aucun classement, aucun record, aucun éclat.',
  },
  {
    id: 'rush',
    name: 'BOSS RUSH',
    rule: 'L’hôte clique sur LANCER LE BOSS RUSH — COOP. Les boss du Rush s’enchaînent sans fin dans l’arène du Prélude (un boss sur 9 des 70, tous les chapitres compris, palier toutes les 3 victoires), PV du Rush ×1,5 à deux.',
    ending: 'Les deux au sol : overlay ÉQUIPE À TERRE sur les deux écrans — boss vaincus, palier atteint, score à deux et éliminations. Aucune médaille, aucun record, aucun classement.',
  },
  {
    id: 'rift',
    name: 'FAILLE',
    rule: 'L’hôte choisit FAILLE, saisit un code court de 6 caractères (ex. K7M2QX ; vide = nouvelle graine) et un palier I, II ou III, puis lance. L’hôte impose la graine et le code court : l’invité joue exactement la même Faille (mêmes 3 secteurs, mêmes ennemis tirés par la graine, même boss). Une vie, sans mutateurs, ennemis ×1,5 PV.',
    ending: 'Boss de la graine vaincu : overlay RUN TERMINÉ (FAILLE #code, palier, secteurs, score) ; les deux au sol : ÉQUIPE À TERRE. Aucun record de graine, aucune faille enregistrée, aucun éclat.',
  },
  {
    id: 'daily',
    name: 'DÉFI DU JOUR',
    rule: 'L’hôte clique sur LANCER LE DÉFI DU JOUR — COOP. Le tirage du jour est imposé aux deux joueurs : mêmes 5 boss parmi les 70 et même modificateur (vitesse, PV, etc.) que le défi solo du jour, PV des boss ×1,5 à deux.',
    ending: '5e boss vaincu : overlay RUN TERMINÉ (DÉFI DU JOUR N°…, modificateur, boss vaincus, score) ; les deux au sol : ÉQUIPE À TERRE. Aucun meilleur du jour, aucune série, aucune médaille, aucun éclat.',
  },
  {
    id: 'arena',
    name: 'ARÈNE PERSONNALISÉE',
    rule: 'L’hôte choisit ARÈNE PERSONNALISÉE, colle un code d’arène (ex. code à 14 caractères) ou laisse vide pour utiliser son arène en cours de préparation dans le générateur, puis lance. Le code d’arène impose aux deux joueurs les mêmes 1 à 5 boss dans le même ordre et les mêmes modificateurs ; les mutateurs s’appliquent à la simulation de l’hôte.',
    ending: 'Dernier boss vaincu : overlay RUN TERMINÉ (ARÈNE #code, boss vaincus, score) ; les deux au sol : ÉQUIPE À TERRE. Aucun record d’arène, aucun meilleur code d’arène, aucun éclat.',
  },
];

export const COOP_STEPS: { n: string; title: string; text: string }[] = [
  {
    n: '01',
    title: 'L’HÔTE CRÉE LA SESSION',
    text: 'Menu COOP → nom du joueur (mémorisé dans bloodisfuel.coop.v1) → CRÉER UNE SESSION — HÔTE. Le statut passe à EN ATTENTE et le code d’invitation UMK1O… s’affiche.',
  },
  {
    n: '02',
    title: 'L’INVITÉ COLLE LE CODE',
    text: 'L’invité colle le code UMK1O… dans REJOINDRE, puis REJOINDRE — INVITÉ. Son navigateur prépare le code de réponse UMK1A… à renvoyer à l’hôte.',
  },
  {
    n: '03',
    title: 'L’HÔTE VALIDE LA RÉPONSE',
    text: 'L’hôte colle le code UMK1A… et clique VALIDER LA RÉPONSE. Statut CONNEXION… le temps de trouver la route directe, puis CONNECTÉ avec le ping.',
  },
  {
    n: '04',
    title: 'CHOISIR UN MODE ET LANCER',
    text: 'L’hôte choisit parmi les 6 modes dans le panneau COOP : CAMPAGNE — 70 NIVEAUX (puis un niveau dans la grille), SURVIE À VAGUES, BOSS RUSH, FAILLE (code court + palier), DÉFI DU JOUR ou ARÈNE PERSONNALISÉE (code d’arène), puis bouton ▶ LANCER. L’invité reçoit le départ et la manche démarre sur son écran. Après une manche, l’overlay de fin permet de relancer ou de revenir au menu COOP avec ↩ MENU COOP — CHANGER DE MODE, sans refaire les codes.',
  },
];

export const COOP_RULES: { title: string; text: string }[] = [
  {
    title: 'HÔTE SEUL FAIT AUTORITÉ',
    text: 'L’hôte calcule les ennemis, le boss, les vagues, les énigmes, les portes, le portail, les PV de l’invité, la graine de la Faille, le modificateur du Défi du jour et l’ordre des boss de l’Arène. L’invité se déplace et tire localement, puis envoie ses dégâts ; l’hôte applique les vrais dégâts et renvoie l’état (mode, graine ou code, secteur, vague, palier, boss, score). L’hôte impose la graine/code et les modificateurs aux deux joueurs. Pas de migration d’hôte.',
  },
  {
    title: 'SIX MODES : CAMPAGNE, SURVIE, BOSS RUSH, FAILLE, DÉFI DU JOUR, ARÈNE',
    text: 'Le menu COOP laisse choisir parmi 6 modes : les 70 niveaux de la campagne classique, la Survie à vagues sans fin, le Boss Rush, la FAILLE (même graine et même code court imposés par l’hôte), le DÉFI DU JOUR (mêmes 5 boss et même modificateur du jour) et l’ARÈNE PERSONNALISÉE (même code d’arène, mêmes boss et mêmes modificateurs). Les six partagent les mêmes règles : hôte seul, ×1,5 PV, relève en 3 s, échec quand les deux sont au sol, bandeau et overlays de fin avec le mode et la graine ou le code, rien d’enregistré.',
  },
  {
    title: 'HÔTE PARTI : FIN DE PARTIE PROPRE, SANS BASCULE',
    text: 'Choix retenu : pas de reprise d’hôte côté coéquipier (WebRTC direct sans relais TURN ni état partagé ne permet pas de faire survivre la session à la fermeture de l’hôte). Si l’hôte décroche en cours de partie (onglet fermé, réseau coupé, silence de 10 s depuis la v1.22), le coéquipier ne reste pas bloqué : l’écran affiche HÔTE PARTI avec le mode, la graine ou le code, le score courant, les éliminations et le temps, puis le bouton RETOUR AU MENU — RELANCER UNE SESSION. Côté hôte, si c’est le coéquipier qui part, l’écran PARTENAIRE DÉCONNECTÉ affiche le même bilan et propose CONTINUER EN SOLO (hors classement) ou QUITTER LA COOP.',
  },
  {
    title: 'ENNEMIS ET BOSS ×1,5 PV',
    text: 'À deux, chaque ennemi et chaque boss a 1,5 fois ses points de vie solo (ex. 10 → 15 PV, 157 → 236 PV pour le boss de 1-02, boss du Rush ×1,5), y compris dans les vagues de la Survie. Les seuils de phase et les motifs d’attaque ne changent pas.',
  },
  {
    title: 'RÉANIMATION EN 3 S',
    text: 'Un joueur à 0 PV tombe AU SOL. Son coéquipier doit rester à moins de 2,4 m pendant 3 s (barre et compte à rebours dans le bandeau COOP) : le joueur se relève avec 60 % de ses PV. S’éloigner fait reculer la jauge deux fois plus vite. L’hôte au sol ralentit le monde (×0,45).',
  },
  {
    title: 'LES DEUX AU SOL = FIN DU RUN',
    text: 'Si les deux joueurs sont au sol en même temps, la manche s’arrête : ÉQUIPE À TERRE sur les deux écrans. En campagne, l’hôte peut relancer le niveau ; dans les cinq autres modes, l’overlay affiche le mode, la graine ou le code, la progression (vagues, boss vaincus, secteurs), le score à deux et les éliminations, puis l’hôte relance le mode. Le départ de l’hôte affiche HÔTE PARTI avec le même bilan (voir la règle HÔTE PARTI).',
  },
  {
    title: 'RELANCER OU CHANGER DE MODE SANS QUITTER LA SESSION',
    text: 'L’overlay de fin propose à l’hôte deux boutons en plus de QUITTER LA COOP : relancer la même manche (▶ REJOUER CE NIVEAU — COOP, ↻ RECOMMENCER LE NIVEAU — COOP, ↻ RELANCER LA SURVIE — COOP, ↻ RELANCER LE BOSS RUSH — COOP, ↻ RELANCER LA FAILLE — COOP, ↻ RELANCER LE DÉFI DU JOUR — COOP ou ↻ RELANCER L’ARÈNE — COOP, avec le même code de Faille, le même défi du jour ou le même code d’arène) ou revenir au menu COOP avec ↩ MENU COOP — CHANGER DE MODE. Le retour au menu garde la session ouverte et prévient l’invité : l’hôte choisit parmi les 6 modes ou un autre niveau sans refaire les codes. L’invité ne voit que QUITTER LA COOP.',
  },
  {
    title: 'RIEN NE S’ENREGISTRE, HORS CLASSEMENT',
    text: 'Ni score, ni temps, ni musée, ni déblocage de niveau, ni carnet, ni éclats, ni classement de Survie, ni record ni médaille de Boss Rush, ni record de graine de FAILLE, ni meilleur du jour et série du DÉFI DU JOUR, ni record ni meilleur code d’arène : la coop est marquée HORS CLASSEMENT et les sauvegardes personnelles restent celles du solo — les chronos et le meilleur code d’arène restent solo. Si l’hôte continue seul après le départ de l’invité, la manche reste hors classement (écran dédié, aucun enregistrement).',
  },
  {
    title: 'LE RESTE RESTE SOLO',
    text: 'Épreuve, Nouveau Jeu +, chronos, musée, médailles, records et meilleur code d’arène restent solo ; la coop n’applique ni NG+ ni épreuve. En ARÈNE PERSONNALISÉE coop, les mutateurs du code d’arène sont appliqués à la simulation de l’hôte (mêmes règles pour les deux joueurs) ; en DÉFI DU JOUR coop, le modificateur du jour s’applique de la même façon. La pause est désactivée pendant une manche coop.',
  },
];

/** Limites connues de la COOP v1.26, mesurées dans game.ts et enemies.ts. */
export const COOP_LIMITS: { title: string; text: string }[] = [
  {
    title: 'ORBES EN CLOCHE DU JETEUR — DIFFUSÉES À L’INVITÉ DEPUIS LA v1.32',
    text: 'Dans enemies.ts, l’orbe en cloche du JETEUR vit dans sa propre réserve (lobs) et non dans projectiles. Depuis la v1.32, l’hôte envoie dans chaque snapshot (champ lb de coopSendSnapshot) la position de chaque orbe en vol avec son altitude et sa cible au sol (x, y, z, cible x, cible z, rayon) ; l’invité les recrée dans le même pool (netApplyLobs), les interpole à chaque image (netUpdateLobsRemote) et dessine le cercle d’impact au sol (0xffe08a, rayon 2,2 m) dans un petit pool d’anneaux masqué en QUALITÉ BAS. Vérifié à deux pages de navigateur sur la même machine (hôte en 4-02, invité) : l’orbe de l’invité est visible et descend (altitude 2,39 m puis 2,30 m), le cercle d’impact est dessiné à 0,1 m du sol avec le rayon 2,2 m, puis orbe et cercle disparaissent dès que l’hôte n’a plus d’orbe en vol. Les dégâts restent calculés par l’hôte (12 dans 2,2 m) pour le joueur comme pour le coéquipier. Les mines du MINEUR étaient déjà diffusées (champ ms, netSnapshotMines / netApplyMines) et ont été vérifiées de la même façon à deux pages : la mine posée par l’hôte est visible chez l’invité.',
  },
  {
    title: 'SESSION v1.26 — BOSS DE SALLE ET NOUVELLES ESPÈCES : VÉRIFIÉS EN SIMULATION DANS LA PAGE (ÉTAT DE SALLE, HERSE, CRÉATION DU BOSS CHEZ L’INVITÉ)',
    text: 'Ce qui a vraiment été vérifié pour la v1.26 : en simulation dans la page, pas dans une vraie session WebRTC à deux machines. L’état de salle (roomDoorClosed) est envoyé par l’hôte dans netState et appliqué chez l’invité par level.applyNetState (la herse se ferme et s’ouvre chez lui comme chez l’hôte) ; le boss de salle (type « salle ») est créé chez l’invité avec sa variante, son nom et ses PV, et ses attaques télégraphiées sont diffusées ; les quatre nouvelles espèces (HARPON, PENDU, RICOCHEUR, PAVIOS) sont diffusées par l’hôte comme les autres ennemis. Il n’y a toujours pas eu de vraie session WebRTC entre deux machines.',
  },
  {
    title: 'SESSION v1.25 — DEUX ONGLETS, HÔTE EN 7-01, INVITÉ AVEC LE LANCE-CUIVRE, SESSION « LOST » APRÈS LES PAUSES DU SCRIPT',
    text: 'Ce qui a vraiment tourné pour la v1.25 : une session à deux onglets dans le même navigateur, avec le transport local de test (pas une liaison WebRTC entre deux machines). L’hôte a lancé le niveau 7-01 LE SEUIL DE CUIVRE, l’invité est entré avec la sixième arme, le LANCE-CUIVRE (touche 6, trois modes FER CHAUD, COULÉE, MARÉE DE FONTE), et la session est tombée en « lost » (PARTENAIRE DÉCONNECTÉ) après les pauses du script de test. C’est un test de transport local ; le vrai pair-à-pair WebRTC entre deux machines n’a toujours pas été fait.',
  },
  {
    title: 'LANCE-CUIVRE EN COOP — OFFERT D’OFFICE AUX DEUX JOUEURS (v1.25)',
    text: 'Depuis la v1.25, le LANCE-CUIVRE (touche 6, trois modes FER CHAUD, COULÉE, MARÉE DE FONTE) est offert d’office en coop, à l’hôte comme à l’invité, sans avoir à le ramasser en 7-01 : chaque joueur l’équipe avec sa touche 6 et BRAS passe sur la touche B (7, 8, 9 = bras direct, X = bras suivant, F = frapper/parer). Comme les autres armes à feu, l’invité tire localement et envoie ses touches (dégâts, explosion de la MARÉE et flaque de cuivre fondu comprises) ; l’hôte reste seul juge des PV des ennemis.',
  },
  {
    title: 'CHAPITRE 7 — TESTÉ EN COOP CAMPAGNE SUR 7-05 (DEUX PAGES LOCALES)',
    text: 'Le chapitre 7 LA PORTE DE CUIVRE a été joué en coop campagne sur le niveau 7-05 (LA SALLE DES SERRURES) avec la SENTINELLE ZONE, le danger COURANT et leurs télégraphes au sol : le champ de force de la ZONE (cercle d’alerte puis anneaux actifs) et le cycle du COURANT sont diffusés par l’hôte et dessinés chez l’invité, et les dégâts sont calculés par l’hôte pour les deux joueurs. C’est un test à deux pages sur la même machine (transport local), pas une liaison WebRTC entre deux ordinateurs.',
  },
  {
    title: 'DANGERS DE SALLE — BLESSENT LES DEUX JOUEURS, DÉGÂTS CALCULÉS PAR L’HÔTE',
    text: 'Les zones de danger (brûlures, broyeurs, forges, failles, lames, vapeur, et le courant de cuivre du chapitre 7 depuis la v1.24) sont visibles et télégraphiées des deux côtés, et elles blessent le joueur comme le coéquipier (7 dégâts toutes les 0,4 s dans une zone active). C’est l’hôte qui calcule les dégâts et les applique aux deux ; l’invité ne les calcule pas lui-même. Elles sont éteintes en QUALITÉ BAS chez chacun.',
  },
  {
    title: 'TÉLÉGRAPHES AU SOL — DESSINÉS CHEZ L’INVITÉ, DÉGÂTS CÔTÉ HÔTE',
    text: 'Depuis la v1.23, l’invité dessine aussi les cercles d’alerte et anneaux de choc de la SENTINELLE (brute, TIREUSE et, depuis la v1.24, ZONE avec son cercle d’alerte et les anneaux de ses champs de force actifs), du CARILLON, du FOUISSEUR et de l’AIMANT, envoyés par l’hôte et affichés par un pool de 28 anneaux masqué en QUALITÉ BAS. La simulation et les dégâts restent ceux de l’hôte.',
  },
  {
    title: 'VRAI TEST WebRTC ENTRE DEUX MACHINES — TOUJOURS PAS FAIT',
    text: 'Les sessions à deux des v1.23, v1.24 et v1.25 — y compris le test coop campagne du chapitre 7 sur 7-05 et la session v1.25 à deux onglets (hôte en 7-01, invité avec le LANCE-CUIVRE, session tombée en lost après les pauses du script) — ont tourné avec un transport local (deux pages ou deux onglets sur la même machine), pas avec une vraie liaison WebRTC entre deux ordinateurs. Pour la v1.26, les boss de salle et les quatre nouvelles espèces ont seulement été vérifiés en simulation dans la page (état de salle, herse, création du boss chez l’invité) : aucune vraie session WebRTC entre deux machines n’a été faite. Le transport WebRTC et les serveurs STUN publics sont dans le code, mais la connexion entre deux machines distinctes n’a pas pu être testée dans l’environnement de test : elle n’est donc pas annoncée comme vérifiée. À vérifier chez soi avec un coéquipier avant de compter dessus.',
  },
];

export const COOP_SYNC: { what: string; detail: string }[] = [
  { what: 'JOUEURS', detail: 'position, visée, déplacement de l’invité affichés par un avatar voxel chez l’hôte ; position de l’hôte envoyée à l’invité.' },
  { what: 'ENNEMIS', detail: 'liste, types, points de vie (×1,5), états et suppression ; l’invité interpole l’affichage, les morts viennent de l’hôte. Les mines du MINEUR et l’arc de la BOBINE sont recopiés vers l’invité (v1.22). Les quatre espèces de la v1.22 (FOUISSEUR, SOSIE, AIMANT, CARILLON), l’espèce v1.24 (FONDEUR) et les quatre espèces v1.26 (HARPON, PENDU, RICOCHEUR, PAVIOS) sont diffusées par l’hôte, et les télégraphes au sol des sentinelles (brute, TIREUSE et ZONE), du CARILLON, du FOUISSEUR et de l’AIMANT sont dessinés chez l’invité (masqués en QUALITÉ BAS).' },
  { what: 'BOSS', detail: 'PV, nom, phases et mort ; le bandeau de boss de l’invité suit celui de l’hôte (boss du Rush enchaînés compris). Depuis la v1.26, le boss de salle (type « salle ») est créé chez l’invité avec sa variante (briseur, oeil, forge, lien), son nom et ses PV.' },
  { what: 'PROJECTILES', detail: 'projectiles ennemis et tirs du partenaire recopiés côté invité (orbes du Bombardier et de l’Inquisiteur compris). Depuis la v1.32, les orbes en cloche du JETEUR sont recopiées avec leur altitude et leur cible au sol (champ lb du snapshot) : l’invité voit l’orbe voler et son cercle d’impact au sol (masqué en QUALITÉ BAS).' },
  { what: 'NIVEAU ET MODES', detail: 'interrupteurs et énigme résolue, porte de boss, fermeture d’arène, mort du boss, portail de sortie, et depuis la v1.26 état de salle du boss de salle (roomDoorClosed : la herse se ferme et s’ouvre chez l’invité) ; en Survie et en Boss Rush : vague, compte à rebours entre vagues, palier, boss en cours, score et éliminations ; en FAILLE : code court, palier, secteur, phase boss ; en DÉFI DU JOUR : numéro du jour, modificateur, boss vaincus ; en ARÈNE : code d’arène, boss vaincus et ordre.' },
  { what: 'JOUEURS (PV)', detail: 'PV de l’hôte et de l’invité, état AU SOL, réanimation, événements de fin de manche (niveau terminé, échec avec vague / palier / score, relance).' },
];

export const COOP_TESTS: { param: string; effect: string }[] = [
  {
    param: '?test=1&lag=150',
    effect: 'ajoute 150 ms de latence dans chaque sens sur le canal de données (ping affiché ≈ 300 ms aller-retour) pour tester la synchronisation.',
  },
  {
    param: '?test=1&coopfail=1',
    effect: 'simule l’absence de route directe (aucun serveur STUN, délai de 6 s) pour vérifier le message ÉCHEC — ROUTE DIRECTE IMPOSSIBLE.',
  },
];

/** Sans `?test=1`, les paramètres lag et coopfail sont ignorés : rien ne change en usage normal. */
export const COOP_TESTS_NOTE =
  'Les deux options de test ne s’activent qu’avec le paramètre explicite ?test=1 ajouté à l’adresse du jeu (ex. …/game/?test=1&lag=150). Sans ?test=1, lag et coopfail sont ignorés : aucun effet en usage normal.';
