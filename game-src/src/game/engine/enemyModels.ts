// Modèles voxel des dix ennemis et de la cible d'entraînement (1 unité = 1 mètre, y = 0 au sol, visage vers +z).
// Chaque modèle sert au rendu 3D en jeu ET au sprite pixel-art 128×192.

import { b, dupX, type Vox } from './voxel';

export type EnemyModelType =
  | 'filth'
  | 'stray'
  | 'schism'
  | 'streetcleaner'
  | 'malicious'
  | 'cerberus'
  | 'soldier'
  | 'drone'
  | 'sentry'
  | 'croise'
  | 'target';

// --------------------------------------------------------------- FILTH
// Goules rampantes : peau brûlée, longs bras griffus, mâchoire béante.
const FILTH: Vox[] = (() => {
  const skin = 0x8a4030;
  const skinHi = 0xac5c42;
  const skinDk = 0x5c2a20;
  const skinDk2 = 0x35160f;
  const rag = 0x3a2a24;
  const bone = 0xd8c8a8;
  const eye = 0xff5a2a;
  const mouth = 0x1a0806;
  return [
    // Jambes arquées et pieds griffus.
    ...dupX([
      b(0.24, 0.1, 0.08, 0.26, 0.2, 0.38, skinDk2),
      b(0.24, 0.34, -0.02, 0.2, 0.36, 0.22, skinDk),
      b(0.2, 0.2, 0.28, 0.07, 0.1, 0.1, bone),
      b(0.28, 0.2, 0.28, 0.07, 0.1, 0.1, bone),
    ]),
    // Pagne et bassin.
    b(0, 0.58, -0.04, 0.62, 0.28, 0.44, rag),
    b(0, 0.48, 0.2, 0.26, 0.3, 0.08, rag),
    // Torse penché, ventre saillant, bosse dans le dos.
    b(0, 0.86, 0.06, 0.58, 0.44, 0.48, skin),
    b(0, 0.84, 0.31, 0.44, 0.34, 0.12, skinHi),
    b(0, 1.1, 0.08, 0.72, 0.28, 0.52, skin),
    b(0, 1.24, -0.14, 0.52, 0.24, 0.34, skinDk),
    // Côtes saillantes et balafre.
    b(-0.15, 0.9, 0.38, 0.06, 0.28, 0.05, skinDk),
    b(0.15, 0.9, 0.38, 0.06, 0.28, 0.05, skinDk),
    b(0, 1.04, 0.375, 0.34, 0.06, 0.05, 0x7a1a14),
    // Épaules voûtées, longs bras et griffes.
    ...dupX([
      b(0.43, 1.15, 0.12, 0.28, 0.28, 0.36, skinDk),
      b(0.5, 0.92, 0.22, 0.19, 0.44, 0.22, skin),
      b(0.55, 0.64, 0.36, 0.2, 0.22, 0.24, skinDk),
      b(0.55, 0.5, 0.52, 0.22, 0.16, 0.18, skinHi),
      b(0.46, 0.4, 0.62, 0.06, 0.18, 0.07, bone),
      b(0.55, 0.38, 0.65, 0.06, 0.2, 0.07, bone),
      b(0.64, 0.4, 0.62, 0.06, 0.18, 0.07, bone),
    ]),
    // Cou, crâne et mâchoire.
    b(0, 1.3, 0.22, 0.32, 0.2, 0.3, skinDk),
    b(0, 1.44, 0.3, 0.44, 0.3, 0.4, skin),
    b(0, 1.56, 0.32, 0.36, 0.12, 0.38, skinHi),
    b(0, 1.31, 0.5, 0.38, 0.15, 0.14, skinDk),
    b(0, 1.2, 0.48, 0.3, 0.1, 0.12, mouth),
    b(0, 1.13, 0.5, 0.34, 0.09, 0.14, skinDk),
    b(-0.11, 1.24, 0.57, 0.055, 0.09, 0.05, bone),
    b(0, 1.24, 0.575, 0.055, 0.1, 0.05, bone),
    b(0.11, 1.24, 0.57, 0.055, 0.09, 0.05, bone),
    // Yeux luisants et petites cornes.
    b(-0.12, 1.47, 0.505, 0.09, 0.06, 0.03, eye, true),
    b(0.12, 1.47, 0.505, 0.09, 0.06, 0.03, eye, true),
    b(-0.19, 1.64, 0.28, 0.08, 0.18, 0.08, bone),
    b(0.19, 1.64, 0.28, 0.08, 0.18, 0.08, bone),
  ];
})();

