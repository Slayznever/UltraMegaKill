import type { SecretCard } from './types';

export const secrets: SecretCard[] = [
  {
    id: 'terminals',
    front: 'QUI PARLE DANS LES TERMINAUX ?',
    back: "Personne ne sait qui les a construits. Ces machines d'information commentent les ennemis, les armes et l'histoire, avec un ton sec et un humour souvent aux frais du joueur. Leur origine reste un mystère.",
    tag: 'FAIT',
  },
  {
    id: 'soul-orbs',
    front: 'À QUOI SERVENT LES ÂMES ?',
    back: "Les Soul Orbs sont des fragments d'âmes pris dans le décor. Elles servent de monnaie au Terminal Shop et débloquent des variantes d'armes. Le jeu ne dit jamais ce qu'elles ressentent.",
    tag: 'FAIT',
  },
  {
    id: 'secret-levels',
    front: 'POURQUOI LES NIVEAUX SECRETS SONT-ILS CACHÉS ?',
    back: "Ils ne suivent pas la progression normale. On y accède par des sorties alternatives. Ils contiennent souvent des variantes d'armes, des boss optionnels ou des blagues de développeurs.",
    tag: 'FAIT',
  },
  {
    id: 'cyber-grind',
    front: 'LE CYBER GRIND EST-IL CANON ?',
    back: "C'est un mode d'entraînement infini, sans lien direct avec l'histoire. Les vagues montent, le décor change, et le joueur apprend à survivre plus longtemps. Le canon s'arrête à la porte.",
    tag: 'FAIT',
  },
  {
    id: 'song-names',
    front: 'POURQUOI CERTAINS NOMS DE NIVEAUX SONT-ILS DES TITRES DE CHANSONS ?',
    back: "Les niveaux portent des noms de chansons et d'albums : « Clair de Lune », « ...Like Antennas to Heaven », « Death at 20,000 Volts ». C'est un clin d'œil, pas une clé du lore.",
    tag: 'HORS JEU',
  },
  {
    id: 'hell',
    front: "L'ENFER EST-IL VIVANT ?",
    back: "Plusieurs indices : des portes qui se verrouillent seules, des salles qui changent, des créatures téléportées, des ciels imités. L'Enfer n'est pas un décor inerte. Sa nature exacte n'est pas expliquée.",
    tag: 'INTERPRÉTATION',
  },
  {
    id: '8-s',
    front: 'OÙ EN EST LE NIVEAU 8-S ?',
    back: "Annoncé mais pas encore sorti. En novembre 2026, une avant-première officielle (« Employee of the Month ») a montré des bureaux et l'embauche d'une machine. En jeu, le code 142412 tapé dans l'ascenseur de 8-2 mène à une porte encore en construction.",
    tag: 'À VENIR',
  },
  {
    id: 'god',
    front: 'OÙ EST DIEU ?',
    back: "Personne ne le sait. Sa disparition déclenche tout le drame. Une statue nommée « GOD » apparaît dans 8-1, un géant tenant une Terre minuscule. Le jeu ne donne aucune réponse.",
    tag: 'MYSTÈRE',
    spoiler: true,
  },
  {
    id: 'cinquieme-archange',
    front: 'QUI EST LE CINQUIÈME ARCHANGE ?',
    back: "Sur le tableau des archanges de 8-1, une place est vide : le cinquième a été arraché. Le jeu ne donne pas son nom.",
    tag: 'MYSTÈRE',
    spoiler: true,
  },
  {
    id: 'council',
    front: 'QUI A TUÉ LE CONSEIL ?',
    back: "Gabriel. Après sa seconde défaite contre V1, il comprend que le Conseil a utilisé le nom de Dieu pour régner par la peur. Il rentre au Ciel et l'extermine.",
    tag: 'FAIT',
    spoiler: true,
  },
];

export const hudJokes = [
  'Le HUD du jeu parle. Les messages de style sont des jugements.',
  'Les noms de niveaux sont des titres de chansons.',
  'Les terminaux ont un sens de l’humour sec, souvent aux frais du joueur.',
  'Les ennemis ont des noms absurdes pour des choses atroces.',
];
