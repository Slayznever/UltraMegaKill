import { V171_FEATURES, V171_SHOTS } from '../data/gameV171';
import { SectionHead } from './ui';
import { GameV171Lecture } from './GameV171Lecture';

/** VAGUE 76 — section de la v1.71.0 : corrections de synchronisation COOP (télégraphes tg de L’ÉQUERRE 10 → 18, flaques de LA GLU et des piles dans le snapshot, soin +40 PV du gardien de salle reversé à l’invité), session réelle à deux pages, deux captures, compteurs inchangés (93 espèces, 37 dispositions, 20 gardiens, 90 boss, musée 20/20), aucune mesure de trame nouvelle. */
export function GameV171Section() {
  return (
    <section id="v171" className="guide-section v144" aria-labelledby="v171-title">
      <SectionHead
        id="v171"
        kicker="LE JEU // VAGUE v1.71"
        title={
          <>
            LES TÉLÉGRAPHES DE L’ÉQUERRE, LES FLAQUES DE LA GLU ET LE SOIN DU GARDIEN
            <br />
            <span className="is-blood">PASSENT ENFIN AUSSI CHEZ L’INVITÉ — VÉRIFIÉ À DEUX PAGES.</span>
          </>
        }
        intro="La v1.71.0 est une vague de correction coop : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond d’une espèce, d’un boss, d’un gardien ou d’un danger existant ne bouge, et aucun contenu ne s’ajoute. Trois corrections dans game-src : le plafond d’envoi des télégraphes tg du snapshot passe de 10 à 18 cercles, parce que L’ÉQUERRE en dessine jusqu’à 18 (deux bandes perpendiculaires, k de −4 à 4, cercles 0x9cff5a de 1,1 m tous les 2,6 m) ; les flaques de LA GLU et des piles entrent dans le snapshot (champ pu, 7 nombres par flaque, 21 au plus) et l’invité les applique, si bien que zoneFieldSlow rend 0,5 dans une flaque de 1,9 m chez lui comme chez l’hôte ; à la mort d’un gardien de salle à récompense « soin », l’hôte reverse le soin +40 PV à l’invité (plafonné à ses PV max). Le reste est une vérification réelle à deux pages du build 1.71.0 : créer une partie, rejoindre avec le code tapé en minuscules avec des espaces, lancer 6-02 LES GRANDS ROUAGES, tuer L’ÉQUERRE, tomber au sol et se relever, sortir de la salle, revenir au salon, relancer 1-01, échouer à deux et rejouer. Le transport de cette session est la liaison locale de test ?test=1&local=1 (BroadcastChannel), pas PeerJS/WebRTC ; le rendu natif de la machine de test étant trop lent, les deux pages ont tourné avec un ticker de test à 62 pas/s et seules les captures ont rendu des trames réelles. Compteurs inchangés : 93 espèces, 37 dispositions, 70 niveaux, 20 gardiens de salle, 90 boss (70 + 20), 57 crânes, musée 20/20. Version 1.71.0, GAME_UPDATED 2026-12-28."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v171-species="93"
        data-v171-layouts="37"
        data-v171-bosses="90"
        data-v171-guardians="20"
        data-v171-museum="20"
        data-v171-version="1.71.0"
        data-v171-tg-cap="18"
        data-v171-puddles-max="21"
        data-v171-reward-heal="40"
        data-v171-perf-table="false"
      >
        {V171_FEATURES.map((feature) => (
          <article className="v137-card" key={feature.num}>
            <span className="v137-card__num" aria-hidden="true">
              {feature.num}
            </span>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </article>
        ))}
        <article className="v137-card v137-card--perf">
          <span className="v137-card__num" aria-hidden="true">
            07
          </span>
          <h3>PAS DE NOUVELLE MESURE DE TRAME</h3>
          <p className="v137-perf__value">AUCUN CHANGEMENT DE RENDU</p>
          <p className="v137-perf__label">SNAPSHOT COOP tg ET pu · UNE LIGNE DE SOIN · VERSION</p>
          <p className="v137-perf__ref">AUCUN TABLEAU #render-perf-v171-table CRÉÉ</p>
          <p className="v137-perf__ref">DERNIÈRE TRAME PUBLIÉE : v1.70.0, 6-02 HAUTE</p>
          <p className="v137-perf__ref">(#render-perf-v170-table : 10,3 / 13,2 ms PUIS 11,7 / 17,2 ms)</p>
        </article>
      </div>

      <div className="v137-shots">
        {V171_SHOTS.map((shot) => (
          <figure className="v137-shot" key={shot.id}>
            <div className="v137-shot__frame">
              <img
                src={`img/captures/${shot.id}-720.webp`}
                srcSet={`img/captures/${shot.id}-720.webp 720w, ${shot.src} 1440w`}
                sizes="(max-width: 640px) 92vw, (max-width: 1020px) 46vw, 30vw"
                alt={shot.alt}
                width={720}
                height={450}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption>
              <span className="v137-shot__title">{shot.title}</span>
              <span className="v137-shot__legend">{shot.legend}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <GameV171Lecture />
    </section>
  );
}
