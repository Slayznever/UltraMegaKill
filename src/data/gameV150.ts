// VAGUE 63 — raccourci lisible de la v1.50 : les trois dispositions neuves, la dixième
// ambiance, les deux captures réelles du build v1.50.0 (déjà dans GAME_CAPTURES) et les
// vrais chiffres de la vague (game-src : level/level.ts, engine/renderData.ts, version.ts).

import { GAME_CAPTURES } from './gameCaptures';

export const V150_CAPTURE_IDS = ['v150-jube', 'v150-pont'] as const;

export const V150_SHOTS = V150_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.50 introuvable : ${id}`);
  return capture;
});

export const V150_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'TROIS DISPOSITIONS DE SALLE NEUVES, UNE PAR CHAPITRE 5 À 7 (21 → 24)',
    text: 'level.ts : RoomLayout et ROOM_LAYOUT_NAMES passent de 21 à 24 entrées ; FORCED_LAYOUT impose une seule salle par disposition, hors niveaux à gardien de salle, hors niveaux de fin de chapitre et hors 6-06 (la salle de trame) : JUBÉ DES ORANTS en 5-07 (index 46, LE TRÔNE VIDE, chapitre 5 LE PANTHÉON), TRÉMIE DES ROUAGES en 6-02 (index 51, LES GRANDS ROUAGES, chapitre 6 LA MACHINE-MONDE) et PONT DE CUIVRE en 7-09 (index 68, LE GRAND PASSAGE, chapitre 7 LA PORTE DE CUIVRE). Les 21 dispositions existantes gardent leurs salles et leurs blocs ; la table gameLayouts.ts est régénérée.',
  },
  {
    num: '02',
    title: 'JUBÉ DES ORANTS (5-07) — DEUX NIVEAUX RELIÉS ET QUATRE BALUSTRADES DE MARBRE',
    text: 'layoutBlocks : deux galeries latérales surélevées de 0,9 m (3,4 m de large, de z = −0,46 l à −0,82 l) reliées par une tribune du fond de 0,9 m (2,2 m de profondeur, toute la largeur) : on monte par les galeries ou par la tribune et l’on combat sur deux niveaux. Quatre balustrades de marbre (1,6 × 1,35 × 0,7 m) à x ± 2,2 m, z = −0,34 l et −0,52 l, coupent la nef en couvertures basses et laissent une allée centrale de 2,8 m. Dressage : marbre et laiton, poteaux de garde-corps, urns lumineuses, autel à liseré d’or, pilastres engagés, deux grands arcs, deux faisceaux de lumière, brume basse, deux lampes à arc.',
  },
  {
    num: '03',
    title: 'TRÉMIE DES ROUAGES (6-02) — UNE TRANCHÉE EN TRAVERS, DEUX PASSERELLES DE 1,9 m',
    text: 'layoutBlocks : une tranchée sombre de 0,95 m de haut et 3,4 m de profondeur barre la salle en travers à z = −0,5 l. Trois blocs la composent : deux tranchées latérales (de |x| = 3,0 m au mur) et un bloc central de 2,2 m, ce qui ne laisse que deux passerelles étroites de 1,9 m centrées à x ± 2,05 m. Deux piliers de rouages (2,0 × 1,6 × 2,0 m) à x ± (w − 2,8), z = −0,78 l, couvrent l’arrière. Dressage : plaques noires mates au sommet des blocs, liserés et lueurs turquoise, buée froide qui monte, deux rouages dans la tranchée, rouages et conduites de vapeur sur les piliers, bandes de danger et liserés cuivrés sur les deux passerelles, traverses de conduites au plafond, deux lampes à arc.',
  },
  {
    num: '04',
    title: 'PONT DE CUIVRE (7-09) — UNE SEULE PASSERELLE DE 2,6 m AU-DESSUS DE LA TRANCHÉE',
    text: 'layoutBlocks : la tranchée de 0,9 m longe l’axe sur la travée centrale (de z = −0,31 l à −0,73 l), de |x| = 1,3 m aux murs : seule une passerelle de 2,6 m de large, au centre, permet de traverser. Deux piliers de cuivre (1,8 × 1,6 × 1,8 m) à x ± 2,8 m, z = −0,86 l, couvrent la sortie du pont. Dressage : plaques noires mates, rives et lueurs de cuivre, buée vert-de-gris, garde-fous bas ajourés et bandes de danger sur la passerelle, quatre chapiteaux à lanterne à ses extrémités, liserés cuivrés et conduites verticales sur les piliers, deux grands arcs, chaînes à lanterne au-dessus du pont, deux lampes à arc.',
  },
  {
    num: '05',
    title: 'REFLUX DE CUIVRE — DIXIÈME AMBIANCE (INDEX 9), PROPRE AU CHAPITRE 7',
    text: 'engine/renderData.ts : CHAPTER_AMBIENCE gagne une dixième entrée, REFLUX DE CUIVRE (index 9) : lumière ambiante 0x88b0a8 (0,68), hémisphérique 0x9ad8c4 / 0x1a140c (0,8), soleil de cuivre pâle 0xffc080 (0,66), contre-jour cuivré chaud 0xffa050 (0,5) opposé au soleil, lampe 0xffe6c8 (14), brume vert-de-gris 0x0e2622 de densité 0,017, fond 0x081614, dôme zénith 0x06222a / horizon 0x3a9a86 / soleil 0xffc890 / 0,72 d’étoiles, moucherons d’air 0x9fe8cc, environnement PBR 0x2a8a7a / 0x0a1614 / 0xffb060, étalonnage froid (ombre 0,86/1,02/1,1, hautes lumières 1,12/1,02/0,86, exposition 0,8, contraste 1,2, vignette 0,72). ambienceIndexForLevel la donne à 7-03 (index 62) et 7-10 (index 69) ; 7-02 (index 61) et 7-09 (index 68) gardent SEUIL DE CUIVRE (index 6).',
  },
];

// Chiffres de trame relevés sur le build v1.50.0 en 6-06 HAUTE, même protocole que la v1.49.
export const V150_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  median: '10,3 ms',
  p95: '12,6 ms de p95',
  calls: '245 appels',
  tris: '100 314 triangles',
  programs: '53 programmes',
  before:
    'v1.47 lot 4 (vague 60) : 8,3 ms / 12,6 ms · 93 appels · 80 916 triangles · 56 programmes ; v1.48 (vague 61) : 19,9 ms / 24,7 ms ; v1.49 (vague 62) : 9,0 ms / 15,1 ms · 244 appels · 100 206 triangles · 71 programmes',
  machine: 'navigateur cloud Chromium, ANGLE Metal Apple M4 Pro, 1440×900, profile(24, 6), 9 ennemis vivants, 1 passe (update 3,5 ms, rendu 6,5 ms) — 6-06 inchangée : le chiffre ne bouge pas de façon significative, écart dû à la mesure',
};
