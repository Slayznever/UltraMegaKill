// VAGUE 76 — lecture v1.71 : corrections de synchronisation COOP, session réelle à deux pages, écarts, non testé.

export interface V171Check {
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

export const V171_CHECKS: V171Check[] = [
  {
    id: 'tg',
    num: '01',
    name: 'TÉLÉGRAPHES tg DE L’ÉQUERRE',
    hp: '18 CERCLES AU PLUS',
    chapter: '6-02 LES GRANDS ROUAGES',
    role: 'enemies.ts, netSnapshotEnemies / netApplyEnemies',
    speed: '0x9cff5a · 1,1 m · pas 2,6 m',
    does:
      'L’hôte dessine jusqu’à 18 cercles pour L’ÉQUERRE (deux bandes perpendiculaires, k de −4 à 4, écartés au-delà de la herse) et les envoie dans le champ tg du snapshot.',
    counter:
      'Le snapshot coupait tg à 10 (slice(0, 10)) : l’invité ne recevait que 10 cercles. Le plafond d’envoi passe à 18 (slice(0, 18)). Aucun autre chiffre : mêmes 18 cercles, mêmes 1,1 m, même pas de 2,6 m, même 0x9cff5a.',
    where:
      'VÉRIFIÉ EN SESSION À DEUX PAGES (6-02, liaison locale de test) : AXE à (4534,5 ; −1,6), 13 cercles chez l’hôte avant la correction contre 10 chez l’invité (relevé sur le build v1.70.0) ; après la correction, 13 contre 13, tous 0x9cff5a ; DIAGONALE 10 contre 10.',
    close: 'CORRIGÉ ET VÉRIFIÉ.',
    source: 'game-src/src/game/enemies/enemies.ts, netSnapshotEnemies, netApplyEnemies.',
  },
  {
    id: 'pu',
    num: '02',
    name: 'FLAQUES DE LA GLU (ET DES PILES)',
    hp: '7 NOMBRES PAR FLAQUE, 21 AU PLUS',
    chapter: '7-05 LA SALLE DES SERRURES, 6-08 LA DYNAMO',
    role: 'enemies.ts, snapshot (champ pu), zoneFieldSlow',
    speed: '1,9 m · 3,5 s · vitesse ×0,5 dedans',
    does:
      'L’hôte pose les flaques de LA GLU (et les piles « salle » / « soupirail ») et applique zoneFieldSlow : 0,5 dans une flaque.',
    counter:
      'Les flaques n’étaient pas dans le snapshot : chez l’invité, e.puddles restait vide et zoneFieldSlow rendait 1. Ajout du champ pu (e.puddles) pour « glu », « salle » et « soupirail » ; l’invité applique s.pu.slice(0, 21). Aucun rayon, aucune durée, aucun chiffre de LA GLU changé.',
    where:
      'VÉRIFIÉ EN SESSION À DEUX PAGES (7-05, LA GLU à (5402,70 ; −8,5)) : avant la correction, flaque posée chez l’hôte, e.puddles vide chez l’invité et zoneFieldSlow = 1 ; après, e.puddles = [4536, 4, 1,9, 4536, 4, 0, 3,18] chez l’invité et zoneFieldSlow = 0,5 dedans, 1 dehors. Marche de l’invité dans la flaque non mesurée.',
    close: 'CORRIGÉ ET VÉRIFIÉ (valeur de ralentissement chez l’invité).',
    source: 'game-src/src/game/enemies/enemies.ts, netSnapshotEnemies, netApplyEnemies, zoneFieldSlow.',
  },
  {
    id: 'heal',
    num: '03',
    name: 'SOIN +40 PV DU GARDIEN DE SALLE',
    hp: '+40 PV',
    chapter: 'tous les gardiens de salle à récompense « soin »',
    role: 'game.ts, onRoomBossKilled',
    speed: 'plafond = PV max de l’invité',
    does:
      'À la mort d’un gardien de salle « soin », l’hôte se soigne de 40 PV (heal(40, false)).',
    counter:
      'L’invité ne recevait rien : ajout, côté hôte, de coop.guestHp = min(coop.guestMax, coop.guestHp + 40) après le soin de l’hôte. Même montant, même plafond, aucun autre soin ni dégât touché.',
    where:
      'VÉRIFIÉ EN SESSION À DEUX PAGES (mort de L’ÉQUERRE en 6-02) : avant la correction, hôte 50 → 90 PV et invité 40 → 40 PV ; après, hôte 50 → 90 PV, guestHp 40 → 80 et PV affichés de l’invité 40 → 80.',
    close: 'CORRIGÉ ET VÉRIFIÉ.',
    source: 'game-src/src/game/game.ts, onRoomBossKilled.',
  },
  {
    id: 'session',
    num: '04',
    name: 'SESSION RÉELLE À DEUX PAGES',
    hp: '458/458 PV (305 × 1,5)',
    chapter: '6-02 LES GRANDS ROUAGES puis 1-01',
    role: 'deux pages, interface réelle, liaison locale de test ?test=1&local=1',
    speed: '62 pas/s sur les deux pages (ticker de test)',
    does:
      'Parcours réel de l’interface : l’hôte crée une partie (code UMK-XXXX), l’invité rejoint en tapant le code en minuscules avec des espaces, le salon s’ouvre CONNECTÉ des deux côtés, l’hôte lance CAMPAGNE 6-02 puis 1-01.',
    counter:
      'Mesuré des deux côtés en 6-02 : barre de boss de l’invité (nom « L’ÉQUERRE », remplissage 100 % → 34,4978 % → 1,74672 % aux mêmes pas que l’hôte, masquée après la mort) ; coup de l’invité 300 → 158 PV, coup mortel 600 → gardien retiré, herse rouverte, 3 000 points, 1 élimination des deux côtés ; cercles tg mirés (TRAPPE vif puis éteint, TOURNIQUET, BÛCHER, VITRAIL, PROJECTEUR, DEVIN, AURÉOLE, RÔDEUR, DÉDOUBLÉ et sa copie) ; invité au sol puis relevé à 52 PV (message « RELEVÉ PAR VOTRE COÉQUIPIER »), hôte au sol puis relevé à 60 PV ; NIVEAU TERMINÉ sur les deux écrans, ↩ SALON COOP, choix de 1-01, 4 ennemis mirés ; ÉQUIPE À TERRE et ▶ REJOUER ; REPIQUEUR tué par l’invité, retiré des deux côtés, 380 points et 1 élimination des deux côtés.',
    where:
      'NON TESTÉ : partie jouée à la main (clavier/souris réels), bulle du VITRAIL (> 0), tir sur le TOURNIQUET bouclier baissé, état caché du RÔDEUR en relais. Le rendu natif de la machine de test est trop lent (≈ 0,5 à 2 s par trame) : les deux pages ont tourné avec un ticker de test (requestAnimationFrame remplacé par une horloge de Worker à 16 ms, render neutralisé), seules les captures ont rendu des trames réelles. Transport : BroadcastChannel du lien local de test, pas PeerJS/WebRTC.',
    close: 'VÉRIFIÉ EN SESSION À DEUX PAGES, HORS RENDU NATIF ET HORS WEBRTC.',
    source: 'session navigateur cloud, build v1.71.0 servi par vite preview.',
  },
  {
    id: 'gaps',
    num: '05',
    name: 'ÉCARTS CONSTATÉS, NON CORRIGÉS',
    hp: '—',
    chapter: 'espèces v1.66–v1.70 et L’ÉQUERRE',
    role: 'enemies.ts, lecture seule',
    speed: '—',
    does:
      'En coop, les attaques des ennemis doivent blesser aussi le coéquipier.',
    counter:
      'PAR LECTURE SEULE : aiSalleEquerre (bandes AXE / DIAGONALE), aiTrappe, aiTourniquet, updateBucherWalls, aiDedouble et les espèces v1.66–v1.67 n’appellent pas p.onDamage pour le partenaire (les plus anciennes le font, ex. faille, rôdeur, phare, zoneFields). Non touché : corriger demanderait de changer la cible ou la difficulté en coop, hors du périmètre de cette vague. Autres notes : la copie du DÉDOUBLÉ n’envoie pas e.gen (champ o.g réservé à gemeau / bourron), sans effet connu chez l’invité ; les ralentissements de zone (fil du TISSERAND, prise de l’ENRAYEUR) restent locaux à l’hôte.',
    where:
      'NON CORRIGÉ, À DÉCIDER : faut-il étendre les dégâts au partenaire pour ces espèces et pour L’ÉQUERRE, et à quel coût en difficulté ?',
    close: 'SIGNALÉ, HORS PÉRIMÈTRE.',
    source: 'game-src/src/game/enemies/enemies.ts (lecture).',
  },
  {
    id: 'perf',
    num: '06',
    name: 'TRAME ET RENDU',
    hp: '—',
    chapter: 'aucun changement de rendu',
    role: '—',
    speed: '—',
    does:
      'Aucune mesure de trame n’est publiée pour la v1.71.',
    counter:
      'La v1.71.0 ne touche ni le rendu, ni les modèles, ni les shaders, ni les lumières : seuls le snapshot coop (tg, pu), une ligne de soin coop et le numéro de version changent. Une nouvelle mesure n’aurait pas de cause de rendu à mesurer ; le tableau #render-perf-v171-table n’est donc pas créé. La référence reste la trame 6-02 HAUTE de la v1.70 (#render-perf-v170-table).',
    where:
      'NON MESURÉ : trame de la v1.71.0, par choix (aucun changement de rendu).',
    close: 'PAS DE MESURE NOUVELLE, DIT CLAIREMENT.',
    source: 'game-src/src/game (diff v1.70.0 → v1.71.0).',
  },
];

export const V171_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '93 (inchangé)'],
  ['DISPOSITIONS', '37 (inchangé)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '20 (inchangé)'],
  ['BOSS', '90 (70 + 20, inchangé)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '20/20 (inchangé)'],
  ['VERSION', '1.71.0 — 2026-12-28'],
];

export const V171_VERDICT = {
  intro:
    'La v1.71.0 ne change aucune espèce, aucun gardien, aucune disposition, aucun niveau : elle corrige la synchronisation coop de la v1.70 et des v1.66–v1.70 là où elle se vérifie en session réelle. Trois corrections de code : le plafond d’envoi des télégraphes tg passe de 10 à 18 cercles (L’ÉQUERRE en dessine jusqu’à 18), les flaques de LA GLU et des piles entrent dans le snapshot (champ pu, 21 nombres au plus) pour que l’invité subisse le ralentissement ×0,5 dans la flaque, et le soin +40 PV d’un gardien de salle est reversé à l’invité. Compteurs inchangés : 93 espèces, 37 dispositions, 20 gardiens, 90 boss, musée 20/20. Version 1.71.0.',
  verified:
    'VÉRIFIÉ EN SESSION RÉELLE À DEUX PAGES (interface réelle : créer, code, rejoindre en minuscules avec espaces, salon, CAMPAGNE 6-02 puis 1-01 ; liaison locale de test ?test=1&local=1, pas WebRTC ; rendu natif remplacé par un ticker de test à 62 pas/s, captures seules rendues en trames réelles) : cercles tg de L’ÉQUERRE 13 contre 13 (AXE) et 10 contre 10 (DIAGONALE) après correction (13 contre 10 avant), tous les autres télégraphes tg mirés (TRAPPE vif puis éteint sur déplacement, TOURNIQUET, BÛCHER, VITRAIL, PROJECTEUR, DEVIN, AURÉOLE, RÔDEUR, DÉDOUBLÉ et sa copie) ; barre de boss de l’invité, PV, coup de l’invité, mort du gardien des deux côtés, herse, points et éliminations identiques ; soin +40 PV reversé à l’invité (40 → 80) ; flaque de LA GLU reçue chez l’invité et zoneFieldSlow = 0,5 dedans (1 dehors) ; invité au sol puis relevé, hôte au sol puis relevé ; NIVEAU TERMINÉ, ↩ SALON COOP, changement de niveau vers 1-01, ÉQUIPE À TERRE et ▶ REJOUER ; ennemi ordinaire tué par l’invité, retiré des deux côtés avec points et éliminations.',
  notVerified:
    'NON TESTÉ : partie jouée à la main au clavier et à la souris ; bulle du VITRAIL (> 0) ; tir sur le TOURNIQUET bouclier baissé ; état caché du RÔDEUR en relais de poursuite ; marche de l’invité mesurée dans la flaque (seule la valeur zoneFieldSlow = 0,5 est relevée) ; toute connexion PeerJS/WebRTC réelle entre deux machines ou deux onglets (la session de cette vague a utilisé le lien local de test ?test=1&local=1 : BroadcastChannel, pas le transport réel) ; trame de la v1.71.0 (aucune mesure, aucun changement de rendu). PAR LECTURE SEULE : les Cercles tg des autres espèces et les champs du snapshot ont été relus dans enemies.ts ; les écarts ci-dessous viennent de la lecture.',
  errata:
    'ÉCARTS SIGNALÉS, NON CORRIGÉS : en coop, le partenaire n’est pas blessé par L’ÉQUERRE (AXE et DIAGONALE), LA TRAPPE, LE TOURNIQUET, les murs du BÛCHER, le DÉDOUBLÉ ni les espèces v1.66–v1.67 (pas d’appel p.onDamage pour le partenaire dans ces fonctions ; les espèces plus anciennes l’ont). Les corriger demande de changer la cible ou la difficulté en coop : décision à prendre, hors périmètre. Notes mineures : e.gen de la copie du DÉDOUBLÉ non envoyé (sans effet connu chez l’invité) ; ralentissements de zone (fil du TISSERAND, prise de l’ENRAYEUR) locaux à l’hôte. PRÉCISION DE MÉTHODE : le transport de la session est la liaison locale de test ?test=1&local=1 (BroadcastChannel), pas PeerJS/WebRTC ; l’interface, le code, le salon, les modes, le snapshot et la logique de jeu sont ceux du build réel.',
  verdict:
    'VERDICT : les trois corrections coop sont vérifiées en session à deux pages sur le build v1.71.0. Le transport WebRTC réel, le rendu natif et le jeu manuel restent non testés ; les dégâts au partenaire pour les espèces v1.66–v1.70 et L’ÉQUERRE restent un écart connu, signalé sans être corrigé. Aucun chiffre existant modifié, compteurs inchangés, aucune mesure de trame nouvelle.',
};
