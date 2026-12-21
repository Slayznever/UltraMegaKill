import { useEffect, useRef, useState } from 'react';
import { bosses, bossById } from '../data/bosses';
import { audio } from '../lib/audio';
import { useBodyLock } from '../lib/ui';

function Diamonds({ value }: { value: number }) {
  return (
    <span className="boss-diamonds" aria-label={`Menace ${value} sur 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <i key={n} className={n <= value ? 'is-on' : ''} aria-hidden="true" />
      ))}
    </span>
  );
}

export function BossGallery({ onOpen }: { onOpen: (id: string) => void }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const selected = selectedId ? bossById(selectedId) : null;

  useBodyLock(Boolean(selectedId));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedId && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    } else if (!selectedId && dialog.open) {
      dialog.close();
    }
  }, [selectedId]);

  const open = (id: string, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setSelectedId(id);
    audio.click();
  };

  return (
    <div className="boss-gallery">
      <div className="boss-gallery__head">
        <h3 className="subhead">
          <span>GALERIE DES BOSS</span>
          <span className="subhead__note">ART DU JEU RELIÉ + ILLUSTRATIONS ORIGINALES · CLIQUER POUR AGRANDIR</span>
        </h3>
        <p>
          Neuf gardiens de la descente. V2, Gabriel, Minos Prime, Sisyphus Prime et l&apos;Earthmover viennent du
          jeu web relié à ce guide ; Leviathan, Swordsmachine, Cerberus et Ferryman sont des illustrations
          originales. Ouvre une fiche pour l&apos;agrandir ; quatre boss ont aussi un dossier complet. Les boss de
          la couche VIII (Geryon, Mirror Reaper) n&apos;ont pas encore de visuel.
        </p>
      </div>

      <div className="boss-grid">
        {bosses.map((boss, index) => (
          <button
            key={boss.id}
            type="button"
            className={`boss-card boss-card--${boss.id}${boss.id === 'earthmover' ? ' boss-card--wide' : ''}`}
            onClick={(event) => open(boss.id, event.currentTarget)}
            aria-haspopup="dialog"
            aria-label={`Voir la fiche de ${boss.name}`}
          >
            <img src={boss.image} alt={`${boss.name} — ${boss.epithet}`} loading="lazy" decoding="async" />
            <span className="boss-card__shade" aria-hidden="true" />
            <span className="boss-card__top">
              <span>{boss.layer.split('/')[0].trim()}</span>
              <Diamonds value={boss.danger} />
            </span>
            <span className="boss-card__body">
              <span className="boss-card__num" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="boss-card__name">{boss.name}</span>
              <span className="boss-card__epithet">{boss.epithet}</span>
              <span className="boss-card__open">VOIR LA FICHE ↗</span>
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className={`boss-modal${selected?.id === 'earthmover' ? ' boss-modal--wide' : ''}`}
        aria-labelledby="boss-modal-title"
        onClose={() => setSelectedId(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        {selected ? (
          <div className="boss-modal__inner">
            <button
              ref={closeRef}
              type="button"
              className="boss-modal__close"
              onClick={() => dialogRef.current?.close()}
              aria-label="Fermer la fiche du boss"
            >
              ✕
            </button>
            <div className="boss-modal__media">
              <img src={selected.image} alt={`${selected.name} — ${selected.epithet}`} />
              <span className="boss-modal__layer">{selected.layer}</span>
            </div>
            <div className="boss-modal__content">
              <span className="kicker">FICHE BOSS // {selected.level}</span>
              <h3 id="boss-modal-title">{selected.name}</h3>
              <p className="boss-modal__epithet">{selected.epithet}</p>
              <p className="boss-modal__summary">{selected.summary}</p>
              <dl className="boss-modal__meta">
                <div>
                  <dt>MENACE</dt>
                  <dd>
                    <Diamonds value={selected.danger} /> <b>{selected.danger} / 5</b>
                  </dd>
                </div>
                <div>
                  <dt>ATTAQUES</dt>
                  <dd>{selected.threat}</dd>
                </div>
                <div>
                  <dt>LIEU</dt>
                  <dd>{selected.level}</dd>
                </div>
              </dl>
              <ul className="boss-modal__facts">
                {selected.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              {selected.quote ? (
                <blockquote className="boss-modal__quote">
                  <p>« {selected.quote} »</p>
                  <cite>{selected.quoteSource}</cite>
                </blockquote>
              ) : null}
              <div className="boss-modal__actions">
                {selected.characterId ? (
                  <button
                    type="button"
                    className="btn btn--red btn--sm"
                    onClick={() => {
                      const id = selected.characterId;
                      dialogRef.current?.close();
                      triggerRef.current?.focus();
                      if (id) onOpen(id);
                    }}
                  >
                    OUVRIR LE DOSSIER COMPLET <span aria-hidden="true">↗</span>
                  </button>
                ) : (
                  <span className="boss-modal__note">
                    Pas de fiche personnage : ce boss reste dans la galerie et dans sa couche.
                  </span>
                )}
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => dialogRef.current?.close()}
                >
                  FERMER
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
