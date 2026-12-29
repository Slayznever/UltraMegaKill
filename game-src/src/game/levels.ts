// Données pures des niveaux : chapitres, noms des 70 niveaux, secrets et variantes.
// Module sans three.js, partagé par level/level.ts (jeu) et par le guide.
import { mulberry32 } from './engine/mathx';

export interface ChapterInfo {
  id: number;
  name: string;
  subtitle: string;
  color: number;
}

export interface LevelMeta {
  index: number;
  code: string;
  name: string;
  subtitle: string;
  chapter: number;
}

export const LEVELS_PER_CHAPTER = 10;

/** Nombre de dispositions de salle : clés de ROOM_LAYOUT_NAMES (level/level.ts), 47 en v1.81. */
export const ROOM_LAYOUT_COUNT = 47;
/** Chapitres de la campagne principale (1 à 4, niveaux 1..40) : ils débloquent NG+, Rush et le chapitre 5. */
export const BASE_CHAPTER_COUNT = 4;
export const BASE_LEVEL_COUNT = BASE_CHAPTER_COUNT * LEVELS_PER_CHAPTER;
/** Chapitre post-game (indice 4, niveaux 41..50), débloqué après les 40 niveaux de base. */
export const PANTHEON_CHAPTER = 4;
/** Chapitre final (indice 5, niveaux 51..60), LA MACHINE-MONDE, débloqué après les 10 niveaux du Panthéon. */
export const MACHINE_CHAPTER = 5;
/** Chapitre final de la vague v1.24 (indice 6, niveaux 61..70), LA PORTE DE CUIVRE, débloqué après les 10 niveaux de la Machine-Monde. */
export const COPPER_CHAPTER = 6;

export const CHAPTERS: ChapterInfo[] = [
  { id: 0, name: 'PRÉLUDE', subtitle: 'THE MOUTH OF HELL', color: 0xff5a3a },
  { id: 1, name: 'LE COFFRE', subtitle: 'GREED / THE VAULT', color: 0x5ac8ff },
  { id: 2, name: 'LA FOURNAISE', subtitle: 'HERESY / THE FURNACE', color: 0xff9a40 },
  { id: 3, name: 'L’ABÎME', subtitle: 'TREACHERY / THE ABYSS', color: 0xb46cff },
  { id: 4, name: 'LE PANTHÉON', subtitle: 'PRIDE / THE PANTHEON', color: 0xffe08a },
  { id: 5, name: 'LA MACHINE-MONDE', subtitle: 'THE WORLD-ENGINE', color: 0x5af0e0 },
  { id: 6, name: 'LA PORTE DE CUIVRE', subtitle: 'THE COPPER GATE', color: 0xd98a4a },
];

