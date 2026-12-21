import type { CSSProperties } from 'react';
import { layers } from '../data/layers';

/** Width of each stratum, from the surface to the bottom of the pit (symbolic funnel). */
const WIDTHS = [100, 95, 90, 85, 80, 75, 70, 65, 60, 55];

export function DescentMap({ onOpen }: { onOpen: (index: number, origin: HTMLElement) => void }) {
  return (
    <div className="dmap" role="group" aria-labelledby="dmap-title">
      <div className="dmap__head">
        <h3 id="dmap-title" className="subhead">
          <span>CARTE DE LA DESCENTE</span>
          <span className="subhead__note">9 COUCHES SOUS LE SEUIL</span>
        </h3>
        <p className="dmap__intro">
          Du seuil au fond du puits : chaque strate ouvre sa fiche. Les médaillons sont des extraits de nos illustrations
          originales — des figures du guide, pas forcément le boss de la couche ; Treachery, sans image, garde un sceau
          sobre. Chaque fiche renvoie ensuite aux personnages, boss, dossiers et sections liés. Les largeurs et les
          profondeurs sont symboliques.
        </p>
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
                  {item.icon ? (
                    <span
                      className="dmap__icon"
                      title={item.iconCredit ? `Illustration originale : ${item.iconCredit}` : undefined}
                    >
                      <img src={item.icon} alt="" width={44} height={44} loading="lazy" decoding="async" />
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
