export interface TourStep {
  /** Section the step lands on. */
  id: string;
  /** Section number and name, shown in the tour dock. */
  label: string;
  title: string;
  text: string;
}

/** Seven-step guided tour through the guide, from the start paths to the glossary. */
export const tourSteps: TourStep[] = [
  {
    id: 'debuter',
    label: '00 · PAR OÙ COMMENCER',
    title: 'TROIS PARCOURS, UNE DESCENTE',
    text: "Choisis ton itinéraire selon le temps que tu as. Les étiquettes FAIT, INTERPRÉTATION et THÉORIE disent toujours quel niveau de preuve lire.",
  },
  {
    id: 'jeu',
    label: '01 · LE JEU',
    title: 'LA BOUCLE DU JEU',
    text: "Le sang comme carburant, le style à chaque porte, les crânes d'or cachés : les règles d'ULTRAKILL avant d'entrer dans son histoire.",
  },
  {
    id: 'simulateur',
    label: '02 · LE SIMULATEUR',
    title: 'LE JEU MAISON N’EST PAS LE CANON',
    text: "Le module JOUER est un FPS de fan, avec ses niveaux, son Nouveau Jeu + et son Boss Rush. Rien ici ne complète le lore d'ULTRAKILL.",
  },
  {
    id: 'personnages',
    label: '04 · PERSONNAGES',
    title: 'QUI AGIT, QUI SUBIT',
    text: 'V1, Gabriel, Minos, les rois déchus : des fiches reliées entre elles, avec leurs citations et leurs liens vers les dossiers.',
  },
  {
    id: 'enfer',
    label: '05 · LES COUCHES',
    title: 'LA CARTE DE LA DESCENTE',
    text: "Du seuil à Treachery, chaque strate est cliquable : la fiche d'une couche donne son décor, ses niveaux, ses secrets et ses liens.",
  },
  {
    id: 'dossiers',
    label: '07 · DOSSIERS',
    title: 'HUIT DOSSIERS, DES SOURCES',
    text: "Huit textes relient les faits. Deux révèlent des événements majeurs : ils restent verrouillés tant que tu n'as pas affiché les spoilers.",
  },
  {
    id: 'lexique',
    label: '09 · LEXIQUE',
    title: 'LE VOCABULAIRE DE L’ENFER',
    text: 'Cinquante-huit termes pour finir : filtre par thème, lis la définition, puis remonte au terme lié.',
  },
];
