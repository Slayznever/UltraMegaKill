// VAGUE 76 — v1.71.0 : corrections de synchronisation COOP (télégraphes tg de L’ÉQUERRE, flaques de LA GLU en
// 6-08 et 7-05, soin +40 PV du gardien de salle reversé aussi à l’invité). Aucun PV, dégât, seuil, cadence, vitesse,
// rayon, temps ni plafond existant n’est modifié ; aucun changement de rendu, aucune nouvelle mesure de trame.
// Chiffres relus dans game-src/src/game (enemies/enemies.ts, game.ts, version.ts).

export interface V171Shot {
  id: string;
  src: string;
  title: string;
  legend: string;
  alt: string;
}

export const V171_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'TÉLÉGRAPHES DE L’ÉQUERRE : LES 18 CERCLES PASSENT À L’INVITÉ',
    text:
      'enemies.ts, netSnapshotEnemies / netApplyEnemies : l’hôte n’envoyait que 10 cercles tg au plus (slice(0, 10)) alors que L’ÉQUERRE en dessine jusqu’à 18 (deux bandes perpendiculaires, k de −4 à 4, cercles 0x9cff5a de 1,1 m tous les 2,6 m). Le plafond d’envoi passe à 18 (slice(0, 18)). Aucun autre chiffre : mêmes 18 cercles au plus côté hôte, mêmes rayons, même pas de 2,6 m, même couleur. Avant : 13 cercles chez l’hôte contre 10 chez l’invité sur AXE à (4534,5 ; −1,6) en 6-02 ; après : 13 contre 13, DIAGONALE 10 contre 10.',
  },
  {
    num: '02',
    title: 'FLAQUES DE LA GLU (et des piles) : envoyées DANS LE SNAPSHOT',
    text:
      'enemies.ts : le snapshot d’ennemi reçoit un champ pu (e.puddles : 7 nombres par flaque, 21 au plus) pour « glu », « salle » et « soupirail » quand l’ennemi a des flaques ; l’invité les applique (slice(0, 21), sinon liste vide). L’invité calcule ainsi zoneFieldSlow dans LA GLU comme chez l’hôte : dans une flaque de 1,9 m, vitesse ×0,5 ; sa vitesse de déplacement locale passe donc à ×0,5 dans la flaque, au lieu de rester à ×1. Aucune durée, aucun rayon, aucun chiffre de LA GLU changé (flaque 1,9 m, 3,5 s). Vérifié en 7-05 (LA GLU à (5402,70 ; −8,5)) : flaque [4536, 4, 1,9, 4536, 4, 0, 3,18] reçue chez l’invité, zoneFieldSlow = 0,5 contre 1 hors flaque.',
  },
  {
    num: '03',
    title: 'MORT D’UN GARDIEN DE SALLE : LE SOIN +40 PV VA AUSSI À L’INVITÉ',
    text:
      'game.ts, onRoomBossKilled, branche « soin » (gardien de salle) : l’hôte faisait this.player.heal(40, false) sans reverser le soin à l’invité. Une ligne ajoutée : côté hôte, coop.guestHp = min(coop.guestMax, coop.guestHp + 40). Même montant, même plafond (PV max de l’invité), aucun autre soin ni dégât touché. Vérifié : mort de L’ÉQUERRE en 6-02, hôte 50 → 90 PV et invité 40 → 80 PV (affiché 40 → 80).',
  },
  {
    num: '04',
    title: 'UNE VRAIE SESSION À DEUX PAGES : CRÉER, REJOINDRE PAR LE CODE, JOUER',
    text:
      'Parcours réel de l’interface sur deux pages du même navigateur : page hôte ◆ CRÉER UNE PARTIE → code UMK-XXXX affiché ; page invitée ▶ REJOINDRE UNE PARTIE → code tapé en minuscules avec espaces → Entrée → CONNECTÉ des deux côtés ; salon, CAMPAGNE, niveau 6-02 LES GRANDS ROUAGES (51), puis 1-01. 62 pas par seconde sur les deux pages (ticker de test à la place du rendu natif, voir la lecture). Transport : liaison locale de test ?test=1&local=1 (BroadcastChannel), pas WebRTC.',
  },
  {
    num: '05',
    title: 'CE QUI EST IDENTIQUE DES DEUX CÔTÉS EN 6-02 (MESURÉ)',
    text:
      'L’ÉQUERRE 458/458 PV (305 × 1,5) ; barre de boss de l’invité (nom « L’ÉQUERRE », remplissage 100 % → 34,50 % → 1,75 % aux mêmes pas que l’hôte, barre masquée après la mort) ; coup de l’invité 300 → 158 PV, coup mortel 600 → gardien retiré des deux côtés, herse rouverte des deux côtés, 3 000 points et 1 élimination des deux côtés ; cercles tg d’AXE, de DIAGONALE, de LA TRAPPE (vif 0xff5ad0 puis éteint 0x9a5a78 après déplacement), du TOURNIQUET 0x58c8ff, du BÛCHER 0xff5a28, du VITRAIL 0xc8a0ff, du PROJECTEUR 0xff8a4a, du DEVIN 0x7ae0ff, de L’AURÉOLE 0xf8c040, du RÔDEUR 0x9a8cff, du DÉDOUBLÉ 0x6affc0 et de sa copie 0x9affd0 : mêmes cercles chez l’invité, aux mêmes points que chez l’hôte à la latence près.',
  },
  {
    num: '06',
    title: 'MORT, RELÈVE, SORTIE DE SALLE, CHANGEMENT DE NIVEAU, ÉCHEC',
    text:
      'Invité au sol (coopHostPartnerDamage) : écran « AU SOL — VOTRE COÉQUIPIER DOIT VOUS RELEVER » et jauge ; hôte resté à côté 3 s : invité relevé, 52 PV, message « RELEVÉ PAR VOTRE COÉQUIPIER ». Hôte au sol : hôteDowned vrai des deux côtés, relevé à 60 PV après 3 s. Sortie de salle : NIVEAU TERMINÉ · 6-02 — LES GRANDS ROUAGES sur les deux écrans, ↩ SALON COOP → les deux au salon (10 boutons de niveaux), choix du niveau 1-01 → les deux en 1-01 avec les 4 mêmes ennemis. Les deux au sol : ÉQUIPE À TERRE des deux côtés, ▶ REJOUER relance 1-01 des deux côtés. Élimination d’un ennemi ordinaire par l’invité (REPIQUEUR 39 PV) : retiré des deux côtés, 0 → 380 points et 1 élimination des deux côtés.',
  },
];

