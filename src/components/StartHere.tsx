import { evidenceLegend, startPaths, warMachines } from '../data/start';
import { audio } from '../lib/audio';
import { SectionHead, Tag } from './ui';

export function StartHere({ onStartTour }: { onStartTour: () => void }) {
  return (
    <section id="debuter" className="guide-section start-here" aria-labelledby="debuter-title">
      <SectionHead
        id="debuter"
        kicker="00 // PAR OÙ COMMENCER"
        title={
          <>
            TROIS PARCOURS.
            <br />
            <span className="is-blood">UNE SEULE DESCENTE.</span>
          </>
        }
        intro="Nouveau venu ou relecture : choisis ton itinéraire. Le guide sépare les faits, les interprétations et les théories, et garde deux dossiers verrouillés tant que tu n'as pas demandé les spoilers."
      />

      <div className="tour-invite">
        <div className="tour-invite__text">
          <span className="kicker">VISITE GUIDÉE · 7 ÉTAPES</span>
          <p>
            Un parcours en sept étapes, du choix de l&apos;itinéraire au lexique : avance, reviens en arrière ou quitte quand tu
            veux.
          </p>
        </div>
        <button
          type="button"
          className="btn btn--red"
          onClick={() => {
            audio.click();
            onStartTour();
          }}
        >
          COMMENCER LA VISITE <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className="start-paths">
        {startPaths.map((path) => (
          <article key={path.id} className="start-path">
            <div className="start-path__top">
              <span className="start-path__num">{path.num}</span>
              <span className="start-path__kicker">{path.kicker}</span>
              <span className="start-path__time">{path.time}</span>
            </div>
            <h3>{path.title}</h3>
            <p>{path.text}</p>
            <ol className="start-path__steps">
              {path.steps.map((step, index) => (
                <li key={step.to}>
                  <a href={step.to} onClick={() => audio.click()}>
                    <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    {step.label}
                    <i aria-hidden="true">→</i>
                  </a>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>

      <div className="start-legend">
        <h3 className="subhead">
          <span>LIRE LES ÉTIQUETTES</span>
          <span className="subhead__note">LE NIVEAU DE PREUVE CHANGE TOUT</span>
        </h3>
        <ul className="start-legend__list">
          {evidenceLegend.map((item) => (
            <li key={item.tag}>
              <Tag value={item.tag} />
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="start-compare">
        <h3 className="subhead">
          <span>REPÈRES // LES MACHINES DE LA DESCENTE</span>
          <span className="subhead__note">QUI FAIT QUOI, ET POURQUOI</span>
        </h3>
        <p className="start-compare__intro">
          Dix machines, de la Final War aux gardiens du complexe minier : qui fait quoi, et pourquoi. De quoi ne plus confondre un Gutterman avec un Earthmover.
        </p>
        <p className="start-compare__hint">FAIRE DÉFILER LE TABLEAU →</p>
        <div className="start-compare__scroll" tabIndex={0} role="region" aria-label="Comparaison des machines de la descente">
          <table>
            <thead>
              <tr>
                <th scope="col">Machine</th>
                <th scope="col">Origine</th>
                <th scope="col">Point clé</th>
                <th scope="col">Statut</th>
              </tr>
            </thead>
            <tbody>
              {warMachines.map((row) => (
                <tr key={row.name}>
                  <th scope="row">{row.name}</th>
                  <td>{row.origin}</td>
                  <td>{row.key}</td>
                  <td>{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
