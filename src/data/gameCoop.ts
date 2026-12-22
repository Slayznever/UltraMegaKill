// Données de la COOP v1.17, vérifiées dans le module de jeu :
// game-src/src/game/net/coopNet.ts (transport, codes, délais), net/avatar.ts (avatar voxel),
// game.ts (session hôte / invité, réanimation, HUD, overlays, stockage bloodisfuel.coop.v1).
// Le guide ne recopie que des faits mesurés sur ces sources.

import { GAME_VERSION } from '../../game-src/src/game/version';

export const COOP_VERSION = GAME_VERSION;
export const COOP_KEY = 'bloodisfuel.coop.v1';

export const COOP_STATS = {
  players: 2,
  levels: 50,
  hpMul: 1.5,
  reviveSeconds: 3,
  reviveRadius: 2.4,
  reviveFrac: 0.6,
  guestMaxHp: 100,
  storedRecords: 0,
  /** Ordre de grandeur mesuré sur un navigateur de bureau : la taille varie avec les candidats ICE. */
  offerLength: 670,
  answerLength: 670,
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
  { id: 'connected', label: 'CONNECTÉ · PING n ms', when: 'le canal de données est ouvert ; le ping est mesuré toutes les 1,5 s.' },
  { id: 'failed', label: 'ÉCHEC', when: 'aucune route directe trouvée dans le délai (22 s, ou 6 s avec ?coopfail=1) : message clair, retour HORS LIGNE.' },
  { id: 'lost', label: 'PARTENAIRE DÉCONNECTÉ', when: 'l’autre onglet s’est fermé, le réseau est coupé ou le silence dure plus de 30 s : la session s’arrête.' },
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
    title: 'LANCER UN NIVEAU',
    text: 'L’hôte choisit un des 50 niveaux de la campagne classique. L’invité reçoit l’ordre de départ, la même salle, les mêmes ennemis ; un clic sur l’écran donne la visée à l’invité.',
  },
];

export const COOP_RULES: { title: string; text: string }[] = [
  {
    title: 'HÔTE SEUL FAIT AUTORITÉ',
    text: 'L’hôte calcule les ennemis, le boss, les énigmes, les portes, le portail et les PV de l’invité. L’invité se déplace et tire localement, puis envoie ses dégâts ; l’hôte applique les vrais dégâts et renvoie l’état. Pas de migration d’hôte.',
  },
  {
    title: 'ENNEMIS ET BOSS ×1,5 PV',
    text: 'À deux, chaque ennemi et chaque boss a 1,5 fois ses points de vie solo (ex. 10 → 15 PV, 157 → 236 PV pour le boss de 1-02). Les seuils de phase et les motifs d’attaque ne changent pas.',
  },
  {
    title: 'RÉANIMATION EN 3 S',
    text: 'Un joueur à 0 PV tombe AU SOL. Son coéquipier doit rester à moins de 2,4 m pendant 3 s (barre et compte à rebours dans le bandeau COOP) : le joueur se relève avec 60 % de ses PV. S’éloigner fait reculer la jauge deux fois plus vite.',
  },
  {
    title: 'LES DEUX AU SOL = ÉCHEC',
    text: 'Si les deux joueurs sont au sol en même temps, le niveau échoue : ÉQUIPE À TERRE sur les deux écrans. L’hôte peut relancer le niveau pour les deux, ou quitter.',
  },
  {
    title: 'RIEN NE S’ENREGISTRE',
    text: 'Ni score, ni temps, ni musée, ni déblocage de niveau, ni carnet, ni éclats : la coop est marquée HORS CLASSEMENT et les sauvegardes personnelles restent celles du solo. Si l’hôte continue seul après le départ de l’invité, la manche reste hors classement.',
  },
  {
    title: 'CAMPAGNE CLASSIQUE SEULE',
    text: 'La coop couvre les 50 niveaux de la campagne classique. Survie, Rush, défi du jour, FAILLE, arène personnalisée, épreuve, Nouveau Jeu + et mutateurs restent solo ; la pause est désactivée pendant une manche coop.',
  },
];

export const COOP_SYNC: { what: string; detail: string }[] = [
  { what: 'JOUEURS', detail: 'position, visée, déplacement de l’invité affichés par un avatar voxel chez l’hôte ; position de l’hôte envoyée à l’invité.' },
  { what: 'ENNEMIS', detail: 'liste, types, points de vie (×1,5), états et suppression ; l’invité interpole l’affichage, les morts viennent de l’hôte.' },
  { what: 'BOSS', detail: 'PV, nom, phases et mort ; le bandeau de boss de l’invité suit celui de l’hôte.' },
  { what: 'PROJECTILES', detail: 'projectiles ennemis et tirs du partenaire recopiés côté invité.' },
  { what: 'NIVEAU', detail: 'interrupteurs et énigme résolue, porte de boss, fermeture d’arène, mort du boss, portail de sortie.' },
  { what: 'JOUEURS (PV)', detail: 'PV de l’hôte et de l’invité, état AU SOL, réanimation, événements de fin de niveau ou d’échec.' },
];

export const COOP_TESTS: { param: string; effect: string }[] = [
  { param: '?lag=150', effect: 'ajoute 150 ms de latence dans chaque sens sur le canal de données (ping affiché ≈ 300 ms aller-retour) pour tester la synchronisation.' },
  { param: '?coopfail=1', effect: 'simule l’absence de route directe (aucun serveur STUN, délai de 6 s) pour vérifier le message ÉCHEC — ROUTE DIRECTE IMPOSSIBLE.' },
];
