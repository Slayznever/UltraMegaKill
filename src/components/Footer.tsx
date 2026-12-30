import { SITE_JOURNAL } from '../data/siteJournal';
import { printGuide } from '../lib/print';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__quote">
        <p>MANKIND IS DEAD. BLOOD IS FUEL. HELL IS FULL.</p>
        <span>ULTRAKILL — ÉCRAN-TITRE</span>
      </div>
      <div className="footer__grid">
        <div>
          <p className="footer__brand">ULTRAKILL<span>THE DIVINE MACHINE</span></p>
          <p className="footer__text">
            Guide de fan non officiel, non affilié à New Blood Interactive ni à Arsi « Hakita » Patala. ULTRAKILL et ses éléments appartiennent à leurs créateurs. Aucun asset officiel du jeu n'est utilisé.
          </p>
        </div>
        <div>
          <h4>SECTIONS</h4>
          <a href="#debuter">Par où commencer</a>
          <a href="#jeu">Comment le jeu se joue</a>
          <a href="#simulateur">Le simulateur</a>
          <a href="#arsenal">Arsenal</a>
          <a href="#personnages">Personnages</a>
          <a href="#enfer">Couches de l'Enfer</a>
          <a href="#chronologie">Chronologie</a>
          <a href="#dossiers">Dossiers de l'Enfer</a>
          <a href="#bestiaire">Bestiaire</a>
          <a href="#lexique">Lexique</a>
          <a href="#style">Système de style</a>
          <a href="#secrets">Secrets</a>
          <a href="#proces">Procès du lore</a>
        </div>
        <div>
          <h4>SYSTÈME</h4>
          <span>NODE : HELL-NET / 09</span>
          <span>FIRMWARE : V1.2112.08.06</span>
          <span>PROFONDEUR : SYMBOLIQUE</span>
          <span>INTÉGRITÉ : 62 %</span>
        </div>
        <div>
          <h4>ACCÈS</h4>
          <a href="#/play">Section jeu ↗</a>
          <a href="#top">Retour en haut ↑</a>
          <button type="button" className="footer-print" onClick={printGuide}>
            Imprimer le guide →
          </button>
          <span>LECTURE : 11 MIN</span>
        </div>
      </div>
      <div className="footer__journal" aria-label="Journal du site">
        <h4>JOURNAL DU SITE</h4>
        <ul>
          {SITE_JOURNAL.map((entry) => (
            <li key={entry.wave} data-journal-wave={entry.wave} data-journal-hash={entry.hash}>
              <span className="footer__journal-wave">{entry.wave}</span> · hash <code>{entry.hash}</code> — {entry.text}{' '}
              {entry.links.map((link, index) => (
                <span key={link.href}>
                  {index > 0 ? ' · ' : ' '}
                  <a href={link.href}>{link.label}</a>
                </span>
              ))}
            </li>
          ))}
        </ul>
      </div>
      <div className="footer__bottom">
        <span>© 2112 — ARCHIVE DU DERNIER TÉMOIN</span>
        <span>GUIDE DE FAN · FAITS, LECTURES ET THÉORIES SÉPARÉS</span>
      </div>
    </footer>
  );
}