// --------------------------------------------------------------- STRAY
// Grand écorché en armure de fer, visière orange, pistolet au poing.
const STRAY: Vox[] = (() => {
  const metal = 0x7a8088;
  const metalHi = 0xa8b0b8;
  const metalDk = 0x3a3e44;
  const cloth = 0x22262c;
  const rust = 0x7a3a24;
  const eye = 0xff9a3a;
  return [
    ...dupX([
      b(0.18, 0.14, 0.06, 0.24, 0.28, 0.34, metalDk),
      b(0.18, 0.46, 0, 0.2, 0.42, 0.22, cloth),
      b(0.18, 0.56, 0.11, 0.17, 0.16, 0.06, metal),
      b(0.18, 0.82, 0.02, 0.24, 0.22, 0.28, metal),
      b(0.18, 0.92, 0.16, 0.18, 0.1, 0.06, metalHi),
    ]),
    b(0, 0.98, 0, 0.5, 0.24, 0.32, cloth),
    b(0, 1.04, 0.16, 0.54, 0.1, 0.08, metalDk),
    b(0, 1.3, 0.02, 0.46, 0.44, 0.32, cloth),
    b(0, 1.34, 0.19, 0.38, 0.34, 0.08, metal),
    b(0, 1.34, 0.25, 0.24, 0.2, 0.03, metalHi),
    b(-0.1, 1.5, 0.2, 0.07, 0.24, 0.05, rust),
    // Épaulières.
    ...dupX([
      b(0.33, 1.5, 0.02, 0.26, 0.22, 0.36, metal),
      b(0.37, 1.6, 0.02, 0.12, 0.1, 0.16, metalHi),
    ]),
    // Bras gauche.
    b(-0.35, 1.24, 0.05, 0.17, 0.46, 0.19, cloth),
    b(-0.37, 0.98, 0.14, 0.18, 0.18, 0.2, metalDk),
    // Bras droit et pistolet lourd.
    b(0.35, 1.26, 0.1, 0.17, 0.42, 0.19, cloth),
    b(0.37, 1.04, 0.24, 0.18, 0.16, 0.2, metalDk),
    b(0.37, 1.06, 0.44, 0.11, 0.15, 0.52, metalDk),
    b(0.37, 1.08, 0.75, 0.085, 0.085, 0.28, metal),
    b(0.37, 0.98, 0.38, 0.09, 0.2, 0.13, rust),
    // Casque à visière.
    b(0, 1.58, 0.02, 0.22, 0.14, 0.22, metalDk),
    b(0, 1.78, 0.04, 0.36, 0.34, 0.38, metal),
    b(0, 1.97, 0.02, 0.28, 0.08, 0.3, metalHi),
    b(0, 1.78, 0.24, 0.3, 0.11, 0.05, cloth),
    b(-0.085, 1.79, 0.27, 0.075, 0.05, 0.025, eye, true),
    b(0.085, 1.79, 0.27, 0.075, 0.05, 0.025, eye, true),
    b(0, 1.63, 0.23, 0.18, 0.13, 0.12, metalDk),
  ];
})();