// [nom affiché, sous-titre] — 10 niveaux par chapitre, le premier est la zone historique.
const CHAPTER_LEVEL_NAMES: [string, string][][] = [
  [
    ['PRELUDE', 'THE MOUTH OF HELL'],
    ['LES CENDRES', 'ASH RUN'],
    ['LE CONVOYEUR', 'BELT FEED'],
    ['SALLE DES PISTONS', 'PISTON HALL'],
    ['LE DÉTROIT', 'THE NARROWS'],
    ['FONDERIE 09', 'FOUNDRY 09'],
    ['LES FOURCHES', 'THE FORKS'],
    ['LE VENTRE', 'THE GULLET'],
    ['ASCENSEUR ZÉRO', 'LIFT ZERO'],
    ['LA VEILLE', 'THE VIGIL'],
  ],
  [
    ['LE COFFRE', 'GREED / THE VAULT'],
    ['SALLE DES COMPTES', 'THE LEDGER'],
    ['COFFRE-FORT 02', 'VAULT 02'],
    ['LE GRAND LIVRE', 'THE GREAT BOOK'],
    ['ARCHIVES FROIDES', 'COLD ARCHIVES'],
    ['LE PÉAGE', 'THE TOLL'],
    ['CHAMBRE 404', 'ROOM 404'],
    ['LA CHAMBRE FORTE', 'THE STRONGROOM'],
    ['SERRURE D’OR', 'GOLD LOCK'],
    ['LE BUTIN', 'THE HAUL'],
  ],
  [
    ['LA FOURNAISE', 'HERESY / THE FURNACE'],
    ['LES BRAISES', 'EMBERS'],
    ['LE CREUSET', 'THE CRUCIBLE'],
    ['SOUFFLET 03', 'BELLOWS 03'],
    ['LA COULÉE', 'THE POUR'],
    ['MÉTAL EN FUSION', 'MOLTEN'],
    ['LE MARTEAU', 'THE HAMMER'],
    ['SCORIES', 'SLAG'],
    ['LA CHEMINÉE', 'THE STACK'],
    ['CŒUR DU FOUR', 'HEART OF THE FURNACE'],
  ],
  [
    ['L’ABÎME', 'TREACHERY / THE ABYSS'],
    ['LES FOSSES', 'THE PITS'],
    ['LE LAC NOIR', 'BLACK LAKE'],
    ['LES CLOCHES', 'THE BELLS'],
    ['LE LABYRINTHE', 'THE MAZE'],
    ['SANS FOND', 'BOTTOMLESS'],
    ['LE SILENCE', 'THE SILENCE'],
    ['LES NOYÉS', 'THE DROWNED'],
    ['LA DERNIÈRE PORTE', 'THE LAST DOOR'],
    ['LE CŒUR DE L’ABÎME', 'HEART OF THE ABYSS'],
  ],
  [
    ['LE PANTHÉON', 'PRIDE / THE PANTHEON'],
    ['LES COLONNES', 'THE COLONNADE'],
    ['LE CHŒUR DE MARBRE', 'MARBLE CHOIR'],
    ['LA NEF BLANCHE', 'THE WHITE NAVE'],
    ['LES GRANDES ORGUES', 'THE GREAT ORGAN'],
    ['LA COURONNE', 'THE CROWN'],
    ['LE TRÔNE VIDE', 'THE EMPTY THRONE'],
    ['LES MARCHES D’OR', 'THE GOLDEN STEPS'],
    ['LE SANCTUAIRE', 'THE SANCTUARY'],
    ['L’ŒIL DE DIEU', 'THE EYE OF GOD'],
  ],
  [
    ['LA MACHINE-MONDE', 'THE WORLD-ENGINE'],
    ['LES GRANDS ROUAGES', 'THE GREAT GEARS'],
    ['LA CHAUDIÈRE', 'THE BOILER ROW'],
    ['LE CONVOYEUR CÉLESTE', 'THE SKY BELT'],
    ['L’HORLOGE MÈRE', 'THE MOTHER CLOCK'],
    ['LE CARILLON', 'THE CHIME GALLERY'],
    ['LE PILON', 'THE PISTON PIT'],
    ['LA DYNAMO', 'THE DYNAMO HALL'],
    ['LE VERROU', 'THE LOCK WORKS'],
    ['LE CŒUR DE LA MACHINE', 'HEART OF THE MACHINE'],
  ],
  [
    ['LE SEUIL DE CUIVRE', 'THE COPPER THRESHOLD'],
    ['LES PASSAGES', 'THE PASSAGES'],
    ['LA FONTE DES CLOCHES', 'THE BELL FOUNDRY'],
    ['LE PONT DE LAMES', 'BLADE BRIDGE'],
    ['LA SALLE DES SERRURES', 'THE LOCK HALL'],
    ['LES GOULOTTES', 'THE THROATS'],
    ['LE LABYRINTHE D’ÉTAIN', 'THE TIN MAZE'],
    ['LA FORGE DES PORTES', 'THE DOOR FORGE'],
    ['LE GRAND PASSAGE', 'THE GREAT PASSAGE'],
    ['LA PORTE DE CUIVRE', 'THE COPPER GATE'],
  ],
];

