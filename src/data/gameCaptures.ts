// Captures réelles du module de jeu (BLOOD IS FUEL), prises en 1440×900 puis
// converties en WebP. Chaque capture porte son titre, sa légende et son texte alternatif.

import { CHAPTERS, LEVELS_PER_CHAPTER } from '../../game-src/src/game/levels';

export interface GameCapture {
  id: string;
  src: string;
  title: string;
  legend: string;
  alt: string;
}

export const GAME_CAPTURES: GameCapture[] = [
  {
    id: 'menu',
    src: 'img/captures/menu.webp',
    title: 'MENU DES NIVEAUX',
    legend: `Le menu du module : ${CHAPTERS.length} chapitres de ${LEVELS_PER_CHAPTER} niveaux, médailles Boss Rush, défi du jour, salle d’entraînement, mutateurs, épreuves et choix du bras (1 · FEEDBACKER, 2 · KNUCKLEBLASTER, 3 · WHIPLASH).`,
    alt: `Menu des niveaux de BLOOD IS FUEL : onglets des ${CHAPTERS.length} chapitres, grille des niveaux 1-01 à 1-10, boutons défi du jour, musée et salle d’entraînement, choix du bras et mutateurs.`,
  },
  {
    id: 'prelude',
    src: 'img/captures/prelude.webp',
    title: '1-01 — PRELUDE',
    legend:
      'Le premier niveau : HUD (santé, dash, chrono, kills, secrets), jauge de style DESTRUCTIVE, revolver PIERCER et bandeau des commandes du tutoriel.',
    alt: 'Capture du niveau 1-01 PRELUDE : couloir sombre éclairé de rouge, revolver PIERCER au premier plan, HUD en bas et bandeau des commandes du tutoriel.',
  },
  {
    id: 'action',
    src: 'img/captures/action.webp',
    title: 'EN MOUVEMENT',
    legend:
      'Dans le couloir de 1-01 : le portail rouge de sortie, la lampe de V1 et le rappel des commandes en bas de l’écran.',
    alt: 'Capture en mouvement dans le couloir rouge de 1-01 : murs de briques, portail rouge au fond, arme PIERCER et rappel des commandes en bas de l’écran.',
  },
  {
    id: 'entrainement',
    src: 'img/captures/entrainement.webp',
    title: 'SALLE D’ENTRAÎNEMENT',
    legend:
      'La salle d’entraînement : cibles mobiles, arme libre, aucune mort ni score, et le rappel complet des touches (WASD, souris, saut, dash, glissade, slam, poing, whiplash, armes, ARC, molette, roue).',
    alt: 'Salle d’entraînement de BLOOD IS FUEL : cibles rouges et blanches sur mât, piliers de pierre, revolver PIERCER et bandeau complet des commandes en bas de l’écran.',
  },
  {
    id: 'pause',
    src: 'img/captures/pause.webp',
    title: 'PAUSE',
    legend:
      'Le menu pause (touche P ou Échap) : reprendre, plein écran, réglages, commandes, statistiques (Tab), recommencer le niveau, réinitialiser la sauvegarde, quitter vers le site.',
    alt: 'Menu pause du jeu : onglets PRINCIPAL, RÉGLAGES, COMMANDES et STATS, boutons REPRENDRE, PLEIN ÉCRAN, RÉGLAGES, COMMANDES, STATISTIQUES (TAB), RECOMMENCER LE NIVEAU, RÉINITIALISER LA SAUVEGARDE et QUITTER VERS LE SITE.',
  },
  {
    id: 'commandes',
    src: 'img/captures/commandes.webp',
    title: 'COMMANDES EN PAUSE',
    legend:
      'L’onglet COMMANDES du menu pause : les 14 actions remappables (W, S, A, D, ESPACE, MAJ G, CTRL G, C, F, E, R, V, ÉCHAP, TAB) et la note des raccourcis souris et armes.',
    alt: 'Onglet COMMANDES du menu pause : grille des 14 actions remappables avec leur touche et note des raccourcis souris, armes et bras.',
  },
];