// --------------------------------------------------------------- SCHISM
// Prêtre à deux têtes, robe sombre à liseré d'or, orbes d'énergie aux mains.
const SCHISM: Vox[] = (() => {
  const robe = 0x6a4030;
  const robeDk = 0x3a2218;
  const robeHi = 0x8a5a44;
  const gold = 0xffd05a;
  const goldDk = 0xa87a20;
  const skin = 0xb07a5a;
  const eye = 0xffe27a;
  const mouth = 0x2a1812;
  const heads: Vox[] = [];
  for (const [hx, hy, tilt] of [
    [-0.27, 1.5, 0],
    [0.27, 1.56, 0.06],
  ] as [number, number, number][]) {
    heads.push(
      b(hx, hy + tilt, 0.02, 0.36, 0.38, 0.38, robeDk),
      b(hx, hy + tilt - 0.02, 0.21, 0.26, 0.26, 0.07, skin),
      b(hx - 0.07, hy + tilt + 0.01, 0.25, 0.07, 0.05, 0.025, eye, true),
      b(hx + 0.07, hy + tilt + 0.01, 0.25, 0.07, 0.05, 0.025, eye, true),
      b(hx, hy + tilt - 0.1, 0.245, 0.14, 0.05, 0.03, mouth),
    );
  }
  return [
    // Jupe évasée, ourlet et bandes dorées.
    b(0, 0.24, 0, 0.64, 0.46, 0.46, robeDk),
    b(0, 0.52, 0, 0.52, 0.24, 0.4, robe),
    b(0, 0.08, 0.02, 0.7, 0.12, 0.5, goldDk),
    b(0, 0.3, 0.22, 0.12, 0.4, 0.04, gold),
    b(0, 0.62, 0.21, 0.6, 0.07, 0.05, goldDk),
    // Torse et plastron.
    b(0, 0.94, 0, 0.62, 0.5, 0.42, robe),
    b(0, 0.98, 0.21, 0.36, 0.34, 0.07, robeHi),
    // Grand col doré et joyau.
    b(0, 1.22, 0.02, 0.76, 0.16, 0.44, gold),
    b(0, 1.32, 0.02, 0.56, 0.08, 0.34, goldDk),
    b(0, 1.2, 0.25, 0.1, 0.1, 0.05, eye, true),
    // Deux têtes encapuchonnées.
    ...heads,
    // Épaulières et bras tendus, orbes lumineux dans les paumes.
    ...dupX([
      b(0.43, 1.12, 0.02, 0.26, 0.2, 0.36, robe),
      b(0.46, 1.24, 0.02, 0.18, 0.08, 0.28, gold),
      b(0.52, 0.88, 0.08, 0.17, 0.46, 0.19, robe),
      b(0.58, 0.64, 0.24, 0.17, 0.17, 0.19, robeDk),
      b(0.58, 0.58, 0.38, 0.15, 0.14, 0.14, eye, true),
    ]),
  ];
})();

// --------------------------------------------------------------- STREETCLEANER
// Exterminateur en armure verte, double réservoir dorsal, lance-flammes.
const STREETCLEANER: Vox[] = (() => {
  const armor = 0x5a6a50;
  const armorHi = 0x8aa080;
  const armorDk = 0x2a3326;
  const tank = 0x8a9098;
  const tankDk = 0x3a4038;
  const hose = 0x24261f;
  const visor = 0xffb040;
  const strap = 0xd8b040;
  const steelDk = 0x3a4038;
  return [
    ...dupX([
      b(0.25, 0.12, 0.05, 0.3, 0.24, 0.4, armorDk),
      b(0.25, 0.46, 0, 0.25, 0.48, 0.28, armor),
      b(0.25, 0.52, 0.15, 0.21, 0.16, 0.06, armorHi),
    ]),
    b(0, 0.76, 0, 0.68, 0.24, 0.44, armorDk),
    b(0, 0.82, 0.21, 0.52, 0.1, 0.06, tank),
    b(0, 0.98, 0.02, 0.8, 0.26, 0.52, armor),
    b(0, 0.98, 0.29, 0.46, 0.2, 0.06, armorHi),
    b(0, 1.28, 0.02, 0.94, 0.44, 0.6, armor),
    b(0, 1.32, 0.33, 0.64, 0.3, 0.07, armorHi),
    b(0, 1.12, 0.315, 0.74, 0.07, 0.05, strap),
    // Double réservoir d'épaule.
    ...dupX([
      b(0.6, 1.36, 0, 0.3, 0.36, 0.42, tank),
      b(0.6, 1.57, 0, 0.22, 0.08, 0.32, tankDk),
      b(0.6, 1.2, 0, 0.22, 0.07, 0.32, tankDk),
    ]),
    // Sac à dos et tuyaux.
    b(0, 1.22, -0.36, 0.54, 0.52, 0.18, tank),
    b(0, 1.22, -0.46, 0.38, 0.38, 0.04, tankDk),
    b(-0.16, 1.54, -0.26, 0.09, 0.14, 0.09, hose),
    b(0.16, 1.54, -0.26, 0.09, 0.14, 0.09, hose),
    // Bras gauche et grosse main.
    b(-0.6, 1.06, 0.02, 0.21, 0.44, 0.23, armor),
    b(-0.62, 0.8, 0.08, 0.21, 0.19, 0.23, armorDk),
    // Bras droit : lance-flammes.
    b(0.6, 1.06, 0.1, 0.23, 0.4, 0.25, armor),
    b(0.62, 0.86, 0.34, 0.21, 0.21, 0.52, steelDk),
    b(0.62, 0.86, 0.69, 0.13, 0.13, 0.26, tank),
    b(0.62, 0.86, 0.84, 0.09, 0.09, 0.04, visor, true),
    b(0.62, 0.66, 0.36, 0.19, 0.2, 0.28, tank),
    // Casque, visière fendue et filtres.
    b(0, 1.56, 0.04, 0.32, 0.13, 0.32, armorDk),
    b(0, 1.76, 0.06, 0.48, 0.36, 0.44, armor),
    b(0, 1.97, 0.04, 0.38, 0.08, 0.34, armorHi),
    b(0, 1.76, 0.3, 0.38, 0.13, 0.04, steelDk),
    b(0, 1.76, 0.33, 0.28, 0.055, 0.02, visor, true),
    b(0, 1.62, 0.29, 0.26, 0.13, 0.13, tank),
    ...dupX([b(0.17, 1.64, 0.27, 0.09, 0.15, 0.15, tankDk)]),
  ];
})();

