#!/usr/bin/env node
// Extrait l'arsenal réel du module de jeu (game-src/src/game/weapons/weapons.ts)
// et écrit src/data/gameArsenal.ts, importé par le guide. Relancé avant chaque build :
// si une valeur change dans le jeu ou si un motif disparaît, le build s'arrête.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = resolve(ROOT, 'game-src/src/game/weapons/weapons.ts');
const OUT = resolve(ROOT, 'src/data/gameArsenal.ts');

const source = readFileSync(SRC, 'utf8');
const sf = ts.createSourceFile(SRC, source, ts.ScriptTarget.Latest, true);

const FAMILY_IDS = ['revolver', 'shotgun', 'nailgun', 'railcannon', 'rocket', 'arc', 'arms'];

function die(message) {
  console.error(`[arsenal] ÉCHEC : ${message}`);
  process.exit(1);
}

function propName(name) {
  if (ts.isIdentifier(name) || ts.isStringLiteral(name) || ts.isNumericLiteral(name)) return name.text;
  return null;
}

/** Value of a numeric literal / unary minus / arithmetic expression of literals. */
function evalNum(node) {
  if (ts.isNumericLiteral(node)) return Number(node.text);
  if (ts.isIdentifier(node)) return evalNum(findVar(node.text));
  if (ts.isParenthesizedExpression(node)) return evalNum(node.expression);
  if (ts.isPrefixUnaryExpression(node) && node.operator === ts.SyntaxKind.MinusToken) return -evalNum(node.operand);
  if (ts.isBinaryExpression(node)) {
    const a = evalNum(node.left);
    const b = evalNum(node.right);
    switch (node.operatorToken.kind) {
      case ts.SyntaxKind.PlusToken:
        return a + b;
      case ts.SyntaxKind.MinusToken:
        return a - b;
      case ts.SyntaxKind.AsteriskToken:
        return a * b;
      case ts.SyntaxKind.SlashToken:
        return a / b;
      default:
        break;
    }
  }
  die(`nombre attendu, trouvé « ${node.getText(sf)} »`);
}

function evalStr(node) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  die(`chaîne attendue, trouvée « ${node.getText(sf)} »`);
}

function objectProps(node, label) {
  if (!ts.isObjectLiteralExpression(node)) die(`${label} : objet attendu`);
  const out = new Map();
  for (const prop of node.properties) {
    if (!ts.isPropertyAssignment(prop)) continue;
    const key = propName(prop.name);
    if (key) out.set(key, prop.initializer);
  }
  return out;
}

function findVar(name) {
  for (const stmt of sf.statements) {
    if (!ts.isVariableStatement(stmt)) continue;
    for (const decl of stmt.declarationList.declarations) {
      if (ts.isIdentifier(decl.name) && decl.name.text === name && decl.initializer) return decl.initializer;
    }
  }
  die(`variable ${name} introuvable dans weapons.ts`);
}

function findClassMember(name) {
  for (const stmt of sf.statements) {
    if (!ts.isClassDeclaration(stmt)) continue;
    for (const member of stmt.members) {
      if (!member.name || !ts.isIdentifier(member.name) || member.name.text !== name) continue;
      if (ts.isPropertyDeclaration(member) && member.initializer) return member.initializer;
      if (ts.isMethodDeclaration(member)) return member;
    }
  }
  die(`méthode ${name} introuvable dans la classe Weapons`);
}

const bodyCache = new Map();
/** Corps d'une méthode, débarrassé des commentaires et des espaces multiples. */
function body(name) {
  if (bodyCache.has(name)) return bodyCache.get(name);
  const text = findClassMember(name)
    .getText(sf)
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/\/\/[^\n]*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  bodyCache.set(name, text);
  return text;
}

function mustMatch(text, re, label) {
  const m = text.match(re);
  if (!m) die(`${label} : motif introuvable (${re})`);
  return m;
}
const mustNum = (text, re, label, group = 1) => Number(mustMatch(text, re, label)[group]);

/** Appel `w.methode(args)` porté par le corps d'une flèche de WEAPONS. */
function callOf(initializer, label) {
  if (ts.isArrowFunction(initializer)) {
    const b = initializer.body;
    if (ts.isIdentifier(b) && b.text === 'undefined') return null;
    if (ts.isCallExpression(b) && ts.isPropertyAccessExpression(b.expression) && b.expression.expression.getText(sf) === 'w') {
      return {
        method: b.expression.name.text,
        args: b.arguments.map((arg) => (ts.isStringLiteral(arg) ? arg.text : evalNum(arg))),
      };
    }
  }
  die(`${label} : appel d'arme illisible`);
}

