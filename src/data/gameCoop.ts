// Données de la COOP v1.33 (entrée réécrite : un code court, signalisation automatique par le courtier
// public PeerJS, WebRTC direct pour le jeu), vérifiées dans le module de jeu :
// game-src/src/game/net/coopNet.ts (codes, courtier PeerJS, STUN, délais, options de test),
// net/avatar.ts (avatar voxel), game.ts (écran d'entrée, salon, 6 modes : campagne, Survie, Boss Rush,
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
  codeLength: 4,
  codeAlphabet: 32,
  codesPerSession: 32 ** 4,
};

export const COOP_CODE = {
  prefix: 'UMK-',
  length: 4,
  example: 'UMK-4F7K',
  alphabet: 'ABCDEFGHJKMNPQRSTUVWXYZ23456789',
  peerPrefix: 'umk-',
  format: '4 caractères tirés dans un alphabet de 32 (sans I, L, O, 0 ni 1), affichés UMK-XXXX ; identifiant PeerJS de l’hôte : umk-xxxx (minuscules)',
  accepted: 'minuscules, majuscules, espaces, tirets en trop, préfixe UMK ou collage complet ; la touche Entrée valide',
};

export const COOP_TRANSPORT = {
  channel: 'WebRTC DataChannel (ordonné, fiable)',
  signaling:
    'automatique : courtier public PeerJS (serveur 0.peerjs.com, gratuit, sans inscription) — l’hôte réserve umk-xxxx, l’invité retrouve l’hôte avec le même code, aucun texte technique à copier',
  host: '0.peerjs.com',
  key: 'peerjs (clé publique par défaut)',
  stun: [
    'stun:stun.l.google.com:19302',
    'stun:stun1.l.google.com:19302',
    'stun:stun.cloudflare.com:3478',
  ],
  relay:
    'aucun relais TURN pour l’instant : aucun serveur TURN public gratuit sans compte ne répond aujourd’hui (Open Relay de Metered arrêté, TURN public de PeerJS sans DNS), et aucun serveur qui ne répond pas n’est écrit dans le code. Certains réseaux (entreprise, NAT symétrique) bloquent la liaison directe entre les deux navigateurs : il faut alors un relais TURN. En attendant, la connexion échoue au bout de 30 s avec la phrase claire et RÉESSAYER (vérifier le code, essayer un autre réseau ou couper le VPN).',
  joinTimeoutS: 30,
  failTimeoutS: 6,
  localTestTimeoutS: 6,
  failureMessages: [
    'AUCUNE PARTIE TROUVÉE AVEC CE CODE — VÉRIFIE LE CODE AUPRÈS DE TON COÉQUIPIER, PUIS RÉESSAIE.',
    'LA CONNEXION A PRIS TROP DE TEMPS — VÉRIFIE LE CODE AUPRÈS DE TON COÉQUIPIER, PUIS RÉESSAIE. SI ÇA BLOQUE ENCORE, ESSAIE UN AUTRE RÉSEAU (OU COUPE LE VPN).',
    'LA CONNEXION ENTRE VOS DEUX NAVIGATEURS A ÉCHOUÉ — VÉRIFIE QUE TON COÉQUIPIER EST TOUJOURS SUR LE SALON, PUIS RÉESSAIE. SI ÇA BLOQUE ENCORE, ESSAIE UN AUTRE RÉSEAU (OU COUPE LE VPN).',
    'IMPOSSIBLE DE CONTACTER LE SERVICE DE CONNEXION — VÉRIFIE TA CONNEXION INTERNET, PUIS RÉESSAIE.',
    'CODE INCOMPLET — IL FAUT 4 CARACTÈRES APRÈS UMK- (EXEMPLE : UMK-4F7K).',
  ],
  closeMessage:
    'COÉQUIPIER DÉCONNECTÉ — L’AUTRE JOUEUR A QUITTÉ LA PARTIE (ONGLET FERMÉ, RÉSEAU COUPÉ OU DÉCONNEXION). SANS MIGRATION D’HÔTE, LA SESSION S’ARRÊTE ICI.',
  silenceS: 30,
  staleHostS: 5,
  staleGuestS: 4,
};

export const COOP_STATUS_LABELS: { id: string; label: string; when: string }[] = [
  { id: 'creating', label: 'CRÉATION DE LA PARTIE…', when: 'l’hôte vient de cliquer sur ◆ CRÉER UNE PARTIE ; le code court est réservé sur le courtier public.' },
  { id: 'waiting', label: 'EN ATTENTE DU COÉQUIPIER…', when: 'le code UMK-XXXX est affiché en très gros avec le bouton ⧉ COPIER LE CODE ; l’écran passe tout seul au salon dès que l’invité a rejoint.' },
  { id: 'connecting', label: 'CONNEXION…', when: 'l’invité a validé le code ; le navigateur retrouve l’hôte et ouvre le canal WebRTC direct (STUN publics, aucun relais TURN).' },
  { id: 'connected', label: 'CONNECTÉ · PING n ms', when: 'le canal de données est ouvert ; le ping est mesuré toutes les 1,5 s. L’hôte choisit alors le mode parmi les 6 et lance la manche ; l’invité voit le mode choisi.' },
  { id: 'failed', label: 'ÉCHEC', when: 'code introuvable, délai dépassé (30 s, ou 6 s avec ?test=1&coopfail=1) ou liaison directe bloquée par le réseau : phrase claire avec RÉESSAYER, vérifier le code, essayer un autre réseau ou couper le VPN.' },
  { id: 'lost', label: 'COÉQUIPIER DÉCONNECTÉ', when: 'l’autre onglet s’est fermé, le réseau est coupé ou le silence dure plus de 10 s : la session s’arrête, en pleine manche comme au salon.' },
];

export const COOP_MODES: { id: string; name: string; rule: string; ending: string }[] = [
  {
    id: 'campaign',
    name: 'CAMPAGNE',
    rule: 'L’hôte clique sur CAMPAGNE, choisit le chapitre (CH. 1 à 7) puis un niveau de la grille du salon (70 niveaux, chapitre 7 compris). L’invité reçoit l’ordre de départ, la même salle et les mêmes ennemis ; un clic sur l’écran donne la visée à l’invité.',
    ending: 'Portail ou boss franchi : écran NIVEAU TERMINÉ sur les deux écrans (temps, éliminations, nom du coéquipier) ; les deux au sol : ÉQUIPE À TERRE.',
  },
  {
    id: 'survival',
    name: 'SURVIE',
    rule: 'L’hôte choisit SURVIE puis clique sur ▶ LANCER LA SURVIE — COOP. Les vagues sans fin de la Survie arrivent dans l’arène du Prélude, avec les mêmes PV par vague qu’en solo, puis ×1,5 à deux ; un palier toutes les 3 vagues.',
    ending: 'Les deux au sol : overlay ÉQUIPE À TERRE sur les deux écrans — vague terminée, palier atteint, score à deux et éliminations. Aucun classement, aucun record, aucun éclat.',
  },
  {
    id: 'rush',
    name: 'BOSS RUSH',
    rule: 'L’hôte choisit BOSS RUSH puis clique sur ▶ LANCER LE BOSS RUSH — COOP. Les boss du Rush s’enchaînent sans fin dans l’arène du Prélude (un boss sur 9 des 70, tous les chapitres compris, palier toutes les 3 victoires), PV du Rush ×1,5 à deux.',
    ending: 'Les deux au sol : overlay ÉQUIPE À TERRE sur les deux écrans — boss vaincus, palier atteint, score à deux et éliminations. Aucune médaille, aucun record, aucun classement.',
  },
  {
    id: 'rift',
    name: 'FAILLE',
    rule: 'L’hôte choisit FAILLE, saisit un code court de 6 caractères (ex. K7M2QX ; vide = nouvelle graine) et un palier I, II ou III, puis clique sur ▶ LANCER LA FAILLE — COOP. L’hôte impose la graine et le code court : l’invité joue exactement la même Faille (mêmes 3 secteurs, mêmes ennemis tirés par la graine, même boss). Une vie, sans mutateurs, ennemis ×1,5 PV.',
    ending: 'Boss de la graine vaincu : overlay RUN TERMINÉ (FAILLE #code, palier, secteurs, score) ; les deux au sol : ÉQUIPE À TERRE. Aucun record de graine, aucune faille enregistrée, aucun éclat.',
  },
  {
    id: 'daily',
    name: 'DÉFI DU JOUR',
    rule: 'L’hôte choisit DÉFI DU JOUR puis clique sur ▶ LANCER LE DÉFI DU JOUR — COOP. Le tirage du jour est imposé aux deux joueurs : mêmes 5 boss parmi les 70 et même modificateur (vitesse, PV, etc.) que le défi solo du jour, PV des boss ×1,5 à deux.',
    ending: '5e boss vaincu : overlay RUN TERMINÉ (DÉFI DU JOUR N°…, modificateur, boss vaincus, score) ; les deux au sol : ÉQUIPE À TERRE. Aucun meilleur du jour, aucune série, aucune médaille, aucun éclat.',
  },
  {
    id: 'arena',
    name: 'ARÈNE PERSONNALISÉE',
    rule: 'L’hôte choisit ARÈNE, colle un code d’arène (ex. code à 14 caractères) ou laisse vide pour utiliser son arène en cours de préparation dans le générateur, puis clique sur ▶ LANCER L’ARÈNE — COOP. Le code d’arène impose aux deux joueurs les mêmes 1 à 5 boss dans le même ordre et les mêmes modificateurs ; les mutateurs s’appliquent à la simulation de l’hôte.',
    ending: 'Dernier boss vaincu : overlay RUN TERMINÉ (ARÈNE #code, boss vaincus, score) ; les deux au sol : ÉQUIPE À TERRE. Aucun record d’arène, aucun meilleur code d’arène, aucun éclat.',
  },
];

