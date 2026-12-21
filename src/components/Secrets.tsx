import { hudJokes, secrets } from '../data/secrets';
import { useUI } from '../lib/ui';
import { audio } from '../lib/audio';
import { FlipCard, SectionHead } from './ui';

export function Secrets() {
  const { spoilers, setSpoilers } = useUI();

  return (
    <section id="secrets" className="guide-section" aria-labelledby="secrets-title">
      <SectionHead
        id="secrets"
        kicker="10 // SECRETS ET ANECDOTES"
        title={
          <>
            L'ENFER GARDE
            <br />
            <span className="is-blood">DES TRACES.</span>
          </>
        }
        intro="Terminaux, âmes, niveaux cachés, références. Certaines cartes révèlent des événements majeurs de l'histoire. Elles sont floutées par défaut."
      />

      <div className="secrets-bar">
        <p>
          Spoilers : <b>{spoilers ? 'affichés' : 'masqués'}</b>. Le réglage est global et s'applique aux fiches, à la chronologie, aux dossiers et aux cartes.
        </p>
        <button
          type="button"
          className={`btn btn--sm ${spoilers ? 'btn--ghost' : 'btn--red'}`}
          aria-pressed={spoilers}
          onClick={() => {
            setSpoilers(!spoilers);
            audio.click();
          }}
        >
          {spoilers ? 'MASQUER LES SPOILERS' : 'RÉVÉLER LES SPOILERS'}
        </button>
      </div>

      <div className="secret-grid">
        {secrets.map((card, index) => (
          <FlipCard key={card.id} index={index + 1} front={card.front} back={card.back} tag={card.tag} spoiler={card.spoiler} />
        ))}
      </div>

      <div className="hud-jokes">
        <span className="hud-jokes__label">BRUIT DE FOND // LE JEU SE MOQUE</span>
        <ul>
          {hudJokes.map((joke) => (
            <li key={joke}>{joke}</li>
          ))}
        </ul>
      </div>

      <div className="archive-callout">
        <div>
          <span className="kicker">FIN DE LA SECTION LORE</span>
          <h3>LE GUIDE S'ARRÊTE ICI. LA DESCENTE, NON.</h3>
          <p>
            Les couches basses ne sont pas encore écrites. Treachery n'est pas sortie. Tout ce que tu viens de lire distingue le fait, la lecture et la théorie. Garde cette habitude.
          </p>
        </div>
        <a className="btn btn--ghost" href="#top">
          REMONTER À LA SURFACE <span aria-hidden="true">↑</span>
        </a>
      </div>
    </section>
  );
}
