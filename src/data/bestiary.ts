import { enemies } from './enemies';
import type { Enemy } from './types';

export interface OrdinaryEnemy {
  id: string;
  name: string;
  type: Enemy['type'];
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
 * also have a boss sheet stay in the boss gallery). Portraits are original
 * illustrations: eight painted for the guide, nine cut in vector for the rest.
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
  {
    id: 'gutterman',
    illustration: 'img/bestiary/gutterman.svg',
    description:
      "Première machine à sang de la Final War : un fantassin de fer grand comme une porte, casqué comme un soldat des tranchées et bardé d'un bouclier de plusieurs centimètres. Il a appris la guerre aux tranchées, puis il l'a terminée.",
    behavior:
      "Avance derrière son bouclier, arrose à la minigun et cogne avec le plat de sa targe. Le bouclier actif absorbe l'essentiel des tirs venus de face.",
    weakness:
      "Contourner le bouclier, le briser ou frapper dans le dos ; les explosifs passent mieux que les balles. Ne vide pas un chargeur de face.",
  },
  {
    id: 'hideous-mass',
    illustration: 'img/bestiary/hideous-mass.svg',
    description:
      "Montagne de chair et d'os où l'Enfer a entassé plusieurs pécheurs en un seul corps. Des bras surnuméraires, des mortiers greffés sur le dos et une gueule verticale assez large pour avaler une machine.",
    behavior:
      "Bombarde au mortier, projette des débris de chair et piétine tout ce qui reste dessous. Sa masse encaisse énormément avant de tomber.",
    weakness:
      "Rester sous lui ou derrière, bouger après chaque salve. Un slam sauté sur son dos ou le railcannon dans la bouche font le plus mal ; ses projectiles lourds ne se parent qu'en partie.",
  },
  {
    id: 'sentry',
    illustration: 'img/bestiary/sentry.svg',
    description:
      "Automate de tir de l'ancienne guerre, longiligne et économe en mouvements. Son unique œil rouge projette un laser de visée avant chaque balle : ce n'est pas une décoration, c'est un compte à rebours.",
    behavior:
      "Se poste loin, vise au laser puis tire un projectile de sniper puissant. Si on l'approche, il recule et frappe du pied.",
    weakness:
      "Casser la ligne de vue et approcher en zigzag ; une pièce lancée en l'air se pare et le tue, le shotgun au contact aussi.",
  },
  {
    id: 'mindflayer',
    illustration: 'img/bestiary/mindflayer.svg',
    description:
      "Machine d'apparat, mi-ange de porcelaine, mi-poupée articulée, qui flotte en protégeant son faux corps de plastique comme une œuvre d'art. Sous la pose sereine, des rayons et des câbles qui fouettent.",
    behavior:
      "Se téléporte, balaie la zone de lasers et envoie des projectiles. Elle change de position sans arrêt et garde ses distances.",
    weakness:
      "Dash hors du laser et garder un mur entre soi et elle ; le railcannon ou le parry de son attaque de mêlée l'abattent vite.",
  },
  {
    id: 'drone',
    illustration: 'img/bestiary/drone.svg',
    description:
      "Petit engin volant rond, curieux et bavard, avec un seul gros œil de verre rouge. Il ne pèse presque rien, ne coûte presque rien, et explose avec enthousiasme.",
    behavior:
      "Tourne autour de sa cible, tire un petit projectile puis plonge en kamikaze. En groupe, il sature l'espace aérien.",
    weakness:
      "Un seul tir suffit ; le parry renvoie sa plongée. Le laisser approcher en meute est la seule vraie erreur.",
  },
  {
    id: 'streetcleaner',
    illustration: 'img/bestiary/streetcleaner.svg',
    description:
      "Éboueur blindé de la vieille industrie, masque à gaz sur la tête et deux réservoirs de carburant dans le dos. Il nettoie les rues de l'Enfer au lance-flammes ; personne ne lui a dit que la rue était encore habitée.",
    behavior:
      "S'approche à couvert et arrose d'un jet de flammes continu. Il ne se déplace pas vite, mais le jet interdit tout couloir.",
    weakness:
      "Rester hors de portée, utiliser les coins et le descendre à distance ou à l'explosif. Il ne se pare pas ; en revanche, il peut renvoyer tes roquettes.",
  },
  {
    id: 'virtue',
    illustration: 'img/bestiary/virtue.svg',
    description:
      "Ange inférieur, mince comme une lame de lumière et voilé jusqu'aux yeux. Ses yeux sont cachés en Enfer : il ne voit pas la cible, il la sait.",
    behavior:
      "Trace un sigil alchimique au sol avant de le déclencher. Lent à préparer, il oblige à quitter la zone marquée.",
    weakness:
      "Bouger après le tracé ou couper la ligne ; deux tirs de revolver suffisent, et son sigil se pare.",
  },
  {
    id: 'providence',
    illustration: 'img/bestiary/providence.svg',
    description:
      "Ange gardien envoyé chercher Gabriel, six ailes déployées et couronne d'or sur le front. Il ne vient pas négocier : il vient ramener un juge, de gré ou de force.",
    behavior:
      "Frappe à distance d'un rayon lumineux et lâche des projectiles guidés qui suivent la cible. Il change de hauteur pour garder l'avantage.",
    weakness:
      "Casser les projectiles guidés, changer de hauteur et punir avec le railcannon et la roquette ; ses rayons ne se parent qu'en partie.",
  },
  {
    id: 'power',
    illustration: 'img/bestiary/power.svg',
    description:
      "Disciple de Gabriel, halo brisé et lames de lumière pleine. Sa forme est incomplète ; sa puissance, elle, ne l'est pas.",
    behavior:
      "Se jette au contact en croisant ses lames de lumière et projette des éclats lumineux. Il tourne autour de sa cible pour l'empêcher de respirer.",
    weakness:
      "Rester proche, tourner autour de lui et parer ses lames ; le parry ouvre une fenêtre pour une rafale complète.",
  },
];

export const ordinaryEnemies: OrdinaryEnemy[] = entries.map((entry) => {
  const source = enemies.find((enemy) => enemy.id === entry.id);
  if (!source) {
    throw new Error(`Bestiaire ordinaire : ennemi inconnu (${entry.id})`);
  }
  return { ...entry, name: source.name, type: source.type, danger: source.danger };
});