export const COOP_STEPS: { n: string; title: string; text: string }[] = [
  {
    n: '01',
    title: 'JOUER EN COOP',
    text: 'Sur la page d’accueil du jeu, un clic sur ▶ JOUER EN COOP (à côté de ▶ JOUER) ouvre l’écran COOP : deux gros boutons, ◆ CRÉER UNE PARTIE et ▶ REJOINDRE UNE PARTIE, et rien d’autre. Pas de nom à saisir, pas de mode à choisir, aucun réglage.',
  },
  {
    n: '02',
    title: 'L’HÔTE CRÉE UNE PARTIE',
    text: '◆ CRÉER UNE PARTIE réserve un code court de 4 caractères sur le courtier public PeerJS et l’affiche en très gros, UMK-XXXX (ex. UMK-4F7K), avec le bouton ⧉ COPIER LE CODE et l’état EN ATTENTE DU COÉQUIPIER… qui se met à jour tout seul dès que l’autre arrive. Le code est la seule chose à transmettre.',
  },
  {
    n: '03',
    title: 'L’INVITÉ REJOINT AVEC LE CODE',
    text: '▶ REJOINDRE UNE PARTIE ouvre un seul champ : l’invité colle ou tape le code, un seul bouton ▶ REJOINDRE, la touche Entrée valide. Le champ passe en majuscules et accepte les espaces, les tirets en trop et un collage complet (umk - 4f7k, UMK-4F7K ou 4F7K donnent le même code). L’état affiche CONNEXION… puis CONNECTÉ : la signalisation est automatique, il n’y a plus aucun code à recopier.',
  },
  {
    n: '04',
    title: 'L’HÔTE CHOISIT LE MODE APRÈS LA CONNEXION',
    text: 'Une fois connecté, le salon affiche à l’hôte les 6 modes : CAMPAGNE (chapitres et niveaux), SURVIE, BOSS RUSH, FAILLE (code court + palier), DÉFI DU JOUR et ARÈNE (code d’arène). L’invité voit le mode choisi et attend ; l’hôte lance la manche et elle démarre sur les deux écrans. Après une manche, l’overlay de fin propose de relancer ou ↩ SALON COOP — CHANGER DE MODE, sans refaire le code.',
  },
];

