// VAGUE 62 — raccourci lisible de la v1.49 : les deux captures réelles du build
// v1.49.0 (déjà dans GAME_CAPTURES) et les vrais chiffres de la vague (game-src :
// bossData.ts, enemies.ts, version.ts).

import { GAME_CAPTURES } from './gameCaptures';

export const V149_CAPTURE_IDS = ['v149-fondeur', 'v149-fondeur-recover'] as const;

export const V149_SHOTS = V149_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.49 introuvable : ${id}`);
  return capture;
});

export const V149_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LE FONDEUR, QUATORZIÈME GARDIEN DE SALLE (3-06, LA FOURNAISE)',
    text: 'bossData.ts (ROOM_BOSSES, 14e entrée, id « fondeur », « LE FONDEUR », sous-titre « Fondeur de la Fournaise », chapitre 3, niveau 25 = 3-06, 320 PV, type zone, catégories [zone], récompense soin « Soin +40 PV ») et enemies.ts (aiSalleFondeur, startFondeurJet, startFondeurBurn). 3-06 (LE CREUSET) n’avait aucun gardien et LA FOURNAISE n’en avait qu’un (3-09, LE VEILLEUR) : c’est le second de la Fournaise. Les treize autres gardiens (1-09, 2-07, 3-09, 4-05, 4-08, 5-05, 5-09, 6-03, 6-07, 7-06, 7-03, 6-09, 2-09) ne changent pas d’un chiffre.',
  },
  {
    num: '02',
    title: 'DEUX ATTAQUES, UNE ARÈNE QUI BRÛLE',
    text: 'JET DE FONTE : deux jets d’affilée. Télégraphe 0,9 s au sol (quatre cercles orange le long d’une bande de 9 m sur 2,6 m, direction verrouillée vers le joueur au début de l’armement), puis le jet sort 0,5 s : 13 dégâts et recul, un seul coup par jet. BAIN DE FONTE : télégraphe 1,2 s (les trois plaques froides de 1,8 m s’allument en bleu clair, trois grands cercles orange marquent la fournaise), puis le sol brûle 2,0 s : hors des trois plaques, le joueur prend 9 dégâts toutes les 0,6 s. Les plaques sont posées autour du gardien, hors des murs (world.pointSolid), et s’effacent à la fin du bain.',
  },
  {
    num: '03',
    title: 'RÉCUPÉRATION ANNONCÉE : 1,6 s À ×1,5',
    text: 'Après le bain, LE FONDEUR s’ouvre 1,6 s : un anneau doré grandit à ses pieds (1,5 → 2,5 m) et tous les dégâts reçus sont multipliés par 1,5 (takeDamage). Puis il recharge 1,4 à 2,0 s en flottant autour du joueur avant la série de jets suivante : la fenêtre de dégâts existe et elle est annoncée.',
  },
  {
    num: '04',
    title: 'COOP, MUSÉE, ÉQUILIBRAGE : AUCUN CHIFFRE EXISTANT TOUCHÉ',
    text: 'enemies.ts : variante de salle « fondeur », code coop 14 (roomBossVariantCode / roomBossVariantFromCode), nom affiché FONDEUR, teintes et échelle du modèle de salle, télégraphes dans groundRings — dessinés côté hôte (updateSalleWarnings) ET envoyés dans le champ tg du snapshot pour l’invité (updateRemoteRings) : quatre cercles du jet, trois plaques bleues et trois cercles orange du bain, anneau doré de la récupération. Même herse, même récompense soin +40 PV, musée 13/13 → 14/14 (section « BOSS DE SALLE », 14e carte), carnets et compteurs relus dans ROOM_BOSSES. PV, dégâts, seuils, cadence et vitesse des 60 espèces, des 70 boss de niveau et des 13 autres gardiens restent ceux de la v1.48.0. 84 boss (70 + 14), 14 gardiens, musée 14/14, version 1.49.0.',
  },
];

// Chiffres de trame relevés sur le build v1.49.0 en 6-06 HAUTE, même protocole que la v1.47 (lot 4).
export const V149_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  median: '9,0 ms',
  p95: '15,1 ms de p95',
  calls: '244 appels',
  tris: '100 206 triangles',
  programs: '71 programmes',
  before:
    'v1.47 lot 4 (vague 60) : 8,3 ms / 12,6 ms · 93 appels · 80 916 triangles · 56 programmes ; v1.48 (vague 61) : 19,9 ms / 24,7 ms · 247 appels · 106 578 triangles · 73 programmes',
  machine: 'navigateur cloud Chromium, ANGLE Metal Apple M4 Pro, 1440×900, profile(24, 6), 9 ennemis vivants, 1 passe (update 2,0 ms, rendu 7,0 ms)',
};