// --------------------------------------------------------------- MALICIOUS FACE
// Visage de pierre flottant : arcade féroce, yeux et bouche incandescents, éclats.
const MALICIOUS: Vox[] = (() => {
  const stone = 0x9a8f80;
  const stoneHi = 0xc4b8a4;
  const stoneDk = 0x5c544a;
  const stoneDk2 = 0x352f29;
  const eye = 0xff7a30;
  const mouth = 0x1a1210;
  const rune = 0xff8a3a;
  return [
    // Bloc principal et faces taillées.
    b(0, 1.72, 0, 1.12, 1.02, 0.9, stone),
    b(0, 2.26, 0, 1.22, 0.14, 1.0, stoneHi),
    b(0, 2.34, -0.1, 0.82, 0.1, 0.62, stoneDk),
    b(0, 1.14, 0.04, 0.82, 0.16, 0.72, stoneDk),
    b(0, 0.98, 0, 0.46, 0.2, 0.42, stoneDk2),
    // Arcade sourcilière et tempes.
    b(0, 2.06, 0.48, 1.06, 0.16, 0.12, stoneDk),
    ...dupX([
      b(0.32, 1.94, 0.51, 0.36, 0.1, 0.08, stone),
      b(0.5, 1.6, 0.46, 0.2, 0.5, 0.1, stoneDk),
    ]),
    // Yeux et nez.
    b(-0.29, 1.88, 0.45, 0.25, 0.15, 0.06, eye, true),
    b(0.29, 1.88, 0.45, 0.25, 0.15, 0.06, eye, true),
    b(0, 1.68, 0.54, 0.22, 0.32, 0.16, stoneHi),
    // Joues et pommettes.
    ...dupX([b(0.38, 1.58, 0.47, 0.32, 0.22, 0.09, stoneHi)]),
    // Bouche béante : gouffre incandescent et dents de pierre.
    b(0, 1.34, 0.47, 0.64, 0.22, 0.1, mouth),
    b(0, 1.34, 0.52, 0.46, 0.13, 0.03, 0xff7a20, true),
    ...[-0.2, -0.07, 0.07, 0.2].map((x) => b(x, 1.43, 0.53, 0.08, 0.1, 0.04, stoneHi)),
    ...[-0.14, 0, 0.14].map((x) => b(x, 1.26, 0.53, 0.08, 0.08, 0.04, stoneHi)),
    // Cornes d'angle.
    ...dupX([
      b(0.54, 2.12, 0.1, 0.19, 0.52, 0.22, stoneDk),
      b(0.66, 2.46, 0.1, 0.11, 0.26, 0.14, stoneHi),
    ]),
    // Éclats latéraux flottants et runes.
    ...dupX([
      b(0.76, 1.62, 0, 0.24, 0.36, 0.36, stoneDk),
      b(0.84, 1.24, 0.05, 0.15, 0.22, 0.24, stone),
      b(0.74, 2.08, 0, 0.17, 0.17, 0.22, stoneHi),
      b(0.38, 1.14, 0.47, 0.07, 0.2, 0.04, rune, true),
    ]),
  ];
})();

