import { useEffect } from 'react';

export function PlayTeaser() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <main className="play-teaser">
      <div className="play-teaser__panel">
        <span className="kicker">MODULE JEU — PRÉLUDE</span>
        <h1>
          LE SIMULATEUR
          <br />
          <span>EST EN LIGNE.</span>
        </h1>
        <p>
          Un FPS complet : la mine, neuf types d'ennemis dont des élites, quarante boss à deux phases avec un dernier
          souffle enragé et un motif spécial par archétype, quarante niveaux répartis en quatre chapitres aux salles
          variées et trente-sept crânes d’or cachés, avec le style et le rang final à chaque porte. Les quarante
          niveaux terminés débloquent le Nouveau Jeu + (ennemis renforcés, anneaux de projectiles en double couronne,
          score ×1,25, titre à conquérir et records NG+ séparés) et le Boss Rush : un enchaînement sans fin de boss avec
          paliers de difficulté, score enregistré, médailles par palier et classement local. Le Défi du jour est ouvert à
          tous : cinq boss imposés et un modificateur qui changent chaque jour, avec meilleur score du jour et série de
          jours consécutifs. L'arme et le bras se changent à tout moment, Boss Rush compris. Le sang est le carburant. Le
          module s'ouvre dans un nouvel écran du site.
        </p>
        <div className="play-teaser__status" role="status">
          <span aria-hidden="true" />
          SIMULATEUR : PRÊT
        </div>
        <div className="play-teaser__actions">
          <a className="btn btn--red" href="./game/">
            LANCER LE SIMULATEUR <span aria-hidden="true">→</span>
          </a>
          <a className="btn btn--ghost" href="#/">
            RETOUR À L'ARCHIVE
          </a>
        </div>
        <p className="play-teaser__more">
          <a href="#simulateur">
            CE QUE LE SIMULATEUR AJOUTE, CE QUI RESTE DU CANON <span aria-hidden="true">→</span>
          </a>
        </p>
        <p className="play-teaser__note">
          Clavier et souris requis. Le jeu charge son moteur 3D uniquement au clic sur JOUER.
        </p>
      </div>
    </main>
  );
}
