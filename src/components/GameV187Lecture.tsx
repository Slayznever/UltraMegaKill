import { V187_CHECKS, V187_COUNTERS_READING, V187_VERDICT } from '../data/gameV187Lecture';

/**
 * Lecture de la v1.87 : pour LE FARAUD, LA BIELLE, LE COULIS, LE PIGNON, LA CLEF et le seuil de gardien,
 * ce que fait la nouveauté, comment la contrer, où on la rencontre ; compteurs relus dans game-src, source, écarts
 * et liens croisés avec #v187 / #lecture-v186 / #design-v187.
 */
export function GameV187Lecture() {
  return (
    <section id="lecture-v187" className="v151-lecture v157-lecture v187-lecture" aria-labelledby="lecture-v187-title">
      <h3 className="v151-lecture__title" id="lecture-v187-title">
        LECTURE v1.87 — LE FARAUD (CERCLE OR 0xffd23a DE 3,0 m VERROUILLÉ, 1,0 s, 13 DÉGÂTS SEULEMENT SI TU ES INTACT — TOUS TES PV),
        LA BIELLE (CERCLE BLEU ACIER 0x6ab8ff DE 3,0 m QUI SE FEND EN DEUX DISQUES DE 1,4 m FILANT DE PART ET D’AUTRE LE LONG DE L’AXE, 1,0 s, 10,0 m/s SUR 6,0 m EN 0,6 s, 14 DÉGÂTS AU PREMIER CONTACT),
        LE COULIS (TRAIT LATÉRAL DE ONZE DISQUES 0xf0f0ff DE 1,0 m EN TRAVERS DE LA SALLE, 1,0 s, 13 DÉGÂTS DANS LA BANDE),
        LE PIGNON (36e GARDIEN, 7-07 LE LABYRINTHE D’ÉTAIN, 318 PV, LA ROUE DENTÉE : SIX DISQUES DE CUIVRE 0xffc070 DE 1,3 m SUR UN ANNEAU DE 3,6 m AUTOUR DU POINT VERROUILLÉ, 14 DÉGÂTS, CENTRE ET EXTÉRIEUR SÛRS, SOIN +40 PV, CODE COOP 36),
        LA CLEF (53e DISPOSITION, 7-07 ET 7-10 ; LE CARREFOUR RESTE À 6-05, LE CROISILLON RESTE À 5-09) ET LE SEUIL DE GARDIEN — COMPTEURS 130 ESPÈCES, 53 DISPOSITIONS, 70 NIVEAUX, 36 GARDIENS, 106 BOSS,
        57 CRÂNES, MUSÉE 36/36, VERSION 1.87.0
      </h3>
      <p className="v151-lecture__lead">{V187_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QU’ELLE FAIT · COMMENT LA CONTRE · OÙ ON LA RENCONTRE — FICHES DU FARAUD, DE LA BIELLE, DU COULIS, DU PIGNON, DE LA CLEF ET DU SEUIL DE GARDIEN</h4>
      <div className="v151-species">
        {V187_CHECKS.map((check) => (
          <article className="v151-species__card v187-check" key={check.id} data-v187-check={check.id}>
            <header className="v151-species__head">
              <h5>
                {check.num} — {check.name}
              </h5>
              <span className="v151-species__hp">{check.badge}</span>
            </header>
            <p className="v151-species__chapter">{check.where}</p>
            <p className="v151-species__role">{check.role}</p>
            <p className="v151-species__speed">{check.stats}</p>
            <dl className="v151-species__dl">
              <div>
                <dt>CE QU’ELLE FAIT</dt>
                <dd>{check.does}</dd>
              </div>
              <div>
                <dt>COMMENT LA CONTRE</dt>
                <dd>{check.counter}</dd>
              </div>
              <div>
                <dt>OÙ ON LA RENCONTRE</dt>
                <dd>{check.note}</dd>
              </div>
            </dl>
            <p className="v151-species__source">{check.source}</p>
          </article>
        ))}
      </div>

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.87 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v187-counters="130">
        {V187_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">SOURCE, ÉCARTS ET VERDICT</h4>
      <article className="v151-perf" data-v187-verdict="source">
        <p className="v151-perf__text">{V187_VERDICT.source}</p>
        <p className="v151-perf__frank">{V187_VERDICT.gaps}</p>
      </article>
      <article className="v151-perf" data-v187-verdict="verdict">
        <p className="v151-perf__alert">{V187_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v187">
          SECTION v1.87 : LE FARAUD, LA BIELLE, LE COULIS, LE PIGNON, LA CLEF <span aria-hidden="true">→</span>
        </a>
        <a href="#lecture-v186">
          LECTURE v1.86 : LA POIGNE, LE PALET, LA NOURRICE, LE LOQUET, LE TRÉPIED <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v187">
          BLOC DESIGN v1.87 : LE SEUIL DE GARDIEN <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
