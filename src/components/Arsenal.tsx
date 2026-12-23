import { useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { allVariants, weaponFamilies } from '../data/weapons';
import { audio } from '../lib/audio';
import { SectionHead } from './ui';
import { WeaponArt } from './WeaponArt';
import { GameArsenal } from './GameArsenal';

const statLabels: Record<string, string> = {
  damage: 'DÉGÂTS',
  rate: 'CADENCE',
  range: 'PORTÉE',
  control: 'CONTRÔLE',
  style: 'STYLE',
};

const num = (value: number) => value.toLocaleString('fr-FR', { maximumFractionDigits: 3 });

export function Arsenal() {
  const [familyId, setFamilyId] = useState(weaponFamilies[0].id);
  const [selected, setSelected] = useState<Record<string, string>>(() =>
    Object.fromEntries(weaponFamilies.map((f) => [f.id, f.variants[0].id]))
  );
  const [compare, setCompare] = useState(false);
  const [leftId, setLeftId] = useState('piercer');
  const [rightId, setRightId] = useState('core-eject');
  const tabsRef = useRef<HTMLDivElement | null>(null);

  const family = weaponFamilies.find((f) => f.id === familyId) ?? weaponFamilies[0];
  const variant = family.variants.find((v) => v.id === selected[family.id]) ?? family.variants[0];
  const left = allVariants.find((v) => v.id === leftId) ?? allVariants[0];
  const right = allVariants.find((v) => v.id === rightId) ?? allVariants[1];

  const grouped = useMemo(
    () =>
      weaponFamilies.map((f) => ({
        family: f,
        variants: f.variants.map((v) => allVariants.find((a) => a.id === v.id)!),
      })),
    []
  );

  const chooseFamily = (id: string) => {
    setFamilyId(id);
    audio.click();
  };

  const chooseVariant = (id: string) => {
    setSelected((prev) => ({ ...prev, [family.id]: id }));
    audio.click();
  };

  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const current = weaponFamilies.findIndex((f) => f.id === familyId);
    const next =
      event.key === 'ArrowRight'
        ? (current + 1) % weaponFamilies.length
        : (current - 1 + weaponFamilies.length) % weaponFamilies.length;
    setFamilyId(weaponFamilies[next].id);
    document.getElementById(`wf-tab-${weaponFamilies[next].id}`)?.focus();
    audio.click();
  };

  const statRow = (label: string, value: number, color?: string) => (
    <div className="stat" key={label}>
      <div className="stat__top">
        <span>{label}</span>
        <b>{value}</b>
      </div>
      <div className="stat__bar">
        <i style={{ width: `${value}%`, background: color }} />
      </div>
    </div>
  );

  const options = grouped.map((g) => (
    <optgroup key={g.family.id} label={g.family.name}>
      {g.variants.map((v) => (
        <option key={v.id} value={v.id}>
          {v.name} · {v.colorLabel}
        </option>
      ))}
    </optgroup>
  ));

  return (
    <section id="arsenal" className="guide-section" aria-labelledby="arsenal-title">
      <SectionHead
        id="arsenal"
        kicker="03 // L'ARSENAL"
        title={
          <>
            26 VARIANTES.
            <br />
            <span className="is-blood">UNE SEULE MAIN.</span>
          </>
        }
        intro="Six armes à feu numérotées (touches 1 à 6) — revolver, shotgun, nailgun, railcannon, lance-roquettes et le LANCE-CUIVRE du chapitre 7 (touche 6, trois modes) —, le canon à arcs ARC (touche 0), trois bras (touche B) et trois armes alternatives. Le jeu ne t'oblige jamais à choisir. Il t'oblige à comprendre. Plus bas, l'arsenal du jeu suit les 8 familles de game-src (les six armes à feu, l'ARC et les bras), leurs 26 modes réels, les mutateurs et les épreuves ; c'est lui qui fait foi pour les noms et les valeurs."
        tag="FAIT"
      />

      <div className="arsenal">
        <div className="arsenal__tabs" role="tablist" aria-label="Familles d'armes" ref={tabsRef}>
          {weaponFamilies.map((f) => (
            <button
              key={f.id}
              id={`wf-tab-${f.id}`}
              type="button"
              role="tab"
              aria-selected={f.id === family.id}
              aria-controls={`wf-panel-${f.id}`}
              tabIndex={f.id === family.id ? 0 : -1}
              onClick={() => chooseFamily(f.id)}
              onKeyDown={onTabKey}
              className={f.id === family.id ? 'is-active' : ''}
            >
              <WeaponArt type={f.variants[0].icon} variantId={f.variants[0].id} color={f.variants[0].color} />
              <span>{f.short}</span>
              <small>{f.kind}</small>
            </button>
          ))}
        </div>

        <div
          className="arsenal__panel"
          id={`wf-panel-${family.id}`}
          role="tabpanel"
          aria-labelledby={`wf-tab-${family.id}`}
          tabIndex={0}
        >
          <div className="arsenal__intro">
            <p>{family.intro}</p>
            <div className="variant-pills" role="group" aria-label={`Variantes ${family.name}`}>
              {family.variants.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  className={`variant-pill variant-pill--${v.color}${v.id === variant.id ? ' is-active' : ''}`}
                  aria-pressed={v.id === variant.id}
                  onClick={() => chooseVariant(v.id)}
                >
                  <i aria-hidden="true" />
                  {v.name}
                  <span>{v.colorLabel}</span>
                </button>
              ))}
            </div>
          </div>

          {family.sim ? (
            <div className="sim-strip">
              <div className="sim-strip__lead">
                <span className="sim-strip__badge">
                  <i aria-hidden="true" /> SIMULATEUR WEB
                </span>
                <p>
                  Jouable dans <b>LE SIMULATEUR</b>, le jeu 3D relié à ce guide.{' '}
                  <a className="sim-strip__link" href="#/play">SECTION JEU ↗</a>
                </p>
              </div>
              <dl className="sim-strip__stats">
                <div>
                  <dt>VARIANTE DE BASE</dt>
                  <dd>{family.sim.base}</dd>
                </div>
                <div>
                  <dt>DÉGÂTS</dt>
                  <dd>{family.sim.pellets > 1 ? `${num(family.sim.damage)} × ${family.sim.pellets}` : num(family.sim.damage)}</dd>
                </div>
                <div>
                  <dt>CADENCE</dt>
                  <dd>{num(family.sim.cooldown)} s</dd>
                </div>
                <div>
                  <dt>TIR ALTÉRATIF</dt>
                  <dd>{num(family.sim.altCooldown)} s</dd>
                </div>
                <div>
                  <dt>TIR</dt>
                  <dd>{family.sim.auto ? 'AUTOMATIQUE' : 'SEMI-AUTO'}</dd>
                </div>
              </dl>
              <p className="sim-strip__note">{family.sim.note}</p>
            </div>
          ) : null}

          {!compare ? (
            <div className="weapon-detail">
              <div className="weapon-detail__art">
                <div className="weapon-detail__art-head">
                  <span className="weapon-detail__family">{family.name}</span>
                  <span className="weapon-detail__color">{variant.colorLabel}</span>
                </div>
                <WeaponArt type={variant.icon} variantId={variant.id} color={variant.color} />
                <div className="weapon-detail__art-foot">
                  <span>PLAN D&apos;ARMEMENT · VUE LATÉRALE</span>
                  <span>{family.sim ? 'SIMULATEUR 3D' : 'ARCHIVE V1'}</span>
                </div>
              </div>
              <div className="weapon-detail__body">
                <div className="weapon-detail__head">
                  <h3>{variant.name}</h3>
                  <span className={`color-dot color-dot--${variant.color}`} aria-label={`Variante ${variant.colorLabel}`} />
                </div>
                <div className="weapon-specs">
                  <div>
                    <span>TIR PRINCIPAL</span>
                    <p>{variant.primary}</p>
                  </div>
                  <div>
                    <span>TIR ALTERNATIF</span>
                    <p>{variant.alt}</p>
                  </div>
                  <div>
                    <span>RÔLE</span>
                    <p>{variant.role}</p>
                  </div>
                  <div>
                    <span>FORCE</span>
                    <p>{variant.strength}</p>
                  </div>
                  <div>
                    <span>FAIBLESSE</span>
                    <p>{variant.weakness}</p>
                  </div>
                  <div>
                    <span>COMBO</span>
                    <p>{variant.combo}</p>
                  </div>
                </div>
                <div className="weapon-stats" aria-label="Statistiques indicatives">
                  {Object.entries(variant.stats).map(([key, value]) =>
                    statRow(statLabels[key] ?? key, value, `var(--w-${variant.color})`)
                  )}
                </div>
                <div className="crt-note">
                  <span className="crt-note__bar">TERMINAL // NOTE D'ARCHIVE</span>
                  <p>{variant.note}</p>
                  <span className="crt-note__blink" aria-hidden="true">▌</span>
                </div>
              </div>
            </div>
          ) : null}

          <div className={`compare${compare ? ' is-open' : ''}`}>
            <div className="compare__head">
              <div>
                <span className="kicker">MODE COMPARAISON</span>
                <p>Deux variantes côte à côte. Les chiffres sont des indications de conception, pas les valeurs brutes du jeu.</p>
              </div>
              <label className="compare__select">
                <span>VARIANTE A</span>
                <select value={leftId} onChange={(e) => { setLeftId(e.target.value); audio.click(); }} disabled={!compare}>
                  {options}
                </select>
              </label>
              <label className="compare__select">
                <span>VARIANTE B</span>
                <select value={rightId} onChange={(e) => { setRightId(e.target.value); audio.click(); }} disabled={!compare}>
                  {options}
                </select>
              </label>
            </div>
            {compare ? (
              <div className="compare__grid">
                {[left, right].map((v, i) => (
                  <article className="compare__card" key={`${v.id}-${i}`}>
                    <div className="compare__art">
                      <WeaponArt type={v.icon} variantId={v.id} color={v.color} />
                    </div>
                    <div className="compare__card-head">
                      <span>{i === 0 ? 'A' : 'B'}</span>
                      <h4>{v.name}</h4>
                      <span className={`color-dot color-dot--${v.color}`} />
                    </div>
                    <p className="compare__family">{v.familyName} · {v.colorLabel}</p>
                    <p className="compare__role">{v.role}</p>
                    {Object.entries(v.stats).map(([key, value]) =>
                      statRow(statLabels[key] ?? key, value, `var(--w-${v.color})`)
                    )}
                    <p className="compare__combo">
                      <b>COMBO</b> {v.combo}
                    </p>
                  </article>
                ))}
              </div>
            ) : null}
          </div>

          <div className="arsenal__actions">
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              aria-pressed={compare}
              onClick={() => {
                setCompare((v) => !v);
                audio.click();
              }}
            >
              {compare ? 'QUITTER LA COMPARAISON' : 'COMPARER DEUX VARIANTES'}
            </button>
            <span className="arsenal__hint">Les stats sont des repères de style, pas des valeurs de dégâts du jeu.</span>
          </div>
        </div>
      </div>

      <GameArsenal />
    </section>
  );
}
