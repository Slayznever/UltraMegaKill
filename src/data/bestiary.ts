import { enemies } from './enemies';

export interface OrdinaryEnemy {
  id: string;
  name: string;
  type: 'Husk' | 'Démon' | 'Machine';
  /** Threat level, 1 to 5, same scale as the combat table below. */
  danger: number;
  /** Original illustration, relative to the site root. */
  illustration: string;
  description: string;
  behavior: string;
  weakness: string;
}

/** Name, type and danger are read from the combat table so both lists can never drift apart. */
type OrdinaryEntry = Omit<OrdinaryEnemy, 'name' | 'type' | 'danger'>;

/**
 * Illustrated bestiary of the ordinary enemies: no boss (the seven enemies that
 * also have a boss sheet stay in the boss gallery). Every portrait is an original
 * illustration painted for the guide, in the same cracked-canvas style as the layers.
 */
const entries: OrdinaryEntry[] = [
  {
    id: 'filth',
    illustration: 'img/bestiary/filth.webp',
    description:
      "La chair la plus simple que l'Enfer sait fabriquer : une âme humaine ratatinée en masse rampante, sans autre projet que d'atteindre V1. C'est la première créature que rencontre le joueur, et le mètre-étalon de la violence.",
    behavior:
      "Rampe au sol en ligne droite. Se regroupe en meute dans les salles étroites et mord au contact ; seule, elle ne représente presque rien.",
    weakness:
      "N'importe quelle arme la fauche en un coup. Un saut ou un dash suffit à l'ignorer ; les tirs en rafale la nettoient par poignées.",
  },
  {
    id: 'stray',
    illustration: 'img/bestiary/stray.webp',
    description:
      "Husk décharné au cou étiré, recroquevillé à distance. Il tient dans sa main une orbe de lumière pâle qu'il lance comme une prière.",
    behavior:
      "Reste à couvert et prépare lentement un projectile droit. Il recule quand on approche et cherche les angles morts.",
    weakness:
      "Le projectile est parryable : le parer rend du sang et soigne. Au corps à corps, un seul tir ou un coup le suffit.",
  },
  {
    id: 'schism',
    illustration: 'img/bestiary/schism.webp',
    description:
      "Deux corps fusionnés en un seul husk, deux crânes, quatre bras. L'Enfer n'a pas su choisir laquelle des deux âmes punir, alors il a gardé les deux.",
    behavior:
      "Tient deux sphères de pierre reliées par un lien d'énergie, puis les projette en tirs liés, verticaux et horizontaux. Le lien dessine la trajectoire à venir.",
    weakness:
      "Parer un des projectiles casse la chaîne et étourdit la créature ; un revolver à la tête ou une pièce vient ensuite à bout des deux têtes.",
  },
  {
    id: 'soldier',
    illustration: 'img/bestiary/soldier.webp',
    description:
      "Soldat mort au fond d'une tranchée, relevé avec son manteau en lambeaux et son casque fêlé. L'Enfer lui a soudé un fusil à la place du bras ; il obéit encore à un ordre oublié.",
    behavior:
      "Avance en ligne, s'arrête pour vider des rafales de projectiles, puis reprend sa marche. Il aime les couloirs et les lignes droites.",
    weakness:
      "Un dash latéral passe la rafale ; au contact, le shotgun le coupe en deux. Ses balles se parent, et chaque parry rend du sang.",
  },
  {
    id: 'idol',
    illustration: 'img/bestiary/idol.webp',
    description:
      "Idole de pierre pâle et d'os, sans visage, suspendue au-dessus du sol. Elle ne cherche pas V1 : elle protège les autres, et l'Enfer la laisse faire.",
    behavior:
      "Ne bouge presque pas et n'attaque pas. Tant que son lien tient, l'ennemi qu'elle relie est invulnérable : les tirs s'arrêtent sur lui sans le toucher.",
    weakness:
      "Priorité absolue : couper son lien, puis la frapper au corps à corps. Les dégâts à distance ne lui font rien. Une fois l'idole brisée, sa cible redevient vulnérable.",
  },
  {
    id: 'mannequin',
    illustration: 'img/bestiary/mannequin.webp',
    description:
      "Pantin de porcelaine et de chair de pécheur, aux articulations trop longues. Il imite les poses humaines avec un sérieux qui rend la chose obscène.",
    behavior:
      "Se contorsionne à distance et lance des projectiles de chair par vagues. Il se déplace par bonds anguleux et grimpe aux parois.",
    weakness:
      "Un parry aérien l'exécute sur-le-champ : bondir sur lui et parer renvoie toute son attaque en une seule frappe.",
  },
  {
    id: 'guttertank',
    illustration: 'img/bestiary/guttertank.webp',
    description:
      "Machine de la Final War conçue pour une seule tâche : détruire les Guttermen. Blindage épais, poings hydrauliques, pod de roquettes à l'épaule. Elle a survécu à la guerre et n'a jamais reçu l'ordre de s'arrêter.",
    behavior:
      "Avance à petits pas lourds, frappe au poing au contact et arrose de roquettes à moyenne portée. Ses conduits de fourneau brillent avant les salves.",
    weakness:
      "Une roquette se pare : le parry la renvoie droit dans sa cuirasse. Sinon, rester en mouvement, utiliser les coins, et frapper avec une pièce ou le railcannon.",
  },
  {
    id: 'malicious-face',
    illustration: 'img/bestiary/malicious-face.webp',
    description:
      "Tête de statue classique arrachée à son socle, fendue et noircie, qui flotte dans le noir. Elle n'a ni corps ni mains : seulement une bouche, et un rayon qui en sort.",
    behavior:
      "Téléguide lentement un rayon explosif vers V1 et le trace d'abord au sol. Elle flotte hors de portée et cherche les hauteurs.",
    weakness:
      "Le rayon est parryable : un parry au bon moment le lui renvoie au visage. Couper la ligne de vue ou dash au dernier instant fonctionne aussi ; le revolver à la tête l'achève.",
  },
];

export const ordinaryEnemies: OrdinaryEnemy[] = entries.map((entry) => {
  const source = enemies.find((enemy) => enemy.id === entry.id);
  if (!source || source.type === 'Ange') {
    throw new Error(`Bestiaire ordinaire : ennemi inconnu ou de type Ange (${entry.id})`);
  }
  return { ...entry, name: source.name, type: source.type, danger: source.danger };
});
