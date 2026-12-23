import { changelog, changelogOlder } from '../data/changelog';
import { audio } from '../lib/audio';
import { printGuide } from '../lib/print';
import { SectionHead } from './ui';

const dayFormat = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

/** ISO date (YYYY-MM-DD) to a readable French date, noon UTC so no timezone shifts the day. */
function formatDay(iso: string): string {
  return dayFormat.format(new Date(`${iso}T12:00:00Z`));
}

export function Journal() {
  const older = changelogOlder;
  return (
    <section id="journal" className="guide-section journal-section" aria-labelledby="journal-title">
      <SectionHead
        id="journal"
        kicker="13 // JOURNAL DES MISES À JOUR"
        title={
          <>
            CE QUI A CHANGÉ,
            <br />
            <span className="is-blood">DATE PAR DATE.</span>
          </>
        }
        intro="Le journal du guide, généré depuis l'historique git du dépôt : chaque vague reprend ses vrais commits, avec leur date et leur message. Aucun ajout, aucune date inventée. Les commits techniques sans contenu sont omis."
      />

      <div className="journal-print">
        <div>
          <span className="kicker">VERSION IMPRIMABLE</span>
          <h3>EMPORTER LE LORE SUR PAPIER.</h3>
          <p>
            Une feuille de style d'impression dédiée retire les décors et la navigation, garde les textes, les
            portraits et les adresses des liens, et coupe proprement entre les sections, les fiches et les dossiers.
            Choisis « Enregistrer au format PDF » dans la fenêtre d'impression pour une copie hors ligne.
          </p>
        </div>
        <button
          type="button"
          className="btn btn--red"
          onClick={() => {
            audio.click();
            printGuide();
          }}
        >
          IMPRIMER LE GUIDE <span aria-hidden="true">→</span>
        </button>
      </div>

      <ol className="journal">
        {changelog.map((entry, index) => (
          <li className="journal__entry" key={`${entry.tag}-${entry.date}`}>
            <div className="journal__rail" aria-hidden="true">
              <span>{String(changelog.length - index).padStart(2, '0')}</span>
              <i />
            </div>
            <article className="journal__card">
              <div className="journal__head">
                <span className="journal__tag">{entry.tag}</span>
                <time dateTime={entry.date}>{formatDay(entry.date)}</time>
              </div>
              <h3>{entry.title}</h3>
              <p className="journal__summary">{entry.summary}</p>
              <ul className="journal__commits" aria-label={`Commits de la vague ${entry.tag}`}>
                {entry.commits.map((commit) => (
                  <li key={commit.hash}>
                    <code
                      title={
                        commit.hash === 'PUBLICATION'
                          ? 'Commit de publication pas encore créé au moment de la génération : son hash réel apparaît au prochain journal.'
                          : undefined
                      }
                    >
                      {commit.hash}
                    </code>
                    <span>
                      <span className="sr-only">{formatDay(commit.date)} : </span>
                      {commit.subject}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>

      {older.count > 0 ? (
        <p className="journal__older">
          … et {older.count} commits antérieurs, du {formatDay(older.from)} au {formatDay(older.to)}, non détaillés
          ici : mise en place du guide et du module de jeu.
        </p>
      ) : null}
    </section>
  );
}
