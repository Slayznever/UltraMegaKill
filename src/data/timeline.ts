import type { TimelineStep } from './types';

export const timeline: TimelineStep[] = [
  {
    id: 'war',
    label: 'AVANT',
    title: "L'HUMANITÉ ET LA FINAL WAR",
    text: "Une guerre de tranchées devient une course à l'armement. Les machines à sang remplacent les soldats. Les Earthmovers rasent les villes.",
    quote: 'Deux cents ans de guerre pour elle-même.',
    quoteSource: 'Note de synthèse — guide de fan',
    quoteKind: 'note',
    more:
      "Les Guttermen mettent fin aux tranchées. Les Guttertanks sont construits pour les tuer. Chaque machine répond à la précédente. La Longue Nuit arrête tout : sans soleil, les Earthmovers s'éteignent.",
    icon: 'humanity',
  },
  {
    id: 'god',
    label: 'PUIS',
    title: 'DIEU DISPARAÎT. LE CONSEIL PREND LE CIEL.',
    text: "Dieu s'évanouit sans explication. Les anges rappellent leurs forces. Un Conseil s'installe et gouverne par la peur, au nom d'une volonté qu'il invente.",
    quote: 'Le Conseil utilise la peur et une interprétation de plus en plus rigide.',
    quoteSource: 'Note de synthèse — guide de fan',
    quoteKind: 'note',
    more:
      "L'Enfer reste sans surveillance. Minos transforme Lust en cité. Sisyphus transforme Greed en armée. Le Conseil finit par réagir : il envoie Gabriel.",
    icon: 'god',
  },
  {
    id: 'extinction',
    label: 'ENSUITE',
    title: "L'HUMANITÉ S'ÉTEINT",
    text: "Après la Nouvelle Paix, l'humanité disparaît sans cause connue. Toutes ses âmes entrent en Enfer en même temps.",
    quote: "L'afflux fut assez massif pour changer le courant de l'océan de Wrath.",
    quoteSource: 'Synthèse d’après le Terminal — Earthmover',
    quoteKind: 'note',
    more:
      "La date et la cause de l'extinction ne sont pas données. Les machines restantes n'ont plus de mission ni de carburant. Elles commencent à s'entretuer.",
    icon: 'death',
  },
  {
    id: 'descent',
    label: 'ALORS',
    title: 'LES MACHINES DESCENDENT',
    text: "Elles trouvent l'entrée de l'Enfer par un complexe minier abandonné. Elles n'ont pas de plan : elles ont soif.",
    quote: "Les machines ont envahi l'Enfer en masse pour le sang.",
    quoteSource: 'Note de synthèse — guide de fan',
    quoteKind: 'note',
    more:
      "V1 entre par la Bouche de l'Enfer. Les couches supérieures sont purgées en quelques jours. L'Enfer, qui torture pour l'éternité, commence à manquer de pensionnaires.",
    icon: 'descent',
  },
  {
    id: 'first-duel',
    label: 'DESCENTE',
    title: 'MINOS TOMBE. GABRIEL PERD.',
    text: "Dans Lust, V1 détruit la Dépouille du Roi Minos. Dans Gluttony, il bat Gabriel, qui gardait ses épées au fourreau.",
    quote: 'Foolishness, machine. Foolishness.',
    quoteSource: 'Gabriel — 3-2: IN THE FLESH',
    quoteKind: 'citation',
    more:
      "Le Conseil refuse de croire à la défaite. Il accuse Gabriel de trahison et le prive de la Lumière Sacrée. Il lui reste vingt-quatre heures.",
    icon: 'duel',
  },
  {
    id: 'betrayal',
    label: 'CHUTE',
    title: 'GABRIEL TRAHIT LE CIEL. V2 MEURT.',
    text: "Dans Greed, V2 s'écrase en tentant de récupérer son bras. Plus bas, Gabriel perd encore et comprend que le Conseil a menti. Il rentre au Ciel et le massacre.",
    quote: 'May your woes be many... and your days few.',
    quoteSource: 'Gabriel — 6-2: AESTHETICS OF HATE',
    quoteKind: 'citation',
    more:
      "V1 prend le Whiplash sur le corps de V2. Gabriel prend la tête du dernier conseiller et la montre à tout le Ciel. Puis il redescend en Enfer.",
    icon: 'betrayal',
  },
  {
    id: 'fraud',
    label: 'PLUS BAS',
    title: 'VIOLENCE ROUVRE LA GUERRE. FRAUD DÉDOUBLE TOUT.',
    text: "Dans Violence, un Earthmover mort marche encore. Dans Fraud, un hôtel change de pièces, une ville se courbe en cylindre, et deux gardiens attendent : Mirror Reaper dans les miroirs, Geryon dans le ciel.",
    quote: "Tous les Earthmovers étaient morts avant l'invasion de l'Enfer. Celui de 7-4 marche encore.",
    quoteSource: 'Synthèse d’après le Terminal — Earthmover',
    quoteKind: 'note',
    more:
      "Fraud compte quatre niveaux, de 8-1 à 8-4, et reste inachevée. Le niveau secret 8-S a été montré en avant-première en novembre 2026 (« Employee of the Month »), mais il n'est pas encore sorti : le code 142412 tapé dans l'ascenseur de 8-2 mène à une porte en construction. Treachery n'est pas ouverte.",
    icon: 'mirror',
    spoiler: true,
  },
  {
    id: 'end',
    label: 'MAINTENANT',
    title: "L'ENFER ATTEND. GABRIEL AUSSI.",
    text: "Les machines vident les couches. Les Prime Souls se réveillent. Le Ciel est en chaos. Treachery n'est pas encore ouverte.",
    quote: 'We will meet again, machine.',
    quoteSource: 'Gabriel — 6-2: AESTHETICS OF HATE',
    quoteKind: 'citation',
    more:
      "L'état final n'est pas encore écrit : l'acte III n'est pas terminé. Ce que l'on sait : Gabriel est en Enfer, sans mission, et il attend V1. La couche IX reste inaccessible. Les théories de fans ne sont pas des faits.",
    icon: 'end',
    spoiler: true,
  },
];