export const V171_SHOTS: V171Shot[] = [
  {
    id: 'v171-a',
    src: 'img/captures/v171-a.webp',
    title: 'L’ÉQUERRE, TÉLÉGRAPHE DE DIAGONALE, DEUX JOUEURS — 6-02 LES GRANDS ROUAGES (v1.71.0)',
    legend:
      'Salle de 6-02 LES GRANDS ROUAGES (LA MACHINE-MONDE), build v1.71.0, coop à deux, vue de l’hôte à la première personne. Au sol, des anneaux vert lime vif à liseré sombre dessinent une croix en X : l’armement de DIAGONALE de L’ÉQUERRE. À droite, au fond, L’ÉQUERRE : grand gardien cubique vert lime à tête carrée, bras et jambes sombres, de face. À gauche, au premier plan, l’avatar de l’invité : silhouette cubique sombre à épaules et pieds sombres, bandes jaunes et orange sur le torse et la tête. Au bas à droite, le revolver du joueur. Décor : grands engrenages verts et gris au fond et à droite, cône blanc à gauche, plaques sombres et petits objets colorés au sol, éclaboussures rouges au sol et sur le mur de droite.',
    alt: 'Capture v1.71-a : coop à deux dans la salle sombre de 6-02 LES GRANDS ROUAGES ; au sol, des anneaux vert lime en croix en X ; au fond à droite, L’ÉQUERRE, gardien cubique vert lime ; à gauche, l’avatar cubique sombre à bandes jaunes et orange de l’invité ; revolver au premier plan à droite ; grands engrenages verts et gris.',
  },
  {
    id: 'v171-b',
    src: 'img/captures/v171-b.webp',
    title: 'L’ÉQUERRE ET SON TÉLÉGRAPHE D’AXE, DEUX JOUEURS — 6-02 LES GRANDS ROUAGES (v1.71.0)',
    legend:
      'Salle de 6-02 LES GRANDS ROUAGES (LA MACHINE-MONDE), build v1.71.0, coop à deux, vue de l’hôte à la première personne. Au centre, tout proche, L’ÉQUERRE : grand gardien cubique vert lime à tête carrée, deux yeux sombres, bras et jambes sombres, de face. À ses pieds, au premier plan, un anneau vert lime vif à liseré sombre : l’armement d’AXE. À droite, l’avatar de l’invité : silhouette cubique sombre à bandes jaunes et orange, de profil. Au bas à droite, le revolver du joueur. Décor : grands engrenages verts et gris au fond, plaques sombres au sol, éclats et traînées brunes au sol et sur les murs.',
    alt: 'Capture v1.71-b : coop à deux dans la salle sombre de 6-02 LES GRANDS ROUAGES ; au centre, tout proche, L’ÉQUERRE, gardien cubique vert lime ; à ses pieds, un anneau vert lime vif au sol ; à droite, l’avatar cubique sombre à bandes jaunes et orange de l’invité ; revolver au premier plan à droite ; engrenages verts et gris au fond.',
  },
];
