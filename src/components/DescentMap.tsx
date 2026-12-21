import { useState, type CSSProperties } from 'react';
import { layers } from '../data/layers';
import { audio } from '../lib/audio';
import { readBool, writeBool } from '../lib/ui';

/** Width of each stratum, from the surface to the bottom of the pit (symbolic funnel). */
const WIDTHS = [100, 95, 90, 85, 80, 75, 70, 65, 60, 55];

const ICON_STORE = 'uk-layer-icons';

const INTRO_START = 'Du seuil au fond du puits : chaque strate ouvre sa fiche. ';
const INTRO_END =
  ' Chaque fiche renvoie ensuite aux personnages, boss, dossiers et sections liés. Les largeurs et les profondeurs sont symboliques.';
const INTRO_FIGURES =
  "Les médaillons sont des extraits de nos illustrations originales — des figures du guide, pas forcément le boss de la couche ; Treachery, sans image, garde un sceau sobre.";
const INTRO_PAINTED =
  "Les icônes peintes sont des vues originales de chaque couche — un décor et une ambiance, pas une capture du jeu ; Treachery, sans image, garde un sceau sobre.";

export function DescentMap({ onOpen }: { onOpen: (index: number, origin: HTMLElement) => void }) {
  const [painted, setPainted] = useState<boolean>(() => readBool(ICON_STORE, false));

  function chooseStyle(next: boolean) {
    if (next === painted) return;
    setPainted(next);
    writeBool(ICON_STORE, next);
    audio.click();
  }

  return (
    <div className="dmap" role="group" aria-labelledby="dmap-title">
      <div className="dmap__head">
        <h3 id="dmap-title" className="subhead">
          <span>CARTE DE LA DESCENTE</span>
          <span className="subhead__note">9 COUCHES SOUS LE SEUIL</span>
        </h3>
        <p className="dmap__intro">
          {INTRO_START}
          {painted ? INTRO_PAINTED : INTRO_FIGURES}
          {INTRO_END}
        </p>
        <div className="dmap__style" role="group" aria-label="Style des icônes de la carte">
          <span className="dmap__style-label" aria-hidden="true">
            AFFICHAGE
          </span>
          <span className="dmap__style-opts">
            <button
              type="button"
              className={!painted ? 'is-on' : ''}
              aria-pressed={!painted}
              onClick={() => chooseStyle(false)}
            >
              MÉDAILLONS
            </button>
            <button
              type="button"
              className={painted ? 'is-on' : ''}
              aria-pressed={painted}
              onClick={() => chooseStyle(true)}
            >
              ICÔNES PEINTES
            </button>
          </span>
          <span className="dmap__style-hint">
            {painted ? 'Vues peintes originales, une par couche.' : 'Extraits de nos illustrations originales.'}
          </span>
        </div>
      </div>
      <div className="dmap__frame">
        <span className="dmap__edge dmap__edge--top" aria-hidden="true">
          SURFACE
        </span>
        <span className="dmap__edge dmap__edge--bottom" aria-hidden="true">
          FOND
        </span>
        <ol className="dmap__stack">
          {layers.map((item, index) => {
            const threshold = item.number === '0';
            const soon = item.status === 'À VENIR';
            const usePainted = painted && Boolean(item.iconPainted);
            const iconSrc = usePainted ? item.iconPainted : item.icon;
            const iconTitle = usePainted
              ? `Illustration peinte originale : ${item.name} — ${item.subtitle}`
              : item.iconCredit
                ? `Illustration originale : ${item.iconCredit}`
                : undefined;
            return (
              <li key={item.id} className="dmap__row" style={{ '--w': `${WIDTHS[index] ?? 60}%` } as CSSProperties}>
                <button
                  type="button"
                  className={`dmap__band${threshold ? ' is-threshold' : ''}${soon ? ' is-soon' : ''}`}
                  style={{ '--layer-color': item.color } as CSSProperties}
                  onClick={(event) => onOpen(index, event.currentTarget)}
                  aria-haspopup="dialog"
                  aria-label={`${threshold ? 'Seuil' : `Couche ${item.number}`} — ${item.name}, ${item.subtitle}, ${item.depth}${
                    soon ? ', non sortie' : ''
                  } : ouvrir la fiche`}
                >
                  <span className={`dmap__num${threshold ? ' is-word' : ''}`}>{threshold ? 'SEUIL' : item.number}</span>
                  {iconSrc ? (
                    <span className={`dmap__icon${usePainted ? ' dmap__icon--painted' : ''}`} title={iconTitle}>
                      <img key={iconSrc} src={iconSrc} alt="" width={44} height={44} loading="lazy" decoding="async" />
                    </span>
                  ) : (
                    <span className="dmap__icon dmap__icon--soon" aria-hidden="true">
                      ?
                    </span>
                  )}
                  <span className="dmap__name">
                    {item.name}
                    <em>
                      {item.subtitle}
                      {soon ? ' · NON SORTIE' : ''}
                    </em>
                  </span>
                  <span className="dmap__depth">{item.depth}</span>
                  <span className="dmap__go" aria-hidden="true">
                    ↗
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
