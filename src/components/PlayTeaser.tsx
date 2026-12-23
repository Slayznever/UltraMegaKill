import { useEffect } from 'react';
import { ENEMY_ROSTER_STATS } from '../../game-src/src/game/enemyRoster';
import {
  CHAPTERS,
  LEVEL_COUNT,
  LEVELS_PER_CHAPTER,
  LEVEL_META,
  MACHINE_CHAPTER,
  COPPER_CHAPTER,
  levelHasSecret,
} from '../../game-src/src/game/levels';

const SECRET_TOTAL = LEVEL_META.filter((meta) => levelHasSecret(meta.index)).length;
const MACHINE_SKULLS = LEVEL_META.slice(MACHINE_CHAPTER * LEVELS_PER_CHAPTER, COPPER_CHAPTER * LEVELS_PER_CHAPTER).filter((meta) =>
  levelHasSecret(meta.index),
).length;
const COPPER_SKULLS = LEVEL_META.slice(COPPER_CHAPTER * LEVELS_PER_CHAPTER).filter((meta) =>
  levelHasSecret(meta.index),
).length;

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
          Un FPS complet : la mine, {ENEMY_ROSTER_STATS.total} types d'ennemis dont des élites, {LEVEL_COUNT} boss à deux phases avec un dernier
          souffle enragé et un motif spécial par archétype, {LEVEL_COUNT} niveaux répartis en {CHAPTERS.length} chapitres aux salles
          variées et {SECRET_TOTAL} crânes d’or cachés, avec le style et le rang final à chaque porte. Les quarante
          premiers niveaux terminés débloquent le Nouveau Jeu + (ennemis renforcés, anneaux de projectiles en double
          couronne, score ×1,25, titres à conquérir et records NG+ séparés), le Boss Rush (paliers de difficulté, score
          enregistré, médailles par palier, classement local : top 5 global et top 3 par palier) et le chapitre 5
          post-game, Le Panthéon : dix niveaux et dix boss dans une cathédrale d'ivoire et d'or, jusqu'à Gabriel, l'Ange
          au sommet, avec ses secrets et son écran de fin. Le chapitre 6, La Machine-Monde, s'ouvre après les dix
          niveaux du Panthéon : dix niveaux et dix boss, jusqu'au Cœur de la Machine-Monde, avec {MACHINE_SKULLS} crânes
          d'or dont l'engrenage doré et l'ambiance Cœur de cuivre. Le chapitre 7 final, La Porte de Cuivre, s'ouvre après
          les dix niveaux de la Machine-Monde : dix niveaux de cuivre et de passages, dix boss de 420 à 700 PV — dont le
          métamorphe, qui change de phase à chaque palier de PV, et l'invocateur, qui ouvre des portes à renforts —,
          {COPPER_SKULLS} crânes d'or dont la herse de cuivre et l'ambiance Seuil de cuivre. Le Défi du jour est ouvert à tous : cinq boss imposés et un
          modificateur qui changent chaque jour, avec meilleur score du jour, série de jours consécutifs et ses propres
          médailles à gagner, suivies séparément de celles du Rush avec un total commun. Le musée réunit boss rencontrés
          et vaincus, crânes, médailles, records et temps jusqu'à l'écran de complétion — chaque boss rencontré y affiche
          son type d'attaque réel (tir, mêlée, zone, invocation, contrôle ou mixte) —, et la salle d'entraînement propose des
          cibles mobiles en arme libre sans score. Le canon à arcs ARC (touche 0), le LANCE-CUIVRE (touche 6, trois
          modes : FER CHAUD, COULÉE et MARÉE DE FONTE, à ramasser dans la salle cachée du 7-01) et le Croisé à bouclier
          frontal complètent l'arsenal et le bestiaire. L'arme et le bras (touche B) se changent à tout moment, Boss
          Rush et Défi du jour compris. Le sang est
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