// --------------------------------------------------------------- CERBERUS
// Chien d'enfer massif à deux têtes, crocs, collier clouté, gueules ardentes.
const CERBERUS: Vox[] = (() => {
  const fur = 0x7a4a3a;
  const furDk = 0x3e221a;
  const furHi = 0xa06a52;
  const belly = 0xb98a70;
  const bone = 0xe0d0b0;
  const eye = 0xffb040;
  const fire = 0xff6a20;
  const mouth = 0x1a0806;
  const collar = 0xc8a040;
  const heads: Vox[] = [];
  for (const hx of [-0.42, 0.42]) {
    heads.push(
      b(hx, 1.84, 0.38, 0.36, 0.34, 0.36, furDk),
      b(hx, 2.16, 0.48, 0.48, 0.44, 0.5, fur),
      b(hx, 2.36, 0.44, 0.38, 0.1, 0.38, furHi),
      b(hx, 2.02, 0.8, 0.36, 0.26, 0.28, fur),
      b(hx, 2.1, 0.95, 0.15, 0.11, 0.06, furDk),
      b(hx, 1.86, 0.74, 0.32, 0.13, 0.28, furDk),
      b(hx, 1.94, 0.8, 0.26, 0.09, 0.14, fire, true),
      b(hx - 0.1, 1.96, 0.9, 0.07, 0.14, 0.06, bone),
      b(hx + 0.1, 1.96, 0.9, 0.07, 0.14, 0.06, bone),
      b(hx - 0.13, 2.22, 0.73, 0.09, 0.07, 0.03, eye, true),
      b(hx + 0.13, 2.22, 0.73, 0.09, 0.07, 0.03, eye, true),
      b(hx - 0.19, 2.44, 0.36, 0.1, 0.22, 0.14, furDk),
      b(hx + 0.19, 2.44, 0.36, 0.1, 0.22, 0.14, furDk),
      // Brûlure de la gueule.
      b(hx, 1.8, 0.58, 0.26, 0.1, 0.25, mouth),
    );
  }
  return [
    // Pattes avant massives et griffes.
    ...dupX([
      b(0.58, 0.34, 0.36, 0.36, 0.64, 0.42, furDk),
      b(0.62, 0.66, 0.42, 0.32, 0.28, 0.36, fur),
      b(0.64, 0.1, 0.58, 0.42, 0.18, 0.52, furDk),
      b(0.48, 0.06, 0.86, 0.08, 0.12, 0.16, bone),
      b(0.64, 0.06, 0.86, 0.08, 0.12, 0.16, bone),
      b(0.8, 0.06, 0.86, 0.08, 0.12, 0.16, bone),
    ]),
    // Pattes arrière.
    ...dupX([
      b(0.52, 0.38, -0.5, 0.32, 0.52, 0.38, furDk),
      b(0.54, 0.1, -0.46, 0.36, 0.2, 0.46, furDk),
    ]),
    // Poitrail, ventre et dos voûté.
    b(0, 1.08, 0.08, 1.14, 0.76, 1.02, fur),
    b(0, 1.0, 0.58, 0.84, 0.54, 0.16, belly),
    b(0, 1.42, -0.2, 1.0, 0.52, 0.74, furDk),
    // Rangée de pointes dorsales.
    b(0, 1.76, -0.26, 0.14, 0.34, 0.22, bone),
    b(0, 1.7, -0.58, 0.12, 0.26, 0.2, bone),
    b(0, 1.56, -0.86, 0.1, 0.2, 0.16, bone),
    // Collier clouté.
    b(0, 1.24, 0.58, 1.06, 0.15, 0.1, collar),
    b(-0.36, 1.24, 0.64, 0.09, 0.09, 0.06, bone),
    b(0, 1.24, 0.64, 0.09, 0.09, 0.06, bone),
    b(0.36, 1.24, 0.64, 0.09, 0.09, 0.06, bone),
    // Les deux têtes.
    ...heads,
  ];
})();

