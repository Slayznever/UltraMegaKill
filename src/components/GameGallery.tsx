import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { GAME_CAPTURES } from '../data/gameCaptures';

// Dimensions réelles des fichiers de public/img/captures (pour éviter toute déformation).
const CAPTURE_SIZES: Record<string, { width: number; height: number }> = {
  menu: { width: 1280, height: 800 },
  prelude: { width: 1280, height: 800 },
  action: { width: 1280, height: 800 },
  entrainement: { width: 1280, height: 800 },
  pause: { width: 1280, height: 800 },
  commandes: { width: 1280, height: 800 },
  'v133-coop-creer': { width: 720, height: 1102 },
  'v133-coop-rejoindre': { width: 720, height: 1102 },
};
const DEFAULT_SIZE = { width: 1440, height: 900 };

function captureSize(id: string) {
  return CAPTURE_SIZES[id] ?? DEFAULT_SIZE;
}

/** Vignette allégée à 720 px de large, sauf les écrans COOP déjà à 720 px. */
function cardSource(id: string, src: string) {
  return id.startsWith('v133-') ? src : src.replace(/\.webp$/, '-720.webp');
}

export function GameGallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const openIndexRef = useRef<number | null>(null);
  openIndexRef.current = openIndex;
  const triggers = useRef<Array<HTMLButtonElement | null>>([]);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = openIndex !== null;

  const close = useCallback(() => {
    const previous = openIndexRef.current;
    setOpenIndex(null);
    if (previous !== null) {
      window.setTimeout(() => triggers.current[previous]?.focus(), 0);
    }
  }, []);

  const step = useCallback((direction: number) => {
    setOpenIndex((current) =>
      current === null ? current : (current + direction + GAME_CAPTURES.length) % GAME_CAPTURES.length,
    );
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        step(1);
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        step(-1);
        return;
      }
      if (event.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('button');
        if (!focusable || !focusable.length) return;
        const first = focusable[0]!;
        const last = focusable[focusable.length - 1]!;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, close, step]);

  const current = openIndex !== null ? GAME_CAPTURES[openIndex] : null;
  const count = String(GAME_CAPTURES.length).padStart(2, '0');

  return (
    <div className="gcap" id="captures" role="region" aria-labelledby="gcap-title">
      <div className="gcap__head">
        <p className="kicker">CAPTURES RÉELLES // MODULE BLOOD IS FUEL</p>
        <h3 className="subhead" id="gcap-title">
          <span>CAPTURES DU JEU</span>
          <span className="subhead__note">
            {GAME_CAPTURES.length} IMAGES · CLIC POUR AGRANDIR
          </span>
        </h3>
        <p className="gcap__lead">
          Captures prises directement dans le jeu en ligne, en 1440×900, sans retouche : les trois captures de
          la v1.92 (5-04 LA NEF BLANCHE : LE CARREAU derrière son cadre carré 0xfff4d0 de 4,6 m de côté pendant l’armement ; 7-01 LE SEUIL DE CUIVRE : LE HUBLOT, 41e gardien, barre « LE HUBLOT · PHASE 1 », anneau doré d’armement au sol ; 7-04 LE PONT DE LAMES : LA BASCULE, plateau bas au premier plan, fléau central et contrepoids),
          puis les trois captures de
          la v1.91 (4-03 LE LAC NOIR : LE RÂLE au viseur, son disque violet 0x9a8cff de 3,0 m hors cadre, centré sur le joueur ; 3-10 CŒUR DU FOUR : LA TUYÈRE, dialogue « LA TUYÈRE — LA GUEULE DU FOUR », 320 PV · TYPE ZONE · SOIN +40 PV, cône 0xff9a40 et orbes hors cadre ; 3-02 LES BRAISES : LA VOIE, le wagonnet de fonte sur ses deux rails),
          puis les trois captures de
          la v1.90 (2-02 SALLE DES COMPTES : LE BÂILLANT au viseur, coquille ouverte pendant l’armement, son cercle ambre de 3,0 m au sol ; 2-04 LE GRAND LIVRE : LE TAMPON, sceau de cuivre et tampon d’encre violette, dialogue 318 PV · TYPE ZONE · SOIN +40 PV, disque cuivre de 2,2 m et anneau violet de 4,6 m au sol ; 3-07 LE MARTEAU : LE CHARIOT, la caisse de fonte vue de biais avec roue et brancard),
          puis les trois captures de
          la v1.89 (4-02 LES FOSSES : L’ÉTEINT, silhouette indigo à yeux bleus au viseur, son cercle indigo de 3,0 m au sol pendant la préparation ; 7-02 LES PASSAGES : LA GÂCHETTE, gardien orange au cœur jaune, dialogue 324 PV · TYPE ZONE · SOIN +40 PV, grand disque cuivre de 4,6 m et cercle cliquet vert d’eau de 1,8 m au sol ; 6-08 LA DYNAMO : LA PASSERELLE, l’allée centrale bordée par les deux garde-corps à liseré de cuivre jusqu’au bloc d’ancrage),
          puis les trois captures de la v1.88 (6-03 LA CHAUDIÈRE : LE DÉCLIC, machine vert d’eau au viseur, son cercle clair de 3 m tracé au sol autour du joueur pendant la préparation ; 7-10 LA PORTE DE CUIVRE : LE MANDAT, trois cercles dorés au sol, bandeau LA HERSE TOMBE ; 7-02 LES PASSAGES : LE CADRAN, blocs de laiton sur leur base à liseré rayé jaune et noir),
          puis les trois captures de la v1.87 (5-02 LES COLONNES : un grand panneau rouge au premier plan, des cercles or et rose au sol, la foule de la salle — LE FARAUD n’y est pas lisible ; LE PIGNON en 7-07 LE LABYRINTHE D’ÉTAIN, barre PHASE 1 ; la structure de laiton de LA CLEF en 7-07 LE LABYRINTHE D’ÉTAIN, consigne ACTIVE LES SCEAUX DANS L’ORDRE : VERT-DE-GRIS → CUIVRE → ORANGE),
          puis les trois captures de la v1.86 (LA POIGNE et son cercle rouge de 2,8 m centré sur elle en 5-07 LE TRÔNE VIDE, LE LOQUET en 7-09 LE GRAND PASSAGE, LE TRÉPIED en 7-02 LES PASSAGES),
          puis les trois captures de la v1.85 (LA RANCUNE dans l’encadrement rouge de 5-03 LE CHŒUR DE MARBRE, LE NOYAU en 6-10 LE CŒUR DE LA MACHINE, LE CARREFOUR en 6-05 L’HORLOGE MÈRE),
          puis les trois captures de la v1.80 (LE FILET et son grand cercle indigo/magenta en 2-03 COFFRE-FORT 02, LE MASSICOT et ses cercles cuivre en 3-05 LA COULÉE, LE CROISILLON en 7-10 LA PORTE DE CUIVRE),
          puis les trois captures de la v1.70 (L’ÉQUERRE et ses bandes en 6-02 LES GRANDS ROUAGES, LA GLU et sa flaque en 7-05 LA SALLE DES SERRURES,
          LE CLOÎTRE en 6-09 LE VERROU), celles de
          la v1.69 (LA TRAPPE et son cercle rose en 4-02 LES FOSSES, LE TOURNIQUET et son bouclier en 4-06 SANS FOND,
          LA CAGE en 4-05 LE LABYRINTHE), celles de la v1.68 (LE BÛCHER et son mur de feu en 1-05 LE DÉTROIT,
          LE DÉDOUBLÉ et sa copie en 5-02 LES COLONNES, L’ENCLUME en 2-07 CHAMBRE 404), celles de la v1.67 (LE PROJECTEUR en 2-05 ARCHIVES FROIDES, LE VITRAIL et sa bulle en 2-03 COFFRE-FORT 02,
          LE CARROUSEL en 5-08 LES MARCHES D’OR), celles de la v1.66 (L’AURÉOLE en 1-04 SALLE DES PISTONS,
          LE DEVIN en 1-07 LES FOURCHES), celles de la v1.65 (LE PISTEUR en 1-02 LES CENDRES, L’ÉVENTAIL en
          1-03 LE CONVOYEUR) et celles de la v1.64 (L’ÉCHO en 2-05 ARCHIVES FROIDES, L’ÉCUEIL en 3-02 LES
          BRAISES) ouvrent la galerie, devant les captures de
          la v1.55 (LE PESE-OR en 5-03 LE CHŒUR DE MARBRE, LA SOUPAPE en 6-02 LES GRANDS ROUAGES), de la v1.54 (LE MIROIR en 2-03 COFFRE-FORT 02, LA LOUPE en 3-02 LES BRAISES) et de la v1.53 (LE
          BALAYEUR en 6-02 LES GRANDS ROUAGES, LA CLOISON en 7-04 LE PONT DE LAMES) ouvrent la galerie,
          devant le menu des
          niveaux, deux vues du niveau 1-01, la salle d’entraînement, le menu pause, les sas d’entrée
          colorés des chapitres 1, 2 et 3 (v1.29), les vues de près du décor 3D des chapitres 1, 2
          et 3 (v1.30 : côtes de pierre et gueule du Prélude, porte de coffre du Coffre, bouches de
          four et grilles de la Fournaise) et le décor 3D des chapitres 4 et 5 (v1.31 : ogives
          d’obsidienne et cristaux de L’Abîme, vitraux et nef dorée du Panthéon), puis deux espèces
          de la v1.32 en jeu dans LE PANTHÉON (REMPART pavois levé en 5-08, VENTOUSE rampante en
          5-03), les deux écrans COOP de la v1.33 (CRÉER UNE PARTIE avec le code court UMK-6PDY et
          COPIER LE CODE, REJOINDRE UNE PARTIE avec un seul champ) et les deux vues du gardien
          de 4-08 en v1.34 (L’ŒIL DE LA FAILLE en plein télégraphe du REGARD, puis aveuglé par la
          LENTILLE DE FAILLE brisée). Les trois captures de la v1.44 (5-02 LE PANTHÉON arcatures et statues en niche,
          6-02 LA MACHINE-MONDE GUETTEUR, BOURRON et CROCHETEUR, 6-03 LA MACHINE-MONDE LE RÉGULATEUR onzième boss de salle),
          puis celles de la v1.43 (1-07 LE PRÉLUDE relief des murs,
          2-03 LE COFFRE BONDISSEUR, LUCARNE et TENAILLE, 5-05 LE PANTHÉON LA COURONNE dixième boss de salle),
          puis celles de la v1.42 (5-02 LE PANTHÉON vitrail,
          rideaux de cuivre, SOUDEUR et MARTELEUR ; 6-02 LA MACHINE-MONDE câbles pendants, rouages et
          néons ; 7-03 LA CHAUDIÈRE LE PILON, nouveau boss de salle), celles de la v1.41 (5-01 LE PANTHÉON salle claire,
          4-01 L’ABÎME salle sombre, 1-03 LE CONVOYEUR combat et effets), celles des v1.40, v1.39,
          v1.38 et v1.37, et celles de la v1.36 ouvrent la galerie. Clique sur une vignette pour
          l’agrandir, lire sa légende et passer à la suivante avec les flèches du clavier.
        </p>
      </div>

      <ul className="gcap-grid">
        {GAME_CAPTURES.map((capture, index) => {
          const size = captureSize(capture.id);
          const portrait = size.height > size.width;
          const card = cardSource(capture.id, capture.src);
          return (
          <li className="gcap-item" key={capture.id}>
            <button
              type="button"
              data-capture={capture.id}
              className={`gcap-card${portrait ? ' gcap-card--portrait' : ''}${capture.id.startsWith('v196-') || capture.id.startsWith('v195-') || capture.id.startsWith('v194-') || capture.id.startsWith('v193-') || capture.id.startsWith('v192-') || capture.id.startsWith('v191-') || capture.id.startsWith('v190-') || capture.id.startsWith('v189-') || capture.id.startsWith('v188-') || capture.id.startsWith('v187-') || capture.id.startsWith('v186-') || capture.id.startsWith('v185-') || capture.id.startsWith('v184-') || capture.id.startsWith('v183-') || capture.id.startsWith('v182-') || capture.id.startsWith('v181-') || capture.id.startsWith('v180-') || capture.id.startsWith('v179-') || capture.id.startsWith('v178-') || capture.id.startsWith('v177-') || capture.id.startsWith('v176-') || capture.id.startsWith('v175-') || capture.id.startsWith('v174-') || capture.id.startsWith('v173-') || capture.id.startsWith('v172-') || capture.id.startsWith('v171-') || capture.id.startsWith('v170-') || capture.id.startsWith('v169-') || capture.id.startsWith('v168-') || capture.id.startsWith('v167-') || capture.id.startsWith('v166-') || capture.id.startsWith('v165-') || capture.id.startsWith('v164-') || capture.id.startsWith('v163-') || capture.id.startsWith('v162-') || capture.id.startsWith('v161-') || capture.id.startsWith('v160-') || capture.id.startsWith('v159-') || capture.id.startsWith('v158-') || capture.id.startsWith('v157-') || capture.id.startsWith('v156-') || capture.id.startsWith('v155-') || capture.id.startsWith('v154-') || capture.id.startsWith('v153-') || capture.id.startsWith('v152-') || capture.id.startsWith('v151-') || capture.id.startsWith('v150-') || capture.id.startsWith('v149-') || capture.id.startsWith('v148-') || capture.id.startsWith('v147-') || capture.id.startsWith('v146-') || capture.id.startsWith('v144-') || capture.id.startsWith('v143-') || capture.id.startsWith('v142-') || capture.id.startsWith('v141-') || capture.id.startsWith('v140-') || capture.id.startsWith('v139-') || capture.id.startsWith('v138-') || capture.id.startsWith('v137-') ? ' gcap-card--latest' : ''}`}
              ref={(node) => {
                triggers.current[index] = node;
              }}
              aria-label={`Agrandir la capture ${index + 1} sur ${GAME_CAPTURES.length} : ${capture.title}`}
              onClick={() => setOpenIndex(index)}
            >
              <span className="gcap-card__thumb">
                <img
                  src={card}
                  srcSet={`${card} 720w, ${capture.src} ${size.width}w`}
                  sizes="(max-width: 640px) 92vw, (max-width: 1020px) 46vw, 30vw"
                  alt={capture.alt}
                  width={size.width}
                  height={size.height}
                  loading="lazy"
                  decoding="async"
                />
                <span className="gcap-card__zoom" aria-hidden="true">
                  AGRANDIR ⤢
                </span>
              </span>
              <span className="gcap-card__body">
                <span className="gcap-card__num">
                  {String(index + 1).padStart(2, '0')} / {count}
                </span>
                <span className="gcap-card__title">{capture.title}</span>
                <span className="gcap-card__legend">{capture.legend}</span>
              </span>
            </button>
          </li>
          );
        })}
      </ul>

      {current && openIndex !== null
        ? createPortal(
            <div
              className="gcap-modal"
              role="presentation"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) close();
              }}
            >
              <div
                className="gcap-modal__panel"
                role="dialog"
                aria-modal="true"
                aria-labelledby="gcap-modal-title"
                aria-describedby="gcap-modal-desc"
                ref={dialogRef}
              >
                <button
                  type="button"
                  className="gcap-modal__close"
                  ref={closeRef}
                  onClick={close}
                  aria-label="Fermer l’agrandissement"
                >
                  ✕ FERMER
                </button>
                <figure className="gcap-modal__figure">
                  <img
                    key={current.id}
                    src={current.src}
                    alt={current.alt}
                    width={captureSize(current.id).width}
                    height={captureSize(current.id).height}
                    draggable={false}
                  />
                  <figcaption>
                    <span className="gcap-modal__count">
                      {String(openIndex + 1).padStart(2, '0')} / {count}
                    </span>
                    <h3 id="gcap-modal-title">{current.title}</h3>
                    <p id="gcap-modal-desc">{current.legend}</p>
                  </figcaption>
                </figure>
                <div className="gcap-modal__nav">
                  <button type="button" onClick={() => step(-1)} aria-label="Capture précédente">
                    ← PRÉCÉDENTE
                  </button>
                  <span aria-hidden="true">ÉCHAP POUR FERMER · ← → POUR NAVIGUER</span>
                  <button type="button" onClick={() => step(1)} aria-label="Capture suivante">
                    SUIVANTE →
                  </button>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