const fr = (n) => {
  const rounded = Math.round(n * 1000) / 1000;
  return String(rounded).replace('.', ',');
};
const plural = (n, word) => `${n} ${word}${n > 1 ? 's' : ''}`;

// ---------------------------------------------------------------- constantes
const railChargeTime = evalNum(findVar('RAIL_CHARGE_TIME'));
const familyNames = findClassMember('familyNames');
if (!ts.isArrayLiteralExpression(familyNames)) die('familyNames : tableau attendu');
const familyNameList = familyNames.elements.map((el) => evalStr(el));
if (familyNameList.length !== 7) die(`familyNames : ${familyNameList.length} entrées au lieu de 7`);

// ------------------------------------------------------------------- armures
const armsNode = findVar('ARMS');
if (!ts.isArrayLiteralExpression(armsNode)) die('ARMS : tableau attendu');
const arms = armsNode.elements.map((el, index) => {
  const props = objectProps(el, `ARMS[${index}]`);
  return {
    name: evalStr(props.get('name')),
    color: evalNum(props.get('color')),
    cooldown: evalNum(props.get('cooldown')),
    desc: evalStr(props.get('desc')),
  };
});

// -------------------------------------------------------------------- armes
const weaponsNode = findVar('WEAPONS');
if (!ts.isArrayLiteralExpression(weaponsNode)) die('WEAPONS : tableau attendu');
const rawWeapons = weaponsNode.elements.map((el, index) => {
  const props = objectProps(el, `WEAPONS[${index}]`);
  const label = `WEAPONS[${index}] ${props.has('name') ? props.get('name').getText(sf) : ''}`;
  return {
    family: evalNum(props.get('family')),
    familyName: evalStr(props.get('familyName')),
    name: evalStr(props.get('name')),
    color: evalNum(props.get('color')),
    cooldown: evalNum(props.get('cooldown')),
    altCooldown: evalNum(props.get('altCooldown')),
    desc: evalStr(props.get('desc')),
    fire: callOf(props.get('fire'), `${label} fire`),
    alt: callOf(props.get('alt'), `${label} alt`),
  };
});
if (!rawWeapons.length) die('WEAPONS : aucune arme extraite');
for (const weapon of rawWeapons) {
  if (!weapon.fire) die(`${weapon.name} : tir principal manquant`);
  if (familyNameList[weapon.family] !== weapon.familyName) {
    die(`${weapon.name} : famille ${weapon.family} (${familyNameList[weapon.family]}) ≠ familyName ${weapon.familyName}`);
  }
}

// ------------------------------------------------------- valeurs par méthode
function projectile(text, kind, label) {
  const m = mustMatch(text, new RegExp(`spawnProjectile\\('${kind}',[\\s\\S]*?, ([\\d.]+), [\\d.]+, (\\d+)\\)`), `${label} ${kind}`);
  return { damage: Number(m[1]), bounces: Number(m[2]) };
}

function arcFacts(method) {
  const t = body(method);
  const m = mustMatch(t, /this\.arcZap\(([\d.]+), ([\d.]+), (\d+), ([\d.]+), ([\d.]+)\)/, `${method} arcZap`);
  const dmg = Number(m[1]);
  const range = Number(m[2]);
  const jumps = Number(m[3]);
  const jumpRange = Number(m[4]);
  const falloff = Number(m[5]);
  return [
    `Éclair ${fr(dmg)} dégâts · ${fr(range)} m`,
    `${plural(jumps, 'saut')} (${fr(jumpRange)} m) · ×${fr(falloff)} par saut`,
  ];
}