// --------------------------------------------------------------- SOLDIER
// Garde en armure sable, casque à visière rouge, fusil en travers de la poitrine.
const SOLDIER: Vox[] = (() => {
  const armor = 0x8a7658;
  const armorHi = 0xb8a17a;
  const armorDk = 0x4a3d2c;
  const cloth = 0x2a2620;
  const steel = 0x9aa0a8;
  const steelDk = 0x3a3e44;
  const eye = 0xff4a2a;
  const visor = 0x241f1a;
  return [
    ...dupX([
      b(0.16, 0.1, 0.05, 0.23, 0.2, 0.34, cloth),
      b(0.16, 0.36, 0, 0.2, 0.32, 0.21, armorDk),
      b(0.16, 0.64, 0.02, 0.25, 0.26, 0.26, armor),
      b(0.16, 0.72, 0.16, 0.19, 0.1, 0.06, armorHi),
    ]),
    b(0, 0.86, 0, 0.48, 0.22, 0.32, cloth),
    b(0, 0.9, 0.16, 0.5, 0.1, 0.06, steelDk),
    b(0.17, 0.8, 0.17, 0.14, 0.14, 0.08, armorDk),
    b(0, 1.16, 0, 0.52, 0.42, 0.34, cloth),
    b(0, 1.18, 0.18, 0.46, 0.38, 0.08, armor),
    b(0, 1.26, 0.235, 0.26, 0.18, 0.03, armorHi),
    ...dupX([
      b(0.35, 1.36, 0.02, 0.25, 0.19, 0.34, armor),
      b(0.39, 1.45, 0.02, 0.11, 0.09, 0.22, armorHi),
    ]),
    // Bras gauche.
    b(-0.35, 1.12, 0.08, 0.17, 0.42, 0.19, cloth),
    b(-0.37, 0.88, 0.18, 0.17, 0.17, 0.19, armorDk),
    // Bras droit et fusil.
    b(0.35, 1.14, 0.14, 0.17, 0.38, 0.19, cloth),
    b(0.37, 0.96, 0.3, 0.17, 0.15, 0.2, armorDk),
    b(0.1, 1.02, 0.44, 0.84, 0.13, 0.15, steelDk),
    b(-0.38, 1.03, 0.46, 0.34, 0.075, 0.085, steel),
    b(0.56, 0.95, 0.44, 0.17, 0.26, 0.11, armorDk),
    b(0.08, 0.86, 0.46, 0.13, 0.22, 0.11, steel),
    // Casque, visière et yeux rouges.
    b(0, 1.6, 0.02, 0.38, 0.3, 0.4, armor),
    b(0, 1.79, 0, 0.3, 0.08, 0.32, armorHi),
    b(0, 1.58, 0.21, 0.32, 0.15, 0.05, visor),
    b(-0.085, 1.6, 0.24, 0.065, 0.045, 0.025, eye, true),
    b(0.085, 1.6, 0.24, 0.065, 0.045, 0.025, eye, true),
    b(0, 1.46, 0.21, 0.24, 0.11, 0.07, steelDk),
  ];
})();

// --------------------------------------------------------------- DRONE
// Machine volante : rotor en croix, œil rouge, pinces et tuyère ardente.
const DRONE: Vox[] = (() => {
  const metal = 0x8a9098;
  const metalHi = 0xc0c8d0;
  const metalDk = 0x3a4048;
  const dark = 0x1a1c20;
  const red = 0xff3a2a;
  const orange = 0xff8a30;
  const rotor = 0x5a6068;
  return [
    b(0, 0.56, 0, 0.48, 0.36, 0.48, metal),
    b(0, 0.6, 0.21, 0.36, 0.24, 0.09, metalHi),
    b(0, 0.42, 0, 0.32, 0.1, 0.32, metalDk),
    b(0, 0.6, 0.26, 0.22, 0.12, 0.05, dark),
    b(0, 0.6, 0.29, 0.13, 0.085, 0.03, red, true),
    // Mât et rotor supérieur en croix.
    b(0, 0.78, 0, 0.09, 0.16, 0.09, metalDk),
    b(0, 0.92, 0, 0.76, 0.055, 0.09, rotor),
    b(0, 0.92, 0, 0.09, 0.065, 0.76, rotor),
    b(0, 0.97, 0, 0.13, 0.07, 0.13, red, true),
    // Bras et rotors latéraux.
    ...dupX([
      b(0.38, 0.66, 0, 0.26, 0.08, 0.15, metalDk),
      b(0.52, 0.73, 0, 0.15, 0.055, 0.54, rotor),
      b(0.52, 0.68, 0, 0.11, 0.09, 0.11, metal),
    ]),
    // Pinces articulées.
    ...dupX([
      b(0.23, 0.3, 0.1, 0.11, 0.26, 0.11, metalDk),
      b(0.23, 0.17, 0.19, 0.11, 0.13, 0.21, metal),
      b(0.23, 0.12, 0.28, 0.09, 0.11, 0.09, metalHi),
    ]),
    // Tuyère.
    b(0, 0.28, 0, 0.22, 0.13, 0.22, metalDk),
    b(0, 0.19, 0, 0.15, 0.1, 0.15, orange, true),
  ];
})();

