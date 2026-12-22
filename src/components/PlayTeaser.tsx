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
          Un FPS complet : la mine, quinze types d'ennemis dont des élites, cinquante boss à deux phases avec un dernier
          souffle enragé et un motif spécial par archétype, cinquante niveaux répartis en cinq chapitres aux salles
          variées et quarante-sept crânes d’or cachés, avec le style et le rang final à chaque porte. Les quarante
          premiers niveaux terminés débloquent le Nouveau Jeu + (ennemis renforcés, anneaux de projectiles en double
          couronne, score ×1,25, titres à conquérir et records NG+ séparés), le Boss Rush (paliers de difficulté, score
          enregistré, médailles par palier, classement local : top 5 global et top 3 par palier) et le chapitre 5
          post-game, Le Panthéon : dix niveaux et dix boss dans une cathédrale d'ivoire et d'or, jusqu'à Gabriel, l'Ange
          au sommet, avec ses secrets et son écran de fin. Le Défi du jour est ouvert à tous : cinq boss imposés et un
          modificateur qui changent chaque jour, avec meilleur score du jour, série de jours consécutifs et ses propres
          médailles à gagner, suivies séparément de celles du Rush avec un total commun. Le musée réunit boss rencontrés
          et vaincus, crânes, médailles, records et temps jusqu'à l'écran de complétion, et la salle d'entraînement
          propose des cibles mobiles en arme libre sans score. Le canon à arcs ARC (touche 0) et le Croisé à bouclier
          frontal complètent l'arsenal et le bestiaire. L'arme et le bras se changent à tout moment, Boss Rush et Défi du
          jour compris. Le sang est
          le carburant. Le module s'ouvre dans un nouvel écran du site.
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