function factsFor(method, args) {
  switch (method) {
    case 'revolverShot': {
      const t = body(method);
      const range = mustNum(t, /this\.hitscan\(damage, [\d.]+, (\d+)/, `${method} portée`);
      return [`Dégâts ${fr(args[0])}`, `Portée ${range} m`];
    }
    case 'marksmanShot': {
      const t = body(method);
      const m = mustMatch(t, /this\.hitscan\(([\d.]+), [\d.]+, (\d+)/, `${method} hitscan`);
      return [`Dégâts ${fr(Number(m[1]))}`, `Portée ${m[2]} m`];
    }
    case 'throwCoin': {
      const life = mustNum(body(method), /slot\.life = (\d+)/, `${method} vie de la pièce`);
      const r = body('ricochetToHead');
      const chainMax = mustNum(r, /Math\.min\((\d+), this\.coinChain \+ 1\)/, 'ricochetToHead chaîne max');
      const dmg = mustNum(r, /const dmg = ([\d.]+) \* this\.coinChain/, 'ricochetToHead dégâts');
      const window = mustNum(r, /this\.coinChainTimer = ([\d.]+)/, 'ricochetToHead fenêtre');
      return [
        `Pièce : vie ${life} s`,
        `Ricochet tête ${fr(dmg)} dégâts × chaîne (max ×${chainMax})`,
        `Fenêtre de chaîne ${fr(window)} s`,
      ];
    }
    case 'piercerBeam': {
      const t = body(method);
      const range = mustNum(t, /this\.world\.raycast\(origin, dir, (\d+)\)/, `${method} portée`);
      const targets = mustNum(t, /for \(let i = 0; i < (\d+); i\+\+\)/, `${method} cibles`);
      const dmg = mustNum(t, /hit\.enemy\.takeDamage\(([\d.]+),/, `${method} dégâts`);
      return [`Faisceau ${fr(dmg)} dégâts par cible`, `${targets} cibles max · ${range} m`];
    }
    case 'slabShot': {
      const t = body(method);
      const m = mustMatch(t, /this\.hitscan\(([\d.]+), [\d.]+, (\d+), 'revolver', \{ pierce: true/, `${method} hitscan`);
      const push = mustNum(t, /addScaledVector\(dir, -([\d.]+)\)/, `${method} recul`);
      const lift = mustNum(t, /this\.player\.vel\.y \+= ([\d.]+)/, `${method} propulsion`);
      return [
        `Tir perçant ${fr(Number(m[1]))} dégâts · ${m[2]} m`,
        `Recul ${fr(-push)} puis +${fr(lift)} vers le haut`,
      ];
    }
    case 'sharpRicochet': {
      const t = body(method);
      const m = mustMatch(t, /multiplyScalar\(([\d.]+)\), ([\d.]+), ([\d.]+), (\d+)\)/, `${method} carreau`);
      const u = body('updateProjectiles');
      const block = u.slice(u.indexOf("if (p.kind === 'ricochet')"));
      if (!u.includes("if (p.kind === 'ricochet')")) die('updateProjectiles : bloc ricochet introuvable');
      const homingRange = mustNum(block, /let best = (\d+);/, 'ricochet portée de guidage');
      return [
        `Carreau ${fr(Number(m[2]))} dégâts · ${m[4]} rebonds`,
        `Vitesse ${fr(Number(m[1]))} m/s · guidage tête ${homingRange} m`,
      ];
    }
    case 'shotgunBlast': {
      const t = body(method);
      const range = mustNum(t, /this\.hitscan\(pelletDamage, [\d.]+, (\d+)/, `${method} portée`);
      return [`Gerbe ${fr(args[0])} × ${fr(args[1])} plombs`, `Portée ${range} m`];
    }
    case 'pumpChargeShot': {
      const t = body(method);
      const m = mustMatch(t, /this\.shotgunBlast\(([\d.]+) \+ boost \* ([\d.]+), (\d+)\)/, `${method} gerbe`);
      const range = mustNum(body('shotgunBlast'), /this\.hitscan\(pelletDamage, [\d.]+, (\d+)/, 'shotgunBlast portée');
      return [`Gerbe ${fr(Number(m[1]))} + ${fr(Number(m[2]))} par cran × ${m[3]} plombs`, `Portée ${range} m`];
    }
    case 'pumpCharge': {
      const t = body(method);
      const max = mustNum(t, /Math\.min\((\d+), this\.pumpStage \+ 1\)/, `${method} crans`);
      const dmg = mustNum(t, /this\.player\.takeDamage\((\d+),/, `${method} explosion`);
      const push = mustNum(t, /addScaledVector\(dir, -([\d.]+)\)/, `${method} recul`);
      const lift = mustNum(t, /this\.player\.vel\.y = ([\d.]+)/, `${method} saut`);
      return [`Pompe ×${max} : explosion ${dmg} dégâts dans la main`, `Propulsion : recul ${fr(push)} · saut +${fr(lift)}`];
    }
    case 'launchCore': {
      const t = body(method);
      const p = projectile(t, 'grenade', method);
      const speed = mustNum(t, /multiplyScalar\((\d+)\)/, `${method} vitesse`);
      const impact = body('onProjectileImpact');
      const block = impact.slice(impact.indexOf("if (p.kind === 'grenade')"));
      if (!impact.includes("if (p.kind === 'grenade')")) die('onProjectileImpact : bloc grenade introuvable');
      const blast = mustNum(block, /this\.explode\(point, ([\d.]+), p\.damage/, 'grenade explosion');
      return [
        `Noyau ${fr(p.damage)} dégâts · vitesse ${speed} m/s`,
        `Explosion : rayon ${fr(blast)} m · ${plural(p.bounces, 'rebond')}`,
      ];
    }
    case 'launchSaw': {
      const t = body(method);
      const p = projectile(t, 'saw', method);
      const speed = mustNum(t, /multiplyScalar\((\d+)\)/, `${method} vitesse`);
      const u = body('updateProjectiles');
      const impactAt = u.indexOf("if (p.kind === 'saw') { p.stuck = true;");
      if (impactAt < 0) die('updateProjectiles : impact de scie introuvable');
      const impact = mustNum(u.slice(impactAt, impactAt + 400), /takeDamage\(([\d.]+),/, 'scie impact');
      const m = mustMatch(u, /takeDamage\(([\d.]+) \* dt \* ([\d.]+),/, 'scie dégâts collés');
      const a = Number(m[1]);
      const b = Number(m[2]);
      return [
        `Scie ${fr(p.damage)} dégâts · ${fr(impact)} à l'impact`,
        `Collée : ${fr(a * b)} dégâts/s (${fr(a)} × ${fr(b)})`,
        `${plural(p.bounces, 'rebond')} · vitesse ${speed} m/s`,
      ];
    }
    case 'jackhammerLaser': {
      const t = body(method);
      const interval = mustNum(t, /this\.fireTimer = ([\d.]+)/, `${method} intervalle`);
      const m = mustMatch(t, /this\.hitscan\(([\d.]+), [\d.]+, (\d+), 'shotgun'/, `${method} hitscan`);
      const dmg = Number(m[1]);
      return [
        `Laser ${fr(dmg)} dégâts toutes les ${fr(interval)} s`,
        `Portée ${m[2]} m · ${fr(dmg / interval)} dégâts/s`,
      ];
    }
    case 'nailShot': {
      const t = body(method);
      const m = mustMatch(t, /this\.hitscan\(damage, [\d.]+, (\d+), 'nail'/, `${method} portée`);
      const heat = mustNum(t, /this\.heat = Math\.min\((\d+), this\.heat \+ ([\d.]+)\)/, `${method} chaleur`, 2);
      const heatMax = mustNum(t, /this\.heat = Math\.min\((\d+), this\.heat \+ ([\d.]+)\)/, `${method} chaleur max`, 1);
      return [`Clou ${fr(args[0])} dégâts · portée ${m[1]} m`, `Chaleur +${fr(heat)} % par clou (max ${heatMax})`];
    }
    case 'overheatShot': {
      const t = body(method);
      const m = mustMatch(t, /clamp\(1 - this\.heat \/ ([\d.]+), ([\d.]+), ([\d.]+)\)/, `${method} cadence`);
      const dmg = mustNum(t, /this\.nailShot\(([\d.]+)\)/, `${method} dégâts`);
      const range = mustNum(body('nailShot'), /this\.hitscan\(damage, [\d.]+, (\d+), 'nail'/, 'nailShot portée');
      const overload = mustNum(t, /this\.heat >= (\d+)/, `${method} surchauffe`);
      // fireTimer = cooldown * rateBoost : plus la chaleur monte, plus l'intervalle baisse
      // et plus la cadence augmente.
      const boostAtOverload = 1 / (1 - overload / Number(m[1]));
      const maxBoost = Math.round(boostAtOverload * 100) / 100;
      return [
        `Clou ${fr(dmg)} dégâts · portée ${range} m`,
        `Cadence ×1 à ×${fr(maxBoost)} selon la chaleur (${overload} % = surchauffe)`,
      ];
    }
    case 'jumpstartCable': {
      const t = body(method);
      const range = mustNum(t, /this\.enemies\.raycastEnemy\(origin, dir, (\d+)\)/, `${method} portée`);
      const dmg = mustNum(t, /let damage = ([\d.]+);/, `${method} dégâts`);
      const jumps = mustNum(t, /for \(let i = 0; i < (\d+); i\+\+\)/, `${method} sauts`);
      const jumpRange = mustNum(t, /let nd = (\d+);/, `${method} portée des sauts`);
      const falloff = mustNum(t, /damage \*= ([\d.]+);/, `${method} affaiblissement`);
      return [
        `Câble ${fr(dmg)} dégâts · portée ${range} m`,
        `${plural(jumps, 'saut')} (${jumpRange} m) · ×${fr(falloff)} par saut`,
      ];
    }
    case 'magnet': {
      const t = body(method);
      const range = mustNum(t, /this\.enemies\.raycastEnemy\(origin, dir, (\d+)\)/, `${method} portée`);
      const fallback = mustNum(t, /addScaledVector\(dir, (\d+)\)/, `${method} portée sans cible`);
      const radius = mustNum(t, /distanceTo\(center\) < (\d+)\)/, `${method} rayon`);
      const dmg = mustNum(t, /const damage = ([\d.]+);/, `${method} dégâts`);
      const push = mustNum(t, /applyKnockback\([^,]+, (\d+)\)/, `${method} poussée`);
      return [
        `Aimant ${fr(dmg)} dégâts · rayon ${radius} m · attire (force ${push})`,
        `Portée ${range} m (${fallback} m sans cible)`,
      ];
    }
    case 'railShot': {
      const t = body(method);
      const range = mustNum(t, /this\.world\.raycast\(origin, dir, (\d+)\)/, `${method} portée`);
      const targets = mustNum(t, /for \(let i = 0; i < (\d+); i\+\+\)/, `${method} cibles`);
      const elec = mustNum(t, /kind === 'electric' \? (\d+) : (\d+)/, `${method} dégâts`, 1);
      const other = mustNum(t, /kind === 'electric' \? (\d+) : (\d+)/, `${method} dégâts`, 2);
      const heal = mustNum(t, /this\.player\.heal\((\d+)\)/, `${method} soin`);
      const healOnHit = mustNum(t, /healOnHit: kind === 'screwdriver' \? (\d+) : 0/, `${method} soin au contact`);
      const mal = mustMatch(t, /spawnProjectile\('rocket', [\s\S]*?multiplyScalar\((\d+)\), (\d+), (\d+), 0\)/, `${method} obus`);
      const u = body('updateProjectiles');
      const guide = mustNum(u, /if \(p\.damage >= 38\) \{ let target:[\s\S]*?let best = (\d+);/, 'obus portée de guidage');
      const impact = body('onProjectileImpact');
      const blast = mustNum(impact, /this\.explode\(point, p\.damage >= 38 \? (\d+) : [\d.]+, p\.damage/, 'obus explosion');
      if (args[0] === 'electric') {
        return [`${elec} dégâts par cible · ${targets} cibles`, `Portée ${range} m · recharge ${railChargeTime} s`];
      }
      if (args[0] === 'screwdriver') {
        // heal(10) après chaque cible + healOnHit(6) dans takeDamage : 16 PV par cible.
        return [
          `${other} dégâts par cible · ${targets} cibles`,
          `Soin +${heal + healOnHit} par cible (${heal} + ${healOnHit} au contact)`,
          `Portée ${range} m · recharge ${railChargeTime} s`,
        ];
      }
      if (args[0] === 'malicious') {
        return [
          `Obus guidé ${mal[2]} dégâts, rayon ${blast} m`,
          `Guidage ${guide} m · vitesse ${mal[1]} m/s · recharge ${railChargeTime} s`,
        ];
      }
      die(`${method} : variante inconnue « ${args[0]} »`);
      break;
    }
    case 'launchRocket': {
      const t = body(method);
      const sp = mustMatch(t, /const speed = kind === 'cannonball' \? (\d+) : (\d+);/, `${method} vitesses`);
      const dm = mustMatch(
        t,
        /const damage = kind === 'cannonball' \? (\d+) : kind === 'firestarter' \? (\d+) : (\d+);/,
        `${method} dégâts`
      );
      const pr = mustMatch(
        t,
        /spawnProjectile\('rocket', origin, dir\.clone\(\)\.multiplyScalar\(speed\), damage, (\d+), kind === 'cannonball' \? (\d+) : (\d+), kind\)/,
        `${method} spawnProjectile`
      );
      const impact = body('onProjectileImpact');
      const rocketBlast = mustNum(impact, /this\.explode\(point, p\.damage >= 38 \? [\d.]+ : ([\d.]+), p\.damage/, 'roquette explosion');
      const cbBlock = impact.slice(impact.indexOf("if (p.kind === 'cannonball')"));
      const cbBlast = mustNum(cbBlock, /this\.explode\(point, ([\d.]+), p\.damage/, 'boulet explosion');
      const zoneLife = mustNum(body('spawnFireZone'), /zone\.life = (\d+)/, 'zone de feu durée');
      const zoneDps = mustNum(body('updateZones'), /damageArea\(z\.pos, z\.radius, ([\d.]+) \* dt/, 'zone de feu dégâts');
      const zoneRatio = mustNum(body('explode'), /spawnFireZone\(pos, radius \* ([\d.]+)\)/, 'zone de feu rayon');
      const punch = body('checkCannonballPunch');
      const punchRadius = mustNum(punch, /this\.explode\(p\.pos\.clone\(\), (\d+), (\d+), 'explosion', 0\)/, 'boule de feu rayon');
      const punchDmg = mustNum(punch, /this\.explode\(p\.pos\.clone\(\), (\d+), (\d+), 'explosion', 0\)/, 'boule de feu dégâts', 2);
      const kind = args[0];
      if (kind === 'freeze') {
        return [
          `Roquette ${dm[3]} dégâts · explosion rayon ${fr(rocketBlast)} m`,
          `Vitesse ${sp[2]} m/s`,
        ];
      }
      if (kind === 'cannonball') {
        return [
          `Boulet ${dm[1]} dégâts · ${plural(Number(pr[2]), 'rebond')}`,
          `Explosion au contact : rayon ${fr(cbBlast)} m · vitesse ${sp[1]} m/s`,
          `Coup de poing au contact : ${punchDmg} dégâts, rayon ${punchRadius} m`,
        ];
      }
      if (kind === 'firestarter') {
        const zoneRadius = rocketBlast * zoneRatio;
        return [
          `Roquette ${dm[2]} dégâts · explosion rayon ${fr(rocketBlast)} m · vitesse ${sp[2]} m/s`,
          `Zone de feu : rayon ${fr(zoneRadius)} m · ${zoneLife} s · ${fr(zoneDps)} dégâts/s`,
        ];
      }
      die(`${method} : variante inconnue « ${kind} »`);
      break;
    }
    case 'freezeRocket': {
      const t = body(method);
      const frozen = mustNum(t, /rocket\.freezeTimer = (\d+)/, `${method} durée du gel`);
      const fall = mustNum(t, /p\.vel\.y = -([\d.]+)/, `${method} chute`);
      const life = mustNum(t, /p\.life = (\d+)/, `${method} vie après relâche`);
      return [`Fige la roquette ${frozen} s`, `Relâche : chute verticale à ${fr(fall)} m/s, vie ${life} s`];
    }
    case 'arcPrimary':
    case 'arcBolt':
    case 'arcStorm':
      return arcFacts(method);
    case 'arcNova': {
      const t = body(method);
      const radius = mustNum(t, /const radius = ([\d.]+);/, `${method} rayon`);
      const dmg = mustNum(t, /damageArea\(pos, radius, ([\d.]+),/, `${method} dégâts`);
      return [`Nova ${fr(dmg)} dégâts · rayon ${fr(radius)} m`];
    }
    case 'railEmpty':
      return [];
    default:
      die(`méthode d'arme non prise en charge : ${method}`);
  }
}

// -------------------------------------------------------------- notes des bras
function armFacts(index) {
  const t = body('useArm');
  const heavyReach = mustNum(t, /const reach = heavy \? ([\d.]+) : ([\d.]+);/, 'useArm portée lourde');
  const reach = mustNum(t, /const reach = heavy \? ([\d.]+) : ([\d.]+);/, 'useArm portée', 2);
  const heavyDmg = mustNum(t, /const baseDamage = heavy \? ([\d.]+) : whip \? ([\d.]+) : ([\d.]+);/, 'useArm dégâts lourds');
  const whipDmg = mustNum(t, /const baseDamage = heavy \? ([\d.]+) : whip \? ([\d.]+) : ([\d.]+);/, 'useArm dégâts whiplash', 2);
  const baseDmg = mustNum(t, /const baseDamage = heavy \? ([\d.]+) : whip \? ([\d.]+) : ([\d.]+);/, 'useArm dégâts', 3);
  const heavyPush = mustNum(t, /applyKnockback\(forward, heavy \? (\d+) : whip \? (\d+) : (\d+)\)/, 'useArm poussée lourde');
  const whipPush = mustNum(t, /applyKnockback\(forward, heavy \? (\d+) : whip \? (\d+) : (\d+)\)/, 'useArm poussée whiplash', 2);
  const basePush = mustNum(t, /applyKnockback\(forward, heavy \? (\d+) : whip \? (\d+) : (\d+)\)/, 'useArm poussée', 3);
  const heal = mustNum(t, /if \(!heavy\) this\.player\.heal\((\d+)\)/, 'useArm soin');
  const parryCd = mustNum(t, /this\.armCooldown = heavy \? arm\.cooldown : ([\d.]+);/, 'useArm recharge parade');
  const wallDmg = mustNum(t, /const dmg = heavy \? ([\d.]+) : ([\d.]+);/, 'useArm dégâts décor');
  if (index === 0) {
    return [
      `Coup ${fr(baseDmg)} dégâts · portée ${fr(reach)} m`,
      `Soin +${heal} au contact · poussée ${basePush}`,
      `Parade (recharge ${fr(parryCd)} s) : renvoie projectiles et attaques au contact`,
    ];
  }
  if (index === 1) {
    return [
      `Coup ${fr(heavyDmg)} dégâts · portée ${fr(heavyReach)} m`,
      `Poussée ${heavyPush} · pas de soin`,
      `Décor : ${fr(wallDmg)} dégâts (caisses, barils, grilles)`,
    ];
  }
  return [
    `Coup ${fr(whipDmg)} dégâts · portée ${fr(reach)} m`,
    `Soin +${heal} au contact · poussée ${whipPush}`,
    'Grappin : attire un ennemi léger ou tire V1 vers un point d’accroche',
  ];
}

// ---------------------------------------------------------------- assemblage
const slug = (value) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const families = FAMILY_IDS.map((id, index) => ({ id, index, name: familyNameList[index], modes: [] }));

for (const weapon of rawWeapons) {
  const family = families[weapon.family];
  if (!family) die(`${weapon.name} : famille ${weapon.family} hors limites`);
  family.modes.push({
    id: `${family.id}-${slug(weapon.name)}`,
    name: weapon.name,
    color: weapon.color,
    cooldown: weapon.cooldown,
    altCooldown: weapon.altCooldown,
    desc: weapon.desc,
    primary: factsFor(weapon.fire.method, weapon.fire.args),
    alt: weapon.alt ? factsFor(weapon.alt.method, weapon.alt.args) : [],
  });
}

const armFamily = families[6];
arms.forEach((arm, index) => {
  if (!armFamily) die('famille BRAS introuvable');
  armFamily.modes.push({
    id: `${armFamily.id}-${slug(arm.name)}`,
    name: arm.name,
    color: arm.color,
    cooldown: arm.cooldown,
    altCooldown: arm.cooldown,
    desc: arm.desc,
    primary: armFacts(index),
    alt: [],
  });
});

for (const family of families) {
  if (!family.modes.length) die(`famille ${family.name} : aucun mode extrait`);
}

const totalModes = families.reduce((sum, family) => sum + family.modes.length, 0);
const expectedModes = rawWeapons.length + arms.length;
if (totalModes !== expectedModes) die(`incohérence : ${totalModes} modes écrits pour ${expectedModes} armes sources`);

const output = `// Généré par scripts/generate-arsenal.mjs depuis game-src/src/game/weapons/weapons.ts.
// Ne pas modifier à la main : relancer \`npm run arsenal\` (ou \`npm run build\`).

export interface GameArsenalMode {
  id: string;
  name: string;
  color: number;
  cooldown: number;
  altCooldown: number;
  desc: string;
  primary: string[];
  alt: string[];
}

export interface GameArsenalFamily {
  id: string;
  index: number;
  name: string;
  modes: GameArsenalMode[];
}

/** Les 7 familles et leurs modes, dans l'ordre des touches du jeu (0 à 6). */
export const arsenalFamilies: GameArsenalFamily[] = ${JSON.stringify(families, null, 2)};
`;

writeFileSync(OUT, output, 'utf8');
console.log(`[arsenal] ${families.length} familles, ${totalModes} modes écrits dans src/data/gameArsenal.ts`);