// --------------------------------------------------------------- SENTRY
// Tourelle sur trépied : canon long, lunette cyan, boîte à munitions, antenne.
const SENTRY: Vox[] = (() => {
  const steel = 0x7a8a98;
  const steelHi = 0xa8b8c4;
  const steelDk = 0x3a4650;
  const dark = 0x1a1c20;
  const cyan = 0x8ad8ff;
  const ammo = 0xd8b040;
  return [
    // Trépied.
    b(-0.34, 0.5, 0, 0.13, 0.6, 0.13, steelDk),
    b(0.34, 0.5, 0, 0.13, 0.6, 0.13, steelDk),
    b(-0.48, 0.1, 0.06, 0.2, 0.2, 0.34, steelDk),
    b(0.48, 0.1, 0.06, 0.2, 0.2, 0.34, steelDk),
    b(0, 0.38, -0.32, 0.13, 0.6, 0.13, steelDk),
    b(0, 0.1, -0.46, 0.22, 0.2, 0.34, steelDk),
    // Pivot.
    b(0, 0.8, 0, 0.38, 0.22, 0.38, dark),
    b(0, 0.9, 0, 0.52, 0.1, 0.52, steel),
    // Tourelle.
    b(0, 1.26, 0, 0.78, 0.62, 0.74, steel),
    b(0, 1.3, 0.35, 0.62, 0.46, 0.13, steelHi),
    b(0, 1.58, 0, 0.62, 0.1, 0.58, steelDk),
    b(0, 1.68, 0.02, 0.46, 0.3, 0.46, steel),
    b(0, 1.68, 0.26, 0.32, 0.15, 0.07, dark),
    b(0, 1.68, 0.3, 0.15, 0.085, 0.03, cyan, true),
    b(0.17, 2.0, -0.1, 0.055, 0.38, 0.055, steelDk),
    b(0.17, 2.2, -0.1, 0.08, 0.08, 0.08, cyan, true),
    // Canon et bouche.
    b(0.12, 1.3, 0.58, 0.22, 0.22, 0.58, steelDk),
    b(0.12, 1.3, 0.93, 0.15, 0.15, 0.26, steel),
    b(0.12, 1.3, 1.07, 0.105, 0.105, 0.05, cyan, true),
    // Boîte à munitions.
    b(-0.36, 1.24, 0.2, 0.25, 0.36, 0.38, ammo),
    b(-0.36, 1.44, 0.2, 0.21, 0.06, 0.32, steelDk),
    b(-0.2, 1.34, 0.32, 0.1, 0.09, 0.2, ammo),
  ];
})();

// --------------------------------------------------------------- CROISÉ
// Chevalier d'enfer : armure de fer, tabard pourpre, masse et grand bouclier
// frontal à croix dorée luisante (le bouclier bloque les tirs de face).
const CROISE: Vox[] = (() => {
  const iron = 0x4a4f58;
  const ironHi = 0x7c838c;
  const ironDk = 0x2a2d33;
  const bronze = 0xb08840;
  const cloth = 0x5a2030;
  const visor = 0xffd070;
  const shieldCore = 0xffb050;
  return [
    // Jambes et solerets.
    ...dupX([
      b(0.2, 0.45, 0, 0.24, 0.9, 0.28, iron),
      b(0.2, 0.08, 0.06, 0.28, 0.18, 0.42, ironDk),
      b(0.2, 0.62, 0.15, 0.26, 0.16, 0.08, bronze),
    ]),
    // Tabard et ceinture.
    b(0, 0.9, 0.04, 0.64, 0.34, 0.42, cloth),
    b(0, 0.97, 0.26, 0.5, 0.1, 0.04, bronze),
    b(0, 1.08, 0.04, 0.7, 0.1, 0.46, ironDk),
    // Torse et plastron.
    b(0, 1.3, 0, 0.8, 0.62, 0.5, iron),
    b(0, 1.42, 0.26, 0.52, 0.2, 0.06, bronze),
    b(0, 1.24, 0.27, 0.16, 0.34, 0.04, ironHi),
    // Épaulières.
    ...dupX([
      b(0.52, 1.55, 0, 0.28, 0.24, 0.4, ironHi),
      b(0.52, 1.68, 0, 0.18, 0.08, 0.28, bronze),
    ]),
    // Tête casquée, œil doré et panache.
    b(0, 1.88, 0.02, 0.38, 0.36, 0.38, iron),
    b(0, 1.88, 0.21, 0.28, 0.08, 0.04, visor, true),
    b(0, 1.78, 0.19, 0.3, 0.06, 0.05, ironDk),
    b(0, 2.12, -0.02, 0.09, 0.16, 0.36, cloth),
    b(0, 1.7, -0.02, 0.44, 0.06, 0.44, bronze),
    // Bras droit et masse.
    b(0.52, 1.22, 0.1, 0.2, 0.5, 0.24, iron),
    b(0.56, 1.0, 0.2, 0.16, 0.18, 0.2, ironDk),
    b(0.56, 0.82, 0.3, 0.09, 0.5, 0.09, ironHi),
    b(0.56, 0.58, 0.34, 0.24, 0.22, 0.24, bronze),
    b(0.56, 0.46, 0.34, 0.12, 0.08, 0.12, ironDk),
    // Bras gauche derrière le bouclier.
    b(-0.52, 1.22, 0.12, 0.2, 0.48, 0.24, iron),
    // Grand bouclier frontal (côté gauche) à croix et cœur luisants.
    b(-0.26, 1.16, 0.44, 0.76, 1.12, 0.1, ironHi),
    b(-0.26, 1.72, 0.46, 0.82, 0.1, 0.14, bronze),
    b(-0.26, 0.6, 0.46, 0.82, 0.1, 0.14, bronze),
    b(-0.64, 1.16, 0.46, 0.1, 1.12, 0.14, bronze),
    b(0.12, 1.16, 0.46, 0.1, 1.12, 0.14, bronze),
    b(-0.26, 1.16, 0.5, 0.1, 0.7, 0.04, bronze),
    b(-0.26, 1.3, 0.5, 0.52, 0.1, 0.04, bronze),
    b(-0.26, 1.3, 0.52, 0.24, 0.24, 0.04, shieldCore, true),
  ];
})();

