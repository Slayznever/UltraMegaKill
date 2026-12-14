import { useEffect } from 'react';

export function PlayTeaser() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <main className="play-teaser">
      <div className="play-teaser__panel">
        <span className="kicker">MODULE SÉPARÉ</span>
        <h1>
          LA SECTION JEU
          <br />
          <span>N'EST PAS CHARGÉE ICI.</span>
        </h1>
        <p>
          Cette archive est consacrée au lore, aux armes, aux couches et au bestiaire. Le simulateur de combat est un autre module du site : il n'est pas inclus dans cette page, et aucun moteur 3D n'est chargé.
        </p>
        <div className="play-teaser__status" role="status">
          <span aria-hidden="true" />
          SIMULATEUR : HORS LIGNE
        </div>
        <div className="play-teaser__actions">
          <a className="btn btn--red" href="#/">
            RETOUR À L'ARCHIVE <span aria-hidden="true">←</span>
          </a>
          <a className="btn btn--ghost" href="#jeu">
            LIRE LES COMMANDES
          </a>
        </div>
        <p className="play-teaser__note">
          Le guide décrit le mouvement, les armes et le style. Il ne remplace pas le jeu et n'utilise aucun asset officiel.
        </p>
      </div>
    </main>
  );
}
