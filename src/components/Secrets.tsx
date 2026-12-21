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
        kicker="11 // SECRETS ET ANECDOTES"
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
          Spoilers : <b>{spoilers ? 'affichés' : 'masqués'}</b>. Le réglage est global et s'applique aux fiches, à la chronologie, aux dossiers, aux cartes et au procès.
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
          <span className="kicker">FIN DE LA SECTION LORE · ÉPREUVE FINALE</span>
          <h3>LE LORE S'ARRÊTE ICI. LE PROCÈS COMMENCE.</h3>
          <p>
            Dernière étape : dix questions tirées de la chronologie, des dossiers, du lexique et des fiches. Chaque réponse est corrigée et renvoie à sa source. Les couches basses ne sont pas encore écrites : garde l'habitude de distinguer le fait, la lecture et la théorie.
          </p>
        </div>
        <a className="btn btn--red" href="#proces">
          OUVRIR LE PROCÈS DU LORE <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