// --------------------------------------------------------------- CIBLE
// Cible d'entraînement : chevalet d'acier et panneau à anneaux rouge et blanc
// dont le cœur doré marque la zone des tirs parfaits (tête).
const TARGET: Vox[] = (() => {
  const base = 0x30343a;
  const post = 0x50565e;
  const red = 0xd83030;
  const white = 0xe8e2d8;
  const gold = 0xffd24a;
  return [
    b(0, 0.06, 0, 0.78, 0.12, 0.56, base),
    b(0, 0.5, 0, 0.12, 0.9, 0.12, post),
    b(0, 0.24, 0, 0.36, 0.08, 0.2, base),
    // Panneau : cadre, anneaux et cœur.
    b(0, 1.25, 0, 0.9, 0.9, 0.1, base),
    b(0, 1.25, 0.06, 0.74, 0.74, 0.04, red),
    b(0, 1.25, 0.085, 0.52, 0.52, 0.035, white),
    b(0, 1.25, 0.105, 0.3, 0.3, 0.035, red),
    b(0, 1.25, 0.13, 0.14, 0.14, 0.03, gold, true),
    // Petits drapeaux latéraux.
    b(-0.5, 1.5, 0, 0.1, 0.18, 0.05, gold),
    b(0.5, 1.5, 0, 0.1, 0.18, 0.05, gold),
  ];
})();

export const ENEMY_MODELS: Record<EnemyModelType, Vox[]> = {
  filth: FILTH,
  stray: STRAY,
  schism: SCHISM,
  streetcleaner: STREETCLEANER,
  malicious: MALICIOUS,
  cerberus: CERBERUS,
  soldier: SOLDIER,
  drone: DRONE,
  sentry: SENTRY,
  croise: CROISE,
  target: TARGET,
};

// Accroches affichées sur la fiche d'espèce.
export const ENEMY_TAGS: Record<EnemyModelType, string> = {
  filth: 'CHAIR EN FUSION — RAPIDE, FAIBLE',
  stray: 'ÉCORCHÉ ARMÉ — TIRE DE LOIN',
  schism: 'PRÊTRE À DEUX TÊTES — ORBES',
  streetcleaner: 'EXTERMINATEUR — SOUFFLE DE FLAMME',
  malicious: 'VISAGE DE PIERRE — VISE LA FACE',
  cerberus: 'CHIEN D’ENFER — CHARGE BRUTALE',
  soldier: 'GARDE DE LA MINE — RAFALES',
  drone: 'MACHINE VOLANTE — EXPLOSE AU CONTACT',
  sentry: 'TOURELLE — TIR DE PRÉCISION',
  croise: 'CROISÉ — BOUCLIER FRONTAL : FRAPPE PAR DERRIÈRE, AU CORPS À CORPS OU À L’EXPLOSIF',
  target: 'CIBLE MOBILE — SALLE D’ENTRAÎNEMENT',
};