export const COOP_RULES: { title: string; text: string }[] = [
  {
    title: 'HÔTE SEUL FAIT AUTORITÉ',
    text: 'L’hôte calcule les ennemis, le boss, les vagues, les énigmes, les portes, le portail, les PV de l’invité, la graine de la Faille, le modificateur du Défi du jour et l’ordre des boss de l’Arène. L’invité se déplace et tire localement, puis envoie ses dégâts ; l’hôte applique les vrais dégâts et renvoie l’état (mode, graine ou code, secteur, vague, palier, boss, score). L’hôte impose la graine/code et les modificateurs aux deux joueurs. Pas de migration d’hôte.',
  },
  {
    title: 'SIX MODES : CAMPAGNE, SURVIE, BOSS RUSH, FAILLE, DÉFI DU JOUR, ARÈNE',
    text: 'Le salon COOP laisse choisir à l’hôte, après la connexion, parmi 6 modes : les 70 niveaux de la campagne classique, la Survie à vagues sans fin, le Boss Rush, la FAILLE (même graine et même code court imposés par l’hôte), le DÉFI DU JOUR (mêmes 5 boss et même modificateur du jour) et l’ARÈNE PERSONNALISÉE (même code d’arène, mêmes boss et mêmes modificateurs). Les six partagent les mêmes règles : hôte seul, ×1,5 PV, relève en 3 s, échec quand les deux sont au sol, bandeau et overlays de fin avec le mode et la graine ou le code, rien d’enregistré.',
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
    text: 'L’overlay de fin propose à l’hôte deux boutons en plus de QUITTER LA COOP : relancer la même manche (▶ REJOUER CE NIVEAU — COOP, ↻ RECOMMENCER LE NIVEAU — COOP, ↻ RELANCER LA SURVIE — COOP, ↻ RELANCER LE BOSS RUSH — COOP, ↻ RELANCER LA FAILLE — COOP, ↻ RELANCER LE DÉFI DU JOUR — COOP ou ↻ RELANCER L’ARÈNE — COOP, avec le même code de Faille, le même défi du jour ou le même code d’arène) ou revenir au salon avec ↩ SALON COOP — CHANGER DE MODE. Le retour au salon garde la session ouverte et prévient l’invité : l’hôte choisit parmi les 6 modes ou un autre niveau sans refaire le code. L’invité ne voit que QUITTER LA COOP.',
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

/** Limites connues de la COOP v1.33, mesurées dans game.ts, coopNet.ts et enemies.ts. */
export const COOP_LIMITS: { title: string; text: string }[] = [
  {
    title: 'v1.93 — TROIS ESPÈCES (LA NASSE, L’AMORCE, LE CONTRETEMPS ; vague v1.93) ET GARDIEN L’ALTERNATEUR (42e, code coop 42, tg : anneau 0xc8a8ff de LA NASSE, anneau 0xffd870 de L’AMORCE, anneau 0xffb0e0 puis 0xff4ab8 du CONTRETEMPS, disque 0xfff0a0 de 4,2 m de LA DÉCHARGE, anneau 0xfff0a0 de L’ARC, puis anneau doré 0xffe08a de récupération) : NON REJOUÉ À DEUX MACHINES',
    text: 'Aucune session à deux machines n’a été refaite pour la v1.93.0. Lu dans enemies.ts, game.ts et bossData.ts : L’ALTERNATEUR (42e gardien, code coop 42) passe par le chemin générique des 41 autres (spawn « salle » avec variante 42, herse et gardien diffusés par netState, morts venues de l’hôte) ; ses télégraphes au sol (disque 0xfff0a0 de 4,2 m de rayon de LA DÉCHARGE, anneau 0xfff0a0 de 1,8 m de L’ARC, puis anneau doré 0xffe08a 1,5 → 2,5 m en récupération) sortent par groundRings, comme ceux des gardiens précédents, et suivent le champ tg du snapshot. LA NASSE (anneau 0xc8a8ff au point verrouillé, 6,0 → 0,8 m en 2,4 s, 18 dégâts dans les 6,0 m), L’AMORCE (anneau 0xffd870 de 0,8 m à 1,8 m, puis un trait 0xffe070 parable à 16 m/s, 15 dégâts) et LE CONTRETEMPS (anneau 0xffb0e0 de 0,45 s sans dégât puis 0xff4ab8 de 0,55 s, 18 dégâts dans 2,8 m) passent par les chemins coop existants du type ordinaire, sans message coop nouveau. La coop (WebRTC + PeerJS, code UMK-XXXX) n’est pas modifiée par la v1.93.',
  },
  {
    title: 'v1.92 — TROIS ESPÈCES (LA GUEUSE, LE CARREAU, LE BLINDEUR ; vague v1.92) ET GARDIEN LE HUBLOT (41e, code coop 41, tg : anneau 0xd8bc78 de 2,0 m de LA GUEUSE, cadres CARRÉS 0xfff4d0 de 4,6 m de côté de LE CARREAU et 0xffc070 de 4,4 m de côté de LA PLAQUE DE CUIVRE, anneau 0x9ae8ff de 3,0 m de LE BLINDEUR, puis anneau doré de récupération) : NON REJOUÉ À DEUX MACHINES',
    text: 'Aucune session à deux machines n’a été refaite pour la v1.92.0. Lu dans enemies.ts, game.ts et bossData.ts : LE HUBLOT (41e gardien, code coop 41) passe par le chemin générique des 40 autres (spawn « salle » avec variante 41, herse et gardien diffusés par netState, morts venues de l’hôte) ; ses télégraphes au sol (cadre carré 0xffc070 de 4,4 m de côté de LA PLAQUE DE CUIVRE, anneau 0xffc070 d’armement du JET DE BRAISES, puis anneau doré 1,5 → 2,5 m en récupération) sortent par groundRings, comme ceux des gardiens précédents, et suivent le champ tg du snapshot. LA GUEUSE (anneau 0xd8bc78 de 2,0 m puis orbe 0xd8c890 échelle 2,0 non parable, 20 dégâts), LE CARREAU (cadre CARRÉ 0xfff4d0 de 4,6 m de côté : 7e champ du télégraphe = 2, pool de cadres carrés séparé chez l’hôte — salleSquares / salleSquareSocles — et chez l’invité — guestSquares / guestSquareSocles — pour que le carré reste un carré des deux côtés) et LE BLINDEUR (anneau 0x9ae8ff de 3,0 m, bouclier renfort 18 points / 8,0 s posé par l’hôte sur les alliés, anneau doré 0xffe070 sous chacun) passent par les chemins coop existants du type ordinaire, sans message coop nouveau. La coop (WebRTC + PeerJS, code UMK-XXXX) n’est pas modifiée par la v1.92.',
  },
  {
    title: 'v1.91 — TROIS ESPÈCES (LE RÂLE, L’UNIQUE, LE LAMINOIR ; vague v1.91) ET GARDIEN LA TUYÈRE (40e, code coop 40, tg : éventail de neuf cercles 0xff9a40 du cône, puis cercles des orbes, puis anneau doré de récupération) : NON REJOUÉ À DEUX MACHINES',
    text: 'Aucune session à deux machines n’a été refaite pour la v1.91.0. Lu dans enemies.ts, game.ts et bossData.ts : LA TUYÈRE (40e gardien, code coop 40) passe par le chemin générique des 39 autres (spawn « salle » avec variante 40, herse et gardien diffusés par netState, morts venues de l’hôte) ; ses télégraphes au sol (éventail de neuf cercles 0xff9a40 qui dessine le cône de 6,5 m et 60° pendant l’armement de 1,2 s, cercles des trois orbes 0xffb050 pendant l’armement de 0,55 s, anneau doré 1,5 → 2,5 m en récupération) sortent par groundRings, comme ceux des gardiens précédents, et suivent le champ tg du snapshot. LE RÂLE (rafale de trois disques 0x9a8cff de 3,0 m re-verrouillés), L’UNIQUE (disque 0xffb8d8 de 3,0 m qui ne frappe que s’il est seul, 6,0 m) et LE LAMINOIR (cône directionnel verrouillé 0x8cf0c0 de 7,0 m et 60°) passent par les chemins coop existants du type ordinaire, sans message coop nouveau. La coop (WebRTC + PeerJS, code UMK-XXXX) n’est pas modifiée par la v1.91.',
  },
  {
    title: 'v1.90 — TROIS ESPÈCES (LE BÂILLANT, LA VRILLE, LE RENVOI ; vague v1.90) ET GARDIEN LE TAMPON (39e, code coop 39, tg : disque cuivre 0xffb050 de 2,2 m, anneau violet 0xb07cff de 2,2 à 4,6 m, puis anneau doré de récupération) : NON REJOUÉ À DEUX MACHINES',
    text: 'Aucune session à deux machines n’a été refaite pour la v1.90.0. Lu dans enemies.ts, game.ts et bossData.ts : LE TAMPON (39e gardien, code coop 39) passe par le chemin générique des 38 autres (spawn « salle » avec variante 39, herse et gardien diffusés par netState, morts venues de l’hôte) ; ses télégraphes au sol (disque central cuivre 0xffb050 de 2,2 m, anneau violet 0xb07cff de 2,2 à 4,6 m autour du même point, anneau doré 1,5 → 2,5 m en récupération) sortent par groundRings, comme ceux des gardiens précédents, et suivent le champ tg du snapshot. LE BÂILLANT (coque fermée hors armement), LA VRILLE (disque 0x9be8c8 de 5,0 m, refuge à 2,0 m de l’ennemi) et LE RENVOI (plaques à réflexion, orbe parable 12 m/s) passent par les chemins coop existants du type ordinaire, sans message coop nouveau. La coop (WebRTC + PeerJS, code UMK-XXXX) n’est pas modifiée par la v1.90.',
  },
  {
    title: 'v1.89 — CORRECTIFS COOP (TISSERAND gw, ENRAYEUR gg, DÉDOUBLÉ gen) ET GARDIEN LA GÂCHETTE (38e, code coop 38, tg : disque cuivre 0xffc070 de 4,6 m et cliquet 0x8ce8d0 de 1,8 m, puis anneau doré en récupération) : NON REJOUÉ À DEUX MACHINES',
    text: 'Aucune session à deux machines n’a été refaite pour la v1.89.0. Lu dans enemies.ts, game.ts et bossData.ts : le fil du TISSERAND coupe et ralentit aussi le coéquipier (7 dégâts × dmgMul, ×0,5 pendant 1,5 s, un fil toutes les 0,8 s au plus) et L’ENRAYEUR l’enraye aussi (8 dégâts × dmgMul, ×0,45 pendant 3,0 s, cercle 3,0 m) ; l’hôte envoie les champs gw et gg du snapshot et l’invité les applique à son wireSlowT et à son gripSlowT, donc son joueur local ralentit. La copie du DÉDOUBLÉ porte o.g = 1 dans le snapshot et netCreateEnemy / netApplyEnemies la recréent avec gen = 1. LA GÂCHETTE (38e gardien, code coop 38) passe par le snapshot existant et ses télégraphes par le champ tg (groundRings(e) ; plafond 18 cercles par ennemi, inchangé) : disque cuivre 0xffc070 de 4,6 m au point verrouillé et cliquet 0x8ce8d0 de 1,8 m à 4,0 m du gardien, puis anneau doré en récupération. Coop v1.33.1 (UMK-XXXX, PeerJS, 6 modes) intacte ; gardien 4-08 et 107 boss existants intacts.',
  },
  {
    title: 'v1.88 — LE RÉPONS, LE DÉCLIC, L’AVANCE (télégraphes tg : 1 cercle or blanc de 3,0 m, 1 cercle vert d’eau de 3,0 m avec parryWindow, 1 cercle cuivre rouge de 3,0 m) ET LE MANDAT (37e gardien, code coop 37, tg : 3 cercles cuivre de 1,8 m, puis anneau doré en récupération) : NON REJOUÉ À DEUX MACHINES',
    text: 'Aucune session à deux machines n’a été refaite pour la v1.88.0. Lu dans enemies.ts, game.ts et bossData.ts : LE RÉPONS, LE DÉCLIC, L’AVANCE et LE MANDAT passent par le snapshot existant. Télégraphes par le champ tg (groundRings(e) pour toutes les espèces ; plafond 18 cercles par ennemi, inchangé) : LE RÉPONS 1 cercle or blanc 0xfff0c8 de 3,0 m au point verrouillé (le même cercle aux deux temps) ; LE DÉCLIC 1 cercle vert d’eau 0xa8ffd8 de 3,0 m au point verrouillé, avec le bit parryWindow dans le champ f ; L’AVANCE 1 cercle cuivre rouge 0xff8a4a de 3,0 m au point verrouillé ; LE MANDAT 3 cercles cuivre 0xffb050 de 1,8 m (le point verrouillé et deux latéraux à 3,4 m sur la perpendiculaire) pendant l’armement de 1,2 s, puis 1 anneau doré 0xffe08a de 1,5 à 2,5 m en récupération (1,2 s). Conditions lues côté hôte : LE RÉPONS blesse le coéquipier s’il est dans le cercle à l’un des deux temps ; LE DÉCLIC blesse le coéquipier dans le cercle s’il n’y a pas de parade, et un cercle où le coéquipier se tient est brisé ; L’AVANCE blesse le coéquipier dans le cercle si l’ennemi n’a perdu aucun PV pendant l’armement ; LE MANDAT ne blesse pas directement : chaque cercle où aucune cible vivante (joueur ou coéquipier) ne se tient invoque un L’AVANCE (deux serviteurs vivants au plus), un cercle tenu par l’un des deux joueurs est brisé. PV ×1,5 côté hôte (setCoopHostMode(1.5), Math.round) : LE RÉPONS 71, LE DÉCLIC 75, L’AVANCE 72, LE MANDAT 468.',
  },
  {
    title: 'v1.87 — LE FARAUD, LA BIELLE, LE COULIS (télégraphes tg : 1 cercle or de 3,0 m, 1 cercle bleu acier de 3,0 m puis 2 disques de 1,4 m en course, 11 disques de 1,0 m en travers) ET LE PIGNON (36e gardien, code coop 36, tg : 6 disques de cuivre de 1,3 m sur un anneau de 3,6 m, puis anneau doré en récupération) : NON REJOUÉ À DEUX MACHINES',
    text: 'Aucune session à deux machines n’a été refaite pour la v1.87.0. Lu dans enemies.ts, game.ts et bossData.ts : LE FARAUD, LA BIELLE, LE COULIS et LE PIGNON passent par le snapshot existant. Télégraphes par le champ tg (groundRings(e) pour toutes les espèces ; plafond 18 cercles par ennemi, inchangé) : LE FARAUD 1 cercle or 0xffd23a de 3,0 m au point verrouillé pendant 1,0 s ; LA BIELLE 1 cercle bleu acier 0x6ab8ff de 3,0 m au point verrouillé pendant 1,0 s, puis 2 disques 0x6ab8ff de 1,4 m pendant la course de 0,6 s ; LE COULIS 11 disques 0xf0f0ff de 1,0 m en travers (pas de 1,8 m) pendant 1,0 s ; LE PIGNON 6 disques de cuivre 0xffc070 de 1,3 m sur l’anneau de 3,6 m autour du point verrouillé pendant 1,2 s, puis 1 anneau doré 0xffe08a de 1,5 à 2,5 m en récupération (1,3 s). Conditions lues côté hôte : LE FARAUD ne frappe le coéquipier que si le joueur de l’hôte est intact (tous ses PV) et que le coéquipier est dans le cercle ; LA BIELLE blesse le coéquipier au premier contact d’un disque (une fois par attaque) ; LE COULIS blesse le coéquipier dans la bande des onze disques ; le PIGNON est vulnérable à tout moment et blesse les deux joueurs dans l’un des six disques. PV ×1,5 côté hôte (setCoopHostMode(1.5), Math.round) : LE FARAUD 68, LA BIELLE 78, LE COULIS 74, LE PIGNON 477.',
  },
  {
    title: 'v1.86 — LA POIGNE, LE PALET, LA NOURRICE (télégraphes tg : 1 cercle rouge de 2,8 m centré sur elle, 1 cercle vert de 2,8 m au point verrouillé, 1 cercle rose de 3,0 m sur l’allié soigné) ET LE LOQUET (35e gardien, code coop 35, tg : 4 disques de cuivre de 2,0 m en orbite à 5,0 m, puis anneau doré en récupération) : NON REJOUÉ À DEUX MACHINES',
    text: 'Aucune session à deux machines n’a été refaite pour la v1.86.0. Lu dans enemies.ts, game.ts et bossData.ts : LA POIGNE, LE PALET, LA NOURRICE et LE LOQUET passent par le snapshot existant. Télégraphes par le champ tg (groundRings(e) pour toutes les espèces ; plafond 18 cercles par ennemi, inchangé) : LA POIGNE 1 cercle rouge 0xff2e2e de 2,8 m centré sur elle pendant 1,0 s ; LE PALET 1 cercle vert 0x8aff3a de 2,8 m au point verrouillé pendant 1,05 s, puis le palet (orbe vert 0x8aff3a, 5,0 m/s, 14 dégâts, parable) ; LA NOURRICE 1 cercle rose 0xff8fd0 de 3,0 m sur l’allié soigné pendant 1,0 s ; LE LOQUET 4 disques de cuivre 0xffb050 de 2,0 m en orbite à 5,0 m autour de lui pendant 1,2 s (un quart de tour), puis 1 anneau doré 0xffe08a de 1,5 à 2,5 m en récupération. Conditions lues côté hôte : LA POIGNE ne frappe le coéquipier que dans son cercle ET dans son arc frontal de 130° ; LE PALET ne lance son palet que si le joueur de l’hôte est encore dans le cercle ; LA NOURRICE ne soigne que l’allié ordinaire vivant et blessé le plus proche dans 10,0 m (14 dégâts dans le cercle sur l’allié soigné) ; LE LOQUET est invulnérable hors de sa récupération de 1,5 s (tous les coups ricochent) et ses disques blessent les deux joueurs à 2,0 m ou moins de l’un des quatre centres. PV ×1,5 côté hôte (setCoopHostMode(1.5), Math.round) : LA POIGNE 75, LE PALET 69, LA NOURRICE 72, LE LOQUET 483.',
  },
  {
    title: 'v1.85 — LA RANCUNE, LA DÎME, LE CORTÈGE (télégraphes tg : 1 cercle rose de 3,0 m, 1 cercle or pâle de 3,2 m, 1 cercle cyan de 3,2 m) ET LE NOYAU (34e gardien, code coop 34, tg : 4 cercles orange de 1,8 m ou 2 cercles cyan de 2,8 m, puis anneau doré en récupération) : NON REJOUÉ À DEUX MACHINES',
    text: 'Aucune session à deux machines n’a été refaite pour la v1.85.0. Lu dans enemies.ts, game.ts et bossData.ts : LA RANCUNE, LA DÎME, LE CORTÈGE et LE NOYAU passent par le snapshot existant. Télégraphes par le champ tg (groundRings(e) pour toutes les espèces ; plafond 18 cercles par ennemi, inchangé) : LA RANCUNE 1 cercle rose 0xff4a7a de 3,0 m au point verrouillé pendant 1,0 s ; LA DÎME 1 cercle or pâle 0xffe066 de 3,2 m au point verrouillé pendant 1,05 s ; LE CORTÈGE 1 cercle cyan 0x5ac8ff de 3,2 m au point verrouillé pendant 1,05 s ; LE NOYAU 4 cercles orange 0xff7a3a de 1,8 m en croix à 3,6 m du point verrouillé pendant 1,0 s, ou 2 cercles cyan 0x7ae0ff de 2,8 m (point verrouillé et gardien) pendant 1,1 s, puis 1 anneau doré 0xffe08a de 1,5 à 2,5 m en récupération. Conditions lues côté hôte : LA RANCUNE ne frappe le coéquipier que si elle a été blessée pendant l’armement (v185Hit, coups du coéquipier compris) ; LA DÎME lit la condition sur les PV du joueur de l’hôte (health > gHeal0) et frappe le coéquipier dans le cercle quand elle est remplie ; LE CORTÈGE compte les autres ennemis ordinaires vivants à 8,0 m ou moins (|Δy| < 3,0 m) ; le coéquipier du NOYAU est touché dans l’un des quatre cercles de la croix ou de ses deux pôles (|Δy| < 2,6 m). La coque fermée du NOYAU est gérée par l’hôte (takeDamage). La variante « noyau » est la 34e de la table des codes coop (code 34 dans spawn « salle »). PV ×1,5 côté hôte (setCoopHostMode(1.5), Math.round) : LA RANCUNE 71 PV, LA DÎME 69 PV, LE CORTÈGE 74 PV, LE NOYAU 474 PV. NON REJOUÉ à deux machines : la variante 34 et les télégraphes tg sont lus dans le code, pas mesurés en session à deux.',
  },
  {
    title: 'v1.84 — LE PLANTON, LE CHAROGNARD, LA FEINTE (télégraphes tg : 1 cercle vert d’eau, 1 cercle rouge braise, 1 cercle violet à deux temps) ET LE LUSTRE (33e gardien, code coop 33, tg : 1 anneau rouge de 11,0 m + 1 cercle vert de 1,7 m puis anneau doré en récupération) : NON REJOUÉ À DEUX MACHINES',
    text: 'Aucune session à deux machines n’a été refaite pour la v1.84.0. Lu dans enemies.ts, game.ts et bossData.ts : LE PLANTON, LE CHAROGNARD, LA FEINTE et LE LUSTRE passent par le snapshot existant. Télégraphes par le champ tg (plafond 18 cercles par ennemi, inchangé) : LE PLANTON 1 cercle vert d’eau 0x8ce8d0 de 3,0 m au point verrouillé pendant 1,0 s ; LE CHAROGNARD 1 cercle rouge braise 0xff8a6a de 3,2 m au point verrouillé pendant 1,05 s ; LA FEINTE 1 cercle violet 0xd07aff de 3,2 m au même point verrouillé pendant 0,9 s de feinte puis 0,55 s de second temps ; LE LUSTRE 1 anneau de danger rouge 0xff5a4a de 11,0 m centré sur le point verrouillé et 1 cercle-refuge vert 0x8affb0 de 1,7 m qui glisse du gardien à ce point pendant 1,2 s, puis 1 anneau doré 0xffe08a de 1,5 à 2,5 m en récupération. LE PLANTON note la position des deux joueurs (gMateLockX / gMateLockZ) et ne blesse que celui qui est dans le cercle et s’est déplacé de plus de 1,2 m ; LE CHAROGNARD lit la condition des PV sur le joueur de l’hôte (health < 0,5 × maxHealth) et frappe le coéquipier dans le cercle quand elle est remplie ; LA FEINTE frappe le coéquipier au second temps ; le coéquipier du LUSTRE est touché s’il est dans le danger à 11,0 m ou moins du point verrouillé ET hors du refuge de 1,7 m (|Δy| < 2,6 m). La variante « lustre » est la 33e de la table des codes coop (code 33 dans spawn « salle »). PV ×1,5 côté hôte : LE PLANTON 72 PV, LE CHAROGNARD 66 PV, LA FEINTE 67 PV, LE LUSTRE 450 PV. NON REJOUÉ à deux machines : la variante 33 et les télégraphes tg sont lus dans le code, pas mesurés en session à deux.',
  },
  {
    title: 'v1.83 — LA LICE, LE BOULET, LE MENEUR (télégraphes tg : 1 cercle vert lime, 1 cercle cuivré ou le boulet roulant, 1 aura bleu-roi + 1 anneau de 1,1 m par allié accéléré) ET LE VANTAIL (32e gardien, code coop 32, tg : 2 disques cuivrés 0xffa860 puis anneau doré en récupération) : NON REJOUÉ À DEUX MACHINES',
    text: 'Aucune session à deux machines n’a été refaite pour la v1.83.0. Lu dans enemies.ts, game.ts et bossData.ts : LA LICE, LE BOULET, LE MENEUR et LE VANTAIL passent par le snapshot existant. Télégraphes par le champ tg (plafond 18 cercles par ennemi, inchangé) : LA LICE 1 cercle vert lime 0xd8ff5a de 3,0 m au point verrouillé pendant 1,0 s ; LE BOULET 1 cercle cuivré 0xf0a03a de 0,59 m (projectile « orb » à drapeau roll, 15 dégâts parables, 9 m/s, 0,35 m au-dessus du sol) ; LE MENEUR 1 anneau bleu-roi 0x6a8aff de 9,0 m autour de lui et 1 anneau de 1,1 m sur chaque allié accéléré (six au plus) ; LE VANTAIL 2 disques cuivrés 0xffa860 de 2,4 m centrés sur la perpendiculaire à l’axe gardien → point verrouillé, qui glissent de ±5,0 m à ±1,4 m du point pendant 1,1 s, puis 1 anneau doré 0xffe08a de 1,5 à 2,5 m en récupération. LA LICE note la distance des deux joueurs (gDist0 pour l’hôte, gMateDist0 pour le coéquipier) et ne blesse que celui qui s’est rapproché d’elle d’au moins 0,5 m et reste dans le cercle ; le coéquipier du VANTAIL est touché dans l’un des deux disques (|Δy| < 2,6 m) ; le MENEUR accélère aussi les ennemis ordinaires côté hôte (attackCd −= dt × 0,6 dans 9,0 m). Variante 32 dans spawn « salle », ROOM_BOSS_NAMES.vantail = « VANTAIL ». PV ×1,5 côté hôte : LA LICE 75, LE BOULET 69, LE MENEUR 63, LE VANTAIL 468. NON REJOUÉ à deux machines : lu dans le code, pas mesuré en session à deux.',
  },
  {
    title: 'v1.82 — LA SECOUSSE, LE MUET (télégraphes tg : 1 cercle paille et 1 cercle bleu glacier ; champ f pour le compteur de tirs shotSeq de l’invité) ET LE BALANCIER (31e gardien, code coop 31, tg : 1 cercle or ou 7 cercles or puis anneau doré en récupération) : NON REJOUÉ À DEUX MACHINES',
    text: 'Aucune session à deux machines n’a été refaite pour la v1.82.0. Lu dans enemies.ts, player/player.ts, weapons/weapons.ts et bossData.ts : LA SECOUSSE, LE MUET et LE BALANCIER passent par le snapshot existant. Télégraphes par le champ tg (plafond 18 cercles par ennemi, inchangé) : LA SECOUSSE 1 cercle paille 0xd8c05a de 3,0 m au point verrouillé pendant 0,9 s ; LE MUET 1 cercle bleu glacier 0x8ad0e0 de 2,9 m au point verrouillé pendant 0,95 s ; LE BALANCIER 1 cercle or 0xffc05a de 3,2 m (LE CONTRE-POIDS, 0,9 s) ou 7 cercles or 0xffc05a de 1,7 m en éventail (LE BALAYAGE, 1,0 s), et 1 anneau doré 0xffe08a de 1,5 à 2,5 m en récupération. Nouveau champ f du message « in » de l’invité : f = p.shotSeq ; l’hôte le range dans coopMateShotSeq et le lit par partner.shots(), ce qui compte les tirs du coéquipier pour LE MUET (l’ennemi compare gMateShot0 au compteur à la fin de l’armement). Pour LA SECOUSSE, le coéquipier est épargné s’il est en l’air (partner.pos.y − groundAt > 0,6 m) ; pour LE BALANCIER, il est blessé dans le cercle de 3,2 m (LE CONTRE-POIDS) ou dans l’un des sept cercles de 1,7 m (LE BALAYAGE). Variante 31 dans spawn « salle », ROOM_BOSS_NAMES.balancier = « BALANCIER ». PV ×1,5 côté hôte : 72, 78 et 462. NON REJOUÉ à deux machines : lu dans le code, pas mesuré en session à deux.',
  },
  {
    title: 'v1.81 — LA SÈVE, L’ÉTOUPE (télégraphes tg : 1 anneau vert et 1 cercle lilas ; champ gj pour l’enrayement de l’invité) ET LE GOUFFRE (30e gardien, code coop 30, tg : 8 cercles ou 1 cercle puis anneau doré en récupération) : NON REJOUÉ À DEUX MACHINES',
    text: 'Aucune session à deux machines n’a été refaite pour la v1.81.0. Lu dans enemies.ts, player/player.ts et bossData.ts : LA SÈVE, L’ÉTOUPE et LE GOUFFRE passent par le snapshot existant. Télégraphes par le champ tg (plafond 18 cercles par ennemi, inchangé) : LA SÈVE 1 anneau vert 0x6ae05a ouvert de 1,0 à 8,0 m pendant 0,85 s ; L’ÉTOUPE 1 cercle lilas 0xc0a0e0 de 2,8 m au point verrouillé pendant 0,95 s ; LE GOUFFRE 8 cercles bleu nuit 0x6a9aff de 1,8 m (LES RIVES) ou 1 cercle 0x6a9aff de 3,2 m (LE FOND) pendant l’armement, et 1 anneau doré 0xffe08a de 1,5 à 2,5 m pendant la récupération. Champ gj nouveau (modèle verglas / champ gi) : l’enrayement de 3,0 s décidé par l’hôte pour le coéquipier pris dans le cercle de L’ÉTOUPE est porté par e.gJamT, envoyé dans le champ gj du snapshot tant qu’il reste positif, et l’invité appelle player.applyJam(gj) à la réception. La variante « gouffre » est la 30e de la table des codes coop (code 30 dans spawn « salle ») et ROOM_BOSS_NAMES.gouffre = « GOUFFRE ». PV ×1,5 côté hôte : LA SÈVE 69 PV, L’ÉTOUPE 75 PV, LE GOUFFRE 458 PV. NON REJOUÉ à deux machines : la variante 30, le champ gj et les télégraphes tg sont lus dans le code, pas mesurés en session à deux.',
  },
  {
    title: 'v1.79 — LE SIPHON, LE TISON (télégraphes tg : 2 cercles carmin et 1 cercle orange) ET LE PÊNE (28e gardien, code coop 28, tg : 1 cercle vert-de-gris puis anneau doré en récupération) : NON REJOUÉS À DEUX MACHINES DANS CE LOT',
    text: 'Aucune session à deux machines n’a été refaite pour la v1.79.0. Lu dans enemies.ts et bossData.ts : LE SIPHON, LE TISON et LE PÊNE passent par le snapshot existant. Télégraphes par le champ tg : LE SIPHON 2 cercles carmin 0xe84a6a — le cercle de 2,8 m au point verrouillé et l’anneau de 1,1 m à ses pieds — pendant l’armement ; LE TISON 1 cercle orange 0xffb24a à ses pieds, qui s’ouvre de 2,2 à 3,4 m pendant l’armement puis reste à 3,4 m pendant les 2,4 s de poursuite ; LE PÊNE 1 cercle vert-de-gris 0x4affd0 de 3,0 m (LE VERROU) ou de 2,8 m (LE CONTRE-VERROU) pendant l’armement et 1 anneau doré 0xffe08a de 1,5 à 2,5 m pendant la récupération. Aucun champ gi nouveau pour ces trois nouveautés ; plafond tg : 18 cercles par ennemi, inchangé ; la variante « pene » est la 28e de la table des codes coop (code 28 dans spawn « salle »). PV ×1,5 côté hôte : LE SIPHON 66 PV, LE TISON 78 PV, LE PÊNE 473 PV. Qui est blessé ne change pas : l’hôte calcule aussi les dégâts du partenaire (SIPHON : dans le cercle de 2,8 m, et le siphon se soigne aussi si l’un des deux est touché ; TISON : touché par la couronne de 3,4 m, un seul coup par allumage ; PÊNE : dans le cercle de 3,0 m ou dans le cercle de 2,8 m du CONTRE-VERROU).',
  },
  {
    title: 'v1.78 — LE RESSAC, L’ÉTREINTE (télégraphes tg : 8 disques et 1 cercle refermant) ET LE PISTON (27e gardien, code coop 27, tg : 1 ou 2 cercles puis anneau doré en récupération) : NON REJOUÉS À DEUX MACHINES DANS CE LOT',
    text: 'Aucune session à deux machines n’a été refaite pour la v1.78.0. Lu dans enemies.ts et bossData.ts : LE RESSAC, L’ÉTREINTE et LE PISTON passent par le snapshot existant. Télégraphes par le champ tg : LE RESSAC 8 disques bleus 0x5ac8ff de 1,9 m pendant l’armement ; L’ÉTREINTE 1 cercle violet 0xd86aff au rayon refermant pendant l’armement ; LE PISTON 1 cercle cuivre 0xff8a3c de 3,0 m (LA PRESSE) ou 2 cercles cuivre 0xff8a3c de 4,6 m et 1,4 m (LE REFOULEMENT) pendant l’armement et 1 anneau doré 0xffe08a de 1,5 à 2,5 m pendant la récupération. Aucun champ gi nouveau pour ces trois nouveautés ; plafond tg : 18 cercles par ennemi, inchangé ; la variante « piston » est la 27e de la table des codes coop (code 27 dans spawn « salle »). PV ×1,5 côté hôte : LE RESSAC 75 PV, L’ÉTREINTE 84 PV, LE PISTON 458 PV. Qui est blessé ne change pas : l’hôte calcule aussi les dégâts du partenaire (RESSAC : moitié arrière ; ÉTREINTE : hors du cercle final ; PISTON : cercle de 3,0 m ou couronne 1,4–4,6 m).',
  },
  {
    title: 'v1.77 — LA NICHE, LE BASILIC (télégraphes tg : 1 cercle chacun) ET LE RELIQUAIRE (26e gardien, code coop 26, tg : 1 cercle puis anneau doré en récupération) : NON REJOUÉS À DEUX MACHINES DANS CE LOT',
    text: 'Aucune session à deux machines n’a été refaite pour la v1.77.0. Lu dans enemies.ts et bossData.ts : LA NICHE, LE BASILIC et LE RELIQUAIRE passent par le snapshot existant. Télégraphes par le champ tg : LA NICHE 1 cercle turquoise 0x3ae8c0 de 2,6 m pendant l’armement ; LE BASILIC 1 cercle vert 0x8ee04a de 3,0 m pendant l’armement ; LE RELIQUAIRE 1 cercle or blanc 0xffe9b0 de 3,2 m pendant l’armement de LA RELIQUE et de LA RIPOSTE et 1 anneau doré 0xffe08a de 1,5 à 2,5 m pendant la récupération. Aucun champ gi nouveau pour ces trois nouveautés ; plafond tg : 18 cercles par ennemi, inchangé ; la variante « reliquaire » est la 26e de la table des codes coop (code 26 dans spawn « salle »), nom « RELIQUAIRE ». Qui est blessé ne change pas : l’hôte calcule aussi les dégâts du partenaire, comme pour les espèces et gardiens existants (partenaire de LA NICHE blessé s’il est hors du cercle, du BASILIC s’il est dans le cercle — son regard n’est pas transmis —, du RELIQUAIRE à chacune des deux fins d’armement s’il est dans le cercle). PV ×1,5 côté hôte : LA NICHE 78 PV (round(52 × 1,5)), LE BASILIC 69 PV (round(46 × 1,5)), LE RELIQUAIRE 465 PV (round(310 × 1,5)). NON TESTÉ : toute session coop de la v1.77, les dégâts au coéquipier des trois nouveautés, la variante 26 chez l’invité.',
  },
  {
    title: 'v1.76 — LES CISEAUX, LA GIRANDOLE (télégraphes tg : 2 et 3 cercles) ET LE RESSORT (25e gardien, code coop 25, tg : 6 cercles puis anneau doré en récupération) : NON REJOUÉS À DEUX MACHINES DANS CE LOT',
    text: 'Aucune session à deux machines n’a été refaite pour la v1.76.0. Lu dans enemies.ts et bossData.ts : LES CISEAUX, LA GIRANDOLE et LE RESSORT passent par le snapshot existant. Télégraphes par le champ tg : LES CISEAUX 2 cercles 0x9a6ae0 de 3,0 m pendant l’armement ; LA GIRANDOLE 3 disques 0xff9a3c de 1,5 m pendant l’armement (leur position tourne avec l’état envoyé) ; LE RESSORT 6 cercles 0xa0c8ff de 1,4 m pendant l’armement et 1 anneau doré 0xffe08a de 1,5 à 2,5 m pendant la récupération. Aucun champ gi nouveau pour ces trois nouveautés ; plafond tg : 18 cercles par ennemi, inchangé ; la variante « ressort » est la 25e de la table des codes coop (code 25 dans spawn « salle »), nom « RESSORT ». Qui est blessé ne change pas : l’hôte calcule aussi les dégâts du partenaire, comme pour les espèces et gardiens existants. PV ×1,5 côté hôte : LES CISEAUX 75 PV (round(50 × 1,5)), LA GIRANDOLE 72 PV (round(48 × 1,5)), LE RESSORT 390 PV (round(260 × 1,5)). NON TESTÉ : toute session coop de la v1.76, les dégâts au coéquipier des trois nouveautés, la variante 25 chez l’invité.',
  },
  {
    title: 'v1.75 — L’ÉTAU, L’ARGUS (télégraphes tg : 2 et 1 cercles ; zones gi) ET LE LINGOT (24e gardien, code coop 24, tg : 1 cercle puis anneau doré en récupération) : NON REJOUÉS À DEUX MACHINES DANS CE LOT',
    text: 'Aucune session à deux machines n’a été refaite pour la v1.75.0. Lu dans enemies.ts et bossData.ts : L’ÉTAU, L’ARGUS et LE LINGOT passent par le snapshot existant. Télégraphes par le champ tg (L’ÉTAU : 2 cercles 0xffc85a au plus pendant son armement ; L’ARGUS : 1 cercle 0x58c8e8 pendant son armement ; LE LINGOT : 1 cercle 0xffb050 pendant son armement et 1 anneau doré 0xffe08a de 1,5 à 2,5 m pendant la récupération) ; zones des deux espèces par le champ gi du snapshot (L’ÉTAU : [x1, z1, x2, z2, rayon] ; L’ARGUS : [x, z, rayon]) pendant l’armement et la frappe, recopiées chez l’invité (giZones) et servant de repli au rendu des anneaux quand tg est absent ; plafond tg : 18 cercles, inchangé ; la variante « lingot » est la 24e de la table des codes coop (code 24 dans spawn « salle ») et ROOM_BOSS_NAMES.lingot = « LINGOT ». PV ×1,5 côté hôte : L’ÉTAU 81 PV (round(54 × 1,5)), L’ARGUS 78 PV (round(52 × 1,5)), LE LINGOT 450 PV (round(300 × 1,5)). Rien d’autre ne change dans le net.',
  },
  {
    title: 'v1.74 — LA BRIDE, LA CHAPELLE (télégraphes tg : 1 et 2 cercles), LE TREUIL (23e gardien, code coop 23, tg : 6 cercles au tempo 1 puis 1 cercle au tempo 2, anneau doré en récupération) : NON REJOUÉS À DEUX PAGES DANS CE LOT',
    text: 'Aucune session à deux pages n’a été refaite pour la v1.74.0. Lu dans enemies.ts et bossData.ts : LA BRIDE, LA CHAPELLE et LE TREUIL passent par le snapshot existant (aucun champ réseau nouveau, aucun changement du net) ; LA BRIDE envoie 1 cercle 0xff5a8a au plus pendant son armement, LA CHAPELLE 2 cercles pendant son armement (le grand 0xff5a7a et le refuge 0x7dffb0), LE TREUIL 6 cercles 0x8ad8ff au plus au tempo 1 puis 1 cercle au tempo 2 et 1 anneau doré pendant sa récupération ; plafond tg : 18 cercles, inchangé ; la variante « treuil » est la 23e de la table des codes coop (code 23 dans spawn « salle »), nom « TREUIL » ; PV ×1,5 côté hôte : LA BRIDE 69 PV (round(46 × 1,5)), LA CHAPELLE 84 PV (round(56 × 1,5)), LE TREUIL 435 PV (round(290 × 1,5)). NON TESTÉ : toute session coop de la v1.74 (liaison locale de test ou WebRTC), les dégâts au coéquipier des trois nouveautés, la variante 23 chez l’invité.',
  },
  {
    title: 'v1.73 — TÉLÉGRAPHES tg DU CRIBLE (8 CERCLES), DE L’ENTONNOIR (1 PUIS 1) ET DU BATTANT (5 PUIS 1), VARIANTE 22 DU GARDIEN, SNAPSHOT INCHANGÉ',
    text: 'Aucun champ réseau nouveau, aucun changement du net : les télégraphes des trois nouveautés passent par le champ tg du snapshot existant (0 à 18 cercles par ennemi), la variante « battant » est le code 22 de la table des codes coop et le nom du gardien passe par n. LE CRIBLE : 8 cercles 0xffc24a au plus pendant son armement. L’ENTONNOIR : 1 cercle 0x4ae0c8 pendant l’armement, puis 1 cercle qui se referme de 9,0 à 2,4 m pendant le front. LE BATTANT : 5 cercles 0xff8a5a au plus au tempo 1, 1 cercle au tempo 2, et 1 anneau doré 0xffe08a pendant la récupération. En coop, les PV passent à ×1,5 côté hôte (setCoopHostMode) : LE CRIBLE 81 PV (54 × 1,5), L’ENTONNOIR 75 PV (50 × 1,5), LE BATTANT 443 PV (round(295 × 1,5)). Les dégâts au coéquipier sont calculés par l’hôte (partner, partnerSweep). NON VÉRIFIÉ ICI : aucune session de coop réelle n’a été rejouée pour la v1.73 ; la liaison WebRTC réelle et le jeu manuel au clavier restent non testés.',
  },
  {
    title: 'v1.72 — TÉLÉGRAPHES tg DU VERGLAS, DE LA VOÛTE ET DU MOULIN (1, 1 ET 10 CERCLES, PLAFOND 18 SUFFISANT), GEL DU DASH PAR LE CHAMP gi, MOULIN 21e GARDIEN (CODE 21) VÉRIFIÉS À DEUX PAGES EN LIAISON LOCALE DE TEST',
    text: 'Session réelle à deux pages du build v1.72.0 (interface réelle : créer, code UMK-XXXX, rejoindre en minuscules avec espaces, salon, CAMPAGNE) avec la liaison locale de test ?test=1&local=1 (BroadcastChannel), pas PeerJS/WebRTC, et un Worker de 16 ms à la place de la boucle de rendu (une capture par rendu réel). Relevé : en 5-02 LES COLONNES, LE VERGLAS dessine 1 cercle 0xaef0ff (2 cercles tg au plus avec un autre ennemi) reçu chez l’invité au même centre, rayon 2,29 contre 2,37, et son gel du dash passe par le champ gi : iceT max 3,0 chez l’hôte, 2,9 chez l’invité ; en 5-07 LE TRÔNE VIDE, LA VOÛTE (51 PV, 34 × 1,5) dessine 1 cercle 0xe0b0f0 identique des deux côtés, états armement, attaque et récupération mirés ; en 2-06 LE PÉAGE (deuxième session), LE MOULIN est créé chez l’invité avec la variante 21 et le nom « LE MOULIN », 450 PV (300 × 1,5), herse fermée des deux côtés, 10 cercles tg 0xffd05a chez l’hôte comme chez l’invité (mêmes centres à 0,6 m près, rotation en cours), et à sa mort l’hôte passe de 50 à 90 PV, l’invité de 40 à 80 PV (soin +40 PV reversé), le gardien est retiré et la herse rouverte des deux côtés. Plafond d’envoi tg : 18 cercles, inchangé ; 10 au plus ici. NON TESTÉ : toute liaison WebRTC réelle ; le jeu manuel au clavier ; les dégâts de LA VOÛTE et du MOULIN au coéquipier (partner, partnerSweep), calculés par l’hôte seulement, non mesurés en session ; la partie a été pilotée par script dans les pages (téléportations, damageBox, takeDamage).',
  },
  {
    title: 'v1.71 — CORRECTIONS DE SYNCHRONISATION VÉRIFIÉES À DEUX PAGES (TÉLÉGRAPHES, FLAQUES, SOIN) ; DÉGÂTS AU PARTENAIRE TOUJOURS ABSENTS POUR LES ESPÈCES v1.66–v1.70',
    text: 'Trois corrections coop dans game-src : le plafond d’envoi des télégraphes tg du snapshot passe de 10 à 18 cercles (L’ÉQUERRE en dessine jusqu’à 18 : deux bandes perpendiculaires, k de −4 à 4, cercles 0x9cff5a de 1,1 m tous les 2,6 m) ; les flaques de LA GLU et des piles « salle » / « soupirail » entrent dans le snapshot (champ pu : 7 nombres par flaque, 21 au plus) et l’invité les applique, si bien que zoneFieldSlow rend 0,5 dans une flaque de 1,9 m chez lui comme chez l’hôte ; à la mort d’un gardien de salle « soin », l’hôte reverse le soin +40 PV à l’invité (plafonné à ses PV max). Vérifié en session réelle à deux pages du build v1.71.0 (interface réelle : créer, code UMK-XXXX, rejoindre en minuscules avec espaces, salon, CAMPAGNE 6-02 LES GRANDS ROUAGES puis 1-01), avec la liaison locale de test ?test=1&local=1 (BroadcastChannel), pas PeerJS/WebRTC, et un ticker de test à 62 pas/s à la place du rendu natif (captures seules rendues en trames réelles). Relevé : tg d’AXE 13 contre 13, de DIAGONALE 10 contre 10 (13 contre 10 avant) ; L’ÉQUERRE 458/458 PV, barre de boss de l’invité et remplissage identiques à l’hôte, coup de l’invité 300 → 158 PV, coup mortel 600 → gardien retiré, herse rouverte, 3 000 points et 1 élimination des deux côtés ; soin 40 → 80 chez l’invité ; flaque reçue chez l’invité et zoneFieldSlow 0,5 dedans ; invité au sol puis relevé à 52 PV, hôte au sol puis relevé à 60 PV ; NIVEAU TERMINÉ, ↩ SALON COOP, changement de niveau vers 1-01, ÉQUIPE À TERRE et ▶ REJOUER ; ennemi ordinaire (REPIQUEUR) tué par l’invité, retiré des deux côtés avec points et éliminations. Par lecture de enemies.ts, NON CORRIGÉ : le partenaire n’est pas blessé par L’ÉQUERRE (AXE et DIAGONALE), LA TRAPPE, LE TOURNIQUET, les murs du BÛCHER, le DÉDOUBLÉ ni les espèces v1.66–v1.67 (pas d’appel p.onDamage pour le partenaire) ; la copie du DÉDOUBLÉ n’envoie pas e.gen (sans effet connu chez l’invité) ; les ralentissements de zone (TISSERAND, ENRAYEUR) restent locaux à l’hôte. NON TESTÉ : jeu manuel, bulle du VITRAIL, TOURNIQUET bouclier baissé, RÔDEUR en relais, WebRTC réel.',
  },
  {
    title: 'v1.33.1 — DÉLAI D’ÉCHEC PORTÉ À 30 S ; TOUJOURS AUCUN RELAIS TURN (CERTAINS RÉSEAUX BLOQUENT LA LIAISON DIRECTE)',
    text: 'La v1.33.0 n’avait aucun relais TURN et échouait au bout de 18 s quand la liaison directe ne passait pas (candidats .local mDNS seulement dans la machine de test). La v1.33.1 rallonge le délai avant l’échec à 30 s (6 s avec ?test=1&coopfail=1) pour laisser à la collecte des candidats et aux vérifications de connectivité le temps d’aboutir, puis affiche la phrase claire existante avec RÉESSAYER (vérifier le code, essayer un autre réseau ou couper le VPN). Les relais TURN publics gratuits sans compte ont été vérifiés avant d’être écartés : Metered Open Relay est arrêté (staticauth.openrelay.metered.ca ne répond pas ; openrelay.metered.ca résout vers 192.0.2.1, une adresse de test) et les serveurs TURN publics de PeerJS n’ont plus de DNS ; aucun serveur qui ne répond pas n’a été écrit dans le code. Conséquence à dire clairement : certains réseaux (entreprise, NAT symétrique) bloquent la liaison directe entre les deux navigateurs et il faut alors un relais TURN, qui reste à choisir. Vérifié dans le navigateur cloud sans ?test=1 : code UMK-XXXX créé, invité qui tape le code en minuscules avec espaces et tiret en trop puis Entrée, hôte trouvé (CONNEXION…), puis échec de la liaison directe dans cette machine au bout de 30 s avec la phrase claire et RÉESSAYER ; aucun candidat de type relay (aucun TURN configuré).',
  },
  {
    title: 'v1.33 — SIGNALISATION PUBLIQUE VÉRIFIÉE, ROUTE DIRECTE WEBRTC NON ÉTABLIE DANS LA MACHINE DE TEST (v1.33.1 AJOUTE LES RELAIS)',
    text: 'Ce qui a été vérifié pour la v1.33 dans le navigateur cloud, sans ?test=1 : une page ouvre ▶ JOUER EN COOP, clique sur ◆ CRÉER UNE PARTIE et obtient un code UMK-XXXX affiché en très gros avec l’état EN ATTENTE DU COÉQUIPIER… ; le courtier public PeerJS répond (0.peerjs.com) et réserve l’identifiant umk-xxxx. Une seconde page saisit le code en minuscules avec des espaces et un tiret en trop, la touche Entrée valide : elle ne reçoit pas « AUCUNE PARTIE TROUVÉE » (l’hôte est bien trouvé sur le courtier), puis la négociation ICE échouait dans cette machine (candidats .local mDNS seulement, aucun relais TURN à l’époque) et l’écran affichait la phrase claire « LA CONNEXION A PRIS TROP DE TEMPS — VÉRIFIE LE CODE… ». La v1.33.1 rallonge le délai d’échec à 30 s et n’ajoute aucun relais TURN : certains réseaux (entreprise, NAT symétrique) bloquent la liaison directe et il faut alors un relais (voir la limite v1.33.1). La connexion entre deux vraies machines reste à confirmer chez soi avec un coéquipier. Le reste du parcours (salon, modes, partie, fin de salle) a été vérifié avec deux onglets du même navigateur et le transport local de test explicite ?test=1&local=1, jamais actif en usage normal.',
  },
  {
    title: 'LIAISON LOCALE DE TEST ?test=1&local=1 — DEUX ONGLETS, PAS UNE VRAIE CONNEXION',
    text: 'Pour vérifier le parcours complet dans une machine de test sans route WebRTC, l’option explicite ?test=1&local=1 remplace le transport par une liaison locale entre deux onglets du même navigateur (BroadcastChannel). Elle n’est lue que si ?test=1 est présent : sans ces paramètres, le jeu utilise uniquement PeerJS + WebRTC + STUN public. Vérifié ainsi : code UMK-XXXX créé, invité qui tape « umk - xxxx » en minuscules avec espaces et tiret en trop puis Entrée, salon connecté des deux côtés, mode CAMPAGNE affiché chez l’invité, lancement du niveau 1-01 puis 1-02, instantanés reçus par l’invité, fin de salle (NIVEAU TERMINÉ — 1-02 — LES CENDRES) affichée sur les deux écrans.',
  },
  {
    title: 'VRAI TEST WebRTC ENTRE DEUX MACHINES — TOUJOURS PAS FAIT',
    text: 'Les sessions à deux des v1.23 à la v1.32 ont tourné avec un transport local (deux pages ou deux onglets sur la même machine), jamais avec une vraie liaison WebRTC entre deux ordinateurs. Depuis la v1.33, la signalisation passe par le courtier public PeerJS (un code court tapé, plus de texte technique à copier) et le canal de jeu reste un WebRTC DataChannel avec serveurs STUN publics, sans relais TURN : certains réseaux (entreprise, NAT symétrique) bloquent la liaison directe entre deux ordinateurs et il faut alors un relais. À vérifier chez soi avec un coéquipier avant de compter dessus.',
  },
  {
    title: 'LANCE-CUIVRE EN COOP — OFFERT D’OFFICE AUX DEUX JOUEURS (v1.25)',
    text: 'Depuis la v1.25, le LANCE-CUIVRE (touche 6, trois modes FER CHAUD, COULÉE, MARÉE DE FONTE) est offert d’office en coop, à l’hôte comme à l’invité, sans avoir à le ramasser en 7-01 : chaque joueur l’équipe avec sa touche 6 et BRAS passe sur la touche B (7, 8, 9 = bras direct, X = bras suivant, F = frapper/parer). Comme les autres armes à feu, l’invité tire localement et envoie ses touches (dégâts, explosion de la MARÉE et flaque de cuivre fondu comprises) ; l’hôte reste seul juge des PV des ennemis.',
  },
  {
    title: 'DANGERS DE SALLE — BLESSENT LES DEUX JOUEURS, DÉGÂTS CALCULÉS PAR L’HÔTE',
    text: 'Les zones de danger (brûlures, broyeurs, forges, failles, lames, vapeur, et le courant de cuivre du chapitre 7 depuis la v1.24) sont visibles et télégraphiées des deux côtés, et elles blessent le joueur comme le coéquipier (7 dégâts toutes les 0,4 s dans une zone active). C’est l’hôte qui calcule les dégâts et les applique aux deux ; l’invité ne les calcule pas lui-même. Elles sont éteintes en QUALITÉ BAS chez chacun.',
  },
  {
    title: 'TÉLÉGRAPHES AU SOL — DESSINÉS CHEZ L’INVITÉ, DÉGÂTS CÔTÉ HÔTE',
    text: 'Depuis la v1.23, l’invité dessine aussi les cercles d’alerte et anneaux de choc de la SENTINELLE (brute, TIREUSE et, depuis la v1.24, ZONE avec son cercle d’alerte et les anneaux de ses champs de force actifs), du CARILLON, du FOUISSEUR et de l’AIMANT, envoyés par l’hôte et affichés par un pool de 28 anneaux masqué en QUALITÉ BAS. La simulation et les dégâts restent ceux de l’hôte.',
  },
];

export const COOP_SYNC: { what: string; detail: string }[] = [
  { what: 'JOUEURS', detail: 'position, visée, déplacement de l’invité affichés par un avatar voxel chez l’hôte ; position de l’hôte envoyée à l’invité.' },
  { what: 'ENNEMIS', detail: 'liste, types, points de vie (×1,5), états et suppression ; l’invité interpole l’affichage, les morts viennent de l’hôte. Les mines du MINEUR et l’arc de la BOBINE sont recopiés vers l’invité (v1.22). Les quatre espèces de la v1.22 (FOUISSEUR, SOSIE, AIMANT, CARILLON), l’espèce v1.24 (FONDEUR), les quatre espèces v1.26 (HARPON, PENDU, RICOCHEUR, PAVIOS) et les deux espèces v1.32 (REMPART, VENTOUSE) sont diffusées par l’hôte, et les télégraphes au sol des sentinelles (brute, TIREUSE et ZONE), du CARILLON, du FOUISSEUR et de l’AIMANT sont dessinés chez l’invité (masqués en QUALITÉ BAS).' },
  { what: 'BOSS', detail: 'PV, nom, phases et mort ; le bandeau de boss de l’invité suit celui de l’hôte (boss du Rush enchaînés compris). Depuis la v1.26, le boss de salle (type « salle ») est créé chez l’invité avec sa variante (briseur, oeil, forge, lien), son nom et ses PV.' },
  { what: 'PROJECTILES', detail: 'projectiles ennemis et tirs du partenaire recopiés côté invité (orbes du Bombardier et de l’Inquisiteur compris). Depuis la v1.32, les orbes en cloche du JETEUR sont recopiées avec leur altitude et leur cible au sol (champ lb du snapshot) : l’invité voit l’orbe voler et son cercle d’impact au sol (masqué en QUALITÉ BAS).' },
  { what: 'NIVEAU ET MODES', detail: 'interrupteurs et énigme résolue, porte de boss, fermeture d’arène, mort du boss, portail de sortie, et depuis la v1.26 état de salle du boss de salle (roomDoorClosed : la herse se ferme et s’ouvre chez l’invité) ; en Survie et en Boss Rush : vague, compte à rebours entre vagues, palier, boss en cours, score et éliminations ; en FAILLE : code court, palier, secteur, phase boss ; en DÉFI DU JOUR : numéro du jour, modificateur, boss vaincus ; en ARÈNE : code d’arène, boss vaincus et ordre.' },
  { what: 'JOUEURS (PV)', detail: 'PV de l’hôte et de l’invité, état AU SOL, réanimation, événements de fin de manche (niveau terminé, échec avec vague / palier / score, relance).' },
  { what: 'SALON (v1.33)', detail: 'la connexion (CONNECTÉ), le nom des deux joueurs et le mode choisi par l’hôte (campagne, survie, boss rush, faille, défi du jour, arène, avec code court, palier ou code d’arène) sont envoyés à l’invité dès qu’ils changent.' },
];

export const COOP_TESTS: { param: string; effect: string }[] = [
  {
    param: '?test=1&lag=150',
    effect: 'ajoute 150 ms de latence dans chaque sens sur le canal de données (ping affiché ≈ 300 ms aller-retour) pour tester la synchronisation.',
  },
  {
    param: '?test=1&coopfail=1',
    effect: 'simule l’absence de route directe (aucun serveur ICE, ni STUN ni TURN, relais exigé, délai de 6 s) pour vérifier la phrase claire d’échec et le bouton RÉESSAYER.',
  },
  {
    param: '?test=1&local=1',
    effect: 'liaison locale entre deux onglets du même navigateur (BroadcastChannel) à la place de WebRTC : sert seulement à vérifier le parcours et la synchronisation dans une machine de test sans route directe.',
  },
];

/** Sans `?test=1`, les paramètres lag, coopfail et local sont ignorés : rien ne change en usage normal. */
export const COOP_TESTS_NOTE =
  'Les trois options de test ne s’activent qu’avec le paramètre explicite ?test=1 ajouté à l’adresse du jeu (ex. …/game/?test=1&lag=150). Sans ?test=1, lag, coopfail et local sont ignorés : aucun effet en usage normal.';