/** Les 70 niveaux dans l'ordre : code, nom, sous-titre et chapitre. */
export const LEVEL_META: LevelMeta[] = [];
for (let ch = 0; ch < CHAPTERS.length; ch++) {
  for (let n = 0; n < LEVELS_PER_CHAPTER; n++) {
    const index = ch * LEVELS_PER_CHAPTER + n;
    const names = CHAPTER_LEVEL_NAMES[ch]?.[n] ?? ['SECTEUR', 'INCONNU'];
    LEVEL_META.push({
      index,
      code: `${ch + 1}-${String(n + 1).padStart(2, '0')}`,
      name: names[0] ?? 'SECTEUR',
      subtitle: names[1] ?? '',
      chapter: ch,
    });
  }
}

export const LEVEL_COUNT = LEVEL_META.length;

// Niveaux avec un secret : le registre du Prélude, la nef du Panthéon, les zones procédurales
// des chapitres 1 à 5 (crâne d'or), un niveau sur deux pour la Machine-Monde (6-02, 6-04, 6-06, 6-08, 6-10)
// et un niveau sur deux pour la Porte de Cuivre (7-02, 7-04, 7-06, 7-08, 7-10) : 57 secrets en tout.
export function levelHasSecret(level: number): boolean {
  if (level === 0 || level === PANTHEON_CHAPTER * LEVELS_PER_CHAPTER) return true;
  const ch = Math.floor(level / LEVELS_PER_CHAPTER);
  const slot = level % LEVELS_PER_CHAPTER;
  if (slot === 0) return false;
  if (ch === MACHINE_CHAPTER || ch === COPPER_CHAPTER) return slot % 2 === 1;
  return true;
}

/** Forme du secret d'une zone procédurale : plateforme, nacelle en hauteur, cage scellée, caisse dorée, engrenage doré ou herse de cuivre (nouveau secret de la v1.24). */
export type SecretKind = 'plateforme' | 'hauteur' | 'cage' | 'caisse' | 'engrenage' | 'porte';

// Sac de variantes de secret : chaque chapitre le mélange (même graine) → 2 plateformes,
// 3 nacelles en hauteur, 2 cages scellées et 2 caisses dorées par chapitre.
const SECRET_BAG: SecretKind[] = ['plateforme', 'plateforme', 'hauteur', 'hauteur', 'hauteur', 'cage', 'cage', 'caisse', 'caisse'];

// Sac de la Machine-Monde : les cinq secrets du chapitre, un par variante (dont l'engrenage doré, v1.22).
const MACHINE_SECRET_BAG: SecretKind[] = ['plateforme', 'hauteur', 'cage', 'caisse', 'engrenage'];

// Sac de la Porte de Cuivre (v1.24) : les cinq secrets du chapitre, un par variante (dont la herse de cuivre « porte »).
const COPPER_SECRET_BAG: SecretKind[] = ['porte', 'hauteur', 'cage', 'caisse', 'engrenage'];

export function secretVariantFor(level: number): SecretKind {
  const chapter = Math.floor(level / LEVELS_PER_CHAPTER);
  const slot = level % LEVELS_PER_CHAPTER;
  if (slot === 0) return 'plateforme';
  const rng = mulberry32((chapter + 11) * 104729 + 5);
  if (chapter === MACHINE_CHAPTER || chapter === COPPER_CHAPTER) {
    const five = (chapter === COPPER_CHAPTER ? COPPER_SECRET_BAG : MACHINE_SECRET_BAG).slice();
    for (let i = five.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [five[i], five[j]] = [five[j]!, five[i]!];
    }
    return slot % 2 === 1 ? five[(slot - 1) / 2]! : 'plateforme';
  }
  const bag = SECRET_BAG.slice();
  for (let i = bag.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [bag[i], bag[j]] = [bag[j]!, bag[i]!];
  }
  return bag[slot - 1]!;
}
