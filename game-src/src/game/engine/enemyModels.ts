// Modèles voxel des espèces d'ennemis et de la cible d'entraînement (1 unité = 1 mètre, y = 0 au sol, visage vers +z).
// Chaque modèle sert au rendu 3D en jeu ET au sprite pixel-art 128×192.

import { b, dupX, type Vox } from './voxel';
import { ENEMY_ROSTER, ENEMY_ROSTER_BY_TYPE, type EnemyType } from '../enemyRoster';

export type EnemyModelType = Exclude<EnemyType, 'boss'>;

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

// --------------------------------------------------------------- GUÊPE (v1.16)
// Machine volante : abdomen rayé jaune et noir, ailes en croix, tête à mandibules,
// dard d'acier et deux canons à dards sous le thorax.
const GUEPE: Vox[] = (() => {
  const shell = 0xd8b048;
  const shellHi = 0xffe27a;
  const shellDk = 0x8a6a1e;
  const dark = 0x23252b;
  const metal = 0x8a94a0;
  const metalHi = 0xc8d2dc;
  const wing = 0x6a7a9a;
  const eye = 0xff4a2a;
  const jet = 0xffb040;
  return [
    // Thorax et plaque dorsale.
    b(0, 0.62, 0.04, 0.5, 0.36, 0.56, shell),
    b(0, 0.72, 0.04, 0.54, 0.1, 0.5, dark),
    b(0, 0.62, 0.3, 0.36, 0.2, 0.12, shellHi),
    b(0, 0.52, 0.04, 0.3, 0.12, 0.4, shellDk),
    // Abdomen rayé et dard.
    b(0, 0.58, -0.34, 0.42, 0.32, 0.22, shell),
    b(0, 0.58, -0.48, 0.38, 0.28, 0.12, dark),
    b(0, 0.58, -0.6, 0.28, 0.2, 0.16, shell),
    b(0, 0.58, -0.74, 0.12, 0.1, 0.24, metalHi),
    b(0, 0.58, -0.88, 0.05, 0.05, 0.14, eye, true),
    // Tête, yeux et mandibules.
    b(0, 0.66, 0.4, 0.36, 0.3, 0.32, dark),
    b(0, 0.72, 0.56, 0.26, 0.1, 0.08, metal),
    b(-0.11, 0.7, 0.53, 0.09, 0.08, 0.04, eye, true),
    b(0.11, 0.7, 0.53, 0.09, 0.08, 0.04, eye, true),
    ...dupX([
      b(0.15, 0.52, 0.58, 0.08, 0.08, 0.26, metal),
      b(0.1, 0.48, 0.72, 0.06, 0.06, 0.14, metalHi),
      // Canons à dards sous le thorax.
      b(0.22, 0.44, 0.3, 0.11, 0.11, 0.44, metal),
      b(0.22, 0.44, 0.56, 0.07, 0.07, 0.1, eye, true),
    ]),
    // Ailes : deux paires en croix, fines et bleutées.
    ...dupX([
      b(0.42, 0.84, 0.08, 0.55, 0.04, 0.22, wing),
      b(0.5, 0.84, 0.1, 0.3, 0.04, 0.18, shellHi),
      b(0.34, 0.8, -0.22, 0.4, 0.035, 0.16, wing),
      b(0.22, 0.82, 0.04, 0.14, 0.1, 0.14, metal),
      // Pattes repliées.
      b(0.16, 0.36, 0.12, 0.06, 0.22, 0.06, dark),
      b(0.2, 0.3, 0.24, 0.06, 0.14, 0.08, metal),
    ]),
    // Tuyère et lueur.
    b(0, 0.42, -0.2, 0.2, 0.1, 0.2, metal),
    b(0, 0.35, -0.2, 0.14, 0.06, 0.14, jet, true),
  ];
})();

// --------------------------------------------------------------- MARTYR (v1.16)
// Bombe sur pattes : moine difforme au ventre gonflé, carcasse cerclée de fer,
// cœur incandescent, mèche allumée sur la tête.
const MARTYR: Vox[] = (() => {
  const cloth = 0x7a5a34;
  const clothDk = 0x3e2c18;
  const skin = 0x9a8468;
  const iron = 0x4a4640;
  const ironHi = 0x7c766c;
  const glow = 0xffa030;
  const hot = 0xfff0a0;
  const fuse = 0x2a2420;
  const eye = 0xffe070;
  return [
    // Jambes courtes et pieds nus.
    ...dupX([
      b(0.22, 0.12, 0.04, 0.26, 0.24, 0.38, skin),
      b(0.22, 0.38, 0, 0.22, 0.36, 0.24, clothDk),
      b(0.22, 0.6, 0.06, 0.26, 0.14, 0.3, cloth),
    ]),
    // Ventre énorme : cage de fer et cœur qui chauffe.
    b(0, 0.94, 0.04, 0.92, 0.72, 0.82, cloth),
    b(0, 0.9, 0.3, 0.78, 0.56, 0.3, skin),
    b(0, 0.92, 0.46, 0.46, 0.36, 0.14, glow, true),
    b(0, 0.94, 0.52, 0.22, 0.2, 0.1, hot, true),
    // Cerclages de fer autour du ventre.
    b(0, 1.0, 0.04, 0.98, 0.1, 0.88, iron),
    b(0, 0.78, 0.04, 0.96, 0.08, 0.86, iron),
    b(-0.48, 0.94, 0.04, 0.08, 0.72, 0.84, ironHi),
    b(0.48, 0.94, 0.04, 0.08, 0.72, 0.84, ironHi),
    b(0, 0.98, 0.4, 0.1, 0.64, 0.1, iron),
    // Épaules voûtées et bras écartés.
    ...dupX([
      b(0.56, 1.16, 0.04, 0.26, 0.24, 0.36, cloth),
      b(0.62, 0.94, 0.1, 0.18, 0.38, 0.2, skin),
      b(0.66, 0.74, 0.18, 0.17, 0.16, 0.2, clothDk),
    ]),
    // Tête encapuchonnée, masque de fer et yeux.
    b(0, 1.34, 0.06, 0.34, 0.18, 0.3, clothDk),
    b(0, 1.52, 0.1, 0.44, 0.34, 0.42, cloth),
    b(0, 1.54, 0.32, 0.32, 0.24, 0.08, iron),
    b(-0.09, 1.58, 0.37, 0.075, 0.055, 0.03, eye, true),
    b(0.09, 1.58, 0.37, 0.075, 0.055, 0.03, eye, true),
    b(0, 1.44, 0.35, 0.14, 0.06, 0.04, fuse),
    // Mèche : tige et étincelle.
    b(0, 1.76, 0.08, 0.06, 0.2, 0.06, fuse),
    b(0, 1.88, 0.12, 0.12, 0.1, 0.12, glow, true),
    b(0, 1.94, 0.16, 0.06, 0.08, 0.06, hot, true),
    // Sangles dans le dos.
    b(0, 1.08, -0.4, 0.6, 0.4, 0.12, ironHi),
    b(-0.2, 1.0, -0.46, 0.1, 0.6, 0.06, clothDk),
    b(0.2, 1.0, -0.46, 0.1, 0.6, 0.06, clothDk),
  ];
})();

// --------------------------------------------------------------- BALISTE (v1.16)
// Long fusil vivant : échasses d'acier, cape déchirée, longue lunette à lentille rouge
// et canon de rail à double âme.
const BALISTE: Vox[] = (() => {
  const steel = 0x5a6480;
  const steelHi = 0x8f9ab8;
  const steelDk = 0x2c3248;
  const cloth = 0x3a4058;
  const clothDk = 0x1e2234;
  const lens = 0xff3030;
  const lensHi = 0xffb090;
  const brass = 0xb08a40;
  return [
    // Échasses et pieds.
    ...dupX([
      b(0.2, 0.08, 0.02, 0.26, 0.16, 0.42, steelDk),
      b(0.2, 0.44, -0.02, 0.11, 0.72, 0.11, steel),
      b(0.2, 0.42, 0.08, 0.16, 0.1, 0.16, brass),
      b(0.28, 0.6, -0.1, 0.07, 0.4, 0.07, steelHi),
    ]),
    // Bassin, jupe de cape et torse mince.
    b(0, 0.86, 0, 0.46, 0.2, 0.32, clothDk),
    b(0, 0.7, -0.15, 0.62, 0.44, 0.12, cloth),
    b(0, 0.52, -0.22, 0.44, 0.36, 0.1, clothDk),
    b(0, 1.18, 0, 0.52, 0.48, 0.36, cloth),
    b(0, 1.24, 0.18, 0.4, 0.32, 0.08, steel),
    b(0, 1.05, 0.2, 0.14, 0.14, 0.05, lens, true),
    // Épaulières hautes.
    ...dupX([
      b(0.36, 1.36, 0.02, 0.24, 0.18, 0.32, steelHi),
      b(0.4, 1.48, 0.02, 0.12, 0.1, 0.18, brass),
    ]),
    // Tête longue et casquée, œil unique.
    b(0, 1.56, 0.04, 0.3, 0.2, 0.3, steelDk),
    b(0, 1.74, 0.06, 0.36, 0.26, 0.4, steel),
    b(0, 1.86, 0.04, 0.26, 0.06, 0.32, steelHi),
    b(0, 1.74, 0.28, 0.24, 0.1, 0.05, lens, true),
    b(0, 1.74, 0.31, 0.1, 0.06, 0.03, lensHi, true),
    b(0, 1.6, 0.24, 0.2, 0.12, 0.12, steelDk),
    // Bras gauche en appui et bras droit sur la détente.
    b(-0.4, 1.16, 0.1, 0.16, 0.42, 0.18, cloth),
    b(-0.42, 0.96, 0.3, 0.16, 0.16, 0.26, steelDk),
    b(0.4, 1.16, 0.12, 0.16, 0.4, 0.18, cloth),
    b(0.4, 1.02, 0.3, 0.16, 0.16, 0.2, steelDk),
    // Long rail : crosse, boîtier, double canon, lunette.
    b(0.2, 1.28, -0.12, 0.16, 0.22, 0.34, steelDk),
    b(0.2, 1.36, 0.42, 0.2, 0.2, 0.78, steel),
    b(0.2, 1.36, 0.82, 0.14, 0.14, 0.5, steelDk),
    b(0.2, 1.44, 0.9, 0.07, 0.07, 0.56, steelHi),
    b(0.2, 1.28, 0.9, 0.07, 0.07, 0.56, steelHi),
    b(0.2, 1.36, 1.12, 0.16, 0.16, 0.08, brass),
    b(0.2, 1.36, 1.17, 0.09, 0.09, 0.04, lens, true),
    // Lunette au-dessus du rail.
    b(0.2, 1.56, 0.42, 0.14, 0.14, 0.62, steelDk),
    b(0.2, 1.56, 0.74, 0.18, 0.18, 0.08, steel),
    b(0.2, 1.56, 0.79, 0.12, 0.12, 0.04, lens, true),
    b(0.2, 1.56, 0.81, 0.05, 0.05, 0.02, lensHi, true),
    // Cape déchirée dans le dos.
    b(-0.3, 0.9, -0.24, 0.14, 0.82, 0.06, clothDk),
    b(0.3, 0.9, -0.24, 0.14, 0.82, 0.06, clothDk),
    b(0, 1.0, -0.26, 0.5, 0.5, 0.06, cloth),
  ];
})();

// --------------------------------------------------------------- BÉLIER (v1.16)
// Quadrupède cuirassé : tête de bélier à cornes recourbées, plaque frontale, bosses
// d'épaule, sabots et évents dorsaux.
const BELIER: Vox[] = (() => {
  const hide = 0x7a4a34;
  const hideDk = 0x3e2418;
  const hideHi = 0xa86a4a;
  const plate = 0x565c66;
  const plateHi = 0x8994a0;
  const plateDk = 0x2a2e34;
  const horn = 0xd8c8a0;
  const eye = 0xff6a2a;
  const vent = 0xffa040;
  const hoof = 0x1e1a16;
  return [
    // Pattes massives et sabots.
    ...dupX([
      b(0.62, 0.62, 0.44, 0.34, 0.62, 0.38, hideDk),
      b(0.62, 0.94, 0.42, 0.38, 0.26, 0.42, hide),
      b(0.62, 0.14, 0.5, 0.38, 0.26, 0.48, hoof),
      b(0.56, 0.38, -0.66, 0.32, 0.52, 0.36, hideDk),
      b(0.56, 0.12, -0.6, 0.34, 0.22, 0.42, hoof),
      b(0.64, 0.86, 0.44, 0.2, 0.16, 0.1, plateHi),
    ]),
    // Dos voûté, ventre et cuirasse dorsale.
    b(0, 1.14, -0.12, 1.2, 0.74, 1.36, hide),
    b(0, 1.06, 0.3, 0.9, 0.44, 0.64, hideHi),
    b(0, 1.5, -0.2, 1.0, 0.22, 1.2, plate),
    b(0, 1.62, -0.2, 0.8, 0.1, 0.9, plateHi),
    b(0, 1.56, -0.34, 0.26, 0.3, 0.7, plateDk),
    // Pointes dorsales et évents.
    b(0, 1.84, -0.5, 0.12, 0.26, 0.18, horn),
    b(0, 1.78, -0.86, 0.1, 0.2, 0.16, horn),
    ...dupX([
      b(0.46, 1.7, -0.56, 0.16, 0.2, 0.2, plateDk),
      b(0.46, 1.86, -0.56, 0.1, 0.1, 0.12, vent, true),
    ]),
    // Collier d'acier et tête baissée.
    b(0, 1.26, 0.56, 1.08, 0.3, 0.26, plateDk),
    b(0, 1.16, 0.78, 0.72, 0.62, 0.5, hideDk),
    b(0, 1.34, 0.88, 0.8, 0.38, 0.44, plate),
    b(0, 1.5, 0.86, 0.62, 0.1, 0.34, plateHi),
    b(0, 1.06, 1.06, 0.58, 0.3, 0.26, hideHi),
    b(0, 0.98, 1.16, 0.42, 0.16, 0.12, hideDk),
    // Cornes recourbées en spirale.
    ...dupX([
      b(0.48, 1.46, 0.8, 0.2, 0.24, 0.24, horn),
      b(0.64, 1.38, 0.86, 0.2, 0.2, 0.2, horn),
      b(0.74, 1.2, 0.92, 0.16, 0.2, 0.16, horn),
      b(0.7, 1.04, 0.98, 0.12, 0.14, 0.12, 0xe8dcc0),
    ]),
    // Yeux ardents et mufle.
    ...dupX([
      b(0.24, 1.24, 1.08, 0.12, 0.09, 0.05, eye, true),
      b(0.16, 0.94, 1.22, 0.07, 0.09, 0.04, horn),
    ]),
  ];
})();

// --------------------------------------------------------------- TISSEUR (v1.16)
// Grand prêtre fileur : longue robe bleue à fils d'argent, quatre bras fins, masque
// d'ivoire, anneau de soie flottant derrière la tête et fuseau lumineux.
const TISSEUR: Vox[] = (() => {
  const robe = 0x4a5a8a;
  const robeDk = 0x232c4c;
  const robeHi = 0x7a8cc4;
  const silver = 0xc8d8f0;
  const ivory = 0xf0e8d8;
  const ivoryDk = 0xb0a48c;
  const glow = 0x70e0ff;
  const glowHi = 0xe0fbff;
  const eye = 0xffe27a;
  return [
    // Robe évasée et ourlet à fils d'argent.
    b(0, 0.28, 0, 0.72, 0.56, 0.52, robeDk),
    b(0, 0.6, 0, 0.58, 0.34, 0.44, robe),
    b(0, 0.06, 0.02, 0.8, 0.12, 0.58, robeDk),
    b(0, 0.12, 0.02, 0.7, 0.06, 0.5, silver),
    b(0, 0.46, 0.22, 0.4, 0.1, 0.06, silver),
    b(0, 0.72, 0.2, 0.16, 0.42, 0.05, silver),
    // Torse et plastron tissé.
    b(0, 1.02, 0, 0.64, 0.52, 0.44, robe),
    b(0, 1.06, 0.22, 0.42, 0.36, 0.07, robeHi),
    b(0, 1.08, 0.27, 0.2, 0.2, 0.04, glow, true),
    b(0, 1.08, 0.3, 0.09, 0.09, 0.03, glowHi, true),
    // Grand col et épaules.
    b(0, 1.32, 0.02, 0.82, 0.16, 0.5, robeDk),
    b(0, 1.4, 0.02, 0.56, 0.08, 0.38, silver),
    ...dupX([
      b(0.5, 1.22, 0.02, 0.26, 0.2, 0.36, robe),
      b(0.54, 1.34, 0.02, 0.16, 0.08, 0.26, silver),
    ]),
    // Quatre bras fins : deux hauts levés (fils), deux bas en avant.
    ...dupX([
      b(0.68, 1.22, 0.06, 0.12, 0.4, 0.12, robeHi),
      b(0.72, 1.46, 0.16, 0.1, 0.2, 0.2, ivoryDk),
      b(0.72, 1.56, 0.3, 0.07, 0.07, 0.12, glow, true),
      b(0.56, 0.96, 0.18, 0.12, 0.38, 0.12, robe),
      b(0.56, 0.8, 0.32, 0.1, 0.14, 0.18, ivoryDk),
    ]),
    // Masque d'ivoire long, fentes et yeux.
    b(0, 1.56, 0.06, 0.4, 0.34, 0.42, robeDk),
    b(0, 1.6, 0.26, 0.32, 0.38, 0.1, ivory),
    b(0, 1.72, 0.32, 0.26, 0.08, 0.04, ivoryDk),
    b(-0.085, 1.68, 0.32, 0.07, 0.09, 0.03, eye, true),
    b(0.085, 1.68, 0.32, 0.07, 0.09, 0.03, eye, true),
    b(0, 1.48, 0.31, 0.14, 0.1, 0.05, robeDk),
    // Coiffe à aigrette d'argent.
    b(0, 1.86, 0.04, 0.34, 0.14, 0.34, robeDk),
    b(0, 2.0, 0.02, 0.12, 0.26, 0.12, silver),
    b(0, 2.14, 0.02, 0.08, 0.1, 0.08, glow, true),
    // Anneau de soie flottant derrière les épaules (quatre segments).
    b(-0.58, 1.84, -0.22, 0.3, 0.08, 0.08, glow, true),
    b(0.58, 1.84, -0.22, 0.3, 0.08, 0.08, glow, true),
    b(0, 1.78, -0.3, 0.42, 0.08, 0.08, glow, true),
    b(0, 2.08, -0.22, 0.42, 0.08, 0.08, glow, true),
    // Fuseau de soie tenu à droite.
    b(0.72, 0.72, 0.4, 0.07, 1.1, 0.07, silver),
    b(0.72, 1.3, 0.4, 0.16, 0.16, 0.16, ivory),
    b(0.72, 0.24, 0.4, 0.11, 0.16, 0.11, glow, true),
  ];
})();

// --------------------------------------------------------------- BOMBARDIER (v1.18)
// Artilleur trapu : casque d'acier à visière orange, énorme mortier d'épaule incliné vers
// le ciel, harnais de sangles, caisson d'obus dans le dos et bottes larges.
const BOMBARDIER: Vox[] = (() => {
  const steel = 0x8a7a62;
  const steelDk = 0x4a4034;
  const steelHi = 0xb8a488;
  const cloth = 0x5a3a24;
  const ember = 0xffb050;
  const emberHi = 0xffe6a8;
  const eye = 0xffd27a;
  return [
    // Bottes et jambes écartées.
    ...dupX([
      b(0.26, 0.1, 0.06, 0.34, 0.2, 0.5, steelDk),
      b(0.26, 0.32, 0, 0.26, 0.34, 0.3, cloth),
      b(0.26, 0.5, 0.1, 0.3, 0.18, 0.34, steelDk),
    ]),
    // Bassin, tablier de cuir et ceinture d'obus.
    b(0, 0.68, 0, 0.74, 0.24, 0.46, cloth),
    b(0, 0.6, 0.22, 0.4, 0.4, 0.08, steelDk),
    b(0, 0.76, 0, 0.82, 0.1, 0.5, steelDk),
    b(-0.26, 0.72, 0.24, 0.12, 0.22, 0.08, ember),
    b(0.26, 0.72, 0.24, 0.12, 0.22, 0.08, ember),
    // Torse incliné et plastron.
    b(0, 1.0, 0.04, 0.84, 0.46, 0.54, steel),
    b(0, 1.04, 0.28, 0.56, 0.34, 0.1, steelHi),
    b(0, 0.98, 0.34, 0.3, 0.1, 0.04, ember, true),
    // Sangles croisées.
    b(-0.16, 1.02, 0.34, 0.08, 0.5, 0.05, cloth),
    b(0.16, 1.02, 0.34, 0.08, 0.5, 0.05, cloth),
    // Caisson d'obus dans le dos.
    b(0, 1.16, -0.34, 0.62, 0.62, 0.3, steelDk),
    b(-0.16, 1.56, -0.34, 0.14, 0.2, 0.14, ember),
    b(0.06, 1.58, -0.34, 0.14, 0.24, 0.14, ember),
    b(0.26, 1.54, -0.34, 0.14, 0.18, 0.14, ember),
    // Épaulière gauche et bras qui tient le mortier.
    ...dupX([
      b(0.5, 1.22, 0.04, 0.26, 0.26, 0.4, steelDk),
      b(0.56, 1.0, 0.22, 0.2, 0.36, 0.24, steel),
      b(0.52, 0.84, 0.4, 0.2, 0.18, 0.2, steelDk),
    ]),
    // Mortier d'épaule : tube incliné vers le ciel, bouche béante et lueur.
    b(0.2, 1.34, 0.06, 0.34, 0.34, 0.9, steelDk),
    b(0.2, 1.5, -0.32, 0.4, 0.4, 0.4, steel),
    b(0.2, 1.56, 0.38, 0.44, 0.44, 0.22, steelHi),
    b(0.2, 1.56, 0.5, 0.3, 0.3, 0.06, ember, true),
    b(0.2, 1.56, 0.54, 0.14, 0.14, 0.04, emberHi, true),
    // Casque d'acier, visière et anse.
    b(0, 1.42, 0.1, 0.44, 0.34, 0.42, steelDk),
    b(0, 1.46, 0.3, 0.38, 0.2, 0.1, steel),
    b(0, 1.42, 0.36, 0.3, 0.06, 0.04, eye, true),
    b(0, 1.62, 0.1, 0.3, 0.08, 0.34, steelHi),
    b(-0.14, 1.3, 0.34, 0.08, 0.14, 0.06, steelDk),
    b(0.14, 1.3, 0.34, 0.08, 0.14, 0.06, steelDk),
  ];
})();

// --------------------------------------------------------------- LAMEUR (v1.18)
// Assassin spectral : silhouette fine et voûtée, capuche violette, masque fendu, longue
// écharpe déchirée et deux lames courbes qui luisent.
const LAMEUR: Vox[] = (() => {
  const cloak = 0x4a3470;
  const cloakDk = 0x241838;
  const cloakHi = 0x7a5ab0;
  const bone = 0xd8ccd8;
  const boneDk = 0x8a7a94;
  const glow = 0xb48aff;
  const glowHi = 0xf0e0ff;
  const eye = 0xe8c8ff;
  return [
    // Jambes fines et pagnes effilés.
    ...dupX([
      b(0.18, 0.08, 0.06, 0.2, 0.16, 0.36, cloakDk),
      b(0.18, 0.3, 0, 0.18, 0.32, 0.22, cloakDk),
      b(0.2, 0.5, 0.06, 0.2, 0.28, 0.26, cloak),
    ]),
    // Écharpe et pans qui pendent derrière.
    b(-0.24, 0.56, -0.2, 0.22, 0.5, 0.12, cloakDk),
    b(0.24, 0.6, -0.22, 0.2, 0.56, 0.12, cloak),
    b(0, 0.42, -0.26, 0.36, 0.3, 0.1, cloakDk),
    // Torse penché en avant, plastron clair.
    b(0, 0.9, 0.06, 0.56, 0.44, 0.4, cloak),
    b(0, 0.94, 0.26, 0.34, 0.3, 0.08, cloakHi),
    b(0, 0.86, 0.3, 0.14, 0.1, 0.04, glow, true),
    // Épaulettes et capuche retombante.
    ...dupX([
      b(0.4, 1.08, 0.06, 0.24, 0.2, 0.34, cloakDk),
      b(0.44, 1.16, 0.06, 0.16, 0.08, 0.26, cloakHi),
    ]),
    // Bras grêles et deux lames courbes.
    ...dupX([
      b(0.5, 0.9, 0.16, 0.14, 0.34, 0.16, cloakDk),
      b(0.54, 0.7, 0.3, 0.12, 0.16, 0.14, boneDk),
      b(0.56, 0.62, 0.46, 0.08, 0.2, 0.42, bone),
      b(0.56, 0.56, 0.68, 0.06, 0.1, 0.22, glow, true),
      b(0.56, 0.72, 0.4, 0.1, 0.08, 0.1, boneDk),
    ]),
    // Capuche pointue, masque fendu et yeux luisants.
    b(0, 1.32, 0.1, 0.4, 0.34, 0.42, cloakDk),
    b(0, 1.42, -0.08, 0.34, 0.28, 0.34, cloak),
    b(0, 1.52, -0.24, 0.16, 0.22, 0.24, cloakDk),
    b(0, 1.32, 0.3, 0.3, 0.3, 0.08, bone),
    b(0, 1.26, 0.34, 0.06, 0.22, 0.04, cloakDk),
    b(-0.09, 1.38, 0.35, 0.08, 0.06, 0.03, eye, true),
    b(0.09, 1.38, 0.35, 0.08, 0.06, 0.03, eye, true),
  ];
})();

// --------------------------------------------------------------- MINEUR (v1.21)
// Poseur de mines du Coffre : petit ouvrier voûté, casque à lanterne cuivrée, sac de mines
// dans le dos et pelle-bâton ; cuivre et brun, lueur ambre.
const MINEUR: Vox[] = (() => {
  const brass = 0xb07a4a;
  const brassDk = 0x5a3a20;
  const brassHi = 0xe0b070;
  const iron = 0x4a4038;
  const ironDk = 0x2a2420;
  const glow = 0xffb050;
  const glowHi = 0xffe6a8;
  const eye = 0xffd27a;
  return [
    // Bottes et jambes trapues.
    ...dupX([
      b(0.22, 0.09, 0.05, 0.3, 0.18, 0.42, ironDk),
      b(0.22, 0.3, 0, 0.24, 0.3, 0.28, brassDk),
      b(0.22, 0.48, 0.08, 0.28, 0.14, 0.32, iron),
    ]),
    // Bassin ceinturé de sacoches.
    b(0, 0.64, 0, 0.7, 0.22, 0.44, brassDk),
    b(-0.26, 0.66, 0.22, 0.18, 0.2, 0.1, brass),
    b(0.26, 0.66, 0.22, 0.18, 0.2, 0.1, brass),
    // Torse voûté et plastron de cuivre.
    b(0, 0.94, 0.05, 0.76, 0.44, 0.5, brass),
    b(0, 0.98, 0.28, 0.5, 0.3, 0.1, brassHi),
    b(0, 1.02, 0.34, 0.24, 0.1, 0.04, glow, true),
    // Sac de mines dans le dos et mèches qui dépassent.
    b(0, 1.1, -0.36, 0.5, 0.56, 0.28, ironDk),
    b(-0.12, 1.42, -0.36, 0.14, 0.14, 0.14, glow, true),
    b(0.12, 1.44, -0.36, 0.14, 0.16, 0.14, glow, true),
    b(0, 1.5, -0.36, 0.1, 0.12, 0.1, glowHi, true),
    // Bras gauche qui tient la mine prête.
    b(-0.5, 1.08, 0.06, 0.24, 0.26, 0.36, iron),
    b(-0.54, 0.86, 0.26, 0.2, 0.3, 0.22, brass),
    b(-0.54, 0.76, 0.44, 0.26, 0.24, 0.26, ironDk),
    b(-0.54, 0.76, 0.56, 0.14, 0.14, 0.08, glow, true),
    // Bras droit avec la pelle.
    b(0.5, 1.08, 0.06, 0.24, 0.26, 0.36, iron),
    b(0.54, 0.88, 0.24, 0.2, 0.3, 0.22, brass),
    b(0.56, 0.8, 0.42, 0.08, 0.9, 0.08, brassDk),
    b(0.56, 0.3, 0.42, 0.26, 0.22, 0.1, brassHi),
    // Casque à lanterne, visière et yeux.
    b(0, 1.36, 0.08, 0.44, 0.3, 0.42, iron),
    b(0, 1.42, 0.3, 0.36, 0.16, 0.1, brassHi),
    b(0, 1.38, 0.36, 0.26, 0.06, 0.04, eye, true),
    b(0, 1.56, 0.08, 0.26, 0.1, 0.3, brass),
    b(0, 1.66, 0.18, 0.16, 0.12, 0.16, glow, true),
    b(0, 1.72, 0.18, 0.08, 0.06, 0.08, glowHi, true),
  ];
})();

// --------------------------------------------------------------- BOBINE (v1.21)
// Bobine haute tension de la Machine-Monde : pylône à entrefer cuivré, double anneau
// d'isolateurs turquoise, noyau lumineux et deux bras-électrodes tendus vers le joueur.
const BOBINE: Vox[] = (() => {
  const copper = 0xb8703a;
  const copperDk = 0x5a3418;
  const copperHi = 0xf0b070;
  const steel = 0x4a5058;
  const steelDk = 0x262a30;
  const glow = 0x5af0e0;
  const glowHi = 0xd8fff8;
  return [
    // Socle tripode et pieds.
    ...dupX([
      b(0.3, 0.08, 0.06, 0.26, 0.16, 0.46, steelDk),
      b(0.3, 0.3, 0, 0.16, 0.34, 0.2, steel),
    ]),
    b(0, 0.08, -0.28, 0.3, 0.16, 0.3, steelDk),
    b(0, 0.52, 0, 0.5, 0.28, 0.44, steelDk),
    // Colonne de cuivre à spires.
    b(0, 0.86, 0, 0.34, 0.42, 0.34, copper),
    b(0, 0.78, 0, 0.44, 0.08, 0.42, copperDk),
    b(0, 1.0, 0, 0.44, 0.08, 0.42, copperDk),
    b(0, 1.22, 0, 0.34, 0.4, 0.34, copper),
    b(0, 1.3, 0, 0.44, 0.08, 0.42, copperHi),
    // Double anneau d'isolateurs turquoise.
    b(0, 1.5, 0, 0.9, 0.12, 0.9, steel),
    b(0, 1.5, 0.42, 0.26, 0.16, 0.12, glow, true),
    b(0, 1.5, -0.42, 0.26, 0.16, 0.12, glow, true),
    b(-0.44, 1.5, 0, 0.12, 0.16, 0.26, glow, true),
    b(0.44, 1.5, 0, 0.12, 0.16, 0.26, glow, true),
    // Noyau : entrefer clair entre deux mâchoires de cuivre.
    b(0, 1.66, 0, 0.5, 0.2, 0.5, copperDk),
    b(0, 1.82, 0, 0.34, 0.2, 0.34, glow, true),
    b(0, 1.82, 0, 0.2, 0.24, 0.2, glowHi, true),
    b(0, 2.0, 0, 0.5, 0.18, 0.5, copper),
    b(0, 2.12, 0, 0.3, 0.08, 0.3, copperHi),
    // Bras-électrodes tendus vers l'avant.
    ...dupX([
      b(0.52, 1.24, 0.2, 0.16, 0.42, 0.16, steelDk),
      b(0.62, 1.1, 0.42, 0.14, 0.14, 0.34, copper),
      b(0.64, 1.1, 0.62, 0.16, 0.16, 0.12, glow, true),
    ]),
  ];
})();

// --------------------------------------------------------------- FOUISSEUR (v1.22)
// Fouisseur embusqué du Coffre : rongeur de terre voûté, pattes-creuses et mandibules,
// plaque dorsale striée, yeux ambre.
const FOUISSEUR: Vox[] = (() => {
  const dirt = 0x8a6a4a;
  const dirtDk = 0x4a3524;
  const dirtHi = 0xb08a5c;
  const claw = 0x2e2420;
  const eye = 0xffc060;
  const glow = 0xffa040;
  return [
    // Pattes avant-creuses et griffes.
    ...dupX([
      b(0.36, 0.22, 0.2, 0.34, 0.22, 0.5, dirtDk),
      b(0.42, 0.16, 0.5, 0.3, 0.14, 0.3, claw),
      b(0.34, 0.16, 0.68, 0.08, 0.1, 0.2, claw),
      b(0.42, 0.16, 0.68, 0.08, 0.1, 0.22, claw),
      b(0.5, 0.16, 0.68, 0.08, 0.1, 0.2, claw),
      b(0.3, 0.48, -0.06, 0.28, 0.32, 0.36, dirt),
    ]),
    // Corps bas et dos bombé.
    b(0, 0.52, 0, 0.8, 0.42, 0.9, dirt),
    b(0, 0.76, -0.06, 0.62, 0.2, 0.7, dirtHi),
    b(0, 0.86, -0.34, 0.5, 0.22, 0.36, dirtDk),
    // Plaques de terre sur le dos.
    b(0, 0.88, -0.1, 0.36, 0.1, 0.14, dirtHi),
    b(0, 0.9, 0.14, 0.3, 0.1, 0.12, dirtHi),
    // Tête basse, mandibules et lueur.
    b(0, 0.6, 0.5, 0.5, 0.34, 0.36, dirtDk),
    b(0, 0.5, 0.72, 0.36, 0.14, 0.14, claw),
    b(-0.16, 0.64, 0.68, 0.1, 0.1, 0.1, eye, true),
    b(0.16, 0.64, 0.68, 0.1, 0.1, 0.1, eye, true),
    b(0, 0.74, 0.6, 0.22, 0.1, 0.1, glow, true),
  ];
})();

// --------------------------------------------------------------- SOSIE (v1.22)
// Sosie de la Fournaise / de l'Abîme : silhouette encapuchonnée, masque biface ivoire et violet,
// quatre yeux et deux lames courtes.
const SOSIE: Vox[] = (() => {
  const cloak = 0x5a4a80;
  const cloakDk = 0x33284a;
  const bone = 0xd8d0c0;
  const violet = 0x9a8ab8;
  const blade = 0xc8c8e0;
  const eye = 0xd8b8ff;
  const glow = 0x9a70ff;
  return [
    ...dupX([
      b(0.2, 0.1, 0.04, 0.26, 0.2, 0.4, cloakDk),
      b(0.2, 0.44, 0, 0.26, 0.5, 0.3, cloakDk),
    ]),
    // Jupe fendue.
    b(0, 0.62, 0, 0.68, 0.5, 0.44, cloak),
    b(-0.2, 0.42, 0.18, 0.2, 0.5, 0.06, cloak),
    b(0.2, 0.42, 0.18, 0.2, 0.5, 0.06, cloakDk),
    // Torse étroit.
    b(0, 1.0, 0, 0.56, 0.42, 0.42, cloak),
    b(0, 1.04, 0.22, 0.24, 0.3, 0.06, bone),
    b(0, 1.04, 0.25, 0.12, 0.12, 0.04, glow, true),
    // Épaules et lames.
    ...dupX([
      b(0.44, 1.16, 0.04, 0.26, 0.24, 0.34, cloakDk),
      b(0.5, 0.94, 0.18, 0.18, 0.34, 0.2, cloak),
      b(0.52, 0.72, 0.34, 0.1, 0.42, 0.1, blade),
      b(0.52, 0.52, 0.4, 0.06, 0.22, 0.08, eye, true),
    ]),
    // Masque biface et quatre yeux.
    b(0, 1.42, 0.04, 0.44, 0.44, 0.4, bone),
    b(-0.12, 1.42, 0.25, 0.2, 0.42, 0.06, violet),
    b(0.14, 1.42, 0.25, 0.16, 0.42, 0.06, bone),
    b(-0.1, 1.5, 0.3, 0.08, 0.08, 0.04, glow, true),
    b(0.1, 1.5, 0.3, 0.08, 0.08, 0.04, glow, true),
    b(-0.1, 1.34, 0.3, 0.08, 0.06, 0.04, eye, true),
    b(0.1, 1.34, 0.3, 0.08, 0.06, 0.04, eye, true),
    // Capuche en deux pointes.
    b(-0.14, 1.7, -0.02, 0.26, 0.16, 0.34, cloakDk),
    b(0.14, 1.7, -0.02, 0.26, 0.16, 0.34, cloak),
    b(0, 1.74, 0.12, 0.16, 0.1, 0.16, glow, true),
  ];
})();

// --------------------------------------------------------------- AIMANT (v1.22)
// Aimant du Panthéon : fer à cheval d'or flottant autour d'un noyau rayonnant, deux branches
// et éclats en orbite.
const AIMANT: Vox[] = (() => {
  const gold = 0xc8a44a;
  const goldDk = 0x6a5320;
  const goldHi = 0xf0d488;
  const iron = 0x3a3630;
  const glow = 0xffe070;
  const glowHi = 0xfff8d0;
  const eye = 0xfff0a0;
  return [
    // Socle flottant et colonne.
    b(0, 0.14, 0, 0.5, 0.16, 0.5, iron),
    b(0, 0.3, 0, 0.34, 0.24, 0.34, goldDk),
    b(0, 0.8, 0, 0.3, 0.8, 0.3, gold),
    b(0, 0.62, 0, 0.42, 0.1, 0.42, goldHi),
    b(0, 1.08, 0, 0.42, 0.1, 0.42, goldHi),
    // Deux branches du fer à cheval.
    ...dupX([
      b(0.62, 1.24, 0, 0.26, 1.0, 0.3, gold),
      b(0.62, 1.78, 0, 0.32, 0.26, 0.38, iron),
      b(0.62, 1.96, 0, 0.22, 0.14, 0.28, glow, true),
      b(0.62, 0.66, 0, 0.42, 0.26, 0.4, goldDk),
    ]),
    // Pont supérieur et noyau rayonnant.
    b(0, 1.84, 0, 0.9, 0.26, 0.32, goldDk),
    b(0, 1.3, 0, 0.42, 0.42, 0.42, iron),
    b(0, 1.3, 0, 0.32, 0.32, 0.32, glow, true),
    b(0, 1.3, 0, 0.16, 0.16, 0.16, glowHi, true),
    b(0, 1.3, 0.22, 0.24, 0.16, 0.06, eye, true),
    b(0, 1.3, -0.22, 0.24, 0.16, 0.06, eye, true),
    // Éclats en orbite.
    b(-0.92, 1.5, 0.2, 0.16, 0.16, 0.16, glow, true),
    b(0.92, 1.05, -0.2, 0.16, 0.16, 0.16, glow, true),
  ];
})();

// --------------------------------------------------------------- CARILLON (v1.22)
// Carillon de la Machine-Monde : cloche de cuivre à lueur turquoise suspendue dans un cadre
// d'acier, battant lumineux.
const CARILLON: Vox[] = (() => {
  const copper = 0x9a6a3a;
  const copperDk = 0x4a3420;
  const teal = 0x3ab8b0;
  const glow = 0x5af0e0;
  const glowHi = 0xd8fff8;
  const iron = 0x262a30;
  return [
    // Cadre tripode.
    ...dupX([
      b(0.42, 0.08, 0, 0.3, 0.16, 0.5, iron),
      b(0.42, 0.7, 0, 0.16, 1.2, 0.18, iron),
      b(0.42, 1.34, 0, 0.2, 0.14, 0.22, copper),
    ]),
    b(0, 0.08, -0.34, 0.28, 0.16, 0.3, iron),
    // Poutre supérieure.
    b(0, 1.42, 0, 1.1, 0.18, 0.26, copperDk),
    b(0, 1.52, 0, 0.5, 0.14, 0.3, copper),
    // Cloche de cuivre à lueur turquoise.
    b(0, 1.24, 0, 0.34, 0.2, 0.34, copper),
    b(0, 1.02, 0, 0.62, 0.26, 0.62, copper),
    b(0, 0.84, 0, 0.86, 0.16, 0.86, copperDk),
    b(0, 0.96, 0, 0.74, 0.08, 0.74, teal, true),
    b(0, 0.74, 0, 0.62, 0.1, 0.62, copperDk),
    b(0, 0.74, 0, 0.44, 0.14, 0.44, glow, true),
    b(0, 0.74, 0, 0.24, 0.18, 0.24, glowHi, true),
    // Battant.
    b(0, 0.46, 0, 0.16, 0.36, 0.16, iron),
    b(0, 0.28, 0, 0.24, 0.16, 0.24, glow, true),
    // Œil sur le fût.
    b(0, 1.28, 0.2, 0.2, 0.08, 0.06, glowHi, true),
  ];
})();

// --------------------------------------------------------------- FONDEUR (v1.24)
// Ouvrier-fondeur du chapitre 7 : tablier de cuivre, creuset rougeoyant dans une main, louche de
// métal fondu dans l'autre, masque de soudure à deux yeux braise.
const FONDEUR: Vox[] = (() => {
  const copper = 0xb87333;
  const copperHi = 0xe09a55;
  const copperDk = 0x5a3418;
  const leather = 0x3a2a20;
  const iron = 0x34383e;
  const molten = 0xff8a3a;
  const moltenHi = 0xffd27a;
  return [
    // Bottes et jambières de cuir.
    ...dupX([
      b(0.22, 0.09, 0.05, 0.3, 0.18, 0.42, leather),
      b(0.22, 0.36, 0.02, 0.26, 0.42, 0.3, copperDk),
      b(0.22, 0.6, 0.06, 0.3, 0.14, 0.34, copper),
    ]),
    // Tablier de fondeur et bassin.
    b(0, 0.76, 0.02, 0.74, 0.3, 0.5, leather),
    b(0, 0.78, 0.26, 0.46, 0.42, 0.08, copperDk),
    // Torse large, plaque de cuivre au ventre.
    b(0, 1.12, 0.04, 0.82, 0.46, 0.54, copper),
    b(0, 1.14, 0.32, 0.56, 0.3, 0.08, copperHi),
    b(0, 1.14, 0.36, 0.18, 0.12, 0.04, molten, true),
    // Sac de minerai dans le dos et tuyau de laiton.
    b(0, 1.26, -0.36, 0.56, 0.5, 0.26, leather),
    b(0.16, 1.52, -0.36, 0.14, 0.22, 0.14, copperDk),
    b(0.16, 1.64, -0.36, 0.1, 0.06, 0.12, molten, true),
    // Bras gauche : creuset de cuivre rougeoyant.
    b(-0.52, 1.26, 0.04, 0.26, 0.26, 0.36, iron),
    b(-0.58, 1.02, 0.24, 0.22, 0.28, 0.22, copper),
    b(-0.58, 0.86, 0.34, 0.36, 0.24, 0.36, copperDk),
    b(-0.58, 0.99, 0.34, 0.26, 0.08, 0.26, molten, true),
    b(-0.58, 1.02, 0.34, 0.12, 0.06, 0.12, moltenHi, true),
    // Bras droit : longue louche de cuivre en fusion.
    b(0.52, 1.26, 0.04, 0.26, 0.26, 0.36, iron),
    b(0.58, 1.06, 0.24, 0.22, 0.28, 0.22, copper),
    b(0.62, 1.0, 0.44, 0.08, 0.08, 0.6, copperDk),
    b(0.62, 0.98, 0.74, 0.22, 0.12, 0.22, iron),
    b(0.62, 1.02, 0.74, 0.14, 0.06, 0.14, molten, true),
    // Masque de soudure, verre fumé et deux yeux braise.
    b(0, 1.58, 0.06, 0.46, 0.34, 0.44, iron),
    b(0, 1.6, 0.3, 0.34, 0.2, 0.08, copperHi),
    b(-0.09, 1.62, 0.36, 0.09, 0.07, 0.04, molten, true),
    b(0.09, 1.62, 0.36, 0.09, 0.07, 0.04, molten, true),
    b(0, 1.8, 0.06, 0.4, 0.1, 0.38, copperDk),
    b(0, 1.86, 0.06, 0.2, 0.05, 0.2, copper, true),
  ];
})();

// --------------------------------------------------------------- SENTINELLE (v1.22)
// Mini-boss de salle (hors bestiaire) : gardienne casquée de 2,7 m, épaulières de laiton,
// marteau-pilon au bras gauche, projecteur à salve au bras droit.
const SENTINELLE: Vox[] = (() => {
  const steel = 0x5a6068;
  const steelDk = 0x2e3238;
  const steelHi = 0x8a9298;
  const brass = 0xb08a4a;
  const brassDk = 0x5a4424;
  const glow = 0xffb050;
  const glowHi = 0xffe6a8;
  const eye = 0xff4030;
  return [
    // Jambes massives.
    ...dupX([
      b(0.44, 0.14, 0.04, 0.5, 0.28, 0.72, steelDk),
      b(0.42, 0.56, 0, 0.42, 0.6, 0.48, steel),
      b(0.42, 0.9, 0.06, 0.46, 0.16, 0.52, brassDk),
      b(0.42, 0.24, 0.3, 0.36, 0.14, 0.24, brass),
    ]),
    // Bassin et ceinture.
    b(0, 1.16, 0, 1.16, 0.32, 0.66, steelDk),
    b(0, 1.18, 0.32, 0.5, 0.22, 0.1, brass),
    b(0, 1.2, 0.38, 0.2, 0.12, 0.06, glow, true),
    // Torse colossal.
    b(0, 1.64, 0.02, 1.24, 0.66, 0.8, steel),
    b(0, 1.66, 0.42, 0.86, 0.46, 0.12, steelHi),
    b(0, 1.6, 0.48, 0.4, 0.24, 0.06, brass),
    b(0, 1.6, 0.52, 0.2, 0.14, 0.05, glow, true),
    // Dos et cheminées.
    b(0, 1.8, -0.42, 0.8, 0.5, 0.24, steelDk),
    ...dupX([
      b(0.24, 2.12, -0.42, 0.16, 0.34, 0.16, brassDk),
      b(0.24, 2.32, -0.42, 0.12, 0.1, 0.12, glow, true),
    ]),
    // Épaulières.
    ...dupX([
      b(0.86, 1.96, 0.02, 0.5, 0.4, 0.66, brassDk),
      b(0.9, 2.14, 0.02, 0.36, 0.14, 0.5, brass),
      b(0.94, 2.22, 0.02, 0.2, 0.06, 0.3, glow, true),
    ]),
    // Bras gauche : marteau-pilon.
    b(-0.95, 1.5, 0.14, 0.3, 0.6, 0.36, steel),
    b(-1.0, 1.12, 0.32, 0.24, 0.36, 0.26, steelDk),
    b(-1.0, 0.92, 0.42, 0.54, 0.36, 0.54, steelHi),
    b(-1.0, 0.92, 0.68, 0.4, 0.2, 0.06, glow, true),
    // Bras droit : projecteur à salve.
    b(0.95, 1.5, 0.14, 0.3, 0.6, 0.36, steel),
    b(1.0, 1.16, 0.34, 0.28, 0.32, 0.34, brassDk),
    b(1.0, 1.12, 0.6, 0.34, 0.34, 0.22, brass),
    b(1.0, 1.12, 0.74, 0.22, 0.22, 0.1, glow, true),
    // Tête casquée et visière.
    b(0, 2.28, 0.1, 0.5, 0.42, 0.48, steelDk),
    b(0, 2.34, 0.34, 0.42, 0.16, 0.1, brass),
    b(0, 2.3, 0.4, 0.32, 0.08, 0.05, eye, true),
    b(0, 2.52, 0.08, 0.32, 0.1, 0.36, brassDk),
    b(0, 2.6, 0.2, 0.14, 0.1, 0.14, glowHi, true),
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

// --------------------------------------------------------------- HARPON (v1.26)
// Chasseur à lance-harpon : armure bleu acier, bobine de corde dans le dos, canon à harpon au bras droit.
const HARPON: Vox[] = (() => {
  const suit = 0x36507a;
  const suitHi = 0x5a80b8;
  const dark = 0x1e2c44;
  const steel = 0x9ab0c8;
  const rope = 0xd8b06a;
  const eye = 0x7ad8ff;
  return [
    ...dupX([
      b(0.2, 0.12, 0.02, 0.26, 0.24, 0.36, dark),
      b(0.2, 0.5, 0, 0.2, 0.5, 0.22, suit),
      b(0.2, 0.62, 0.1, 0.16, 0.14, 0.06, suitHi),
    ]),
    b(0, 0.92, 0, 0.58, 0.26, 0.34, dark),
    b(0, 1.28, 0.02, 0.5, 0.48, 0.34, suit),
    b(0, 1.34, 0.19, 0.4, 0.34, 0.08, suitHi),
    ...dupX([b(0.36, 1.5, 0.02, 0.26, 0.2, 0.36, suit)]),
    b(-0.34, 1.24, 0.08, 0.16, 0.48, 0.18, suit),
    // Bras droit et lance-harpon.
    b(0.34, 1.26, 0.14, 0.17, 0.42, 0.19, suit),
    b(0.34, 1.2, 0.36, 0.14, 0.16, 0.5, steel),
    b(0.34, 1.2, 0.68, 0.07, 0.07, 0.34, rope),
    b(0.34, 1.2, 0.9, 0.13, 0.13, 0.16, steel),
    // Tête encapuchonnée, visière.
    b(0, 1.62, 0.02, 0.26, 0.14, 0.24, dark),
    b(0, 1.8, 0.04, 0.36, 0.32, 0.36, suit),
    b(0, 1.9, 0.0, 0.3, 0.08, 0.3, suitHi),
    b(0, 1.8, 0.23, 0.3, 0.1, 0.05, dark),
    b(-0.085, 1.81, 0.26, 0.075, 0.05, 0.025, eye, true),
    b(0.085, 1.81, 0.26, 0.075, 0.05, 0.025, eye, true),
    // Bobine de corde dans le dos.
    b(0, 1.3, -0.22, 0.36, 0.36, 0.14, rope),
    b(0, 1.3, -0.3, 0.14, 0.14, 0.06, dark),
  ];
})();

// --------------------------------------------------------------- PENDU (v1.26)
// Bête de plafond : sac vert olive, crochets au sommet du corps, tête inclinée vers l'avant.
const PENDU: Vox[] = (() => {
  const hide = 0x6f7f3a;
  const hideDk = 0x3c4720;
  const hideHi = 0x94a44e;
  const belly = 0xc8b86a;
  const hook = 0x2a2220;
  const eye = 0xffe070;
  return [
    b(0, 1.05, -0.05, 0.78, 0.62, 0.86, hide),
    b(0, 0.9, 0.05, 0.62, 0.34, 0.66, belly),
    b(0, 1.28, -0.2, 0.6, 0.3, 0.44, hideDk),
    b(0, 1.4, 0.42, 0.5, 0.4, 0.38, hideHi),
    b(0, 1.26, 0.62, 0.4, 0.14, 0.14, hideDk),
    b(-0.12, 1.42, 0.62, 0.07, 0.07, 0.05, eye, true),
    b(0.12, 1.42, 0.62, 0.07, 0.07, 0.05, eye, true),
    ...dupX([
      b(0.36, 1.66, 0.22, 0.14, 0.34, 0.16, hideDk),
      b(0.36, 1.86, 0.32, 0.2, 0.1, 0.24, hook),
      b(0.36, 1.66, -0.3, 0.14, 0.34, 0.16, hideDk),
      b(0.36, 1.86, -0.4, 0.2, 0.1, 0.24, hook),
    ]),
    ...dupX([
      b(0.5, 0.86, 0.2, 0.16, 0.5, 0.18, hideDk),
      b(0.56, 0.6, 0.32, 0.12, 0.22, 0.14, hook),
    ]),
  ];
})();

// --------------------------------------------------------------- RICOCHEUR (v1.26)
// Tireur vert-de-gris à tête-canon : l'orbe lumineuse sort du canon frontal.
const RICOCHEUR: Vox[] = (() => {
  const shell = 0x2a8a74;
  const shellHi = 0x54d4b4;
  const shellDk = 0x154a3e;
  const core = 0x5affc0;
  const steel = 0x8aa8a0;
  const eye = 0x8affd0;
  return [
    ...dupX([
      b(0.2, 0.14, 0.04, 0.24, 0.28, 0.36, shellDk),
      b(0.2, 0.52, 0, 0.2, 0.5, 0.22, shellDk),
    ]),
    b(0, 0.94, 0, 0.56, 0.26, 0.34, shell),
    b(0, 1.3, -0.04, 0.54, 0.48, 0.42, shell),
    b(0, 1.32, 0.2, 0.42, 0.34, 0.1, shellHi),
    b(0, 1.74, 0.04, 0.34, 0.34, 0.36, shellHi),
    b(0, 1.72, 0.3, 0.2, 0.2, 0.3, steel),
    b(0, 1.72, 0.48, 0.13, 0.13, 0.08, core, true),
    b(-0.12, 1.8, 0.21, 0.07, 0.06, 0.03, eye, true),
    b(0.12, 1.8, 0.21, 0.07, 0.06, 0.03, eye, true),
    ...dupX([
      b(0.36, 1.32, 0.06, 0.16, 0.44, 0.18, shellDk),
      b(0.36, 1.1, 0.18, 0.16, 0.16, 0.18, shellHi),
      b(0.22, 1.56, -0.22, 0.12, 0.2, 0.12, shellHi),
    ]),
    b(0, 1.58, -0.26, 0.16, 0.24, 0.12, shellHi),
  ];
})();

// --------------------------------------------------------------- PAVIOS (v1.26)
// Porte-bouclier : grand pavois d'acier devant lui (face +z), masse au bras droit.
const PAVIOS: Vox[] = (() => {
  const steel = 0x6e7a8c;
  const steelHi = 0x9aa8bc;
  const steelDk = 0x3a4250;
  const cloth = 0x262c36;
  const gold = 0xc8a04a;
  const eye = 0xffd080;
  return [
    ...dupX([
      b(0.24, 0.16, 0.02, 0.28, 0.32, 0.4, steelDk),
      b(0.24, 0.6, 0, 0.24, 0.56, 0.26, cloth),
      b(0.24, 0.66, 0.14, 0.2, 0.18, 0.06, steel),
    ]),
    b(0, 1.06, 0, 0.66, 0.28, 0.38, cloth),
    b(0, 1.44, 0.02, 0.6, 0.5, 0.38, steel),
    b(0, 1.48, 0.22, 0.48, 0.38, 0.08, steelHi),
    ...dupX([b(0.42, 1.66, 0.02, 0.3, 0.24, 0.4, steel), b(0.46, 1.78, 0.02, 0.14, 0.1, 0.2, steelHi)]),
    b(0, 1.86, 0.02, 0.3, 0.16, 0.28, steelDk),
    b(0, 2.04, 0.02, 0.38, 0.24, 0.38, steel),
    b(0, 2.16, 0.0, 0.3, 0.08, 0.3, gold),
    b(-0.09, 2.02, 0.22, 0.08, 0.05, 0.03, eye, true),
    b(0.09, 2.02, 0.22, 0.08, 0.05, 0.03, eye, true),
    // Bras gauche et pavois (bouclier haut devant).
    b(-0.4, 1.36, 0.16, 0.2, 0.5, 0.22, cloth),
    b(-0.42, 1.1, 0.3, 0.24, 0.2, 0.24, steelDk),
    b(0.1, 1.3, 0.5, 1.0, 1.9, 0.14, steelDk),
    b(0.1, 1.32, 0.58, 0.86, 1.7, 0.06, steel),
    b(0.1, 1.34, 0.62, 0.6, 1.36, 0.04, steelHi),
    b(0.1, 1.34, 0.64, 0.16, 0.16, 0.05, gold),
    b(0.1, 2.16, 0.54, 0.4, 0.08, 0.1, gold),
    b(0.1, 0.44, 0.54, 0.4, 0.08, 0.1, gold),
    // Bras droit (masse) derrière le pavois.
    b(0.42, 1.36, 0.16, 0.2, 0.46, 0.22, cloth),
    b(0.44, 1.12, 0.3, 0.2, 0.18, 0.22, steelDk),
  ];
})();

// --------------------------------------------------------------- GÉMEAU (v1.27)
// Créature fendue en deux : moitié gauche rose chaude, moitié droite violette, couture luisante au centre.
const GEMEAU: Vox[] = (() => {
  const leftA = 0xd870a8;
  const leftB = 0x8a3468;
  const rightA = 0x8e5ae0;
  const rightB = 0x4a2a86;
  const seam = 0xffd8f4;
  const eye = 0xffe8ff;
  return [
    // Jambes et pieds : une par moitié.
    b(-0.22, 0.14, 0.04, 0.24, 0.28, 0.36, leftB),
    b(-0.22, 0.5, 0, 0.2, 0.48, 0.22, leftA),
    b(0.22, 0.14, 0.04, 0.24, 0.28, 0.36, rightB),
    b(0.22, 0.5, 0, 0.2, 0.48, 0.22, rightA),
    // Bassin et torse, coupés net au milieu par la couture.
    b(-0.2, 0.92, 0, 0.42, 0.34, 0.38, leftA),
    b(0.2, 0.92, 0, 0.42, 0.34, 0.38, rightA),
    b(-0.2, 1.28, 0.02, 0.4, 0.44, 0.34, leftA),
    b(0.2, 1.28, 0.02, 0.4, 0.44, 0.34, rightA),
    b(-0.2, 1.3, 0.2, 0.28, 0.3, 0.06, leftB),
    b(0.2, 1.3, 0.2, 0.28, 0.3, 0.06, rightB),
    b(0, 1.28, 0.02, 0.07, 0.9, 0.3, seam, true),
    b(0, 0.9, 0.04, 0.07, 0.34, 0.4, seam, true),
    // Bras griffus.
    b(-0.48, 1.26, 0.1, 0.2, 0.46, 0.22, leftB),
    b(-0.5, 1.0, 0.24, 0.18, 0.2, 0.2, leftA),
    b(0.48, 1.26, 0.1, 0.2, 0.46, 0.22, rightB),
    b(0.5, 1.0, 0.24, 0.18, 0.2, 0.2, rightA),
    // Deux demi-têtes accolées.
    b(-0.16, 1.72, 0.02, 0.32, 0.3, 0.34, leftA),
    b(0.16, 1.72, 0.02, 0.32, 0.3, 0.34, rightA),
    b(0, 1.72, 0.02, 0.05, 0.34, 0.32, seam, true),
    b(-0.12, 1.76, 0.2, 0.08, 0.07, 0.03, eye, true),
    b(0.12, 1.76, 0.2, 0.08, 0.07, 0.03, eye, true),
    b(-0.26, 1.9, 0.02, 0.08, 0.2, 0.1, leftB),
    b(0.26, 1.9, 0.02, 0.08, 0.2, 0.1, rightB),
  ];
})();

// --------------------------------------------------------------- OUVREUR (v1.27)
// Gardien de portail : grande robe violette, capuche, anneau-portail lumineux sur la poitrine.
const OUVREUR: Vox[] = (() => {
  const robe = 0x4a3280;
  const robeHi = 0x7a5ac8;
  const dark = 0x231a40;
  const rim = 0xc8a8ff;
  const portal = 0xb88aff;
  const eye = 0xe8d8ff;
  return [
    // Robe évasée jusqu'au sol.
    b(0, 0.22, 0, 0.86, 0.44, 0.78, dark),
    b(0, 0.62, 0, 0.72, 0.48, 0.62, robe),
    b(0, 1.08, 0, 0.62, 0.5, 0.5, robe),
    b(0, 1.36, 0, 0.8, 0.28, 0.56, robeHi),
    // Anneau-portail sur la poitrine et cœur lumineux.
    b(0, 1.16, 0.28, 0.44, 0.44, 0.08, rim),
    b(0, 1.16, 0.34, 0.26, 0.26, 0.06, portal, true),
    b(0, 1.16, 0.38, 0.12, 0.12, 0.04, 0xffffff, true),
    // Manches et mains tendues vers le portail.
    b(-0.48, 1.22, 0.16, 0.22, 0.5, 0.24, robe),
    b(-0.5, 0.96, 0.32, 0.18, 0.2, 0.22, robeHi),
    b(0.48, 1.22, 0.16, 0.22, 0.5, 0.24, robe),
    b(0.5, 0.96, 0.32, 0.18, 0.2, 0.22, robeHi),
    // Capuche et visage d'ombre.
    b(0, 1.62, 0, 0.4, 0.2, 0.36, dark),
    b(0, 1.86, 0.02, 0.52, 0.44, 0.48, robeHi),
    b(0, 1.84, 0.22, 0.36, 0.3, 0.12, dark),
    b(-0.09, 1.86, 0.28, 0.08, 0.07, 0.03, eye, true),
    b(0.09, 1.86, 0.28, 0.08, 0.07, 0.03, eye, true),
    b(-0.2, 2.12, 0.0, 0.1, 0.2, 0.12, rim),
    b(0.2, 2.12, 0.0, 0.1, 0.2, 0.12, rim),
    b(0, 2.2, 0.0, 0.1, 0.24, 0.12, rim),
  ];
})();

// --------------------------------------------------------------- ÉPINE (v1.27)
// Bête basse hérissée de longues épines osseuses, tête enfoncée dans un collet de pointes.
const EPINE: Vox[] = (() => {
  const hide = 0x7a6a2a;
  const hideDk = 0x453a14;
  const hideHi = 0xb09a44;
  const bone = 0xe0d4a8;
  const tip = 0xfff0c0;
  const eye = 0xffd84a;
  return [
    ...dupX([
      b(0.3, 0.16, 0, 0.28, 0.32, 0.42, hideDk),
      b(0.32, 0.48, 0.06, 0.22, 0.4, 0.26, hide),
    ]),
    b(0, 0.72, -0.04, 0.78, 0.5, 0.92, hide),
    b(0, 0.66, 0.28, 0.6, 0.36, 0.4, hideHi),
    b(0, 0.86, 0.42, 0.44, 0.36, 0.36, hideHi),
    b(0, 0.78, 0.66, 0.3, 0.16, 0.14, hideDk),
    b(-0.1, 0.92, 0.62, 0.07, 0.07, 0.04, eye, true),
    b(0.1, 0.92, 0.62, 0.07, 0.07, 0.04, eye, true),
    // Épines dorsales et latérales.
    b(0, 1.16, -0.2, 0.16, 0.5, 0.16, bone),
    b(0, 1.44, -0.2, 0.08, 0.2, 0.08, tip, true),
    b(0, 1.1, 0.08, 0.14, 0.42, 0.14, bone),
    b(0, 1.36, 0.08, 0.07, 0.16, 0.07, tip, true),
    b(0, 1.06, -0.5, 0.14, 0.42, 0.14, bone),
    b(0, 1.32, -0.5, 0.07, 0.16, 0.07, tip, true),
    ...dupX([
      b(0.5, 0.92, -0.2, 0.44, 0.14, 0.14, bone),
      b(0.76, 0.94, -0.2, 0.16, 0.07, 0.07, tip, true),
      b(0.46, 0.82, 0.16, 0.4, 0.13, 0.13, bone),
      b(0.7, 0.84, 0.16, 0.16, 0.07, 0.07, tip, true),
      b(0.4, 0.68, -0.44, 0.16, 0.42, 0.16, bone),
      b(0.42, 0.94, -0.44, 0.08, 0.16, 0.08, tip, true),
    ]),
    b(0, 0.5, -0.6, 0.14, 0.2, 0.34, hideDk),
    b(0, 0.44, -0.82, 0.1, 0.12, 0.16, bone),
  ];
})();

// --------------------------------------------------------------- NOCTURNE (v1.27)
// Chasseuse encapuchonnée presque noire : cape déchirée, serpe, deux yeux pâles qui sont sa seule lueur.
const NOCTURNE: Vox[] = (() => {
  const clo = 0x1c1c2a;
  const cloDk = 0x0e0e16;
  const cloHi = 0x32324a;
  const metal = 0x6a6a84;
  const eye = 0xe8f0ff;
  return [
    ...dupX([
      b(0.2, 0.12, 0.04, 0.24, 0.26, 0.36, cloDk),
      b(0.2, 0.46, 0, 0.2, 0.44, 0.22, clo),
    ]),
    // Cape qui traîne derrière.
    b(0, 0.7, -0.24, 0.72, 0.9, 0.24, cloDk),
    b(0, 0.5, -0.34, 0.5, 0.5, 0.16, clo),
    b(-0.2, 0.34, -0.3, 0.18, 0.3, 0.14, cloDk),
    b(0.22, 0.3, -0.32, 0.18, 0.34, 0.14, cloDk),
    // Torse étroit, col montant.
    b(0, 1.0, 0, 0.5, 0.42, 0.34, clo),
    b(0, 1.3, 0.02, 0.44, 0.24, 0.34, cloHi),
    b(0, 1.46, 0.02, 0.5, 0.2, 0.4, cloDk),
    // Capuche pointue et visage d'ombre.
    b(0, 1.66, 0.02, 0.42, 0.28, 0.38, clo),
    b(0, 1.86, 0.0, 0.34, 0.18, 0.32, cloHi),
    b(0, 1.6, 0.22, 0.28, 0.2, 0.08, cloDk),
    b(-0.075, 1.72, 0.22, 0.07, 0.05, 0.03, eye, true),
    b(0.075, 1.72, 0.22, 0.07, 0.05, 0.03, eye, true),
    // Bras et serpe.
    b(-0.34, 1.14, 0.1, 0.18, 0.44, 0.2, cloDk),
    b(-0.36, 0.92, 0.2, 0.16, 0.18, 0.2, clo),
    b(0.34, 1.14, 0.12, 0.18, 0.42, 0.2, cloDk),
    b(0.36, 0.94, 0.26, 0.16, 0.18, 0.2, clo),
    b(0.36, 0.86, 0.44, 0.08, 0.08, 0.5, metal),
    b(0.36, 0.96, 0.7, 0.36, 0.14, 0.08, metal),
    b(0.36, 1.06, 0.62, 0.2, 0.1, 0.08, cloHi),
  ];
})();

// --------------------------------------------------------------- SALLE (v1.26)
// Boss de salle générique (hors bestiaire, teinté par variante : BRISEUR, ŒIL, FORGE, LIEN).
const SALLE: Vox[] = (() => {
  const dark = 0x3a3438;
  const plate = 0x8a8890;
  const plateHi = 0xc0bcc4;
  const trim = 0xd8b060;
  const core = 0xffe0a0;
  const eye = 0xfff0c0;
  return [
    ...dupX([
      b(0.34, 0.22, 0.06, 0.4, 0.44, 0.56, dark),
      b(0.36, 0.82, 0.02, 0.34, 0.8, 0.38, plate),
      b(0.36, 0.9, 0.22, 0.28, 0.24, 0.08, plateHi),
      b(0.36, 0.2, 0.2, 0.42, 0.2, 0.5, trim),
    ]),
    b(0, 1.42, 0, 0.9, 0.4, 0.56, dark),
    b(0, 1.46, 0.28, 0.5, 0.26, 0.08, trim),
    b(0, 1.92, 0.02, 0.96, 0.72, 0.6, plate),
    b(0, 1.96, 0.32, 0.68, 0.5, 0.1, plateHi),
    b(0, 2.0, 0.4, 0.26, 0.26, 0.1, core, true),
    ...dupX([
      b(0.68, 2.26, 0.02, 0.46, 0.36, 0.62, plate),
      b(0.74, 2.42, 0.02, 0.24, 0.14, 0.32, trim),
      b(0.7, 1.9, 0.1, 0.3, 0.74, 0.34, dark),
      b(0.74, 1.46, 0.24, 0.32, 0.3, 0.34, plate),
    ]),
    b(0, 2.44, 0.02, 0.34, 0.2, 0.32, dark),
    b(0, 2.62, 0.04, 0.42, 0.3, 0.42, plate),
    b(0, 2.8, 0.0, 0.46, 0.1, 0.46, trim),
    b(-0.1, 2.62, 0.26, 0.09, 0.06, 0.04, eye, true),
    b(0.1, 2.62, 0.26, 0.09, 0.06, 0.04, eye, true),
    b(-0.24, 2.92, -0.1, 0.1, 0.2, 0.1, trim),
    b(0, 2.96, -0.1, 0.1, 0.26, 0.1, trim),
    b(0.24, 2.92, -0.1, 0.1, 0.2, 0.1, trim),
  ];
})();


// --------------------------------------------------------------- RAFALE (v1.29)
// Tireur à trois canons : carapace de rouille, trois tubes orange sur la poitrine, dos blindé.
const RAFALE: Vox[] = (() => {
  const shell = 0x8a4428;
  const shellDk = 0x4a2214;
  const hi = 0xc86a3a;
  const tube = 0xffb050;
  const eye = 0xffe6c8;
  return [
    b(-0.22, 0.14, 0.02, 0.24, 0.28, 0.36, shellDk),
    b(-0.22, 0.5, 0, 0.2, 0.48, 0.22, shell),
    b(0.22, 0.14, 0.02, 0.24, 0.28, 0.36, shellDk),
    b(0.22, 0.5, 0, 0.2, 0.48, 0.22, shell),
    b(0, 0.92, 0, 0.56, 0.36, 0.42, shell),
    b(0, 1.3, 0.02, 0.68, 0.48, 0.46, shell),
    b(0, 1.36, -0.22, 0.52, 0.4, 0.14, shellDk),
    // Trois tubes sur la poitrine, un au-dessus de l'autre.
    b(-0.2, 1.18, 0.3, 0.14, 0.12, 0.24, tube, true),
    b(0, 1.3, 0.32, 0.14, 0.12, 0.26, tube, true),
    b(0.2, 1.18, 0.3, 0.14, 0.12, 0.24, tube, true),
    b(-0.36, 1.28, 0.08, 0.2, 0.44, 0.22, shellDk),
    b(0.36, 1.28, 0.08, 0.2, 0.44, 0.22, shellDk),
    b(0, 1.74, 0.02, 0.36, 0.28, 0.34, hi),
    b(-0.1, 1.78, 0.2, 0.08, 0.07, 0.03, eye, true),
    b(0.1, 1.78, 0.2, 0.08, 0.07, 0.03, eye, true),
    b(0, 1.98, -0.06, 0.1, 0.2, 0.12, shellDk),
  ];
})();

// --------------------------------------------------------------- SOURICIÈRE (v1.29)
// Poseuse de pièges trapue : corps turquoise bas, longue queue à pince et ventre lumineux.
const SOURICIERE: Vox[] = (() => {
  const body = 0x2e9a88;
  const bodyDk = 0x124a42;
  const hi = 0x5ad8c0;
  const glow = 0xffc050;
  const eye = 0xfff0c8;
  return [
    b(-0.3, 0.14, 0.04, 0.22, 0.28, 0.34, bodyDk),
    b(-0.3, 0.46, 0, 0.18, 0.4, 0.2, body),
    b(0.3, 0.14, 0.04, 0.22, 0.28, 0.34, bodyDk),
    b(0.3, 0.46, 0, 0.18, 0.4, 0.2, body),
    b(0, 0.78, 0, 0.72, 0.36, 0.52, body),
    b(0, 1.06, 0.04, 0.56, 0.34, 0.44, body),
    b(0, 0.82, 0.28, 0.3, 0.2, 0.06, glow, true),
    b(-0.44, 1.0, 0.1, 0.18, 0.36, 0.2, bodyDk),
    b(0.44, 1.0, 0.1, 0.18, 0.36, 0.2, bodyDk),
    b(0, 1.4, 0.06, 0.34, 0.26, 0.32, hi),
    b(-0.1, 1.42, 0.22, 0.08, 0.07, 0.03, eye, true),
    b(0.1, 1.42, 0.22, 0.08, 0.07, 0.03, eye, true),
    // Queue relevée terminée par une pince.
    b(0, 0.9, -0.36, 0.12, 0.12, 0.34, bodyDk),
    b(0, 1.14, -0.56, 0.1, 0.32, 0.1, body),
    b(-0.1, 1.34, -0.56, 0.14, 0.08, 0.1, hi),
    b(0.1, 1.34, -0.56, 0.14, 0.08, 0.1, hi),
    b(0, 1.28, -0.56, 0.08, 0.08, 0.08, glow, true),
  ];
})();

// --------------------------------------------------------------- BOUCLIER (v1.29)
// Porteur de pavois : armure bleu acier, grand bouclier tenu sur le flanc droit (x positif).
const BOUCLIER: Vox[] = (() => {
  const plate = 0x5a78b4;
  const plateDk = 0x283a60;
  const hi = 0x8ab0e8;
  const shield = 0x9ab0cc;
  const shieldDk = 0x5a6a84;
  const rim = 0xffd24a;
  const eye = 0xffe6a8;
  return [
    b(-0.2, 0.14, 0.02, 0.24, 0.28, 0.36, plateDk),
    b(-0.2, 0.5, 0, 0.2, 0.48, 0.22, plate),
    b(0.2, 0.14, 0.02, 0.24, 0.28, 0.36, plateDk),
    b(0.2, 0.5, 0, 0.2, 0.48, 0.22, plate),
    b(0, 0.94, 0, 0.56, 0.36, 0.42, plate),
    b(0, 1.32, 0.02, 0.66, 0.46, 0.44, plate),
    b(0, 1.34, 0.24, 0.4, 0.3, 0.06, plateDk),
    b(-0.42, 1.3, 0.08, 0.2, 0.46, 0.22, plateDk),
    b(-0.44, 1.02, 0.2, 0.18, 0.2, 0.2, hi),
    b(0, 1.76, 0.02, 0.34, 0.3, 0.34, hi),
    b(-0.09, 1.8, 0.2, 0.08, 0.07, 0.03, eye, true),
    b(0.09, 1.8, 0.2, 0.08, 0.07, 0.03, eye, true),
    // Le pavois, sur le flanc droit : haut, large, bordé d'or.
    b(0.56, 1.05, 0.14, 0.14, 1.9, 1.1, shield),
    b(0.64, 1.05, 0.14, 0.06, 1.7, 0.9, shieldDk),
    b(0.58, 2.04, 0.14, 0.16, 0.12, 1.16, rim),
    b(0.58, 0.1, 0.14, 0.16, 0.12, 1.16, rim),
    b(0.6, 1.1, 0.14, 0.06, 0.34, 0.34, rim, true),
  ];
})();

// --------------------------------------------------------------- SOUFFLET (v1.29)
// Souffleur : grand coffre-ballon bleu nuit, gros mufle ouvert et deux évents dorsaux.
const SOUFFLET: Vox[] = (() => {
  const hide = 0x4a6a86;
  const hideDk = 0x223446;
  const hi = 0x86b0cc;
  const maw = 0x1a2632;
  const wind = 0xa8e0ff;
  const eye = 0xe8f6ff;
  return [
    b(-0.26, 0.14, 0.02, 0.24, 0.28, 0.36, hideDk),
    b(-0.26, 0.5, 0, 0.2, 0.46, 0.22, hide),
    b(0.26, 0.14, 0.02, 0.24, 0.28, 0.36, hideDk),
    b(0.26, 0.5, 0, 0.2, 0.46, 0.22, hide),
    b(0, 0.9, -0.02, 0.82, 0.44, 0.6, hide),
    b(0, 1.28, 0.02, 0.72, 0.42, 0.56, hide),
    b(0, 1.06, 0.34, 0.5, 0.26, 0.1, hi),
    // Mufle ouvert : gueule sombre et souffle clair au fond.
    b(0, 1.62, 0.2, 0.46, 0.32, 0.3, hideDk),
    b(0, 1.62, 0.36, 0.3, 0.18, 0.08, maw),
    b(0, 1.62, 0.4, 0.16, 0.1, 0.04, wind, true),
    b(-0.3, 1.6, 0.24, 0.1, 0.1, 0.1, eye, true),
    b(0.3, 1.6, 0.24, 0.1, 0.1, 0.1, eye, true),
    b(-0.5, 1.24, 0.08, 0.2, 0.36, 0.22, hideDk),
    b(0.5, 1.24, 0.08, 0.2, 0.36, 0.22, hideDk),
    // Évents dorsaux.
    b(-0.22, 1.54, -0.16, 0.14, 0.1, 0.2, hi),
    b(0.22, 1.54, -0.16, 0.14, 0.1, 0.2, hi),
    b(-0.22, 1.64, -0.16, 0.08, 0.1, 0.12, wind, true),
    b(0.22, 1.64, -0.16, 0.08, 0.1, 0.12, wind, true),
  ];
})();

// --------------------------------------------------------------- JOUTEUR (v1.31)
// Chargeur d'obsidienne : armure sombre, large lance-corne pointée devant, yeux cyan et fente violette.
const JOUTEUR: Vox[] = (() => {
  const obs = 0x3a3058;
  const obsDk = 0x1c1630;
  const hi = 0x6a5a9c;
  const horn = 0xb8a8d8;
  const glow = 0xb46cff;
  const eye = 0x7af0e0;
  return [
    b(-0.32, 0.16, 0.04, 0.3, 0.32, 0.42, obsDk),
    b(-0.32, 0.62, 0, 0.26, 0.6, 0.28, obs),
    b(0.32, 0.16, 0.04, 0.3, 0.32, 0.42, obsDk),
    b(0.32, 0.62, 0, 0.26, 0.6, 0.28, obs),
    b(0, 1.16, 0, 0.78, 0.44, 0.56, obs),
    b(0, 1.62, 0.02, 0.92, 0.56, 0.62, hi),
    b(0, 1.66, 0.3, 0.6, 0.36, 0.1, obsDk),
    b(0, 1.1, 0.3, 0.4, 0.28, 0.08, glow, true),
    b(-0.62, 1.86, 0.02, 0.34, 0.36, 0.5, obsDk),
    b(0.62, 1.86, 0.02, 0.34, 0.36, 0.5, obsDk),
    b(-0.66, 1.34, 0.14, 0.24, 0.56, 0.28, obs),
    b(0.66, 1.34, 0.14, 0.24, 0.56, 0.28, obs),
    b(0, 2.12, 0.04, 0.46, 0.38, 0.42, obsDk),
    b(-0.12, 2.16, 0.26, 0.1, 0.08, 0.04, eye, true),
    b(0.12, 2.16, 0.26, 0.1, 0.08, 0.04, eye, true),
    // Lance-corne d'obsidienne pointée vers l'avant (+z).
    b(0, 1.98, 0.52, 0.2, 0.2, 0.5, horn),
    b(0, 1.94, 0.86, 0.14, 0.14, 0.34, horn),
    b(0, 1.9, 1.14, 0.08, 0.08, 0.34, glow, true),
    b(0, 1.98, -0.4, 0.16, 0.34, 0.3, obs),
  ];
})();

// --------------------------------------------------------------- JETEUR (v1.31)
// Lanceur en cloche : peau ambrée, panier-coupe dorsal incliné vers le ciel, bras levé tenant une orbe.
const JETEUR: Vox[] = (() => {
  const hide = 0xb07a34;
  const hideDk = 0x5a3a16;
  const hi = 0xe0b060;
  const gold = 0xffd870;
  const orb = 0xff9a3a;
  const eye = 0xfff0c8;
  return [
    b(-0.24, 0.14, 0.02, 0.24, 0.28, 0.36, hideDk),
    b(-0.24, 0.52, 0, 0.2, 0.5, 0.22, hide),
    b(0.24, 0.14, 0.02, 0.24, 0.28, 0.36, hideDk),
    b(0.24, 0.52, 0, 0.2, 0.5, 0.22, hide),
    b(0, 0.96, -0.02, 0.62, 0.4, 0.5, hide),
    b(0, 1.34, 0.04, 0.7, 0.44, 0.5, hi),
    // Panier dorsal en forme de coupe, ouvert vers le ciel.
    b(0, 1.66, -0.24, 0.52, 0.14, 0.5, hideDk),
    b(-0.26, 1.82, -0.24, 0.1, 0.28, 0.46, gold),
    b(0.26, 1.82, -0.24, 0.1, 0.28, 0.46, gold),
    b(0, 1.8, -0.48, 0.5, 0.28, 0.1, gold),
    b(0, 1.84, -0.24, 0.3, 0.1, 0.3, orb, true),
    // Bras gauche levé qui tient l'orbe.
    b(-0.48, 1.4, 0.14, 0.2, 0.5, 0.22, hideDk),
    b(-0.5, 1.74, 0.24, 0.2, 0.2, 0.3, hide),
    b(-0.5, 1.96, 0.34, 0.26, 0.26, 0.26, orb, true),
    // Tête basse, gros yeux clairs.
    b(0, 1.5, 0.34, 0.34, 0.28, 0.26, hideDk),
    b(-0.09, 1.54, 0.48, 0.08, 0.07, 0.03, eye, true),
    b(0.09, 1.54, 0.48, 0.08, 0.07, 0.03, eye, true),
    b(0, 1.36, 0.5, 0.18, 0.1, 0.06, gold),
  ];
})();

// --------------------------------------------------------------- REMPART (v1.32)
// Tireur à pavois : armure d'acier bleu, grand pavois frontal à fente de visée et foyer bleu, casque à crête.
const REMPART: Vox[] = (() => {
  const steel = 0x4a86a8;
  const steelDk = 0x203a4a;
  const steelHi = 0x86c4e0;
  const glow = 0x8ad8ff;
  return [
    b(-0.3, 0.2, 0.02, 0.28, 0.4, 0.36, steelDk),
    b(-0.3, 0.68, 0, 0.24, 0.56, 0.28, steel),
    b(0.3, 0.2, 0.02, 0.28, 0.4, 0.36, steelDk),
    b(0.3, 0.68, 0, 0.24, 0.56, 0.28, steel),
    b(0, 1.05, 0, 0.72, 0.32, 0.46, steelDk),
    b(0, 1.5, -0.04, 0.86, 0.6, 0.54, steel),
    b(0, 1.56, 0.12, 0.7, 0.42, 0.2, steelHi),
    b(-0.58, 1.82, -0.02, 0.34, 0.34, 0.5, steelDk),
    b(0.58, 1.82, -0.02, 0.34, 0.34, 0.5, steelDk),
    b(0, 2.04, -0.04, 0.4, 0.34, 0.4, steelDk),
    b(0, 2.06, 0.16, 0.34, 0.08, 0.06, glow, true),
    b(0, 2.26, -0.06, 0.12, 0.14, 0.34, steelHi),
    b(0, 1.96, -0.36, 0.4, 0.2, 0.16, steelHi),
    b(-0.56, 1.38, 0.16, 0.22, 0.5, 0.24, steelDk),
    b(0.56, 1.38, 0.16, 0.22, 0.5, 0.24, steelDk),
    // Grand pavois frontal (+z) : plaque, renforts sombres, foyer bleu et fente de visée.
    b(0, 1.32, 0.44, 1.5, 1.9, 0.16, steelHi),
    b(0, 0.42, 0.46, 1.56, 0.18, 0.2, steelDk),
    b(0, 2.22, 0.46, 1.56, 0.18, 0.2, steelDk),
    b(0, 1.34, 0.54, 0.36, 0.36, 0.08, glow, true),
    b(0, 1.92, 0.54, 0.1, 0.44, 0.06, glow, true),
    b(-0.6, 1.32, 0.54, 0.08, 1.5, 0.06, steelDk),
    b(0.6, 1.32, 0.54, 0.08, 1.5, 0.06, steelDk),
  ];
})();

// --------------------------------------------------------------- VENTOUSE (v1.32)
// Bête rampante : sac vert acide, ventouse frontale, poche ventrale et mèche qui luit sur le dos.
const VENTOUSE: Vox[] = (() => {
  const acid = 0xa8b84a;
  const acidDk = 0x4a5220;
  const acidHi = 0xd0dc70;
  const glow = 0xffe070;
  const eye = 0xfff0c8;
  return [
    b(-0.36, 0.16, 0.24, 0.18, 0.34, 0.2, acidDk),
    b(-0.36, 0.16, -0.22, 0.18, 0.34, 0.2, acidDk),
    b(0.36, 0.16, 0.24, 0.18, 0.34, 0.2, acidDk),
    b(0.36, 0.16, -0.22, 0.18, 0.34, 0.2, acidDk),
    b(-0.22, 0.1, 0.5, 0.14, 0.14, 0.26, acidDk),
    b(0.22, 0.1, 0.5, 0.14, 0.14, 0.26, acidDk),
    b(0, 0.62, -0.08, 0.78, 0.66, 0.86, acid),
    b(0, 0.78, -0.32, 0.56, 0.4, 0.42, acidHi),
    b(0, 0.42, 0.02, 0.5, 0.34, 0.5, glow, true),
    b(0, 0.82, 0.34, 0.5, 0.42, 0.36, acidHi),
    b(0, 0.78, 0.56, 0.44, 0.36, 0.1, acidDk),
    b(0, 0.78, 0.62, 0.24, 0.2, 0.06, glow, true),
    b(-0.22, 1.04, 0.44, 0.08, 0.08, 0.04, eye, true),
    b(0.22, 1.04, 0.44, 0.08, 0.08, 0.04, eye, true),
    b(0, 1.16, -0.16, 0.1, 0.26, 0.1, acidDk),
    b(0, 1.34, -0.16, 0.16, 0.14, 0.16, glow, true),
  ];
})();

// --------------------------------------------------------------- SOUDEUR (v1.42)
// Ouvrier mécano : combinaison turquoise, bouteille de gaz sur le dos, masque à verre clair et
// chalumeau tendu devant lui (buse incandescente).
const SOUDEUR: Vox[] = (() => {
  const suit = 0x2f8f96;
  const suitDk = 0x154a55;
  const suitHi = 0x6ad0d6;
  const steel = 0x5c6670;
  const steelDk = 0x252c33;
  const brass = 0xc08a3c;
  const glass = 0xe8ffb0;
  const flame = 0x7af0ff;
  const tank = 0xb84a2a;
  return [
    b(-0.24, 0.18, 0, 0.22, 0.36, 0.34, suitDk),
    b(0.24, 0.18, 0, 0.22, 0.36, 0.34, suitDk),
    b(-0.24, 0.06, 0.12, 0.24, 0.12, 0.36, steelDk),
    b(0.24, 0.06, 0.12, 0.24, 0.12, 0.36, steelDk),
    b(0, 0.72, 0, 0.7, 0.7, 0.5, suit),
    b(0, 0.86, 0.22, 0.46, 0.36, 0.14, suitHi),
    b(-0.3, 1.18, 0.12, 0.18, 0.18, 0.18, steelDk),
    b(0.3, 1.14, 0.16, 0.18, 0.18, 0.18, steelDk),
    b(0.3, 1.18, 0.36, 0.16, 0.16, 0.3, steel),
    b(0.3, 1.18, 0.56, 0.1, 0.1, 0.18, brass),
    b(0.3, 1.18, 0.68, 0.07, 0.07, 0.12, flame, true),
    b(-0.3, 1.12, 0.4, 0.16, 0.12, 0.22, suitDk),
    b(0, 1.52, 0.06, 0.44, 0.44, 0.44, suitDk),
    b(0, 1.5, 0.28, 0.34, 0.28, 0.08, glass, true),
    b(0, 1.74, 0.06, 0.46, 0.08, 0.46, suitHi),
    b(0, 1.0, -0.36, 0.3, 0.62, 0.3, tank),
    b(0, 1.34, -0.36, 0.14, 0.1, 0.14, brass),
    b(0, 0.62, -0.34, 0.44, 0.1, 0.36, steelDk),
    b(0, 0.5, -0.36, 0.3, 0.14, 0.26, flame, true),
  ];
})();

// --------------------------------------------------------------- MARTELEUR (v1.42)
// Colosse de laiton : torse large, épaulières, casque à fente chaude et grande masse à la main droite.
const MARTELEUR: Vox[] = (() => {
  const armor = 0xb87838;
  const armorDk = 0x5a3416;
  const armorHi = 0xe0aa5a;
  const steel = 0x6a7078;
  const steelDk = 0x2a2e34;
  const glow = 0xffd070;
  const hot = 0xff8a3a;
  return [
    b(-0.3, 0.24, 0, 0.3, 0.48, 0.42, armorDk),
    b(0.3, 0.24, 0, 0.3, 0.48, 0.42, armorDk),
    b(-0.3, 0.08, 0.1, 0.32, 0.16, 0.46, steelDk),
    b(0.3, 0.08, 0.1, 0.32, 0.16, 0.46, steelDk),
    b(0, 0.92, 0, 0.96, 0.9, 0.66, armor),
    b(0, 1.06, 0.32, 0.6, 0.46, 0.1, armorHi),
    b(0, 0.86, 0.34, 0.3, 0.2, 0.08, glow, true),
    b(-0.62, 1.3, 0, 0.34, 0.3, 0.54, armorHi),
    b(0.62, 1.3, 0, 0.34, 0.3, 0.54, armorHi),
    b(-0.68, 0.86, 0.16, 0.24, 0.6, 0.28, armorDk),
    b(0.68, 0.96, 0.2, 0.24, 0.62, 0.28, armorDk),
    b(0.68, 0.56, 0.3, 0.2, 0.2, 0.2, steel),
    b(0.68, 0.96, 0.34, 0.12, 0.9, 0.12, steel),
    b(0.68, 1.46, 0.42, 0.5, 0.34, 0.64, steelDk),
    b(0.68, 1.64, 0.42, 0.36, 0.06, 0.5, armorHi),
    b(0.68, 1.32, 0.42, 0.38, 0.05, 0.52, hot, true),
    b(0, 1.62, 0.04, 0.5, 0.44, 0.48, armorDk),
    b(0, 1.62, 0.3, 0.4, 0.12, 0.06, glow, true),
    b(0, 1.86, 0.04, 0.54, 0.1, 0.52, armorHi),
    b(0, 1.5, -0.34, 0.5, 0.5, 0.24, armor),
    b(0, 1.02, -0.4, 0.4, 0.36, 0.18, steelDk),
  ];
})();

// --------------------------------------------------------------- BONDISSEUR (v1.43)
// Sauteur olive : longues pattes arrière à ressort, buste penché, tête à cornes et ventre clair.
const BONDISSEUR: Vox[] = (() => {
  const hide = 0x7a8f3e;
  const hideDk = 0x3e4a1e;
  const hideHi = 0xa8c05a;
  const belly = 0xc8c08a;
  const steel = 0x5c6670;
  const glow = 0xd8ff5a;
  return [
    b(-0.34, 0.3, -0.1, 0.24, 0.6, 0.26, hideDk),
    b(0.34, 0.3, -0.1, 0.24, 0.6, 0.26, hideDk),
    b(-0.4, 0.2, -0.26, 0.16, 0.4, 0.16, steel),
    b(0.4, 0.2, -0.26, 0.16, 0.4, 0.16, steel),
    b(-0.28, 0.06, 0.16, 0.26, 0.12, 0.48, hideDk),
    b(0.28, 0.06, 0.16, 0.26, 0.12, 0.48, hideDk),
    b(0, 0.78, 0.06, 0.6, 0.5, 0.44, hide),
    b(0, 0.74, 0.24, 0.38, 0.34, 0.12, belly),
    b(-0.26, 0.6, 0.3, 0.2, 0.2, 0.34, hideHi),
    b(0.26, 0.6, 0.3, 0.2, 0.2, 0.34, hideHi),
    b(0, 1.18, 0.16, 0.44, 0.36, 0.44, hide),
    b(0, 1.22, 0.4, 0.3, 0.16, 0.08, glow, true),
    b(-0.18, 1.44, 0.1, 0.08, 0.34, 0.08, hideHi),
    b(0.18, 1.44, 0.1, 0.08, 0.34, 0.08, hideHi),
    b(-0.3, 1.3, 0.02, 0.14, 0.14, 0.14, hideDk),
    b(0.3, 1.3, 0.02, 0.14, 0.14, 0.14, hideDk),
    b(0, 0.9, -0.28, 0.26, 0.3, 0.18, hideDk),
  ];
})();

// --------------------------------------------------------------- LUCARNE (v1.43)
// Veilleuse violette : robe longue, capuche, lanterne-ouverture tenue devant elle (anneau de laiton et
// disque lumineux) d’où sort son tir.
const LUCARNE: Vox[] = (() => {
  const robe = 0x8a4aa8;
  const robeDk = 0x46245c;
  const robeHi = 0xc080e0;
  const brass = 0xc8a04a;
  const steelDk = 0x2a2233;
  const glow = 0xe0a8ff;
  const eye = 0xfff0c0;
  return [
    b(0, 0.5, 0, 0.68, 1.0, 0.54, robeDk),
    b(0, 0.14, 0.04, 0.78, 0.28, 0.62, robeDk),
    b(0, 0.9, 0.02, 0.56, 0.56, 0.46, robe),
    b(0, 1.0, 0.24, 0.36, 0.36, 0.08, robeHi),
    b(-0.36, 1.04, 0.14, 0.16, 0.56, 0.2, robe),
    b(0.36, 1.08, 0.2, 0.16, 0.56, 0.2, robe),
    b(0, 1.56, 0.04, 0.44, 0.4, 0.44, robeDk),
    b(0, 1.62, 0.28, 0.28, 0.16, 0.06, steelDk),
    b(-0.1, 1.62, 0.32, 0.08, 0.08, 0.04, eye, true),
    b(0.1, 1.62, 0.32, 0.08, 0.08, 0.04, eye, true),
    b(0, 1.82, 0.02, 0.3, 0.14, 0.3, robeHi),
    b(0.42, 1.26, 0.44, 0.1, 0.5, 0.1, brass),
    b(0.42, 1.52, 0.44, 0.36, 0.1, 0.1, brass),
    b(0.42, 1.52, 0.44, 0.06, 0.42, 0.06, brass),
    b(0.42, 1.52, 0.48, 0.28, 0.3, 0.08, glow, true),
    b(0, 0.6, -0.32, 0.32, 0.5, 0.14, robe),
  ];
})();

// --------------------------------------------------------------- TENAILLE (v1.43)
// Chevalier-crabe turquoise : torse large, casque à visière claire, pince géante à droite (bouclier
// mobile) et pince fine à gauche.
const TENAILLE: Vox[] = (() => {
  const shell = 0x3f8f7c;
  const shellDk = 0x1c4a40;
  const shellHi = 0x6ecfb4;
  const steel = 0x687880;
  const steelDk = 0x2a3238;
  const brass = 0xc0a050;
  const glow = 0x7af0d8;
  return [
    b(-0.28, 0.24, 0, 0.26, 0.48, 0.4, shellDk),
    b(0.28, 0.24, 0, 0.26, 0.48, 0.4, shellDk),
    b(-0.28, 0.08, 0.12, 0.3, 0.16, 0.44, steelDk),
    b(0.28, 0.08, 0.12, 0.3, 0.16, 0.44, steelDk),
    b(0, 0.86, 0, 0.86, 0.8, 0.6, shell),
    b(0, 0.98, 0.3, 0.52, 0.4, 0.1, shellHi),
    b(0, 0.72, 0.32, 0.26, 0.14, 0.08, glow, true),
    b(-0.58, 1.16, 0.06, 0.3, 0.3, 0.44, shellHi),
    b(0.58, 1.2, 0.06, 0.3, 0.3, 0.44, shellHi),
    b(0.72, 0.98, 0.34, 0.5, 0.9, 0.2, shellHi),
    b(0.72, 1.44, 0.44, 0.56, 0.16, 0.34, brass),
    b(0.96, 1.16, 0.44, 0.2, 0.7, 0.34, shellDk),
    b(0.72, 0.62, 0.46, 0.42, 0.14, 0.3, glow, true),
    b(-0.62, 0.92, 0.26, 0.24, 0.24, 0.52, shell),
    b(-0.62, 1.0, 0.56, 0.16, 0.12, 0.36, brass),
    b(-0.62, 0.86, 0.56, 0.16, 0.1, 0.36, brass),
    b(0, 1.54, 0.04, 0.48, 0.42, 0.46, shellDk),
    b(0, 1.56, 0.3, 0.36, 0.12, 0.06, glow, true),
    b(0, 1.78, 0.04, 0.3, 0.12, 0.3, brass),
    b(-0.2, 1.84, 0.04, 0.1, 0.16, 0.1, shellHi),
    b(0.2, 1.84, 0.04, 0.1, 0.16, 0.1, shellHi),
    b(0, 1.0, -0.34, 0.54, 0.44, 0.18, shellDk),
  ];
})();


// --------------------------------------------------------------- RIVETEUR (v1.46)
// Tourelle ancrée gris-bleu : trépied lourd, fût riveté, trois canons courts et capsule lumineuse au sommet (point faible).
const RIVETEUR: Vox[] = (() => {
  const steel = 0x8a94a8;
  const steelDk = 0x3a404c;
  const steelHi = 0xc0cadc;
  const glow = 0x9ad8ff;
  const rivet = 0xd8a850;
  return [
    b(-0.5, 0.08, 0, 0.22, 0.16, 0.7, steelDk),
    b(0.5, 0.08, 0, 0.22, 0.16, 0.7, steelDk),
    b(0, 0.08, 0.42, 0.22, 0.16, 0.6, steelDk),
    b(0, 0.3, 0, 0.5, 0.4, 0.5, steelDk),
    b(0, 0.72, 0, 0.3, 0.5, 0.3, steel),
    b(-0.28, 1.02, 0, 0.24, 0.16, 0.24, rivet),
    b(0.28, 1.02, 0, 0.24, 0.16, 0.24, rivet),
    b(0, 1.1, 0, 0.84, 0.5, 0.7, steel),
    b(0, 1.12, 0.38, 0.56, 0.3, 0.1, steelHi),
    b(-0.26, 1.1, 0.44, 0.1, 0.1, 0.04, glow, true),
    b(0.26, 1.1, 0.44, 0.1, 0.1, 0.04, glow, true),
    b(-0.2, 1.1, 0.62, 0.12, 0.12, 0.5, steelDk),
    b(0, 1.1, 0.62, 0.12, 0.12, 0.56, steelDk),
    b(0.2, 1.1, 0.62, 0.12, 0.12, 0.5, steelDk),
    b(0, 1.2, -0.4, 0.5, 0.34, 0.2, steelDk),
    b(0, 1.72, 0, 0.34, 0.3, 0.34, steelHi),
    b(0, 1.72, 0.16, 0.2, 0.16, 0.08, glow, true),
  ];
})();

// --------------------------------------------------------------- PORTE-SCEAU (v1.46)
// Porteur en robe verte : grand manteau, table de sceau d'or tenue haut à droite, disque de sceau lumineux.
const PORTESCEAU: Vox[] = (() => {
  const robe = 0x2f6a5c;
  const robeDk = 0x16403a;
  const robeHi = 0x62b8a0;
  const gold = 0xd8b050;
  const seal = 0x8affe0;
  const glow = 0x7ad8ff;
  return [
    b(-0.24, 0.12, 0, 0.24, 0.24, 0.4, robeDk),
    b(0.24, 0.12, 0, 0.24, 0.24, 0.4, robeDk),
    b(0, 0.72, 0, 0.72, 1.0, 0.5, robe),
    b(0, 0.86, 0.26, 0.4, 0.6, 0.08, robeHi),
    b(0, 0.46, 0.26, 0.56, 0.1, 0.08, gold),
    b(-0.46, 1.0, 0.1, 0.2, 0.7, 0.26, robeDk),
    b(0.46, 1.0, 0.1, 0.2, 0.7, 0.26, robeDk),
    b(-0.5, 0.66, 0.2, 0.2, 0.2, 0.22, robeHi),
    b(0.5, 1.36, 0.2, 0.2, 0.2, 0.22, robeHi),
    b(0.52, 1.5, 0.44, 0.5, 0.66, 0.12, gold),
    b(0.52, 1.62, 0.52, 0.3, 0.34, 0.06, seal, true),
    b(0.52, 1.46, 0.52, 0.36, 0.06, 0.05, robeDk),
    b(-0.52, 1.0, 0.3, 0.16, 0.3, 0.16, gold),
    b(0, 1.5, 0.04, 0.46, 0.44, 0.44, robeDk),
    b(0, 1.55, 0.28, 0.34, 0.16, 0.06, robeHi),
    b(-0.1, 1.56, 0.32, 0.08, 0.08, 0.04, glow, true),
    b(0.1, 1.56, 0.32, 0.08, 0.08, 0.04, glow, true),
    b(0, 1.76, 0, 0.5, 0.12, 0.48, robeHi),
    b(0, 1.88, -0.04, 0.3, 0.14, 0.3, gold),
    b(0, 2.06, -0.04, 0.16, 0.2, 0.16, seal, true),
    b(0, 1.2, -0.36, 0.4, 0.5, 0.22, robeDk),
  ];
})();

// --------------------------------------------------------------- BASCULEUR (v1.46)
// Traqueur violet penché, capeline en arrière, lame de bascule et yeux roses.
const BASCULEUR: Vox[] = (() => {
  const cloth = 0x6a4a9a;
  const clothDk = 0x2e1e4a;
  const clothHi = 0x9a78d8;
  const steel = 0x9aa4b8;
  const steelDk = 0x3a4050;
  const glow = 0xff8ae0;
  return [
    b(-0.22, 0.3, 0, 0.22, 0.6, 0.26, clothDk),
    b(0.22, 0.3, 0, 0.22, 0.6, 0.26, clothDk),
    b(-0.22, 0.07, 0.1, 0.26, 0.14, 0.4, steelDk),
    b(0.22, 0.07, 0.1, 0.26, 0.14, 0.4, steelDk),
    b(0, 0.9, 0.04, 0.6, 0.62, 0.42, cloth),
    b(0, 1.02, 0.28, 0.32, 0.4, 0.08, clothHi),
    b(0, 1.22, -0.2, 0.56, 0.7, 0.2, clothDk),
    b(-0.62, 0.86, -0.2, 0.36, 1.0, 0.12, clothHi),
    b(-0.4, 1.1, 0.06, 0.18, 0.5, 0.22, cloth),
    b(0.4, 1.1, 0.06, 0.18, 0.5, 0.22, cloth),
    b(0.4, 0.8, 0.3, 0.16, 0.22, 0.2, clothDk),
    b(0.52, 0.86, 0.62, 0.1, 0.14, 0.5, steel),
    b(0.52, 0.86, 0.9, 0.08, 0.1, 0.3, steelDk),
    b(-0.4, 0.7, 0.26, 0.16, 0.16, 0.16, steelDk),
    b(0, 1.5, 0.02, 0.4, 0.4, 0.42, clothDk),
    b(0, 1.56, 0.24, 0.3, 0.14, 0.06, clothHi),
    b(-0.1, 1.57, 0.28, 0.08, 0.08, 0.04, glow, true),
    b(0.1, 1.57, 0.28, 0.08, 0.08, 0.04, glow, true),
    b(0, 1.74, 0, 0.44, 0.14, 0.44, clothHi),
    b(0, 1.88, -0.04, 0.28, 0.18, 0.28, clothDk),
    b(0, 1.3, -0.36, 0.34, 0.34, 0.12, steelDk),
  ];
})();

// --------------------------------------------------------------- CLAIRON (v1.46)
// Sonneur de laiton : grand pavillon de corne en avant, double embouchure lumineuse, robe sombre.
const CLAIRON: Vox[] = (() => {
  const brass = 0xb89a4a;
  const brassDk = 0x5a4a1e;
  const brassHi = 0xe8d07a;
  const cloth = 0x4a3a5a;
  const clothDk = 0x241c30;
  const glow = 0x9ae0ff;
  return [
    b(-0.24, 0.26, 0, 0.22, 0.52, 0.28, clothDk),
    b(0.24, 0.26, 0, 0.22, 0.52, 0.28, clothDk),
    b(-0.24, 0.07, 0.1, 0.26, 0.14, 0.42, brassDk),
    b(0.24, 0.07, 0.1, 0.26, 0.14, 0.42, brassDk),
    b(0, 0.82, 0, 0.66, 0.62, 0.46, cloth),
    b(0, 0.94, 0.24, 0.36, 0.38, 0.1, brass),
    b(-0.42, 1.08, 0.06, 0.18, 0.5, 0.24, cloth),
    b(0.42, 1.08, 0.06, 0.18, 0.5, 0.24, cloth),
    b(-0.44, 0.8, 0.26, 0.18, 0.2, 0.22, brass),
    b(0.44, 0.8, 0.26, 0.18, 0.2, 0.22, brass),
    b(0, 1.06, 0.62, 0.3, 0.3, 0.5, brassDk),
    b(0, 1.06, 0.92, 0.62, 0.62, 0.34, brass),
    b(0, 1.06, 1.12, 0.84, 0.84, 0.14, brassHi),
    b(0, 1.06, 1.2, 0.56, 0.56, 0.08, 0x101014),
    b(0, 1.06, 1.26, 0.2, 0.2, 0.06, glow, true),
    b(0.3, 1.06, 0.6, 0.1, 0.14, 0.3, glow, true),
    b(-0.3, 1.06, 0.6, 0.1, 0.14, 0.3, glow, true),
    b(0, 1.46, 0.02, 0.42, 0.4, 0.42, clothDk),
    b(0, 1.52, 0.26, 0.32, 0.14, 0.06, brass),
    b(-0.1, 1.54, 0.3, 0.08, 0.08, 0.04, glow, true),
    b(0.1, 1.54, 0.3, 0.08, 0.08, 0.04, glow, true),
    b(0, 1.72, 0, 0.46, 0.14, 0.46, brassDk),
    b(-0.2, 1.86, 0, 0.12, 0.22, 0.12, brassHi),
    b(0.2, 1.86, 0, 0.12, 0.22, 0.12, brassHi),
  ];
})();

// --------------------------------------------------------------- REPIQUEUR (v1.47)
// Crabe vert-de-gris : carapace basse, pinces hautes, rangée d'yeux pâles ; il longe les surfaces.
const REPIQUEUR: Vox[] = (() => {
  const shell = 0x4a9a6a;
  const shellDk = 0x1e4630;
  const shellHi = 0x8ad8a8;
  const claw = 0x2e6a4a;
  const glow = 0xa8ffb0;
  return [
    b(-0.48, 0.27, 0.3, 0.3, 0.54, 0.3, shellDk),
    b(0.48, 0.27, 0.3, 0.3, 0.54, 0.3, shellDk),
    b(-0.54, 0.27, -0.36, 0.3, 0.54, 0.3, shellDk),
    b(0.54, 0.27, -0.36, 0.3, 0.54, 0.3, shellDk),
    b(0, 0.86, 0, 1.3, 0.78, 1.15, shell),
    b(0, 1.02, 0.26, 0.9, 0.44, 0.7, shellHi),
    b(0, 0.8, -0.62, 0.72, 0.42, 0.16, shellDk),
    b(-0.92, 0.78, 0.5, 0.52, 0.34, 0.84, claw),
    b(0.92, 0.78, 0.5, 0.52, 0.34, 0.84, claw),
    b(-0.92, 0.86, 1.16, 0.3, 0.44, 0.48, shellHi),
    b(0.92, 0.86, 1.16, 0.3, 0.44, 0.48, shellHi),
    b(-0.3, 1.38, 0.6, 0.18, 0.24, 0.18, shellDk),
    b(0.3, 1.38, 0.6, 0.18, 0.24, 0.18, shellDk),
    b(-0.3, 1.48, 0.72, 0.14, 0.14, 0.08, glow, true),
    b(0.3, 1.48, 0.72, 0.14, 0.14, 0.08, glow, true),
    b(0, 1.3, 0.24, 0.42, 0.2, 0.5, shellDk),
    b(0, 1.36, 0.5, 0.2, 0.12, 0.08, glow, true),
  ];
})();

// --------------------------------------------------------------- LA SOUFFLERIE (v1.47)
// Soufflet de fonderie : gros corps de fonte cuivrée, bouche ronde à lèvres claires, cœur incandescent.
const SOUFFLERIE: Vox[] = (() => {
  const iron = 0xb86a3a;
  const ironDk = 0x5a2f1a;
  const ironHi = 0xe8a060;
  const dark = 0x1a1210;
  const glow = 0xffb050;
  return [
    b(-0.52, 0.26, 0, 0.42, 0.52, 0.6, ironDk),
    b(0.52, 0.26, 0, 0.42, 0.52, 0.6, ironDk),
    b(0, 0.76, 0, 1.35, 0.75, 1.2, ironDk),
    b(0, 1.5, -0.06, 1.65, 1.05, 1.35, iron),
    b(0, 1.6, 0.36, 1.05, 0.6, 0.66, ironHi),
    b(0, 1.74, 0.84, 1.2, 0.75, 0.42, ironDk),
    b(0, 1.74, 1.08, 0.93, 0.51, 0.12, dark),
    b(0, 1.74, 1.14, 0.66, 0.3, 0.09, glow, true),
    b(-0.87, 1.5, 0.3, 0.2, 0.75, 0.75, ironDk),
    b(0.87, 1.5, 0.3, 0.2, 0.75, 0.75, ironDk),
    b(0, 2.16, -0.03, 1.05, 0.27, 1.05, ironHi),
    b(0, 2.43, 0, 0.5, 0.45, 0.5, ironDk),
    b(0, 2.5, 0.27, 0.3, 0.2, 0.12, glow, true),
    b(-0.45, 0.48, -0.69, 0.48, 0.45, 0.2, ironDk),
    b(0.45, 0.48, -0.69, 0.48, 0.45, 0.2, ironDk),
    b(0, 1.2, -0.74, 0.8, 0.8, 0.2, ironDk),
  ];
})();

// --------------------------------------------------------------- LE CLOU (v1.47)
// Clou de chair et de fer rouge : pointe d'acier en haut, fût trapu, cœur rouge qui bat avant l'explosion.
const CLOU: Vox[] = (() => {
  const iron = 0xb04a3a;
  const ironDk = 0x4a1e18;
  const ironHi = 0xe88a6a;
  const steel = 0xd0d4dc;
  const glow = 0xff5a3a;
  return [
    b(-0.3, 0.33, 0, 0.3, 0.66, 0.36, ironDk),
    b(0.3, 0.33, 0, 0.3, 0.66, 0.36, ironDk),
    b(0, 0.9, 0, 0.84, 0.54, 0.75, iron),
    b(0, 1.23, 0.06, 0.63, 0.42, 0.6, ironDk),
    b(0, 1.62, 0.06, 0.45, 0.5, 0.45, iron),
    b(0, 1.95, 0.06, 0.27, 0.36, 0.27, steel),
    b(0, 2.19, 0.06, 0.12, 0.24, 0.12, steel),
    b(0, 0.9, 0.42, 0.4, 0.3, 0.12, glow, true),
    b(-0.21, 1.5, 0.36, 0.12, 0.12, 0.09, glow, true),
    b(0.21, 1.5, 0.36, 0.12, 0.12, 0.09, glow, true),
    b(-0.54, 0.75, -0.3, 0.27, 0.3, 0.6, ironDk),
    b(0.54, 0.75, -0.3, 0.27, 0.3, 0.6, ironDk),
    b(0, 0.45, -0.45, 0.3, 0.75, 0.24, ironHi),
  ];
})();

// --------------------------------------------------------------- LE TISSERAND (v1.47)
// Araignée de soie violette : longues pattes fines, fuseau dressé, glandes à fil lumineuses à ses flancs.
const TISSERAND: Vox[] = (() => {
  const shell = 0x8a7ab8;
  const shellDk = 0x3a3058;
  const shellHi = 0xc8b8f0;
  const thread = 0xe8d8ff;
  const glow = 0xff9ae0;
  return [
    b(-0.45, 0.78, 0, 0.18, 1.35, 0.18, shellDk),
    b(0.45, 0.78, 0, 0.18, 1.35, 0.18, shellDk),
    b(-0.69, 0.78, 0.48, 0.18, 1.35, 0.18, shellDk),
    b(0.69, 0.78, 0.48, 0.18, 1.35, 0.18, shellDk),
    b(-0.21, 0.18, 0.6, 0.21, 0.3, 0.21, shell),
    b(0.21, 0.18, 0.6, 0.21, 0.3, 0.21, shell),
    b(0, 1.72, -0.18, 1.2, 1.5, 1.08, shell),
    b(0, 1.95, 0.24, 0.75, 0.75, 0.3, shellHi),
    b(0, 1.29, -0.75, 0.75, 0.75, 0.33, shellDk),
    b(-0.93, 1.87, 0.33, 0.39, 0.39, 0.75, shellDk),
    b(0.93, 1.87, 0.33, 0.39, 0.39, 0.75, shellDk),
    b(-0.93, 1.92, 0.78, 0.21, 0.21, 0.24, thread, true),
    b(0.93, 1.92, 0.78, 0.21, 0.21, 0.24, thread, true),
    b(0, 2.67, -0.03, 0.66, 0.54, 0.66, shellDk),
    b(-0.18, 2.73, 0.33, 0.15, 0.15, 0.09, glow, true),
    b(0.18, 2.73, 0.33, 0.15, 0.15, 0.09, glow, true),
    b(0, 3.06, -0.09, 0.45, 0.24, 0.45, shellHi),
    b(0, 3.3, -0.09, 0.21, 0.3, 0.21, thread, true),
  ];
})();

// --------------------------------------------------------------- LA PRIEURE (v1.48)
// Prieure d'or et de marbre : longue robe, voile, auréole dressée derrière la tête, mains levées vers le ciel.
const PRIEURE: Vox[] = (() => {
  const gold = 0xd8b860;
  const goldDk = 0x6a5320;
  const goldHi = 0xffe8a0;
  const marble = 0xf0e8d8;
  const glow = 0xfff0b0;
  return [
    b(-0.21, 0.4, 0, 0.27, 0.8, 0.33, goldDk),
    b(0.21, 0.4, 0, 0.27, 0.8, 0.33, goldDk),
    b(0, 0.9, -0.03, 0.9, 1.15, 0.66, marble),
    b(0, 0.98, 0.3, 0.6, 0.9, 0.24, gold),
    b(0, 1.5, 0, 0.66, 0.36, 0.45, gold),
    b(0, 1.86, 0.03, 0.45, 0.45, 0.42, marble),
    b(0, 2.17, 0, 0.57, 0.2, 0.54, goldHi),
    b(0, 2.06, 0.24, 0.3, 0.24, 0.1, glow, true),
    b(-0.72, 1.72, 0.18, 0.3, 0.78, 0.3, gold),
    b(0.72, 1.72, 0.18, 0.3, 0.78, 0.3, gold),
    b(-0.72, 2.18, 0.3, 0.27, 0.27, 0.27, goldHi),
    b(0.72, 2.18, 0.3, 0.27, 0.27, 0.27, goldHi),
    b(-0.72, 2.34, 0.3, 0.15, 0.15, 0.15, glow, true),
    b(0.72, 2.34, 0.3, 0.15, 0.15, 0.15, glow, true),
    b(0, 2.34, -0.3, 1.5, 0.15, 0.15, goldHi),
    b(-0.75, 2.34, -0.3, 0.15, 0.45, 0.15, goldHi),
    b(0.75, 2.34, -0.3, 0.15, 0.45, 0.15, goldHi),
    b(0, 2.79, -0.3, 0.15, 0.45, 0.15, goldHi),
    b(0, 0.3, 0, 1.1, 0.3, 0.9, goldDk),
  ];
})();

// --------------------------------------------------------------- LE VOLANT (v1.48)
// Volant d'engrenage turquoise : grand disque à rayons monté sur un axe de fonte, moyeu lumineux, socle à roulettes.
const VOLANT: Vox[] = (() => {
  const steel = 0x5a94a8;
  const steelDk = 0x24404c;
  const steelHi = 0x9ae0ff;
  const iron = 0x3a4e58;
  const glow = 0x7ae0ff;
  const ring: Vox[] = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ring.push(b(Math.cos(a) * 0.96, 1.5 + Math.sin(a) * 0.96, 0, 0.36, 0.36, 0.3, steel));
  }
  return [
    ...ring,
    b(-0.62, 1.5, 0, 0.72, 0.24, 0.24, steelDk),
    b(0.62, 1.5, 0, 0.72, 0.24, 0.24, steelDk),
    b(0, 1.94, 0, 0.24, 0.62, 0.24, steelDk),
    b(0, 1.06, 0, 0.24, 0.62, 0.24, steelDk),
    b(-0.5, 1.86, 0, 0.24, 0.24, 0.24, steelDk),
    b(0.5, 1.86, 0, 0.24, 0.24, 0.24, steelDk),
    b(-0.5, 1.14, 0, 0.24, 0.24, 0.24, steelDk),
    b(0.5, 1.14, 0, 0.24, 0.24, 0.24, steelDk),
    b(0, 1.5, 0.12, 0.5, 0.5, 0.36, steelHi),
    b(0, 1.5, 0.28, 0.24, 0.24, 0.14, glow, true),
    b(0, 0.52, 0, 0.36, 1.0, 0.36, iron),
    b(0, 0.12, 0, 1.0, 0.24, 1.3, steelDk),
    b(-0.42, 0.12, 0.48, 0.24, 0.24, 0.24, iron),
    b(0.42, 0.12, 0.48, 0.24, 0.24, 0.24, iron),
    b(-0.42, 0.12, -0.48, 0.24, 0.24, 0.24, iron),
    b(0.42, 0.12, -0.48, 0.24, 0.24, 0.24, iron),
  ];
})();

// --------------------------------------------------------------- LE SCELLEUR (v1.48)
// Sceleur de cuivre : buste court, bras tenant un tampon à sceau levé au-dessus d'une enclume minuscule, disque gravé sur la poitrine.
const SCELLEUR: Vox[] = (() => {
  const copper = 0xc87a3a;
  const copperDk = 0x5a3216;
  const copperHi = 0xf0b070;
  const dk = 0x2a1a10;
  const glow = 0xffd070;
  return [
    b(-0.3, 0.33, 0, 0.3, 0.66, 0.36, copperDk),
    b(0.3, 0.33, 0, 0.3, 0.66, 0.36, copperDk),
    b(0, 0.92, 0, 0.92, 0.6, 0.7, copper),
    b(0, 1.2, 0.03, 0.68, 0.36, 0.56, copperDk),
    b(0, 1.5, 0.03, 0.45, 0.42, 0.42, copper),
    b(0, 1.81, 0.03, 0.33, 0.22, 0.33, copperHi),
    b(0, 1.48, 0.3, 0.3, 0.1, 0.08, glow, true),
    b(0, 0.95, 0.37, 0.36, 0.36, 0.1, copperHi),
    b(0, 0.95, 0.43, 0.2, 0.2, 0.06, dk),
    b(-0.66, 1.3, 0.22, 0.3, 0.62, 0.3, copper),
    b(0.66, 1.3, 0.22, 0.3, 0.62, 0.3, copper),
    b(0, 1.24, 0.52, 0.56, 0.22, 0.56, copperDk),
    b(0, 1.4, 0.52, 0.22, 0.3, 0.22, copperHi),
    b(0, 1.58, 0.52, 0.42, 0.12, 0.42, glow, true),
    b(0, 0.42, -0.5, 0.7, 0.45, 0.24, copperDk),
    b(0, 0.7, -0.5, 0.36, 0.3, 0.2, copperHi),
  ];
})();

// --------------------------------------------------------------- LA COULÉE (v1.48)
// Limace de métal fondu : corps bas et long, dos de scories cuivrées, ventre incandescent qui laisse la traînée.
const COULEE: Vox[] = (() => {
  const slag = 0xb8682a;
  const slagDk = 0x4a2812;
  const slagHi = 0xe89a50;
  const crust = 0x2a1a12;
  const glow = 0xff7a30;
  return [
    b(0, 0.3, 0.1, 1.1, 0.42, 0.8, slag),
    b(0, 0.5, 0.1, 0.8, 0.34, 0.6, slagHi),
    b(-0.9, 0.42, 0.1, 0.5, 0.48, 0.66, slagDk),
    b(0.9, 0.42, 0.1, 0.5, 0.48, 0.66, slagDk),
    b(-1.2, 0.34, 0.1, 0.3, 0.34, 0.44, crust),
    b(1.2, 0.34, 0.1, 0.3, 0.34, 0.44, crust),
    b(0, 0.74, -0.1, 0.5, 0.3, 0.45, crust),
    b(-0.36, 0.8, 0.15, 0.3, 0.24, 0.3, slagDk),
    b(0.36, 0.8, 0.15, 0.3, 0.24, 0.3, slagDk),
    b(0, 0.16, 0.1, 0.8, 0.14, 0.56, glow, true),
    b(-0.7, 0.2, 0.1, 0.24, 0.14, 0.4, glow, true),
    b(0.7, 0.2, 0.1, 0.24, 0.14, 0.4, glow, true),
    b(-0.35, 1.02, 0.2, 0.12, 0.12, 0.08, glow, true),
    b(0.35, 1.02, 0.2, 0.12, 0.12, 0.08, glow, true),
    b(-0.3, 0.66, 0.48, 0.2, 0.2, 0.14, slag),
    b(0.3, 0.66, 0.48, 0.2, 0.2, 0.14, slag),
  ];
})();

// --------------------------------------------------------------- LE RÉPÉTEUR (v1.51)
// Écho violet de L'Abîme : robe longue, porte-voix de laiton tourné vers l'avant, bouche luisante, deux échos suspendus derrière les épaules.
const REPETEUR: Vox[] = (() => {
  const violet = 0xb46cff;
  const violetDk = 0x3e2a66;
  const violetHi = 0xe0c8ff;
  const brass = 0xb89a4a;
  const glow = 0xd8b0ff;
  return [
    b(-0.22, 0.4, 0, 0.28, 0.8, 0.32, violetDk),
    b(0.22, 0.4, 0, 0.28, 0.8, 0.32, violetDk),
    b(0, 0.95, 0, 0.84, 1.0, 0.56, violet),
    b(0, 1.5, 0.02, 0.66, 0.38, 0.48, violetDk),
    b(0, 1.82, 0.04, 0.44, 0.42, 0.42, violet),
    b(0, 1.8, 0.34, 0.56, 0.46, 0.3, brass),
    b(0, 1.8, 0.52, 0.4, 0.34, 0.12, glow, true),
    b(-0.3, 1.98, 0.04, 0.2, 0.2, 0.2, glow, true),
    b(0.3, 1.98, 0.04, 0.2, 0.2, 0.2, glow, true),
    b(-0.66, 1.66, -0.1, 0.3, 0.3, 0.3, violetHi),
    b(0.66, 1.66, -0.1, 0.3, 0.3, 0.3, violetHi),
    b(-0.66, 1.66, -0.3, 0.5, 0.1, 0.1, brass),
    b(0.66, 1.66, -0.3, 0.5, 0.1, 0.1, brass),
    b(-0.66, 1.28, -0.3, 0.1, 0.5, 0.1, brass),
    b(0.66, 1.28, -0.3, 0.1, 0.5, 0.1, brass),
    b(0, 0.3, 0, 1.0, 0.3, 0.8, violetDk),
  ];
})();

// --------------------------------------------------------------- LE PERFORATEUR (v1.51)
// Foreur de marbre du Panthéon : buste ivoire, plaque et cœur dorés, tête-foret de plus en plus fine pointée vers l'avant.
const PERFORATEUR: Vox[] = (() => {
  const ivory = 0xf0e0c0;
  const ivoryDk = 0x6a5f4a;
  const gold = 0xd8b060;
  const goldHi = 0xffe090;
  const glow = 0xfff0c0;
  return [
    b(-0.26, 0.42, 0, 0.3, 0.84, 0.36, ivoryDk),
    b(0.26, 0.42, 0, 0.3, 0.84, 0.36, ivoryDk),
    b(0, 1.0, 0, 0.9, 1.0, 0.66, ivory),
    b(0, 1.06, 0.36, 0.6, 0.66, 0.14, gold),
    b(0, 1.06, 0.46, 0.3, 0.3, 0.1, glow, true),
    b(0, 1.56, 0.02, 0.7, 0.24, 0.54, gold),
    b(0, 1.76, 0.06, 0.5, 0.36, 0.5, ivory),
    b(0, 1.8, 0.3, 0.42, 0.42, 0.14, goldHi),
    b(0, 1.8, 0.5, 0.3, 0.3, 0.34, ivory),
    b(0, 1.8, 0.74, 0.18, 0.18, 0.24, gold),
    b(0, 1.8, 0.9, 0.08, 0.08, 0.14, glow, true),
    b(-0.7, 1.3, 0.1, 0.3, 0.7, 0.3, ivory),
    b(0.7, 1.3, 0.1, 0.3, 0.7, 0.3, ivory),
    b(-0.7, 0.94, 0.2, 0.26, 0.26, 0.26, gold),
    b(0.7, 0.94, 0.2, 0.26, 0.26, 0.26, gold),
    b(0, 0.32, 0, 1.0, 0.3, 0.9, ivoryDk),
  ];
})();

// --------------------------------------------------------------- L'ACCUMULATEUR (v1.51)
// Machine ambre de la Machine-Monde : cinq bobines empilées sur le dos, châssis de fonte, cœur et visière luisants.
const ACCUMULATEUR: Vox[] = (() => {
  const amber = 0xd8a03a;
  const amberDk = 0x5a3f16;
  const amberHi = 0xffd060;
  const iron = 0x3a3228;
  const glow = 0xffe070;
  const coils: Vox[] = [];
  for (let i = 0; i < 5; i++) {
    coils.push(b(-0.52, 1.1 + i * 0.2, -0.34, 0.3, 0.12, 0.3, i % 2 ? amberHi : amber));
    coils.push(b(0.52, 1.1 + i * 0.2, -0.34, 0.3, 0.12, 0.3, i % 2 ? amberHi : amber));
  }
  return [
    ...coils,
    b(-0.28, 0.42, 0, 0.3, 0.84, 0.36, amberDk),
    b(0.28, 0.42, 0, 0.3, 0.84, 0.36, amberDk),
    b(0, 1.0, 0, 0.94, 0.98, 0.68, amber),
    b(0, 1.04, 0.36, 0.42, 0.5, 0.12, iron),
    b(0, 1.04, 0.44, 0.22, 0.22, 0.08, glow, true),
    b(0, 1.56, 0.02, 0.72, 0.24, 0.56, iron),
    b(0, 1.8, 0.03, 0.46, 0.4, 0.44, amber),
    b(0, 1.84, 0.27, 0.34, 0.14, 0.08, glow, true),
    b(-0.7, 1.34, 0.14, 0.3, 0.68, 0.3, amberDk),
    b(0.7, 1.34, 0.14, 0.3, 0.68, 0.3, amberDk),
    b(-0.7, 1.0, 0.26, 0.26, 0.26, 0.3, amberHi),
    b(0.7, 1.0, 0.26, 0.26, 0.26, 0.3, amberHi),
    b(0, 0.3, 0, 1.06, 0.3, 0.9, amberDk),
    b(0, 1.5, -0.34, 1.3, 0.14, 0.24, iron),
    b(0, 2.12, -0.34, 0.5, 0.14, 0.26, glow, true),
  ];
})();

// --------------------------------------------------------------- LE GRAVEUR (v1.51)
// Scribe de cuivre de la Porte de Cuivre : buste voûté, visière orange, long bras tendu devant lui, pointeau luisant près du sol.
const GRAVEUR: Vox[] = (() => {
  const copper = 0xd07a3a;
  const copperDk = 0x5c3418;
  const copperHi = 0xf0a860;
  const iron = 0x2e2420;
  const glow = 0xffb050;
  return [
    b(-0.3, 0.4, 0, 0.3, 0.8, 0.36, copperDk),
    b(0.3, 0.4, 0, 0.3, 0.8, 0.36, copperDk),
    b(0, 0.96, 0, 0.9, 0.86, 0.64, copper),
    b(0, 1.1, 0.34, 0.5, 0.5, 0.12, copperHi),
    b(0, 1.1, 0.42, 0.3, 0.3, 0.08, iron),
    b(0, 1.4, 0.05, 0.62, 0.24, 0.5, copperDk),
    b(0, 1.62, 0.16, 0.46, 0.4, 0.44, copper),
    b(0, 1.68, 0.38, 0.36, 0.16, 0.1, glow, true),
    b(-0.7, 1.2, 0.2, 0.3, 0.7, 0.3, copper),
    b(0.7, 1.2, 0.2, 0.3, 0.7, 0.3, copper),
    b(0, 0.94, 0.62, 0.26, 0.9, 0.26, copperDk),
    b(0, 0.5, 0.68, 0.2, 0.34, 0.2, iron),
    b(0, 0.3, 0.72, 0.12, 0.14, 0.12, glow, true),
    b(0, 0.32, -0.5, 0.8, 0.5, 0.26, copperDk),
    b(0, 0.62, -0.5, 0.4, 0.26, 0.2, copperHi),
  ];
})();

// --------------------------------------------------------------- LE BALAYEUR (v1.53)
// Machine turquoise de la Machine-Monde : châssis sur deux chenilles, tourelle à œil luisant, deux cheminées et un balai de fonte à l'avant.
const BALAYEUR: Vox[] = (() => {
  const teal = 0x3ac4b8;
  const tealDk = 0x1c4a48;
  const tealHi = 0x8af0e4;
  const iron = 0x2e3a3a;
  const glow = 0x7af0e0;
  return [
    b(-0.52, 0.22, 0, 0.34, 0.44, 1.0, iron),
    b(0.52, 0.22, 0, 0.34, 0.44, 1.0, iron),
    b(0, 0.72, 0, 0.96, 0.62, 0.86, teal),
    b(0, 0.72, 0.44, 0.7, 0.34, 0.12, iron),
    b(0, 0.76, 0.52, 0.5, 0.16, 0.06, glow, true),
    b(0, 1.18, -0.06, 0.68, 0.36, 0.6, tealDk),
    b(0, 1.44, 0.02, 0.44, 0.2, 0.44, teal),
    b(0, 1.5, 0.26, 0.34, 0.12, 0.08, glow, true),
    b(-0.66, 1.06, -0.2, 0.3, 0.3, 0.5, tealDk),
    b(0.66, 1.06, -0.2, 0.3, 0.3, 0.5, tealDk),
    b(-0.66, 1.24, -0.2, 0.26, 0.12, 0.42, tealHi),
    b(0.66, 1.24, -0.2, 0.26, 0.12, 0.42, tealHi),
    b(-0.56, 0.5, 0.7, 0.5, 0.16, 0.24, tealHi),
    b(0.56, 0.5, 0.7, 0.5, 0.16, 0.24, tealHi),
    b(0, 0.5, 0.74, 0.66, 0.16, 0.24, teal),
    b(0, 0.5, 0.86, 0.56, 0.08, 0.08, glow, true),
    b(0, 0.36, -0.52, 0.7, 0.3, 0.24, tealDk),
  ];
})();

// --------------------------------------------------------------- LA CLOISON (v1.53)
// Ouvrière de la Porte de Cuivre : buste cuivré, visière orange, grand panneau de cuivre porté devant elle et sac de rivets dans le dos.
const CLOISON: Vox[] = (() => {
  const copper = 0xc8843a;
  const copperDk = 0x5a3418;
  const copperHi = 0xf0b070;
  const iron = 0x2e2420;
  const glow = 0xffb050;
  return [
    b(-0.3, 0.42, 0, 0.3, 0.84, 0.36, copperDk),
    b(0.3, 0.42, 0, 0.3, 0.84, 0.36, copperDk),
    b(0, 1.0, 0, 0.86, 0.92, 0.62, copper),
    b(0, 1.12, 0.34, 0.46, 0.46, 0.12, copperHi),
    b(0, 1.12, 0.42, 0.26, 0.26, 0.08, iron),
    b(0, 1.5, 0.04, 0.6, 0.24, 0.48, copperDk),
    b(0, 1.74, 0.08, 0.44, 0.38, 0.42, copper),
    b(0, 1.8, 0.3, 0.34, 0.14, 0.08, glow, true),
    b(-0.52, 1.16, 0.62, 1.05, 1.5, 0.14, copperHi),
    b(-0.52, 1.16, 0.7, 0.9, 1.3, 0.06, copper),
    b(-0.52, 1.98, 0.62, 1.15, 0.14, 0.2, copperDk),
    b(-0.52, 0.4, 0.62, 1.15, 0.14, 0.2, copperDk),
    b(-0.02, 1.2, 0.5, 0.14, 0.5, 0.2, copperDk),
    b(0.66, 1.2, 0.16, 0.3, 0.66, 0.3, copperDk),
    b(0.66, 0.9, 0.3, 0.26, 0.26, 0.26, copperHi),
    b(0, 0.32, -0.42, 0.74, 0.44, 0.24, copperDk),
    b(0, 0.6, -0.42, 0.36, 0.22, 0.2, copperHi),
  ];
})();

// --------------------------------------------------------------- LE MIROIR (v1.54)
// Automate coffre-fort du Coffre : caisse de laiton, serrure à cadran, grande glace cerclée d'acier tenue devant lui.
const MIROIR: Vox[] = (() => {
  const brass = 0xc8b060;
  const brassDk = 0x4e3f1a;
  const brassHi = 0xf0d890;
  const iron = 0x3a4048;
  const ironDk = 0x22262c;
  const glass = 0x9ad8e8;
  const glassHi = 0xd8f4ff;
  const glow = 0xffe9a0;
  return [
    b(-0.3, 0.34, 0, 0.3, 0.68, 0.34, brassDk),
    b(0.3, 0.34, 0, 0.3, 0.68, 0.34, brassDk),
    b(-0.3, 0.06, 0.1, 0.34, 0.12, 0.46, ironDk),
    b(0.3, 0.06, 0.1, 0.34, 0.12, 0.46, ironDk),
    b(0, 0.98, 0, 0.96, 0.66, 0.66, brass),
    b(0, 1.02, 0.35, 0.72, 0.44, 0.08, brassDk),
    b(0, 1.02, 0.4, 0.24, 0.24, 0.06, brassHi),
    b(0, 0.98, 0.43, 0.1, 0.1, 0.04, ironDk),
    b(0, 1.36, 0.02, 0.72, 0.12, 0.56, brassHi),
    b(-0.38, 1.0, 0.42, 0.22, 0.5, 0.22, brassDk),
    b(0.38, 1.0, 0.42, 0.22, 0.5, 0.22, brassDk),
    b(0, 1.5, 0.1, 0.62, 0.22, 0.5, brassDk),
    b(0, 1.64, 0.2, 0.44, 0.3, 0.4, brass),
    b(-0.12, 1.66, 0.41, 0.1, 0.08, 0.04, glow, true),
    b(0.12, 1.66, 0.41, 0.1, 0.08, 0.04, glow, true),
    b(0, 1.22, 0.62, 0.9, 1.3, 0.1, iron),
    b(0, 1.22, 0.68, 0.74, 1.12, 0.05, glass),
    b(-0.18, 1.42, 0.71, 0.3, 0.5, 0.03, glassHi),
    b(0, 1.92, 0.62, 1.0, 0.12, 0.16, brassHi),
    b(0, 0.52, 0.62, 1.0, 0.12, 0.16, brassHi),
    b(0, 1.22, 0.69, 0.72, 0.06, 0.04, glow, true),
    b(0, 0.52, -0.36, 0.8, 0.3, 0.24, brassDk),
  ];
})();

// --------------------------------------------------------------- LA LOUPE (v1.54)
// Fournaise à lentille : corps de fonte, gueule braise, grand verre convexe cerclé de fer porté à deux mains.
const LOUPE: Vox[] = (() => {
  const iron = 0x5a3a24;
  const ironDk = 0x2e1c12;
  const ironHi = 0x9a6a3a;
  const ember = 0xd86a2a;
  const glass = 0xffb050;
  const glassHi = 0xffe08a;
  return [
    b(-0.3, 0.34, 0, 0.3, 0.68, 0.34, ironDk),
    b(0.3, 0.34, 0, 0.3, 0.68, 0.34, ironDk),
    b(-0.3, 0.06, 0.1, 0.34, 0.12, 0.46, ironDk),
    b(0.3, 0.06, 0.1, 0.34, 0.12, 0.46, ironDk),
    b(0, 0.9, 0, 0.86, 0.6, 0.56, iron),
    b(0, 0.92, 0.3, 0.5, 0.3, 0.06, ember),
    b(0, 0.92, 0.34, 0.3, 0.12, 0.04, glassHi, true),
    b(0, 1.24, 0.02, 0.66, 0.16, 0.48, ironHi),
    b(-0.42, 1.1, 0.34, 0.2, 0.46, 0.24, ironDk),
    b(0.42, 1.1, 0.34, 0.2, 0.46, 0.24, ironDk),
    b(-0.36, 1.52, 0.02, 0.14, 0.28, 0.14, ironDk),
    b(0.36, 1.52, 0.02, 0.14, 0.28, 0.14, ironDk),
    b(0, 1.62, 0.06, 0.58, 0.32, 0.5, iron),
    b(0, 1.66, 0.32, 0.4, 0.2, 0.08, ember),
    b(0, 1.66, 0.36, 0.2, 0.08, 0.04, glassHi, true),
    b(0, 1.12, 0.56, 0.8, 0.8, 0.1, ironDk),
    b(0, 1.12, 0.63, 0.6, 0.6, 0.06, glass),
    b(0, 1.12, 0.67, 0.26, 0.26, 0.04, glassHi, true),
    b(-0.44, 1.12, 0.5, 0.14, 0.2, 0.16, ironHi),
    b(0.44, 1.12, 0.5, 0.14, 0.2, 0.16, ironHi),
    b(0, 0.36, -0.36, 0.7, 0.4, 0.22, ironDk),
  ];
})();

// --------------------------------------------------------------- LE PESE-OR (v1.55)
// Balance d'or du Panthéon : socle et colonne de laiton, tête à deux yeux jaune-vert, fléau horizontal
// portant deux plateaux suspendus dont le centre luit là où la pesée frappera.
const PESEOR: Vox[] = (() => {
  const gold = 0xd8b048;
  const goldDk = 0x5a4618;
  const goldHi = 0xf4e090;
  const iron = 0x3a3a2a;
  const glow = 0xf4ff4a;
  return [
    b(-0.28, 0.09, 0.04, 0.3, 0.18, 0.5, iron),
    b(0.28, 0.09, 0.04, 0.3, 0.18, 0.5, iron),
    b(0, 0.24, 0, 0.72, 0.14, 0.62, goldDk),
    b(0, 0.86, 0, 0.34, 1.1, 0.34, gold),
    b(0, 0.86, 0.16, 0.12, 1.0, 0.06, goldHi),
    b(0, 0.58, 0, 0.46, 0.12, 0.46, goldHi),
    b(0, 1.56, 0, 0.56, 0.5, 0.5, goldDk),
    b(0, 1.6, 0.24, 0.4, 0.26, 0.08, goldHi),
    b(-0.1, 1.62, 0.29, 0.08, 0.08, 0.04, glow, true),
    b(0.1, 1.62, 0.29, 0.08, 0.08, 0.04, glow, true),
    b(0, 1.9, 0, 1.9, 0.14, 0.16, gold),
    b(0, 1.98, 0, 0.5, 0.08, 0.22, goldHi),
    b(0, 1.7, 0, 0.24, 0.28, 0.24, goldHi),
    b(-0.86, 1.62, 0, 0.06, 0.44, 0.06, iron),
    b(0.86, 1.62, 0, 0.06, 0.44, 0.06, iron),
    b(-0.86, 1.36, 0, 0.62, 0.08, 0.62, goldHi),
    b(0.86, 1.36, 0, 0.62, 0.08, 0.62, goldHi),
    b(-0.86, 1.41, 0, 0.34, 0.04, 0.34, goldDk),
    b(0.86, 1.41, 0, 0.34, 0.04, 0.34, goldDk),
    b(-0.86, 1.43, 0, 0.16, 0.04, 0.16, glow, true),
    b(0.86, 1.43, 0, 0.16, 0.04, 0.16, glow, true),
  ];
})();

// --------------------------------------------------------------- LA SOUPAPE (v1.55)
// Buse de la Machine-Monde : tambour d'acier à bandes de laiton, volant de vanne et fente à œil magenta,
// dôme à cheminée coiffée d'une buse luisante, deux tuyaux latéraux et réservoir dorsal.
const SOUPAPE: Vox[] = (() => {
  const steel = 0x6a5a62;
  const steelDk = 0x30262c;
  const steelHi = 0x9a8a92;
  const brass = 0xb08850;
  const glow = 0xff3ad0;
  const glowHi = 0xff9ae8;
  return [
    b(-0.34, 0.12, 0.06, 0.3, 0.24, 0.62, steelDk),
    b(0.34, 0.12, 0.06, 0.3, 0.24, 0.62, steelDk),
    b(0, 0.92, 0, 0.92, 1.2, 0.8, steel),
    b(0, 0.44, 0, 1.0, 0.14, 0.88, steelDk),
    b(0, 1.42, 0, 0.96, 0.14, 0.84, brass),
    b(0, 1.0, 0.36, 0.7, 0.5, 0.1, steelDk),
    b(0, 1.02, 0.42, 0.5, 0.32, 0.06, steelHi),
    b(0, 1.02, 0.5, 0.56, 0.1, 0.08, brass),
    b(0, 1.02, 0.5, 0.1, 0.56, 0.08, brass),
    b(0, 1.02, 0.54, 0.2, 0.2, 0.06, glow, true),
    b(0, 1.28, 0.41, 0.34, 0.1, 0.05, glow, true),
    b(0, 1.6, 0, 0.66, 0.26, 0.6, steel),
    b(-0.34, 1.74, 0, 0.06, 0.14, 0.06, glowHi, true),
    b(0.34, 1.74, 0, 0.06, 0.14, 0.06, glowHi, true),
    b(0, 1.84, 0, 0.32, 0.42, 0.32, steelDk),
    b(0, 1.96, 0, 0.4, 0.1, 0.4, brass),
    b(0, 2.04, 0, 0.26, 0.08, 0.26, glow, true),
    b(-0.58, 0.9, 0, 0.22, 0.2, 0.22, steelDk),
    b(0.58, 0.9, 0, 0.22, 0.2, 0.22, steelDk),
    b(-0.58, 0.68, 0, 0.16, 0.26, 0.16, brass),
    b(0.58, 0.68, 0, 0.16, 0.26, 0.16, brass),
    b(0, 0.94, -0.48, 0.7, 0.86, 0.24, steelDk),
    b(0, 1.02, -0.62, 0.44, 0.34, 0.08, brass),
  ];
})();

// --------------------------------------------------------------- L’ENRAYEUR (v1.58)
// Frein de la Porte de Cuivre : jambes de fer, torse de cuivre à tambour de frein et moyeu bleu luisant,
// deux étriers à mâchoires bleues, tête à lampe bleue et levier de retenue dans le dos.
const ENRAYEUR: Vox[] = (() => {
  const copper = 0x9a6a3a;
  const copperHi = 0xd89a52;
  const copperDk = 0x4a3018;
  const iron = 0x3a3a40;
  const ironHi = 0x6a6a74;
  const glow = 0x6ab8ff;
  return [
    b(-0.26, 0.1, 0.04, 0.28, 0.2, 0.5, iron),
    b(0.26, 0.1, 0.04, 0.28, 0.2, 0.5, iron),
    b(-0.26, 0.4, 0, 0.2, 0.5, 0.24, ironHi),
    b(0.26, 0.4, 0, 0.2, 0.5, 0.24, ironHi),
    b(0, 0.72, 0, 0.62, 0.22, 0.46, copperDk),
    b(0, 1.12, 0.02, 0.92, 0.86, 0.7, copper),
    b(0, 1.16, 0.36, 0.74, 0.54, 0.08, copperHi),
    b(0, 1.14, 0.42, 0.46, 0.46, 0.06, copperDk),
    b(0, 1.14, 0.46, 0.2, 0.2, 0.06, glow, true),
    b(0, 1.42, 0.4, 0.3, 0.08, 0.06, copperHi),
    b(0, 0.86, 0.4, 0.3, 0.08, 0.06, copperHi),
    b(-0.5, 1.28, 0.06, 0.2, 0.34, 0.34, copperHi),
    b(0.5, 1.28, 0.06, 0.2, 0.34, 0.34, copperHi),
    b(-0.56, 0.94, 0.2, 0.18, 0.52, 0.24, iron),
    b(0.56, 0.94, 0.2, 0.18, 0.52, 0.24, iron),
    b(-0.56, 0.66, 0.32, 0.26, 0.16, 0.34, copperDk),
    b(0.56, 0.66, 0.32, 0.26, 0.16, 0.34, copperDk),
    b(-0.56, 0.66, 0.5, 0.2, 0.06, 0.04, glow, true),
    b(0.56, 0.66, 0.5, 0.2, 0.06, 0.04, glow, true),
    b(0, 1.62, 0, 0.24, 0.16, 0.24, iron),
    b(0, 1.82, 0.02, 0.52, 0.34, 0.46, copperDk),
    b(0, 1.86, 0.28, 0.38, 0.14, 0.06, iron),
    b(-0.1, 1.86, 0.32, 0.1, 0.08, 0.04, glow, true),
    b(0.1, 1.86, 0.32, 0.1, 0.08, 0.04, glow, true),
    b(0, 2.06, 0.02, 0.2, 0.14, 0.2, copperHi),
    b(0, 2.2, 0.34, 0.14, 0.08, 0.14, glow, true),
    b(0, 0.96, -0.4, 0.5, 0.44, 0.12, copperDk),
    b(0, 1.2, -0.42, 0.16, 0.5, 0.08, copperHi),
    b(0, 1.34, -0.46, 0.34, 0.1, 0.08, ironHi),
  ];
})();

// --------------------------------------------------------------- LE SUINTEMENT (v1.58)
// Flaque vivante de l’Abîme : jupe de vase, jambes courtes, torse penché à cœur vert luisant, longs bras
// qui dégoulinent et tête goutteuse à gueule verte.
const SUINTEMENT: Vox[] = (() => {
  const ooze = 0x3a5a3a;
  const oozeHi = 0x5a8a52;
  const oozeDk = 0x1c2c1c;
  const mud = 0x2a3320;
  const glow = 0x9aff6a;
  const glowHi = 0xd8ffb0;
  return [
    b(0, 0.08, 0, 1.1, 0.16, 1.0, oozeDk),
    b(-0.42, 0.06, 0.3, 0.5, 0.12, 0.5, mud),
    b(0.44, 0.06, -0.24, 0.46, 0.12, 0.5, mud),
    b(-0.28, 0.36, 0.06, 0.3, 0.48, 0.36, oozeDk),
    b(0.28, 0.36, 0.06, 0.3, 0.48, 0.36, oozeDk),
    b(0, 0.82, 0.04, 0.86, 0.62, 0.7, ooze),
    b(0, 0.86, 0.36, 0.62, 0.44, 0.12, oozeHi),
    b(0, 1.02, 0.42, 0.3, 0.3, 0.06, glow, true),
    b(0, 0.92, 0.42, 0.48, 0.08, 0.06, oozeDk),
    b(0, 1.18, -0.1, 0.7, 0.26, 0.5, oozeDk),
    b(-0.56, 1.04, 0.12, 0.24, 0.3, 0.3, ooze),
    b(0.56, 1.04, 0.12, 0.24, 0.3, 0.3, ooze),
    b(-0.62, 0.66, 0.22, 0.2, 0.62, 0.22, oozeHi),
    b(0.62, 0.66, 0.22, 0.2, 0.62, 0.22, oozeHi),
    b(-0.62, 0.32, 0.3, 0.26, 0.2, 0.28, oozeDk),
    b(0.62, 0.32, 0.3, 0.26, 0.2, 0.28, oozeDk),
    b(-0.62, 0.22, 0.42, 0.08, 0.2, 0.08, glowHi, true),
    b(0.62, 0.22, 0.42, 0.08, 0.2, 0.08, glowHi, true),
    b(0, 1.36, 0.18, 0.34, 0.18, 0.3, oozeDk),
    b(0, 1.52, 0.26, 0.62, 0.34, 0.48, ooze),
    b(0, 1.58, 0.5, 0.5, 0.18, 0.06, oozeDk),
    b(0, 1.44, 0.52, 0.36, 0.14, 0.08, glow, true),
    b(-0.16, 1.56, 0.53, 0.1, 0.08, 0.05, glowHi, true),
    b(0.16, 1.56, 0.53, 0.1, 0.08, 0.05, glowHi, true),
    b(-0.2, 1.72, 0.2, 0.12, 0.2, 0.12, oozeHi),
    b(0.2, 1.74, 0.16, 0.12, 0.26, 0.12, oozeHi),
    b(0, 1.76, 0.34, 0.3, 0.1, 0.14, oozeHi),
    b(0, 1.44, 0.6, 0.1, 0.26, 0.06, glowHi, true),
  ];
})();

// --------------------------------------------------------------- LE BOUTOIR (v1.59)
// Bélier de la Fournaise : jambes de fer, torse de fonte rougie, étaux aux poings, tête de bélier à
// front blindé et cornes en V pointées de rouge, cheminée de braise dans le dos.
const BOUTOIR: Vox[] = (() => {
  const iron = 0x3a2c28;
  const ironHi = 0x6a4a3e;
  const rust = 0xb0543a;
  const rustHi = 0xe0784a;
  const rustDk = 0x4a2418;
  const glow = 0xff5a3c;
  const glowHi = 0xffc080;
  return [
    b(-0.34, 0.1, 0, 0.34, 0.2, 0.56, iron),
    b(0.34, 0.1, 0, 0.34, 0.2, 0.56, iron),
    b(-0.34, 0.42, 0, 0.26, 0.46, 0.3, ironHi),
    b(0.34, 0.42, 0, 0.26, 0.46, 0.3, ironHi),
    b(0, 0.72, 0, 0.7, 0.24, 0.5, rustDk),
    b(0, 1.2, 0.02, 1.0, 0.86, 0.74, rust),
    b(0, 1.24, 0.4, 0.8, 0.56, 0.08, rustHi),
    b(0, 1.18, 0.46, 0.5, 0.3, 0.06, rustDk),
    b(0, 1.2, 0.5, 0.22, 0.14, 0.06, glow, true),
    b(-0.58, 1.42, 0.06, 0.24, 0.44, 0.44, rustHi),
    b(0.58, 1.42, 0.06, 0.24, 0.44, 0.44, rustHi),
    b(-0.66, 0.96, 0.24, 0.2, 0.7, 0.26, iron),
    b(0.66, 0.96, 0.24, 0.2, 0.7, 0.26, iron),
    b(-0.66, 0.58, 0.42, 0.34, 0.2, 0.4, rustDk),
    b(0.66, 0.58, 0.42, 0.34, 0.2, 0.4, rustDk),
    b(-0.66, 0.58, 0.64, 0.28, 0.06, 0.04, glow, true),
    b(0.66, 0.58, 0.64, 0.28, 0.06, 0.04, glow, true),
    b(0, 1.72, 0.08, 0.3, 0.2, 0.32, iron),
    b(0, 1.94, 0.2, 0.56, 0.4, 0.56, rustDk),
    b(0, 2.06, 0.46, 0.66, 0.26, 0.14, rustHi),
    b(0, 1.94, 0.52, 0.42, 0.16, 0.08, iron),
    b(-0.14, 1.96, 0.56, 0.14, 0.08, 0.04, glow, true),
    b(0.14, 1.96, 0.56, 0.14, 0.08, 0.04, glow, true),
    b(-0.4, 2.14, 0.32, 0.16, 0.34, 0.16, rustHi),
    b(0.4, 2.14, 0.32, 0.16, 0.34, 0.16, rustHi),
    b(-0.48, 2.34, 0.36, 0.14, 0.16, 0.14, glowHi, true),
    b(0.48, 2.34, 0.36, 0.14, 0.16, 0.14, glowHi, true),
    b(0, 1.3, -0.42, 0.5, 0.5, 0.14, rustDk),
    b(0, 1.5, -0.48, 0.18, 0.5, 0.1, rustHi),
    b(0, 1.78, -0.44, 0.3, 0.1, 0.12, glow, true),
  ];
})();

// --------------------------------------------------------------- LA RONDE (v1.59)
// Horloge de la Machine-Monde : jupe de fer, cadran à trois lampes violettes (les trois temps),
// deux bras-balanciers à contrepoids, tête-cloche à battant lumineux.
const RONDE: Vox[] = (() => {
  const iron = 0x35304a;
  const ironHi = 0x5a5482;
  const brass = 0x7a6ab0;
  const brassDk = 0x2c2448;
  const brassHi = 0xa898e0;
  const glow = 0xc9a0ff;
  const glowHi = 0xf0e0ff;
  return [
    b(0, 0.08, 0, 0.9, 0.16, 0.86, brassDk),
    b(-0.3, 0.2, 0.24, 0.34, 0.2, 0.4, iron),
    b(0.3, 0.2, 0.24, 0.34, 0.2, 0.4, iron),
    b(0, 0.5, 0, 0.72, 0.5, 0.64, iron),
    b(0, 0.56, 0.32, 0.56, 0.3, 0.08, brass),
    b(-0.2, 0.56, 0.37, 0.1, 0.1, 0.04, glow, true),
    b(0, 0.56, 0.37, 0.1, 0.1, 0.04, glow, true),
    b(0.2, 0.56, 0.37, 0.1, 0.1, 0.04, glow, true),
    b(0, 0.98, 0, 0.5, 0.5, 0.46, brass),
    b(0, 1.04, 0.24, 0.36, 0.32, 0.08, brassDk),
    b(0, 1.04, 0.28, 0.12, 0.12, 0.05, glowHi, true),
    b(-0.48, 1.06, 0.04, 0.2, 0.3, 0.3, brassHi),
    b(0.48, 1.06, 0.04, 0.2, 0.3, 0.3, brassHi),
    b(-0.58, 0.72, 0.12, 0.16, 0.5, 0.2, ironHi),
    b(0.58, 0.72, 0.12, 0.16, 0.5, 0.2, ironHi),
    b(-0.58, 0.42, 0.2, 0.22, 0.16, 0.26, brassDk),
    b(0.58, 0.42, 0.2, 0.22, 0.16, 0.26, brassDk),
    b(-0.58, 0.42, 0.34, 0.14, 0.08, 0.04, glow, true),
    b(0.58, 0.42, 0.34, 0.14, 0.08, 0.04, glow, true),
    b(0, 1.42, 0.02, 0.3, 0.16, 0.3, iron),
    b(0, 1.66, 0.02, 0.6, 0.4, 0.54, brassDk),
    b(0, 1.62, 0.28, 0.4, 0.22, 0.08, brass),
    b(-0.12, 1.64, 0.33, 0.1, 0.1, 0.04, glowHi, true),
    b(0.12, 1.64, 0.33, 0.1, 0.1, 0.04, glowHi, true),
    b(0, 1.92, 0.02, 0.44, 0.14, 0.4, brassHi),
    b(0, 2.06, 0.02, 0.16, 0.18, 0.16, glow, true),
    b(0, 1.3, 0.3, 0.1, 0.14, 0.08, glowHi, true),
    b(0, 0.9, -0.36, 0.4, 0.46, 0.14, brassDk),
    b(0, 1.1, -0.42, 0.2, 0.2, 0.1, ironHi),
  ];
})();

// --------------------------------------------------------------- LE MORTIER (v1.60)
// Artillerie de l'Abîme : affût de fer sur chenilles, cuve de basalte, tube incliné vers le ciel à
// bouche ambre, œil de veille sous le tube, deux obus de réserve dans le dos.
const MORTIER: Vox[] = (() => {
  const iron = 0x3a3440;
  const ironHi = 0x5a5468;
  const ironDk = 0x221e28;
  const abyss = 0x4a3a6a;
  const abyssHi = 0x7a62a8;
  const amber = 0xb86a2a;
  const glow = 0xffb040;
  const glowHi = 0xffe0a0;
  return [
    b(0, 0.12, 0, 1.0, 0.24, 1.1, ironDk),
    b(-0.56, 0.22, 0.02, 0.3, 0.44, 1.2, iron),
    b(0.56, 0.22, 0.02, 0.3, 0.44, 1.2, iron),
    b(-0.56, 0.44, 0.3, 0.32, 0.08, 0.3, amber),
    b(0.56, 0.44, 0.3, 0.32, 0.08, 0.3, amber),
    b(-0.56, 0.44, -0.4, 0.32, 0.08, 0.3, amber),
    b(0.56, 0.44, -0.4, 0.32, 0.08, 0.3, amber),
    b(0, 0.62, 0, 0.82, 0.6, 0.82, abyss),
    b(0, 0.66, 0.42, 0.56, 0.36, 0.08, abyssHi),
    b(0, 0.96, 0.18, 0.5, 0.3, 0.54, ironDk),
    b(0, 1.2, 0.36, 0.44, 0.34, 0.46, ironHi),
    b(0, 1.5, 0.52, 0.4, 0.36, 0.42, iron),
    b(0, 1.78, 0.66, 0.42, 0.2, 0.4, ironHi),
    b(0, 1.86, 0.68, 0.3, 0.1, 0.3, glow, true),
    b(0, 1.98, 0.68, 0.18, 0.06, 0.18, glowHi, true),
    b(-0.36, 0.92, 0.3, 0.16, 0.34, 0.3, iron),
    b(0.36, 0.92, 0.3, 0.16, 0.34, 0.3, iron),
    b(-0.14, 1.06, 0.5, 0.1, 0.08, 0.06, glowHi, true),
    b(0.14, 1.06, 0.5, 0.1, 0.08, 0.06, glowHi, true),
    b(-0.24, 1.0, -0.46, 0.2, 0.56, 0.2, amber),
    b(0.24, 1.0, -0.46, 0.2, 0.56, 0.2, amber),
    b(-0.24, 1.3, -0.46, 0.12, 0.08, 0.12, glow, true),
    b(0.24, 1.3, -0.46, 0.12, 0.08, 0.12, glow, true),
    b(0, 0.66, -0.44, 0.5, 0.42, 0.14, ironDk),
  ];
})();

// --------------------------------------------------------------- LE CHANTRE (v1.60)
// Soutien du Panthéon : longue robe d'ivoire à liseré d'or, étole, capuche sombre à yeux d'or, un bras
// levé portant une flamme de chant et un livre ouvert dans l'autre main, auréole d'or au-dessus du front.
const CHANTRE: Vox[] = (() => {
  const ivory = 0xe0d2b0;
  const ivoryHi = 0xf4ecd4;
  const ivoryDk = 0x9a8a66;
  const gold = 0xd8b048;
  const goldDk = 0x7a6224;
  const dark = 0x2a241c;
  const glow = 0xffe070;
  const glowHi = 0xfff8d0;
  return [
    b(0, 0.08, 0, 0.92, 0.16, 0.76, goldDk),
    b(0, 0.5, -0.02, 0.78, 0.72, 0.62, ivory),
    b(0, 0.52, 0.33, 0.3, 0.62, 0.06, gold),
    b(0, 1.02, 0, 0.66, 0.42, 0.48, ivoryHi),
    b(0, 1.06, 0.27, 0.3, 0.26, 0.06, gold),
    b(-0.44, 1.16, 0.02, 0.24, 0.26, 0.32, gold),
    b(0.44, 1.16, 0.02, 0.24, 0.26, 0.32, gold),
    b(-0.52, 1.32, 0.1, 0.16, 0.4, 0.18, ivoryDk),
    b(-0.54, 1.58, 0.2, 0.14, 0.34, 0.16, ivory),
    b(-0.56, 1.84, 0.3, 0.18, 0.18, 0.18, gold),
    b(-0.56, 1.96, 0.3, 0.1, 0.14, 0.1, glowHi, true),
    b(0.5, 1.02, 0.14, 0.16, 0.44, 0.2, ivoryDk),
    b(0.54, 0.86, 0.34, 0.34, 0.08, 0.34, goldDk),
    b(0.54, 0.92, 0.36, 0.28, 0.05, 0.28, glowHi, true),
    b(0, 1.42, 0.02, 0.34, 0.2, 0.3, ivoryDk),
    b(0, 1.6, 0.04, 0.44, 0.34, 0.42, ivory),
    b(0, 1.64, 0.24, 0.32, 0.24, 0.08, dark),
    b(-0.09, 1.66, 0.29, 0.08, 0.07, 0.04, glow, true),
    b(0.09, 1.66, 0.29, 0.08, 0.07, 0.04, glow, true),
    b(0, 1.84, 0.02, 0.22, 0.1, 0.22, ivoryHi),
    b(-0.3, 2.04, 0.02, 0.12, 0.1, 0.1, glow, true),
    b(0.3, 2.04, 0.02, 0.12, 0.1, 0.1, glow, true),
    b(0, 2.12, 0.02, 0.2, 0.1, 0.1, glow, true),
    b(-0.18, 1.5, -0.32, 0.16, 0.6, 0.16, ivoryDk),
    b(0.18, 1.5, -0.32, 0.16, 0.6, 0.16, ivoryDk),
  ];
})();

// --------------------------------------------------------------- LE RODEUR (v1.61)
// Rôdeur du Coffre : silhouette fine et voûtée, capuche profonde, deux yeux violets, longs bras griffus
// et pans de manteau effilés ; le corps s'effface quand il rôde invisible (TypeVisuals, champ hidden).
const RODEUR: Vox[] = (() => {
  const coat = 0x3a3458;
  const coatHi = 0x5a5288;
  const coatDk = 0x1e1a30;
  const steel = 0x6a6a78;
  const bone = 0xc8bcd8;
  const glow = 0xb08cff;
  const glowHi = 0xe8d8ff;
  return [
    b(-0.16, 0.12, 0.02, 0.2, 0.24, 0.34, coatDk),
    b(0.16, 0.12, 0.02, 0.2, 0.24, 0.34, coatDk),
    b(-0.3, 0.62, -0.06, 0.16, 0.56, 0.22, coatDk),
    b(0.3, 0.62, -0.06, 0.16, 0.56, 0.22, coatDk),
    b(0, 0.56, -0.02, 0.46, 0.62, 0.34, coat),
    b(0, 0.6, 0.16, 0.3, 0.4, 0.06, coatHi),
    b(0, 0.96, 0.02, 0.62, 0.34, 0.42, coat),
    b(0, 1.02, 0.2, 0.34, 0.24, 0.08, coatDk),
    b(-0.4, 0.98, 0.04, 0.2, 0.3, 0.3, coatHi),
    b(0.4, 0.98, 0.04, 0.2, 0.3, 0.3, coatHi),
    b(-0.46, 0.7, 0.14, 0.16, 0.42, 0.18, coatDk),
    b(-0.48, 0.46, 0.26, 0.14, 0.24, 0.2, coat),
    b(-0.48, 0.34, 0.38, 0.1, 0.1, 0.22, bone),
    b(-0.54, 0.34, 0.42, 0.06, 0.06, 0.18, bone),
    b(0.46, 0.7, 0.14, 0.16, 0.42, 0.18, coatDk),
    b(0.48, 0.46, 0.26, 0.14, 0.24, 0.2, coat),
    b(0.48, 0.34, 0.38, 0.1, 0.1, 0.22, bone),
    b(0.54, 0.34, 0.42, 0.06, 0.06, 0.18, bone),
    b(0, 1.28, 0.02, 0.46, 0.3, 0.4, coatDk),
    b(0, 1.44, 0.06, 0.4, 0.3, 0.42, coat),
    b(0, 1.52, 0.24, 0.3, 0.22, 0.1, coatDk),
    b(-0.09, 1.5, 0.28, 0.08, 0.07, 0.04, glow, true),
    b(0.09, 1.5, 0.28, 0.08, 0.07, 0.04, glow, true),
    b(0, 1.38, 0.3, 0.12, 0.05, 0.04, glowHi, true),
    b(-0.2, 1.5, -0.2, 0.1, 0.34, 0.12, steel),
    b(0.2, 1.5, -0.2, 0.1, 0.34, 0.12, steel),
    b(0, 1.68, -0.04, 0.2, 0.14, 0.2, coatHi),
  ];
})();

// --------------------------------------------------------------- LE PHARE (v1.61)
// Projecteur de la Porte de Cuivre : trépied de fonte et de laiton, fût à volants, lanterne carrée à
// lentille cyan, deux ailettes de refroidissement et un câble qui pend dans le dos.
const PHARE: Vox[] = (() => {
  const steel = 0x5a6470;
  const steelHi = 0x8a96a4;
  const dk = 0x222a30;
  const brass = 0xa07a3a;
  const brassHi = 0xd8a850;
  const glow = 0x38d8e8;
  const glowHi = 0xd8ffff;
  return [
    b(-0.42, 0.08, 0.08, 0.3, 0.16, 0.5, dk),
    b(0.42, 0.08, 0.08, 0.3, 0.16, 0.5, dk),
    b(0, 0.08, -0.3, 0.3, 0.16, 0.42, dk),
    b(-0.3, 0.44, 0, 0.14, 0.62, 0.14, steel),
    b(0.3, 0.44, 0, 0.14, 0.62, 0.14, steel),
    b(0, 0.44, -0.26, 0.14, 0.62, 0.14, steel),
    b(0, 0.74, 0, 0.44, 0.16, 0.44, brass),
    b(0, 1.06, 0, 0.34, 0.5, 0.34, steel),
    b(0, 1.06, 0.16, 0.24, 0.36, 0.06, steelHi),
    b(0, 1.32, 0, 0.52, 0.16, 0.52, brassHi),
    b(0, 1.72, 0, 0.66, 0.64, 0.6, dk),
    b(-0.3, 1.72, 0, 0.08, 0.5, 0.44, steelHi),
    b(0.3, 1.72, 0, 0.08, 0.5, 0.44, steelHi),
    b(0, 1.72, 0.28, 0.5, 0.46, 0.08, glow, true),
    b(0, 1.72, 0.32, 0.34, 0.3, 0.06, glowHi, true),
    b(0, 1.72, -0.3, 0.46, 0.42, 0.06, steel),
    b(0, 2.12, 0, 0.7, 0.14, 0.64, brass),
    b(-0.16, 2.2, 0, 0.12, 0.1, 0.12, glow, true),
    b(0.16, 2.2, 0, 0.12, 0.1, 0.12, glow, true),
    b(-0.44, 1.24, -0.06, 0.12, 0.36, 0.36, steel),
    b(0.44, 1.24, -0.06, 0.12, 0.36, 0.36, steel),
    b(0.1, 0.9, -0.3, 0.1, 0.5, 0.1, dk),
    b(0.14, 0.6, -0.34, 0.1, 0.12, 0.1, brass),
  ];
})();

// --------------------------------------------------------------- GUETTEUR (v1.44)
// Tireur embusqué bleu nuit : longue capote, capuche, fente à œil clair, fusil à canon long et sac à dos.
const GUETTEUR: Vox[] = (() => {
  const coat = 0x3a4a78;
  const coatDk = 0x1c2540;
  const coatHi = 0x5a70b0;
  const steel = 0x5c6670;
  const steelDk = 0x2a3038;
  const glow = 0x8ab4ff;
  const lens = 0xd8ecff;
  return [
    b(-0.26, 0.3, 0, 0.24, 0.6, 0.28, coatDk),
    b(0.26, 0.3, 0, 0.24, 0.6, 0.28, coatDk),
    b(-0.26, 0.08, 0.1, 0.28, 0.16, 0.42, steelDk),
    b(0.26, 0.08, 0.1, 0.28, 0.16, 0.42, steelDk),
    b(0, 0.82, 0, 0.66, 0.62, 0.44, coat),
    b(0, 0.92, 0.24, 0.3, 0.5, 0.08, coatHi),
    b(0, 0.62, 0.26, 0.34, 0.14, 0.08, steel),
    b(-0.4, 1.08, 0.06, 0.18, 0.52, 0.24, coat),
    b(0.4, 1.08, 0.06, 0.18, 0.52, 0.24, coat),
    b(-0.4, 0.74, 0.16, 0.16, 0.22, 0.2, coatDk),
    b(0.4, 0.74, 0.16, 0.16, 0.22, 0.2, coatDk),
    b(0, 1.44, 0.02, 0.44, 0.44, 0.44, coatDk),
    b(0, 1.5, 0.26, 0.34, 0.18, 0.08, steelDk),
    b(0, 1.5, 0.3, 0.24, 0.08, 0.04, lens, true),
    b(0, 1.66, -0.02, 0.52, 0.12, 0.5, coatHi),
    b(0, 1.76, -0.08, 0.34, 0.14, 0.32, coat),
    b(0.36, 1.06, 0.52, 0.12, 0.14, 1.5, steel),
    b(0.36, 1.14, 0.52, 0.08, 0.08, 1.6, steelDk),
    b(0.36, 1.06, 1.28, 0.16, 0.16, 0.16, steelDk),
    b(0.36, 1.0, 0.62, 0.1, 0.1, 0.36, glow, true),
    b(0, 0.96, -0.34, 0.42, 0.54, 0.24, coatDk),
    b(0, 1.2, -0.42, 0.22, 0.22, 0.14, steel),
  ];
})();

// --------------------------------------------------------------- BOURRON (v1.44)
// Sac de chair rose-violet : gros ventre gonflé couturé, pattes courtes, deux petits bras et poche claire.
const BOURRON: Vox[] = (() => {
  const sac = 0xa85a7c;
  const sacDk = 0x58283c;
  const sacHi = 0xd88caa;
  const pus = 0xf0c070;
  const stitch = 0x2a141c;
  const glow = 0xffb0d0;
  return [
    b(-0.34, 0.28, 0.04, 0.26, 0.5, 0.3, sacDk),
    b(0.34, 0.28, 0.04, 0.26, 0.5, 0.3, sacDk),
    b(-0.34, 0.07, 0.14, 0.3, 0.14, 0.42, stitch),
    b(0.34, 0.07, 0.14, 0.3, 0.14, 0.42, stitch),
    b(0, 1.0, 0, 0.92, 0.98, 0.82, sac),
    b(0, 1.02, 0.36, 0.62, 0.62, 0.16, sacHi),
    b(0, 0.86, 0.44, 0.3, 0.3, 0.08, pus),
    b(-0.2, 1.32, 0.34, 0.12, 0.5, 0.06, stitch),
    b(0.2, 1.32, 0.34, 0.12, 0.5, 0.06, stitch),
    b(0, 1.2, 0.38, 0.44, 0.1, 0.06, stitch),
    b(-0.52, 1.0, 0.14, 0.2, 0.42, 0.24, sacDk),
    b(0.52, 1.0, 0.14, 0.2, 0.42, 0.24, sacDk),
    b(-0.56, 0.78, 0.3, 0.2, 0.2, 0.26, sacHi),
    b(0.56, 0.78, 0.3, 0.2, 0.2, 0.26, sacHi),
    b(0, 1.58, 0.06, 0.5, 0.34, 0.46, sac),
    b(0, 1.62, 0.31, 0.34, 0.12, 0.06, stitch),
    b(-0.12, 1.62, 0.34, 0.08, 0.08, 0.04, glow, true),
    b(0.12, 1.62, 0.34, 0.08, 0.08, 0.04, glow, true),
    b(0, 1.82, 0.04, 0.3, 0.16, 0.3, sacHi),
    b(0, 1.3, -0.42, 0.44, 0.44, 0.14, sacDk),
  ];
})();

// --------------------------------------------------------------- CROCHETEUR (v1.44)
// Traqueur cuivré penché en avant : torse bas, croc et chaîne au bras droit, crochet au bras gauche.
const CROCHETEUR: Vox[] = (() => {
  const hide = 0xb0623a;
  const hideDk = 0x5a2c16;
  const hideHi = 0xe0905a;
  const steel = 0x6a7078;
  const steelDk = 0x2e3338;
  const glow = 0xffb050;
  return [
    b(-0.26, 0.24, -0.04, 0.24, 0.48, 0.36, hideDk),
    b(0.26, 0.24, -0.04, 0.24, 0.48, 0.36, hideDk),
    b(-0.28, 0.07, 0.1, 0.28, 0.14, 0.44, steelDk),
    b(0.28, 0.07, 0.1, 0.28, 0.14, 0.44, steelDk),
    b(0, 0.86, 0.02, 0.72, 0.66, 0.5, hide),
    b(0, 0.94, 0.28, 0.44, 0.36, 0.08, hideHi),
    b(0, 1.2, 0.1, 0.62, 0.26, 0.44, hideDk),
    b(-0.44, 1.08, 0.1, 0.2, 0.46, 0.26, hide),
    b(0.44, 1.08, 0.1, 0.2, 0.46, 0.26, hide),
    b(0.5, 0.86, 0.38, 0.2, 0.2, 0.5, steel),
    b(0.52, 0.86, 0.72, 0.32, 0.34, 0.14, steel),
    b(0.36, 0.86, 0.84, 0.1, 0.34, 0.2, steelDk),
    b(0.68, 0.86, 0.84, 0.1, 0.34, 0.2, steelDk),
    b(0.52, 0.8, 0.64, 0.14, 0.14, 0.14, glow, true),
    b(-0.46, 0.84, 0.42, 0.16, 0.16, 0.42, steelDk),
    b(-0.48, 0.8, 0.66, 0.22, 0.24, 0.12, steel),
    b(0, 1.5, 0.12, 0.44, 0.4, 0.44, hideDk),
    b(0, 1.52, 0.36, 0.32, 0.14, 0.08, steelDk),
    b(-0.1, 1.54, 0.41, 0.09, 0.06, 0.04, glow, true),
    b(0.1, 1.54, 0.41, 0.09, 0.06, 0.04, glow, true),
    b(-0.22, 1.74, 0.06, 0.1, 0.2, 0.1, hideHi),
    b(0.22, 1.74, 0.06, 0.1, 0.2, 0.1, hideHi),
    b(0, 0.94, -0.34, 0.4, 0.4, 0.16, hideDk),
  ];
})();

// --------------------------------------------------------------- LE PIVOT (v1.63)
// Échangeur du Coffre : socle et colonne de fonte, plateau tournant violet à quatre ailettes, tête ronde à
// deux yeux magenta et jet de lumière au sommet.
const PIVOT: Vox[] = (() => {
  const iron = 0x4a4458;
  const ironHi = 0x7a7290;
  const dk = 0x221e2e;
  const brass = 0x9a6ab0;
  const glow = 0xe060ff;
  const glowHi = 0xffd8ff;
  return [
    b(0, 0.08, 0, 0.9, 0.16, 0.9, dk),
    b(-0.34, 0.2, 0.06, 0.3, 0.12, 0.5, iron),
    b(0.34, 0.2, 0.06, 0.3, 0.12, 0.5, iron),
    b(0, 0.34, 0, 0.56, 0.2, 0.56, iron),
    b(0, 0.74, 0, 0.34, 0.62, 0.34, iron),
    b(0, 0.74, 0.16, 0.2, 0.5, 0.06, ironHi),
    b(0, 1.02, 0, 1.5, 0.16, 0.44, brass),
    b(0, 1.02, 0.22, 0.5, 0.12, 0.06, glow, true),
    b(0, 1.02, -0.22, 0.5, 0.12, 0.06, glow, true),
    b(-0.72, 1.02, 0, 0.12, 0.3, 0.62, brass),
    b(0.72, 1.02, 0, 0.12, 0.3, 0.62, brass),
    b(-0.75, 1.02, 0.28, 0.08, 0.14, 0.14, glow, true),
    b(0.75, 1.02, 0.28, 0.08, 0.14, 0.14, glow, true),
    b(0, 1.22, 0, 0.44, 0.26, 0.44, iron),
    b(0, 1.5, 0.02, 0.62, 0.42, 0.56, dk),
    b(0, 1.52, 0.28, 0.44, 0.26, 0.08, iron),
    b(-0.13, 1.56, 0.34, 0.12, 0.1, 0.05, glow, true),
    b(0.13, 1.56, 0.34, 0.12, 0.1, 0.05, glow, true),
    b(0, 1.74, 0.02, 0.2, 0.12, 0.2, glowHi, true),
    b(0, 1.84, 0.02, 0.08, 0.22, 0.08, brass),
    b(0, 1.98, 0.02, 0.16, 0.08, 0.16, glow, true),
    b(-0.28, 0.56, -0.18, 0.12, 0.4, 0.12, iron),
    b(0.28, 0.56, -0.18, 0.12, 0.4, 0.12, iron),
  ];
})();

// --------------------------------------------------------------- L'ENTRAVE (v1.63)
// Enchaîneuse de la Fournaise : robe de fonte vert sombre, chaîne enroulée autour du torse et des bras,
// croc d'ancrage à la main droite, deux yeux verts et maillons lumineux.
const ENTRAVE: Vox[] = (() => {
  const robe = 0x2e6a4a;
  const robeHi = 0x4a9a6e;
  const robeDk = 0x16301f;
  const iron = 0x6a7a70;
  const ironHi = 0xa8b8aa;
  const glow = 0x6aff9a;
  const glowHi = 0xd8ffe8;
  return [
    b(0, 0.06, 0.06, 0.74, 0.12, 0.72, robeDk),
    b(-0.24, 0.36, 0, 0.24, 0.56, 0.3, robeDk),
    b(0.24, 0.36, 0, 0.24, 0.56, 0.3, robeDk),
    b(0, 0.78, 0, 0.6, 0.5, 0.42, robe),
    b(0, 0.8, 0.2, 0.38, 0.3, 0.06, robeHi),
    b(0, 1.18, 0, 0.72, 0.46, 0.46, robe),
    b(0, 1.2, 0.23, 0.54, 0.1, 0.06, iron),
    b(0, 1.08, 0.25, 0.1, 0.24, 0.06, ironHi),
    b(-0.18, 0.92, 0.23, 0.1, 0.3, 0.06, iron),
    b(0.18, 0.92, 0.23, 0.1, 0.3, 0.06, iron),
    b(-0.44, 1.24, 0.06, 0.2, 0.36, 0.24, robeHi),
    b(0.44, 1.24, 0.06, 0.2, 0.36, 0.24, robeHi),
    b(-0.5, 0.98, 0.2, 0.16, 0.34, 0.18, robeDk),
    b(0.5, 0.98, 0.2, 0.16, 0.34, 0.18, robeDk),
    b(-0.52, 0.78, 0.34, 0.16, 0.16, 0.2, iron),
    b(0.52, 0.8, 0.38, 0.16, 0.16, 0.5, iron),
    b(0.52, 0.7, 0.7, 0.1, 0.26, 0.1, ironHi),
    b(0.4, 0.74, 0.68, 0.1, 0.1, 0.1, glow, true),
    b(0.64, 0.74, 0.68, 0.1, 0.1, 0.1, glow, true),
    b(0, 1.48, 0, 0.5, 0.18, 0.44, robeDk),
    b(0, 1.68, 0.02, 0.56, 0.42, 0.5, robeDk),
    b(0, 1.5, 0.24, 0.4, 0.14, 0.08, iron),
    b(0, 1.66, 0.24, 0.48, 0.12, 0.06, robeHi),
    b(-0.12, 1.68, 0.29, 0.12, 0.1, 0.05, glow, true),
    b(0.12, 1.68, 0.29, 0.12, 0.1, 0.05, glow, true),
    b(0, 1.92, 0.02, 0.26, 0.2, 0.24, robeDk),
    b(0, 2.04, 0.02, 0.12, 0.14, 0.12, glowHi, true),
  ];
})();

// --------------------------------------------------------------- L'ÉCHO (v1.64)
// Copieur cyan : socle de fonte, corps en miroir à deux panneaux clairs, bras tendus en décalage, tête ronde
// à deux yeux cyan et anneau lumineux au-dessus du crâne (l'écho de sa propre place).
const ECHO: Vox[] = (() => {
  const iron = 0x2e5a58;
  const ironHi = 0x6ab8b0;
  const dk = 0x16302f;
  const glass = 0x36c8b8;
  const glow = 0x7dfff0;
  const glowHi = 0xe0fffa;
  return [
    b(0, 0.06, 0, 0.72, 0.12, 0.66, dk),
    b(-0.22, 0.34, 0, 0.22, 0.44, 0.26, dk),
    b(0.22, 0.34, 0, 0.22, 0.44, 0.26, dk),
    b(0, 0.72, 0, 0.56, 0.46, 0.36, iron),
    b(-0.14, 0.72, 0.19, 0.2, 0.34, 0.05, glass, true),
    b(0.14, 0.72, 0.19, 0.2, 0.34, 0.05, glass, true),
    b(0, 1.12, 0, 0.62, 0.36, 0.4, ironHi),
    b(0, 1.12, 0.21, 0.38, 0.22, 0.05, glass, true),
    b(-0.4, 1.14, 0.02, 0.16, 0.3, 0.2, iron),
    b(0.4, 1.14, 0.02, 0.16, 0.3, 0.2, iron),
    b(-0.46, 0.94, 0.12, 0.14, 0.14, 0.3, ironHi, false),
    b(0.46, 0.94, 0.12, 0.14, 0.14, 0.3, ironHi, false),
    b(-0.5, 0.94, 0.28, 0.08, 0.08, 0.08, glow, true),
    b(0.5, 0.94, 0.28, 0.08, 0.08, 0.08, glow, true),
    b(0, 1.4, 0, 0.44, 0.2, 0.38, dk),
    b(0, 1.6, 0.02, 0.5, 0.34, 0.44, dk),
    b(-0.12, 1.62, 0.25, 0.12, 0.1, 0.05, glow, true),
    b(0.12, 1.62, 0.25, 0.12, 0.1, 0.05, glow, true),
    b(0, 1.8, 0.02, 0.22, 0.1, 0.22, ironHi),
    b(0, 1.9, 0.02, 0.08, 0.16, 0.08, glow, true),
    b(-0.2, 1.9, 0.02, 0.14, 0.06, 0.14, glowHi, true),
    b(0.2, 1.9, 0.02, 0.14, 0.06, 0.14, glowHi, true),
  ];
})();

// --------------------------------------------------------------- L'ÉCUEIL (v1.64)
// Dresseur de mur ardoise : bloc de pierre bleu-gris à trois étages (socle large, torse massif, tête plate),
// épaulières de pierre claire, fente lumineuse au torse, deux yeux ardoise et pics de pierre sur les épaules.
const ECUEIL: Vox[] = (() => {
  const stone = 0x4a5e74;
  const stoneHi = 0x8fa6bc;
  const stoneDk = 0x26303e;
  const glow = 0x7a9ab8;
  const glowHi = 0xd0e4f4;
  return [
    b(0, 0.08, 0, 0.86, 0.16, 0.78, stoneDk),
    b(-0.26, 0.34, 0, 0.28, 0.36, 0.38, stoneDk),
    b(0.26, 0.34, 0, 0.28, 0.36, 0.38, stoneDk),
    b(0, 0.6, 0, 0.8, 0.3, 0.6, stone),
    b(0, 1.04, 0, 0.98, 0.62, 0.68, stone),
    b(0, 1.06, 0.35, 0.46, 0.14, 0.06, glow, true),
    b(0, 1.28, 0.35, 0.22, 0.08, 0.06, glowHi, true),
    b(-0.64, 1.24, 0, 0.3, 0.44, 0.54, stoneHi),
    b(0.64, 1.24, 0, 0.3, 0.44, 0.54, stoneHi),
    b(-0.64, 1.5, 0, 0.22, 0.16, 0.38, stoneDk),
    b(0.64, 1.5, 0, 0.22, 0.16, 0.38, stoneDk),
    b(-0.56, 0.88, 0.28, 0.22, 0.3, 0.22, stone),
    b(0.56, 0.88, 0.28, 0.22, 0.3, 0.22, stone),
    b(0, 1.46, 0, 0.62, 0.2, 0.56, stoneDk),
    b(0, 1.68, 0.02, 0.56, 0.36, 0.5, stone),
    b(0, 1.7, 0.28, 0.44, 0.12, 0.06, stoneHi),
    b(-0.13, 1.72, 0.3, 0.12, 0.1, 0.05, glow, true),
    b(0.13, 1.72, 0.3, 0.12, 0.1, 0.05, glow, true),
    b(0, 1.9, 0.02, 0.36, 0.14, 0.34, stoneDk),
    b(0, 2.0, 0.02, 0.16, 0.1, 0.16, glowHi, true),
  ];
})();

// --------------------------------------------------------------- LE PISTEUR (v1.65)
// Traqueur rose : silhouette maigre et penchée en avant, torse sombre à anneau rose lumineux au ventre,
// bras tendus vers l'avant, tête basse à deux yeux rose vif et longue antenne lumineuse sur le crâne
// (elle pointe le cercle qui poursuit).
const PISTEUR: Vox[] = (() => {
  const dk = 0x3a1a2c;
  const rose = 0x9a3a66;
  const roseHi = 0xe060a0;
  const glow = 0xff8ac8;
  const glowHi = 0xffe0f2;
  return [
    b(0, 0.06, 0, 0.66, 0.12, 0.6, dk),
    b(-0.2, 0.32, 0, 0.2, 0.4, 0.24, dk),
    b(0.2, 0.32, 0, 0.2, 0.4, 0.24, dk),
    b(0, 0.62, 0, 0.52, 0.24, 0.36, rose),
    b(0, 0.98, 0.02, 0.56, 0.5, 0.38, rose),
    b(0, 1.0, 0.22, 0.32, 0.32, 0.05, glow, true),
    b(0, 1.0, 0.25, 0.14, 0.14, 0.04, dk),
    b(-0.38, 1.22, 0.02, 0.2, 0.26, 0.26, roseHi),
    b(0.38, 1.22, 0.02, 0.2, 0.26, 0.26, roseHi),
    b(-0.42, 0.92, 0.08, 0.16, 0.36, 0.2, rose),
    b(0.42, 0.92, 0.08, 0.16, 0.36, 0.2, rose),
    b(-0.42, 0.7, 0.14, 0.14, 0.14, 0.14, glowHi, true),
    b(0.42, 0.7, 0.14, 0.14, 0.14, 0.14, glowHi, true),
    b(0, 1.42, 0.02, 0.3, 0.16, 0.3, dk),
    b(0, 1.64, 0.04, 0.5, 0.34, 0.46, dk),
    b(0, 1.58, 0.3, 0.26, 0.16, 0.14, rose),
    b(-0.12, 1.72, 0.27, 0.12, 0.1, 0.05, glow, true),
    b(0.12, 1.72, 0.27, 0.12, 0.1, 0.05, glow, true),
    b(-0.18, 1.86, 0.0, 0.12, 0.18, 0.12, roseHi),
    b(0.18, 1.86, 0.0, 0.12, 0.18, 0.12, roseHi),
    b(0, 1.9, 0.02, 0.1, 0.22, 0.1, glowHi, true),
  ];
})();

// --------------------------------------------------------------- L'ÉVENTAIL (v1.65)
// Porteur d'éventail vert : robe de fonte verte, large col clair, coiffe plate à crête lumineuse et,
// devant la poitrine, cinq lames lumineuses déployées en éventail (la plus haute au centre).
const EVENTAIL: Vox[] = (() => {
  const dk = 0x26380e;
  const green = 0x5a8a26;
  const greenHi = 0x9ae04a;
  const glow = 0xc8ff70;
  const glowHi = 0xf0ffe0;
  return [
    b(0, 0.06, 0, 0.78, 0.12, 0.7, dk),
    b(-0.22, 0.34, 0, 0.24, 0.44, 0.3, dk),
    b(0.22, 0.34, 0, 0.24, 0.44, 0.3, dk),
    b(0, 0.78, 0, 0.62, 0.5, 0.44, green),
    b(0, 1.0, 0, 0.58, 0.42, 0.4, green),
    b(0, 1.3, 0, 0.5, 0.2, 0.36, greenHi),
    b(-0.4, 1.32, 0, 0.2, 0.24, 0.26, greenHi),
    b(0.4, 1.32, 0, 0.2, 0.24, 0.26, greenHi),
    b(-0.44, 1.14, 0.12, 0.18, 0.34, 0.22, green),
    b(0.44, 1.14, 0.12, 0.18, 0.34, 0.22, green),
    // Les cinq lames de l'éventail, ouvertes devant lui.
    b(-0.5, 1.18, 0.36, 0.16, 0.36, 0.06, greenHi),
    b(-0.26, 1.28, 0.38, 0.16, 0.44, 0.06, greenHi),
    b(0, 1.34, 0.4, 0.18, 0.5, 0.06, glow, true),
    b(0.26, 1.28, 0.38, 0.16, 0.44, 0.06, greenHi),
    b(0.5, 1.18, 0.36, 0.16, 0.36, 0.06, greenHi),
    b(-0.5, 1.38, 0.36, 0.1, 0.08, 0.08, glow, true),
    b(-0.26, 1.52, 0.38, 0.1, 0.08, 0.08, glow, true),
    b(0, 1.6, 0.4, 0.12, 0.08, 0.08, glowHi, true),
    b(0.26, 1.52, 0.38, 0.1, 0.08, 0.08, glow, true),
    b(0.5, 1.38, 0.36, 0.1, 0.08, 0.08, glow, true),
    b(0, 1.54, 0, 0.28, 0.14, 0.28, dk),
    b(0, 1.74, 0.02, 0.46, 0.36, 0.42, dk),
    b(0, 1.92, 0, 0.58, 0.14, 0.5, greenHi),
    b(-0.11, 1.8, 0.24, 0.12, 0.1, 0.05, glow, true),
    b(0.11, 1.8, 0.24, 0.12, 0.1, 0.05, glow, true),
    b(0, 2.04, 0, 0.2, 0.12, 0.2, glowHi, true),
  ];
})();

// --------------------------------------------------------------- L’AURÉOLE (v1.66)
// Porte-couronne doré : robe de bronze sombre, grand anneau doré lumineux autour du torse (le bord qui blesse),
// disque clair au ventre (le centre sûr), bras ouverts à mains lumineuses, tête à visière dorée et halo au-dessus.
const AUREOLE: Vox[] = (() => {
  const dk = 0x3a2c10;
  const gold = 0x9a7424;
  const goldHi = 0xf8c040;
  const glow = 0xffe080;
  const glowHi = 0xfff4d0;
  return [
    b(0, 0.06, 0, 0.74, 0.12, 0.66, dk),
    b(-0.22, 0.34, 0, 0.22, 0.44, 0.28, dk),
    b(0.22, 0.34, 0, 0.22, 0.44, 0.28, dk),
    b(0, 0.68, 0, 0.62, 0.28, 0.44, gold),
    b(0, 1.02, 0, 0.56, 0.44, 0.38, gold),
    b(0, 1.02, 0.2, 0.32, 0.28, 0.06, glow, true),
    b(0, 1.02, 0.24, 0.12, 0.12, 0.04, dk),
    b(-0.44, 1.02, 0, 0.12, 0.32, 0.5, goldHi),
    b(0.44, 1.02, 0, 0.12, 0.32, 0.5, goldHi),
    b(-0.5, 1.02, 0.26, 0.06, 0.12, 0.12, glow, true),
    b(0.5, 1.02, 0.26, 0.06, 0.12, 0.12, glow, true),
    b(-0.36, 1.3, 0, 0.2, 0.24, 0.28, goldHi),
    b(0.36, 1.3, 0, 0.2, 0.24, 0.28, goldHi),
    b(-0.42, 1.06, 0.06, 0.16, 0.4, 0.2, gold),
    b(0.42, 1.06, 0.06, 0.16, 0.4, 0.2, gold),
    b(-0.44, 0.84, 0.14, 0.14, 0.14, 0.14, glowHi, true),
    b(0.44, 0.84, 0.14, 0.14, 0.14, 0.14, glowHi, true),
    b(0, 1.46, 0, 0.3, 0.16, 0.3, dk),
    b(0, 1.66, 0.02, 0.5, 0.36, 0.44, dk),
    b(0, 1.68, 0.26, 0.4, 0.14, 0.06, goldHi),
    b(-0.12, 1.68, 0.29, 0.12, 0.1, 0.05, glow, true),
    b(0.12, 1.68, 0.29, 0.12, 0.1, 0.05, glow, true),
    b(0, 1.96, 0.02, 0.62, 0.08, 0.1, goldHi),
    b(-0.32, 1.96, 0.02, 0.1, 0.08, 0.4, goldHi),
    b(0.32, 1.96, 0.02, 0.1, 0.08, 0.4, goldHi),
    b(-0.32, 2.02, 0.02, 0.08, 0.08, 0.08, glowHi, true),
    b(0.32, 2.02, 0.02, 0.08, 0.08, 0.08, glowHi, true),
    b(0, 2.04, 0.02, 0.12, 0.12, 0.12, glow, true),
  ];
})();

// --------------------------------------------------------------- LE DEVIN (v1.66)
// Voyant cyan : robe de fonte bleu-vert, tablette lumineuse tenue devant lui, œil unique clair au torse,
// tête à bandeau cyan et troisième œil au front (il voit où tu seras), capuche et pointe lumineuse au sommet.
const DEVIN: Vox[] = (() => {
  const dk = 0x16323a;
  const teal = 0x2e7a8a;
  const cyanHi = 0x7ae0ff;
  const glow = 0xc8f4ff;
  const glowHi = 0xf0ffff;
  return [
    b(0, 0.06, 0, 0.7, 0.12, 0.64, dk),
    b(-0.2, 0.32, 0, 0.2, 0.4, 0.26, dk),
    b(0.2, 0.32, 0, 0.2, 0.4, 0.26, dk),
    b(0, 0.66, 0, 0.56, 0.26, 0.4, teal),
    b(0, 0.98, 0, 0.52, 0.42, 0.36, teal),
    b(0, 1.0, 0.2, 0.26, 0.16, 0.05, glow, true),
    b(0, 1.0, 0.23, 0.1, 0.1, 0.04, dk),
    b(-0.34, 1.26, 0, 0.2, 0.24, 0.26, cyanHi),
    b(0.34, 1.26, 0, 0.2, 0.24, 0.26, cyanHi),
    b(-0.4, 1.0, 0.1, 0.16, 0.36, 0.2, teal),
    b(0.4, 1.0, 0.1, 0.16, 0.36, 0.2, teal),
    b(-0.42, 0.78, 0.2, 0.14, 0.14, 0.14, glowHi, true),
    b(0.42, 0.78, 0.2, 0.14, 0.14, 0.14, glowHi, true),
    b(0, 0.86, 0.42, 0.4, 0.08, 0.08, cyanHi),
    b(0, 0.92, 0.42, 0.16, 0.06, 0.06, glow, true),
    b(0, 1.4, 0, 0.28, 0.16, 0.28, dk),
    b(0, 1.6, 0.02, 0.48, 0.34, 0.42, dk),
    b(0, 1.66, 0.24, 0.44, 0.1, 0.06, cyanHi),
    b(-0.12, 1.62, 0.26, 0.12, 0.1, 0.05, glow, true),
    b(0.12, 1.62, 0.26, 0.12, 0.1, 0.05, glow, true),
    b(0, 1.78, 0.24, 0.14, 0.12, 0.06, glowHi, true),
    b(0, 1.9, 0.02, 0.34, 0.16, 0.4, teal),
    b(-0.24, 1.86, 0.02, 0.1, 0.2, 0.2, cyanHi),
    b(0.24, 1.86, 0.02, 0.1, 0.2, 0.2, cyanHi),
    b(0, 2.02, 0.02, 0.08, 0.16, 0.08, glow, true),
    b(0, 2.1, 0.02, 0.16, 0.06, 0.16, glowHi, true),
  ];
})();

// --------------------------------------------------------------- LE PROJECTEUR (v1.67)
// Phare-projecteur orange : trépied et mât sombres, fût de rouille, collier orange, grosse tête de projecteur
// à lentille claire et deux feux orange sur les flancs (le faisceau qui balaie la salle).
const PROJECTEUR: Vox[] = (() => {
  const dk = 0x3a1e0a;
  const rust = 0x8a4a1e;
  const orange = 0xff8a4a;
  const glow = 0xffd0a0;
  const glowHi = 0xfff4e0;
  return [
    b(0, 0.06, 0, 0.72, 0.12, 0.66, dk),
    b(-0.26, 0.3, 0, 0.16, 0.4, 0.18, dk),
    b(0.26, 0.3, 0, 0.16, 0.4, 0.18, dk),
    b(0, 0.3, -0.22, 0.16, 0.4, 0.18, dk),
    b(0, 0.62, 0, 0.34, 0.26, 0.34, rust),
    b(0, 0.98, 0, 0.26, 0.5, 0.26, rust),
    b(0, 1.28, 0, 0.44, 0.18, 0.4, orange),
    b(-0.3, 1.24, 0, 0.12, 0.1, 0.32, orange),
    b(0.3, 1.24, 0, 0.12, 0.1, 0.32, orange),
    b(-0.3, 1.24, 0.2, 0.12, 0.12, 0.12, glow, true),
    b(0.3, 1.24, 0.2, 0.12, 0.12, 0.12, glow, true),
    b(0, 1.66, 0, 0.3, 0.3, 0.3, dk),
    b(0, 1.86, 0.02, 0.62, 0.42, 0.5, rust),
    b(0, 1.86, 0.28, 0.5, 0.32, 0.06, orange),
    b(0, 1.86, 0.32, 0.34, 0.2, 0.06, glow, true),
    b(-0.16, 1.86, 0.36, 0.12, 0.12, 0.04, glowHi, true),
    b(0.16, 1.86, 0.36, 0.12, 0.12, 0.04, glowHi, true),
    b(0, 2.12, 0.02, 0.68, 0.08, 0.56, dk),
    b(-0.24, 2.06, 0.02, 0.1, 0.1, 0.1, glow, true),
    b(0.24, 2.06, 0.02, 0.1, 0.1, 0.1, glow, true),
  ];
})();

// --------------------------------------------------------------- LE VITRAIL (v1.67)
// Verrier lavande : robe violette, vitrail clair au torse, bras levés portant un dais de vitrail lumineux au-dessus
// de la tête (la bulle de protection), montants lavande et pointes claires sur les côtés.
const VITRAIL: Vox[] = (() => {
  const dk = 0x2c2044;
  const lav = 0x7a5cb8;
  const hi = 0xc8a0ff;
  const glow = 0xe8d8ff;
  const glowHi = 0xf8f0ff;
  return [
    b(0, 0.06, 0, 0.74, 0.12, 0.68, dk),
    b(-0.2, 0.34, 0, 0.22, 0.44, 0.28, dk),
    b(0.2, 0.34, 0, 0.22, 0.44, 0.28, dk),
    b(0, 0.68, 0, 0.6, 0.28, 0.44, lav),
    b(0, 1.0, 0, 0.56, 0.42, 0.38, lav),
    b(0, 1.02, 0.2, 0.34, 0.26, 0.06, hi),
    b(0, 1.02, 0.24, 0.2, 0.16, 0.04, glow, true),
    b(-0.4, 1.02, 0, 0.14, 0.36, 0.24, lav),
    b(0.4, 1.02, 0, 0.14, 0.36, 0.24, lav),
    b(-0.42, 0.82, 0.12, 0.14, 0.14, 0.14, glowHi, true),
    b(0.42, 0.82, 0.12, 0.14, 0.14, 0.14, glowHi, true),
    b(-0.46, 1.24, 0, 0.1, 0.42, 0.42, hi),
    b(0.46, 1.24, 0, 0.1, 0.42, 0.42, hi),
    b(-0.52, 1.5, 0, 0.08, 0.1, 0.1, glow, true),
    b(0.52, 1.5, 0, 0.08, 0.1, 0.1, glow, true),
    b(0, 1.42, 0, 0.3, 0.18, 0.3, dk),
    b(0, 1.62, 0.02, 0.48, 0.36, 0.42, dk),
    b(0, 1.64, 0.25, 0.4, 0.14, 0.06, hi),
    b(-0.11, 1.64, 0.28, 0.12, 0.1, 0.05, glow, true),
    b(0.11, 1.64, 0.28, 0.12, 0.1, 0.05, glow, true),
    b(0, 1.88, 0.02, 0.56, 0.14, 0.52, hi),
    b(0, 1.88, 0.02, 0.3, 0.22, 0.68, glow, true),
    b(-0.2, 2.0, 0.02, 0.1, 0.1, 0.1, glowHi, true),
    b(0.2, 2.0, 0.02, 0.1, 0.1, 0.1, glowHi, true),
    b(0, 2.04, 0.02, 0.14, 0.12, 0.14, glowHi, true),
  ];
})();

// --------------------------------------------------------------- LE BÛCHER (v1.68)
// Brasier sur pieds : trois pieds de fonte sombre, cuve de braise orange-rouge, hotte et cheminée de fonte,
// deux soufflets sur les flancs et trois flammes claires au-dessus de la cuve (le mur de feu qui traverse la salle).
const BUCHER: Vox[] = (() => {
  const dk = 0x3a180a;
  const iron = 0x6a3418;
  const ember = 0xff5a28;
  const glow = 0xffa060;
  const glowHi = 0xfff0c8;
  return [
    b(-0.34, 0.3, 0, 0.16, 0.6, 0.18, dk),
    b(0.34, 0.3, 0, 0.16, 0.6, 0.18, dk),
    b(0, 0.3, -0.28, 0.16, 0.6, 0.18, dk),
    b(0, 0.66, 0, 0.78, 0.16, 0.72, iron),
    b(-0.42, 0.72, 0, 0.14, 0.3, 0.5, iron),
    b(0.42, 0.72, 0, 0.14, 0.3, 0.5, iron),
    b(-0.44, 0.86, 0.26, 0.14, 0.14, 0.24, glow, true),
    b(0.44, 0.86, 0.26, 0.14, 0.14, 0.24, glow, true),
    b(0, 0.94, 0, 0.86, 0.4, 0.76, dk),
    b(0, 1.12, 0, 0.64, 0.2, 0.56, ember),
    b(0, 1.14, 0, 0.34, 0.14, 0.32, glow, true),
    b(-0.2, 1.28, 0, 0.16, 0.28, 0.16, glow, true),
    b(0.2, 1.28, 0, 0.16, 0.28, 0.16, glow, true),
    b(0, 1.36, 0, 0.22, 0.36, 0.22, glowHi, true),
    b(0, 1.66, 0, 0.58, 0.5, 0.5, iron),
    b(0, 1.56, 0.26, 0.3, 0.18, 0.06, ember),
    b(0, 1.56, 0.3, 0.16, 0.1, 0.04, glow, true),
    b(0, 1.98, 0, 0.3, 0.3, 0.3, dk),
    b(0, 2.12, 0, 0.4, 0.08, 0.4, iron),
    b(-0.2, 2.12, 0, 0.1, 0.12, 0.1, glow, true),
    b(0.2, 2.12, 0, 0.1, 0.12, 0.1, glow, true),
  ];
})();

// --------------------------------------------------------------- LE DÉDOUBLÉ (v1.68)
// Jumeau menthe : corps fendu en deux moitiés symétriques (fente sombre verticale au milieu), deux têtes
// jumelles à visière menthe claire à côté l'une de l'autre, deux panneaux menthe au torse (le double).
const DEDOUBLE: Vox[] = (() => {
  const dk = 0x123a2c;
  const mint = 0x2e9a72;
  const hi = 0x4ae0a0;
  const glow = 0x9affd0;
  const glowHi = 0xe8fff4;
  return [
    b(-0.18, 0.34, 0, 0.22, 0.48, 0.28, dk),
    b(0.18, 0.34, 0, 0.22, 0.48, 0.28, dk),
    b(-0.28, 0.12, 0.06, 0.24, 0.14, 0.34, dk),
    b(0.28, 0.12, 0.06, 0.24, 0.14, 0.34, dk),
    b(0, 0.72, 0, 0.58, 0.2, 0.4, mint),
    b(0, 1.02, 0, 0.6, 0.44, 0.42, mint),
    b(0, 1.02, -0.22, 0.06, 0.44, 0.06, dk),
    b(-0.16, 1.04, 0.22, 0.2, 0.24, 0.05, hi),
    b(0.16, 1.04, 0.22, 0.2, 0.24, 0.05, hi),
    b(-0.16, 1.04, 0.25, 0.1, 0.14, 0.04, glow, true),
    b(0.16, 1.04, 0.25, 0.1, 0.14, 0.04, glow, true),
    b(-0.42, 0.98, 0, 0.14, 0.36, 0.24, hi),
    b(0.42, 0.98, 0, 0.14, 0.36, 0.24, hi),
    b(-0.46, 0.78, 0.12, 0.12, 0.12, 0.12, glowHi, true),
    b(0.46, 0.78, 0.12, 0.12, 0.12, 0.12, glowHi, true),
    b(-0.17, 1.5, 0, 0.32, 0.3, 0.32, dk),
    b(0.17, 1.5, 0, 0.32, 0.3, 0.32, dk),
    b(-0.17, 1.5, 0.2, 0.24, 0.1, 0.05, hi),
    b(0.17, 1.5, 0.2, 0.24, 0.1, 0.05, hi),
    b(-0.17, 1.5, 0.23, 0.14, 0.06, 0.04, glowHi, true),
    b(0.17, 1.5, 0.23, 0.14, 0.06, 0.04, glowHi, true),
    b(-0.17, 1.69, 0, 0.16, 0.1, 0.16, hi),
    b(0.17, 1.69, 0, 0.16, 0.1, 0.16, hi),
    b(-0.17, 1.76, 0, 0.08, 0.08, 0.08, glowHi, true),
    b(0.17, 1.76, 0, 0.08, 0.08, 0.08, glowHi, true),
  ];
})();

// --------------------------------------------------------------- LA TRAPPE (v1.69)
// Trappe de fer à quatre pattes : grand battant horizontal à fente rose vif, charnières et loquet à dents claires,
// poignée-anneau sur le dessus, petite tête basse soudée au battant avec deux yeux roses.
const TRAPPE: Vox[] = (() => {
  const dk = 0x3a1e34;
  const iron = 0x5a3050;
  const hi = 0xff5ad0;
  const glow = 0xff9ae0;
  const glowHi = 0xffe0f4;
  return [
    b(-0.42, 0.22, 0.3, 0.22, 0.44, 0.26, dk),
    b(0.42, 0.22, 0.3, 0.22, 0.44, 0.26, dk),
    b(-0.42, 0.22, -0.34, 0.22, 0.44, 0.26, dk),
    b(0.42, 0.22, -0.34, 0.22, 0.44, 0.26, dk),
    b(-0.42, 0.06, 0.42, 0.26, 0.12, 0.34, iron),
    b(0.42, 0.06, 0.42, 0.26, 0.12, 0.34, iron),
    b(0, 0.62, -0.34, 1.28, 0.3, 0.3, iron),
    b(-0.45, 0.82, -0.42, 0.16, 0.16, 0.2, hi),
    b(0.45, 0.82, -0.42, 0.16, 0.16, 0.2, hi),
    b(0, 0.92, 0.02, 1.42, 0.24, 0.95, iron),
    b(0, 1.08, -0.26, 1.46, 0.14, 0.42, dk),
    b(0, 1.05, 0.2, 1.0, 0.06, 0.3, hi),
    b(0, 1.06, 0.2, 0.6, 0.06, 0.16, glow, true),
    b(0, 0.72, 0.5, 0.9, 0.3, 0.16, dk),
    b(-0.32, 0.58, 0.56, 0.1, 0.16, 0.1, glowHi, true),
    b(0, 0.58, 0.56, 0.1, 0.16, 0.1, glowHi, true),
    b(0.32, 0.58, 0.56, 0.1, 0.16, 0.1, glowHi, true),
    b(0, 1.28, 0.02, 0.4, 0.1, 0.1, hi),
    b(-0.18, 1.22, 0.02, 0.1, 0.14, 0.1, dk),
    b(0.18, 1.22, 0.02, 0.1, 0.14, 0.1, dk),
    b(0, 1.42, -0.14, 0.42, 0.26, 0.36, dk),
    b(-0.11, 1.44, 0.05, 0.1, 0.1, 0.05, glowHi, true),
    b(0.11, 1.44, 0.05, 0.1, 0.1, 0.05, glowHi, true),
    b(0, 1.6, -0.14, 0.3, 0.08, 0.26, iron),
  ];
})();

// --------------------------------------------------------------- LE TOURNIQUET (v1.69)
// Tourniquet de guichet : mât central sur socle, grand bouclier arrondi bleu face au joueur (+z) à cœur clair,
// deux traverses en croix sur les flancs et à l'arrière avec embouts lumineux, lanterne bleue au sommet.
const TOURNIQUET: Vox[] = (() => {
  const dk = 0x16324a;
  const steel = 0x2a5a7a;
  const hi = 0x58c8ff;
  const glow = 0x9ae4ff;
  const glowHi = 0xe8f8ff;
  return [
    b(0, 0.16, 0, 0.72, 0.32, 0.72, dk),
    b(0, 0.42, 0, 0.5, 0.2, 0.5, steel),
    b(0, 1.0, 0, 0.34, 1.1, 0.34, dk),
    b(0, 1.0, 0.18, 0.2, 0.7, 0.06, hi),
    b(0, 1.06, 0.3, 1.1, 1.2, 0.12, steel),
    b(0, 1.06, 0.38, 0.7, 0.84, 0.08, hi),
    b(0, 1.06, 0.43, 0.34, 0.46, 0.05, glowHi, true),
    b(-0.62, 1.06, 0.3, 0.14, 0.84, 0.12, steel),
    b(0.62, 1.06, 0.3, 0.14, 0.84, 0.12, steel),
    b(-0.86, 1.02, 0.0, 0.46, 0.16, 0.16, hi),
    b(0.86, 1.02, 0.0, 0.46, 0.16, 0.16, hi),
    b(-1.08, 1.02, 0.0, 0.14, 0.26, 0.26, glow, true),
    b(1.08, 1.02, 0.0, 0.14, 0.26, 0.26, glow, true),
    b(0, 1.02, -0.7, 0.16, 0.16, 0.7, steel),
    b(0, 1.02, -1.02, 0.26, 0.26, 0.14, glow, true),
    b(0, 1.72, 0, 0.36, 0.26, 0.36, steel),
    b(0, 1.7, 0.2, 0.16, 0.14, 0.06, glowHi, true),
    b(0, 1.88, 0, 0.24, 0.1, 0.24, dk),
    b(0, 1.96, 0, 0.1, 0.1, 0.1, glow, true),
  ];
})();

// --------------------------------------------------------------- LA GLU (v1.70)
// Amas de colle jaune-vert : socle de glu répandu au sol, gros sac central, tête basse à deux yeux clairs, bec vers
// le joueur (+z) d'où pend une goutte lumineuse, deux pattes courtes et un évent au sommet.
const GLU: Vox[] = (() => {
  const dk = 0x2e2e10;
  const glue = 0x6e6e22;
  const hi = 0xd8e24a;
  const glow = 0xe2f05a;
  const glowHi = 0xffffc8;
  return [
    b(0, 0.1, 0.06, 1.02, 0.2, 0.94, glue),
    b(0.3, 0.06, 0.34, 0.42, 0.12, 0.38, glow, true),
    b(-0.34, 0.06, 0.3, 0.34, 0.12, 0.3, hi),
    b(-0.34, 0.2, -0.06, 0.26, 0.4, 0.32, dk),
    b(0.34, 0.2, -0.06, 0.26, 0.4, 0.32, dk),
    b(-0.34, 0.04, 0.16, 0.28, 0.08, 0.24, dk),
    b(0.34, 0.04, 0.16, 0.28, 0.08, 0.24, dk),
    b(0, 0.62, -0.04, 0.98, 0.72, 0.86, dk),
    b(0, 0.7, 0.12, 0.78, 0.5, 0.66, hi),
    b(-0.28, 0.86, 0.4, 0.2, 0.2, 0.08, glow, true),
    b(0.28, 0.86, 0.4, 0.2, 0.2, 0.08, glow, true),
    b(0, 1.16, 0.08, 0.54, 0.44, 0.5, glue),
    b(0, 1.2, -0.18, 0.42, 0.34, 0.14, dk),
    b(-0.12, 1.3, 0.34, 0.11, 0.11, 0.06, glowHi, true),
    b(0.12, 1.3, 0.34, 0.11, 0.11, 0.06, glowHi, true),
    b(0, 0.98, 0.42, 0.26, 0.24, 0.28, dk),
    b(0, 0.84, 0.52, 0.16, 0.2, 0.12, glow, true),
    b(0, 0.62, 0.56, 0.1, 0.26, 0.1, glow, true),
    b(0, 1.44, 0.04, 0.3, 0.16, 0.3, hi),
    b(0, 1.58, 0.04, 0.18, 0.14, 0.18, glow, true),
    b(0, 1.7, 0.04, 0.09, 0.1, 0.09, glowHi, true),
  ];
})();

// --------------------------------------------------------------- LE VERGLAS (v1.72)
// Statue de glace bleu pâle : socle de givre, torse fendu, visière lumineuse à deux fentes, bras-stalactites
// et couronne de trois éclats. Le froid se lit à la lueur cyan des fentes et du cœur.
const VERGLAS: Vox[] = (() => {
  const dk = 0x1c3a4a;
  const ice = 0x4f88a8;
  const hi = 0xbfe8ff;
  const glow = 0xaef0ff;
  const glowHi = 0xffffff;
  return [
    b(0, 0.09, 0.02, 1.0, 0.18, 0.9, dk),
    b(0.26, 0.08, 0.3, 0.38, 0.14, 0.36, ice),
    b(-0.3, 0.08, 0.26, 0.3, 0.14, 0.3, glow, true),
    b(-0.3, 0.42, -0.04, 0.3, 0.78, 0.44, dk),
    b(0.3, 0.42, -0.04, 0.3, 0.78, 0.44, dk),
    b(-0.3, 0.24, 0.12, 0.24, 0.3, 0.34, ice),
    b(0.3, 0.24, 0.12, 0.24, 0.3, 0.34, ice),
    b(0, 0.86, -0.02, 0.86, 0.98, 0.68, dk),
    b(0, 0.92, 0.1, 0.66, 0.72, 0.54, ice),
    b(0, 0.98, 0.32, 0.34, 0.42, 0.1, hi),
    b(0, 0.86, 0.38, 0.12, 0.34, 0.08, glow, true),
    b(0, 0.94, 0.4, 0.06, 0.2, 0.06, glowHi, true),
    b(-0.2, 1.52, 0.0, 0.46, 0.4, 0.46, ice),
    b(0.2, 1.52, 0.0, 0.46, 0.4, 0.46, ice),
    b(0, 1.5, 0.2, 0.34, 0.28, 0.14, dk),
    b(-0.17, 1.6, 0.3, 0.13, 0.07, 0.06, glow, true),
    b(0.17, 1.6, 0.3, 0.13, 0.07, 0.06, glow, true),
    b(-0.26, 1.84, 0.0, 0.12, 0.3, 0.12, hi),
    b(0.26, 1.84, 0.0, 0.12, 0.3, 0.12, hi),
    b(0, 1.9, 0.0, 0.14, 0.4, 0.14, glow, true),
    b(0, 2.12, 0.0, 0.08, 0.14, 0.08, glowHi, true),
    b(0.46, 0.96, 0.16, 0.14, 0.5, 0.16, hi),
    b(0.46, 0.62, 0.16, 0.1, 0.3, 0.1, glow, true),
    b(-0.46, 0.9, 0.16, 0.14, 0.42, 0.16, hi),
    b(-0.46, 0.58, 0.16, 0.1, 0.26, 0.1, glow, true),
  ];
})();

// --------------------------------------------------------------- LA VOÛTE (v1.72)
// Arche de pierre lilas : deux pieds courts, deux montants, un linteau large en tête et une voûte lumineuse
// sous le linteau, d'où part l'onde. Rose-lilas pâle sur pierre sombre.
const VOUTE: Vox[] = (() => {
  const dk = 0x32243e;
  const stone = 0x6a5078;
  const hi = 0xd0b0e8;
  const glow = 0xe0b0f0;
  const glowHi = 0xfff0ff;
  return [
    b(-0.42, 0.2, 0.0, 0.36, 0.4, 0.44, dk),
    b(0.42, 0.2, 0.0, 0.36, 0.4, 0.44, dk),
    b(-0.46, 0.92, 0.0, 0.34, 1.1, 0.46, stone),
    b(0.46, 0.92, 0.0, 0.34, 1.1, 0.46, stone),
    b(-0.46, 0.5, 0.26, 0.26, 0.3, 0.1, hi),
    b(0.46, 0.5, 0.26, 0.26, 0.3, 0.1, hi),
    b(0, 1.56, 0.0, 1.96, 0.42, 0.86, dk),
    b(0, 1.6, 0.08, 1.5, 0.3, 0.66, hi),
    b(0, 1.8, -0.06, 1.56, 0.14, 0.6, stone),
    b(0, 1.34, 0.0, 1.1, 0.12, 0.3, glow, true),
    b(0, 1.26, 0.0, 0.72, 0.12, 0.2, glowHi, true),
    b(-0.82, 1.86, 0.18, 0.16, 0.2, 0.16, glow, true),
    b(0.82, 1.86, 0.18, 0.16, 0.2, 0.16, glow, true),
    b(0, 0.52, 0.0, 0.5, 0.62, 0.5, stone),
    b(0, 0.6, 0.22, 0.3, 0.34, 0.14, glow, true),
    b(0, 0.84, 0.3, 0.14, 0.14, 0.08, glowHi, true),
    b(-0.9, 1.74, 0.0, 0.14, 0.22, 0.6, stone),
    b(0.9, 1.74, 0.0, 0.14, 0.22, 0.6, stone),
  ];
})();

// --------------------------------------------------------------- LE CRIBLE (v1.73)
// Grand tamis ocre : socle et pieds de bois sombre, torse-panneau à six trous lumineux (deux rangées de trois),
// tête ronde à deux yeux clairs, barre de tamis tenue devant lui et couronne de trois petits plots sur les épaules.
const CRIBLE: Vox[] = (() => {
  const dk = 0x3a2a14;
  const wood = 0x8a5e26;
  const hi = 0xe0a84a;
  const glow = 0xffc24a;
  const glowHi = 0xfff0c8;
  return [
    b(0, 0.09, 0.0, 1.04, 0.18, 0.86, dk),
    b(-0.32, 0.36, 0.0, 0.3, 0.6, 0.36, dk),
    b(0.32, 0.36, 0.0, 0.3, 0.6, 0.36, dk),
    b(0, 0.82, 0.0, 1.02, 0.88, 0.42, wood),
    b(0, 0.82, 0.2, 0.9, 0.76, 0.08, dk),
    b(-0.3, 1.02, 0.25, 0.18, 0.18, 0.06, glow, true),
    b(0, 1.02, 0.25, 0.18, 0.18, 0.06, glow, true),
    b(0.3, 1.02, 0.25, 0.18, 0.18, 0.06, glow, true),
    b(-0.3, 0.7, 0.25, 0.18, 0.18, 0.06, glow, true),
    b(0, 0.7, 0.25, 0.18, 0.18, 0.06, glow, true),
    b(0.3, 0.7, 0.25, 0.18, 0.18, 0.06, glow, true),
    b(0, 0.7, 0.27, 0.7, 0.08, 0.06, hi),
    b(0, 1.06, 0.27, 0.7, 0.08, 0.06, hi),
    b(0, 1.42, 0.02, 0.62, 0.46, 0.56, wood),
    b(-0.17, 1.46, 0.3, 0.15, 0.1, 0.06, glowHi, true),
    b(0.17, 1.46, 0.3, 0.15, 0.1, 0.06, glowHi, true),
    b(0, 1.7, 0.02, 0.5, 0.12, 0.44, dk),
    b(-0.16, 1.82, 0.02, 0.1, 0.16, 0.1, hi),
    b(0.16, 1.82, 0.02, 0.1, 0.16, 0.1, hi),
    b(0, 1.86, 0.02, 0.1, 0.2, 0.1, glow, true),
    b(-0.56, 0.98, 0.16, 0.14, 0.5, 0.14, wood),
    b(0.56, 0.98, 0.16, 0.14, 0.5, 0.14, wood),
    b(-0.56, 0.62, 0.16, 0.12, 0.28, 0.12, glow, true),
    b(0.56, 0.62, 0.16, 0.12, 0.28, 0.12, glow, true),
    b(0, 1.2, 0.42, 0.9, 0.08, 0.08, hi),
  ];
})();

// --------------------------------------------------------------- L'ENTONNOIR (v1.73)
// Tourbillon turquoise : socle de spirale à deux anneaux clairs au sol, pieds courts, corps en cône renversé
// (large en haut, étroit en bas), grand œil-cœur lumineux au centre et bras-ailerons en V.
const ENTONNOIR: Vox[] = (() => {
  const dk = 0x123a36;
  const teal = 0x1f6e66;
  const hi = 0x4ae0c8;
  const glow = 0x6af0dc;
  const glowHi = 0xe0fff8;
  return [
    b(0, 0.07, 0.0, 1.1, 0.14, 1.1, dk),
    b(-0.38, 0.14, 0.3, 0.34, 0.1, 0.3, glow, true),
    b(0.38, 0.14, -0.3, 0.34, 0.1, 0.3, glow, true),
    b(-0.34, 0.4, 0.0, 0.3, 0.42, 0.36, dk),
    b(0.34, 0.4, 0.0, 0.3, 0.42, 0.36, dk),
    b(0, 0.72, 0.0, 0.56, 0.3, 0.5, teal),
    b(0, 0.92, 0.0, 0.92, 0.34, 0.72, teal),
    b(0, 1.22, 0.0, 1.24, 0.36, 0.86, dk),
    b(0, 1.24, 0.06, 1.06, 0.26, 0.7, hi),
    b(0, 1.24, 0.36, 0.34, 0.2, 0.1, dk),
    b(0, 1.24, 0.42, 0.2, 0.1, 0.06, glowHi, true),
    b(0, 0.9, 0.3, 0.28, 0.2, 0.1, glow, true),
    b(0, 0.9, 0.36, 0.14, 0.1, 0.06, glowHi, true),
    b(0, 1.56, 0.0, 0.74, 0.3, 0.56, teal),
    b(-0.18, 1.58, 0.26, 0.14, 0.12, 0.06, glowHi, true),
    b(0.18, 1.58, 0.26, 0.14, 0.12, 0.06, glowHi, true),
    b(0, 1.78, 0.0, 0.4, 0.14, 0.36, dk),
    b(0, 1.88, 0.0, 0.2, 0.1, 0.2, glow, true),
    b(-0.76, 1.22, 0.1, 0.3, 0.12, 0.6, hi),
    b(0.76, 1.22, 0.1, 0.3, 0.12, 0.6, hi),
    b(-0.98, 1.32, 0.1, 0.14, 0.3, 0.46, teal),
    b(0.98, 1.32, 0.1, 0.14, 0.3, 0.46, teal),
    b(-0.98, 1.5, 0.1, 0.1, 0.1, 0.2, glow, true),
    b(0.98, 1.5, 0.1, 0.1, 0.1, 0.2, glow, true),
  ];
})();

// --------------------------------------------------------------- LA BRIDE (v1.74)
// Silhouette fine rose sombre : talons hauts, buste étroit, capuchon à visière claire, collier lumineux (la bride)
// et une longe en arche au-dessus de la tête qui retombe en U devant elle.
const BRIDE: Vox[] = (() => {
  const dk = 0x3a1424;
  const rose = 0x8a2a4a;
  const hi = 0xd85a78;
  const glow = 0xff5a8a;
  const glowHi = 0xffd0e0;
  return [
    b(-0.34, 0.04, 0.06, 0.12, 0.08, 0.54, dk),
    b(0.34, 0.04, 0.06, 0.12, 0.08, 0.54, dk),
    b(-0.2, 0.3, 0, 0.16, 0.44, 0.2, dk),
    b(0.2, 0.3, 0, 0.16, 0.44, 0.2, dk),
    b(-0.2, 0.62, 0, 0.2, 0.26, 0.26, rose),
    b(0.2, 0.62, 0, 0.2, 0.26, 0.26, rose),
    b(-0.2, 0.62, 0.14, 0.12, 0.1, 0.06, glow, true),
    b(0.2, 0.62, 0.14, 0.12, 0.1, 0.06, glow, true),
    b(0, 0.78, 0, 0.58, 0.2, 0.36, dk),
    b(0, 1.04, 0, 0.5, 0.4, 0.32, rose),
    b(0, 1.06, 0.15, 0.3, 0.18, 0.06, hi),
    b(-0.36, 1.26, 0, 0.24, 0.2, 0.28, hi),
    b(0.36, 1.26, 0, 0.24, 0.2, 0.28, hi),
    b(-0.42, 1.5, 0, 0.16, 0.36, 0.18, rose),
    b(0.42, 1.5, 0, 0.16, 0.36, 0.18, rose),
    b(0, 1.46, 0, 0.4, 0.3, 0.38, dk),
    b(0, 1.66, 0, 0.44, 0.14, 0.42, hi),
    b(-0.11, 1.5, 0.2, 0.1, 0.08, 0.06, glowHi, true),
    b(0.11, 1.5, 0.2, 0.1, 0.08, 0.06, glowHi, true),
    b(0, 1.3, 0, 0.56, 0.1, 0.4, glow, true),
    b(0, 1.3, 0.24, 0.2, 0.14, 0.08, glowHi, true),
    b(-0.42, 1.74, 0, 0.1, 0.14, 0.1, hi),
    b(0.42, 1.74, 0, 0.1, 0.14, 0.1, hi),
    b(0, 1.84, 0, 0.9, 0.1, 0.1, rose),
    b(-0.4, 1.86, 0.5, 0.1, 0.1, 0.96, glow, true),
    b(0.4, 1.86, 0.5, 0.1, 0.1, 0.96, glow, true),
    b(0, 1.86, 0.96, 0.9, 0.1, 0.1, glow, true),
    b(0, 1.86, 0.98, 0.36, 0.14, 0.08, glowHi, true),
  ];
})();

// --------------------------------------------------------------- LA CHAPELLE (v1.74)
// Petite chapelle vivante lavande : socle et robe larges, niche sombre à porte verte lumineuse (le refuge), deux
// vitraux rouges, clocher à cloche rouge, flèche d'ivoire et croix claire ; deux contreforts de part et d'autre.
const CHAPELLE: Vox[] = (() => {
  const dk = 0x2e2650;
  const lav = 0x6a5ca8;
  const hi = 0xb0a0e8;
  const ivory = 0xe8e0ff;
  const glow = 0xff5a7a;
  const safeglow = 0x7dffb0;
  const glowHi = 0xffe8f0;
  return [
    b(0, 0.09, 0, 1.12, 0.18, 1.0, dk),
    b(0, 0.4, 0, 0.94, 0.44, 0.82, lav),
    b(0, 0.75, 0, 0.74, 0.3, 0.66, hi),
    b(0, 0.4, 0.42, 0.5, 0.4, 0.06, dk),
    b(0, 1.08, 0, 0.66, 0.42, 0.58, lav),
    b(0, 1.06, 0.3, 0.3, 0.34, 0.06, dk),
    b(0, 1.0, 0.34, 0.16, 0.24, 0.06, safeglow, true),
    b(0, 1.16, 0.34, 0.1, 0.06, 0.06, glowHi, true),
    b(0, 1.42, 0, 0.48, 0.28, 0.44, hi),
    b(0, 1.44, 0.23, 0.16, 0.16, 0.06, glow, true),
    b(0, 1.62, 0, 0.34, 0.14, 0.32, dk),
    b(0, 1.76, 0, 0.2, 0.16, 0.2, lav),
    b(0, 1.9, 0, 0.08, 0.14, 0.08, ivory),
    b(-0.52, 0.76, 0, 0.18, 0.72, 0.34, hi),
    b(0.52, 0.76, 0, 0.18, 0.72, 0.34, hi),
    b(-0.52, 1.16, 0, 0.22, 0.08, 0.38, dk),
    b(0.52, 1.16, 0, 0.22, 0.08, 0.38, dk),
    b(-0.24, 1.08, 0.3, 0.08, 0.2, 0.06, glow, true),
    b(0.24, 1.08, 0.3, 0.08, 0.2, 0.06, glow, true),
    b(0, 1.8, 0.14, 0.32, 0.06, 0.06, ivory, true),
    b(0, 1.88, 0.14, 0.06, 0.22, 0.06, ivory, true),
  ];
})();

// --------------------------------------------------------------- L'ÉTAU (v1.75)
// Deux mâchoires d'étau en U de part et d'autre d'un corps court : socle sombre, colonne, deux bras latéraux qui
// s'avancent puis se referment vers l'avant, lumière ambre au creux des mâchoires et sur la tête.
const ETAU: Vox[] = (() => {
  const dk = 0x3e3014;
  const amb = 0x8a6a24;
  const hi = 0xe0b048;
  const glow = 0xffc85a;
  const glowHi = 0xfff0c0;
  return [
    b(0, 0.09, 0, 0.9, 0.18, 0.8, dk),
    b(0, 0.38, 0, 0.56, 0.42, 0.52, amb),
    b(0, 0.68, 0, 0.7, 0.22, 0.6, hi),
    b(0, 0.68, 0.31, 0.3, 0.1, 0.06, glow, true),
    b(0, 0.92, 0, 0.42, 0.3, 0.4, dk),
    b(0, 1.12, 0, 0.34, 0.16, 0.34, hi),
    b(-0.1, 1.14, 0.18, 0.09, 0.08, 0.06, glowHi, true),
    b(0.1, 1.14, 0.18, 0.09, 0.08, 0.06, glowHi, true),
    b(-0.1, 1.3, 0, 0.1, 0.14, 0.1, hi),
    b(0.1, 1.3, 0, 0.1, 0.14, 0.1, hi),
    b(-0.46, 0.6, 0.1, 0.28, 0.3, 0.7, amb),
    b(0.46, 0.6, 0.1, 0.28, 0.3, 0.7, amb),
    b(-0.46, 0.78, 0.46, 0.28, 0.5, 0.2, hi),
    b(0.46, 0.78, 0.46, 0.28, 0.5, 0.2, hi),
    b(-0.46, 0.5, 0.58, 0.28, 0.12, 0.3, hi),
    b(0.46, 0.5, 0.58, 0.28, 0.12, 0.3, hi),
    b(-0.36, 0.68, 0.58, 0.08, 0.4, 0.08, glow, true),
    b(0.36, 0.68, 0.58, 0.08, 0.4, 0.08, glow, true),
    b(-0.36, 0.92, 0.58, 0.12, 0.1, 0.12, glowHi, true),
    b(0.36, 0.92, 0.58, 0.12, 0.1, 0.12, glowHi, true),
    b(-0.46, 0.98, 0.1, 0.32, 0.08, 0.74, dk),
    b(0.46, 0.98, 0.1, 0.32, 0.08, 0.74, dk),
    b(0, 0.36, -0.4, 0.5, 0.12, 0.14, glow, true),
    b(0, 0.3, -0.46, 0.24, 0.2, 0.08, glowHi, true),
  ];
})();

// --------------------------------------------------------------- L'ARGUS (v1.75)
// Grand veilleur cyan : robe longue, épaules hautes, une large visière unique sur la tête, trois yeux-fentes
// lumineux sur le torse et une hampe à œil au-dessus de l'épaule.
const ARGUS: Vox[] = (() => {
  const dk = 0x12323c;
  const cy = 0x2a7a92;
  const hi = 0x58c8e8;
  const glow = 0x8ae8ff;
  const glowHi = 0xe8ffff;
  return [
    b(0, 0.1, 0, 0.94, 0.2, 0.8, dk),
    b(-0.22, 0.42, 0, 0.24, 0.62, 0.34, dk),
    b(0.22, 0.42, 0, 0.24, 0.62, 0.34, dk),
    b(0, 0.72, 0, 0.62, 0.34, 0.46, cy),
    b(0, 1.04, 0, 0.52, 0.36, 0.4, hi),
    b(0, 1.06, 0.21, 0.36, 0.12, 0.06, glow, true),
    b(0, 0.86, 0.24, 0.2, 0.06, 0.06, glow, true),
    b(-0.14, 0.94, 0.24, 0.08, 0.06, 0.06, glowHi, true),
    b(0.14, 0.94, 0.24, 0.08, 0.06, 0.06, glowHi, true),
    b(-0.4, 1.22, 0, 0.24, 0.24, 0.3, cy),
    b(0.4, 1.22, 0, 0.24, 0.24, 0.3, cy),
    b(-0.46, 1.02, 0, 0.16, 0.34, 0.18, dk),
    b(0.46, 1.02, 0, 0.16, 0.34, 0.18, dk),
    b(0, 1.44, 0, 0.42, 0.34, 0.4, dk),
    b(0, 1.48, 0.21, 0.34, 0.18, 0.06, glow, true),
    b(0, 1.48, 0.24, 0.14, 0.1, 0.06, glowHi, true),
    b(0, 1.66, 0, 0.48, 0.1, 0.44, hi),
    b(-0.2, 1.76, 0, 0.08, 0.16, 0.08, hi),
    b(0.5, 1.62, 0.06, 0.08, 0.86, 0.08, dk),
    b(0.5, 2.12, 0.06, 0.3, 0.3, 0.3, hi),
    b(0.5, 2.12, 0.22, 0.18, 0.18, 0.06, glow, true),
    b(0.5, 2.12, 0.25, 0.08, 0.08, 0.06, glowHi, true),
    b(0, 0.52, 0.24, 0.1, 0.3, 0.06, glow, true),
  ];
})();

// --------------------------------------------------------------- LES CISEAUX (v1.76)
// Deux longues lames verticales en V de part et d'autre d'un corps court : socle sombre, torse violet, deux bras-lames
// qui montent en s'écartant, lumières lavande au creux des lames et sur la tête.
const CISEAUX: Vox[] = (() => {
  const dk = 0x2e2048;
  const amb = 0x5a3f96;
  const hi = 0x9a6ae0;
  const glow = 0xb890ff;
  const glowHi = 0xf0e0ff;
  return [
    b(0, 0.09, 0, 0.86, 0.18, 0.8, dk),
    b(0, 0.42, 0, 0.5, 0.5, 0.46, amb),
    b(-0.42, 0.72, 0.04, 0.22, 1.0, 0.12, hi),
    b(0.42, 0.72, 0.04, 0.22, 1.0, 0.12, hi),
    b(-0.62, 1.32, 0.04, 0.26, 0.26, 0.16, hi),
    b(0.62, 1.32, 0.04, 0.26, 0.26, 0.16, hi),
    b(-0.3, 1.16, 0.1, 0.06, 0.5, 0.06, glow, true),
    b(0.3, 1.16, 0.1, 0.06, 0.5, 0.06, glow, true),
    b(0, 0.62, 0.25, 0.2, 0.08, 0.06, glow, true),
    b(0, 0.95, 0, 0.46, 0.36, 0.42, dk),
    b(0, 1.18, 0.22, 0.3, 0.1, 0.06, glow, true),
    b(-0.1, 1.18, 0.24, 0.06, 0.06, 0.04, glowHi, true),
    b(0.1, 1.18, 0.24, 0.06, 0.06, 0.04, glowHi, true),
    b(0, 1.44, 0, 0.4, 0.24, 0.38, hi),
    b(-0.14, 1.64, 0.02, 0.1, 0.2, 0.1, hi),
    b(0.14, 1.64, 0.02, 0.1, 0.2, 0.1, hi),
    b(0, 0.3, -0.28, 0.3, 0.2, 0.1, dk),
  ];
})();

// --------------------------------------------------------------- LA GIRANDOLE (v1.76)
// Danseuse de bronze à trois bras en croix portant trois disques lumineux orange autour de la tête, jupe évasée et
// socle sombre.
const GIRANDOLE: Vox[] = (() => {
  const dk = 0x3a1c0a;
  const amb = 0x9a5218;
  const hi = 0xff9a3c;
  const glow = 0xffc060;
  const glowHi = 0xfff0c0;
  return [
    b(0, 0.09, 0, 0.82, 0.18, 0.78, dk),
    b(0, 0.46, 0, 0.46, 0.56, 0.4, amb),
    b(0, 0.84, 0, 0.58, 0.28, 0.48, hi),
    b(0, 0.84, 0.26, 0.24, 0.1, 0.06, glow, true),
    b(0, 1.16, 0, 0.4, 0.34, 0.36, dk),
    b(0, 1.2, 0.2, 0.28, 0.12, 0.06, glow, true),
    b(0, 1.52, 0, 0.36, 0.28, 0.34, hi),
    b(0, 1.52, 0.19, 0.16, 0.1, 0.06, glowHi, true),
    b(-0.42, 1.28, 0, 0.5, 0.16, 0.16, hi),
    b(0.42, 1.28, 0, 0.5, 0.16, 0.16, hi),
    b(0, 1.28, -0.3, 0.16, 0.16, 0.44, hi),
    b(-0.7, 1.28, 0, 0.28, 0.28, 0.28, glow, true),
    b(0.7, 1.28, 0, 0.28, 0.28, 0.28, glow, true),
    b(0, 1.28, -0.62, 0.28, 0.28, 0.28, glow, true),
    b(-0.34, 0.4, 0, 0.14, 0.5, 0.14, dk),
    b(0.34, 0.4, 0, 0.14, 0.5, 0.14, dk),
    b(0, 1.74, 0, 0.3, 0.14, 0.28, hi),
  ];
})();

// --------------------------------------------------------------- LA NICHE (v1.77)
// Niche de pierre turquoise : socle sombre, deux piliers et un linteau formant une niche, panneau lumineux au creux,
// chapiteau à pointe (silhouette d'édicule), petits bras latéraux et seuil éclairé.
const NICHE: Vox[] = (() => {
  const dk = 0x123a34;
  const mid = 0x1f8a78;
  const hi = 0x3ae8c0;
  const glow = 0x7dffe0;
  const glowHi = 0xe0fff8;
  return [
    b(0, 0.09, 0, 0.9, 0.18, 0.84, dk),
    b(0, 0.34, 0, 0.66, 0.32, 0.6, mid),
    b(-0.34, 0.86, 0.06, 0.2, 0.72, 0.3, hi),
    b(0.34, 0.86, 0.06, 0.2, 0.72, 0.3, hi),
    b(0, 1.3, 0.06, 0.88, 0.2, 0.34, mid),
    b(0, 1.52, 0.02, 0.6, 0.2, 0.4, dk),
    b(0, 0.92, -0.02, 0.36, 0.62, 0.18, glow, true),
    b(0, 0.62, 0.06, 0.38, 0.08, 0.1, glowHi, true),
    b(-0.44, 1.06, 0.08, 0.08, 0.42, 0.08, glow, true),
    b(0.44, 1.06, 0.08, 0.08, 0.42, 0.08, glow, true),
    b(0, 1.2, 0.24, 0.2, 0.08, 0.06, glowHi, true),
    b(-0.2, 0.44, 0.32, 0.1, 0.1, 0.06, glow, true),
    b(0.2, 0.44, 0.32, 0.1, 0.1, 0.06, glow, true),
    b(0, 0.4, 0.34, 0.14, 0.06, 0.05, glowHi, true),
    b(-0.52, 0.42, 0, 0.14, 0.5, 0.14, dk),
    b(0.52, 0.42, 0, 0.14, 0.5, 0.14, dk),
    b(-0.52, 0.74, 0.02, 0.2, 0.16, 0.2, hi),
    b(0.52, 0.74, 0.02, 0.2, 0.16, 0.2, hi),
    b(0, 1.74, 0, 0.34, 0.14, 0.3, hi),
    b(0, 1.9, 0, 0.14, 0.16, 0.14, glow, true),
    b(0, 1.66, 0.22, 0.12, 0.08, 0.06, glowHi, true),
    b(0, 0.2, -0.44, 0.4, 0.16, 0.1, mid),
    b(0, 1.44, -0.22, 0.44, 0.12, 0.08, hi),
  ];
})();

// --------------------------------------------------------------- LE BASILIC (v1.77)
// Serpent vert debout : spire sombre au sol, torse et cou verts, tête large à museau, trois épis de couronne sur la tête
// (dont un lumineux), écailles de poitrine et yeux luisants, queue dressée derrière.
const BASILIC: Vox[] = (() => {
  const dk = 0x243a10;
  const mid = 0x4e7e22;
  const hi = 0x8ee04a;
  const glow = 0xc8ff70;
  const glowHi = 0xf0ffd0;
  return [
    b(0, 0.12, 0, 0.9, 0.24, 0.9, dk),
    b(0, 0.34, 0.06, 0.62, 0.22, 0.62, mid),
    b(0, 0.56, 0.02, 0.46, 0.3, 0.42, hi),
    b(0, 0.9, 0, 0.4, 0.42, 0.38, mid),
    b(0, 0.92, 0.2, 0.26, 0.3, 0.06, glow, true),
    b(-0.24, 0.9, 0.06, 0.1, 0.26, 0.14, hi),
    b(0.24, 0.9, 0.06, 0.1, 0.26, 0.14, hi),
    b(0, 1.24, 0.02, 0.28, 0.24, 0.26, hi),
    b(0, 1.48, 0.08, 0.44, 0.3, 0.5, hi),
    b(0, 1.44, 0.36, 0.3, 0.16, 0.16, mid),
    b(0, 1.38, 0.44, 0.18, 0.05, 0.05, glowHi, true),
    b(-0.15, 1.54, 0.3, 0.1, 0.08, 0.06, glow, true),
    b(0.15, 1.54, 0.3, 0.1, 0.08, 0.06, glow, true),
    b(-0.16, 1.7, 0, 0.1, 0.18, 0.12, mid),
    b(0, 1.76, 0, 0.12, 0.24, 0.12, glow, true),
    b(0.16, 1.7, 0, 0.1, 0.18, 0.12, mid),
    b(-0.28, 1.66, 0, 0.08, 0.12, 0.1, hi),
    b(0.28, 1.66, 0, 0.08, 0.12, 0.1, hi),
    b(0, 0.34, -0.4, 0.3, 0.2, 0.5, mid),
    b(0, 0.52, -0.66, 0.22, 0.16, 0.24, hi),
    b(0, 0.7, -0.8, 0.16, 0.2, 0.14, dk),
    b(-0.36, 0.28, 0.22, 0.16, 0.16, 0.2, dk),
    b(0.36, 0.28, 0.22, 0.16, 0.16, 0.2, dk),
  ];
})();

// --------------------------------------------------------------- LE RESSAC (v1.78)
// Rouleau bleu : socle et pieds sombres, torse et cou penchés, tête large à mâchoire luisante, crête de vague qui monte
// derrière la tête (trois lames d'écume), dos en rouleau, nageoires latérales et goutte lumineuse au sommet.
const RESSAC: Vox[] = (() => {
  const dk = 0x163a52;
  const mid = 0x2a7ab0;
  const hi = 0x5ac8ff;
  const glow = 0xa8e8ff;
  const glowHi = 0xe8ffff;
  return [
    b(0, 0.1, 0, 0.95, 0.2, 0.9, dk),
    b(0, 0.36, 0.04, 0.7, 0.34, 0.64, mid),
    b(0, 0.62, 0.18, 0.56, 0.3, 0.5, hi),
    b(0, 0.98, 0.2, 0.42, 0.36, 0.42, mid),
    b(0, 1.32, 0.26, 0.52, 0.34, 0.46, hi),
    b(0, 1.26, 0.52, 0.34, 0.16, 0.12, mid),
    b(0, 1.22, 0.59, 0.24, 0.05, 0.05, glowHi, true),
    b(-0.16, 1.42, 0.46, 0.1, 0.08, 0.06, glowHi, true),
    b(0.16, 1.42, 0.46, 0.1, 0.08, 0.06, glowHi, true),
    b(0, 1.62, -0.04, 0.2, 0.5, 0.34, hi),
    b(0, 1.9, -0.3, 0.18, 0.4, 0.34, glow, true),
    b(0, 1.66, -0.5, 0.3, 0.24, 0.36, mid),
    b(0, 1.3, -0.46, 0.4, 0.6, 0.28, hi),
    b(0, 0.8, -0.5, 0.56, 0.5, 0.3, mid),
    b(0, 1.52, -0.06, 0.5, 0.12, 0.2, glow, true),
    b(0.42, 0.72, 0.16, 0.26, 0.34, 0.4, mid),
    b(-0.42, 0.72, 0.16, 0.26, 0.34, 0.4, mid),
    b(0.62, 1.02, 0.28, 0.16, 0.12, 0.3, hi),
    b(-0.62, 1.02, 0.28, 0.16, 0.12, 0.3, hi),
    b(0.56, 0.5, 0.42, 0.18, 0.1, 0.26, glow, true),
    b(-0.56, 0.5, 0.42, 0.18, 0.1, 0.26, glow, true),
    b(0.28, 0.1, 0.2, 0.26, 0.14, 0.4, dk),
    b(-0.28, 0.1, 0.2, 0.26, 0.14, 0.4, dk),
    b(0, 0.5, 0.34, 0.3, 0.12, 0.1, glow, true),
    b(0, 1.76, 0.02, 0.14, 0.14, 0.14, glowHi, true),
  ];
})();

// --------------------------------------------------------------- L'ÉTREINTE (v1.78)
// Anneau vivant violet : socle sombre, corps et cou fins, tête à grande orbite et œil luisant, deux bras en arc qui se
// rejoignent devant en tenaille (mains luisantes), jupe de segments, halo dorsal et pointe lumineuse dorsale.
const ETREINTE: Vox[] = (() => {
  const dk = 0x2c1440;
  const mid = 0x6a2a9a;
  const hi = 0xd86aff;
  const glow = 0xf0a8ff;
  const glowHi = 0xfff0ff;
  return [
    b(0, 0.12, 0, 0.86, 0.24, 0.86, dk),
    b(0, 0.4, -0.04, 0.56, 0.36, 0.5, mid),
    b(0, 0.78, -0.04, 0.42, 0.36, 0.38, hi),
    b(0, 1.12, 0.06, 0.36, 0.3, 0.34, mid),
    b(0, 1.42, 0.1, 0.44, 0.34, 0.4, hi),
    b(0, 1.44, 0.32, 0.28, 0.24, 0.08, dk),
    b(0, 1.44, 0.37, 0.16, 0.16, 0.06, glowHi, true),
    b(-0.3, 1.5, 0.1, 0.1, 0.1, 0.1, hi),
    b(0.3, 1.5, 0.1, 0.1, 0.1, 0.1, hi),
    b(0.46, 1.0, 0.18, 0.3, 0.3, 0.3, mid),
    b(-0.46, 1.0, 0.18, 0.3, 0.3, 0.3, mid),
    b(0.86, 1.02, 0.5, 0.2, 0.22, 0.38, hi),
    b(-0.86, 1.02, 0.5, 0.2, 0.22, 0.38, hi),
    b(0.62, 0.98, 0.86, 0.22, 0.2, 0.34, mid),
    b(-0.62, 0.98, 0.86, 0.22, 0.2, 0.34, mid),
    b(0.3, 0.96, 1.0, 0.16, 0.16, 0.22, glow, true),
    b(-0.3, 0.96, 1.0, 0.16, 0.16, 0.22, glow, true),
    b(0.9, 1.24, 0.34, 0.1, 0.1, 0.1, glowHi, true),
    b(-0.9, 1.24, 0.34, 0.1, 0.1, 0.1, glowHi, true),
    b(0.32, 0.24, 0.24, 0.22, 0.24, 0.3, mid),
    b(-0.32, 0.24, 0.24, 0.22, 0.24, 0.3, mid),
    b(0, 0.26, 0.32, 0.26, 0.2, 0.18, hi),
    b(0, 1.66, -0.26, 0.5, 0.14, 0.2, glow, true),
    b(0, 1.56, -0.46, 0.2, 0.36, 0.24, mid),
    b(0, 0.62, -0.36, 0.34, 0.34, 0.2, dk),
    b(0, 0.96, 0.2, 0.14, 0.14, 0.06, glowHi, true),
  ];
})();

// --------------------------------------------------------------- LE PISTON (gardien, v1.78)
// Vérin de cuivre : socle et patins sombres, bloc et bagues de cuivre, tige d'acier, grosse tête de piston à plateau de
// frappe, visière à deux yeux luisants, cœur lumineux, tubulures latérales à volants et plot de sommet.
// Exporté à part : le gardien LE PISTON est le seul gardien de salle à ne pas dessiner le modèle SALLE.
export const PISTON_BOSS: Vox[] = (() => {
  const dk = 0x2c2018;
  const steel = 0x6a6660;
  const copper = 0x9a5a2c;
  const copperHi = 0xe0924a;
  const trim = 0xffc070;
  const glow = 0xfff0c0;
  const eye = 0xfff8e0;
  return [
    b(0, 0.14, 0, 1.5, 0.28, 1.3, dk),
    b(-0.62, 0.36, 0.2, 0.34, 0.3, 0.9, steel),
    b(0.62, 0.36, 0.2, 0.34, 0.3, 0.9, steel),
    b(0, 0.5, 0, 1.0, 0.5, 0.9, copper),
    b(0, 0.86, 0.02, 0.78, 0.3, 0.72, copperHi),
    b(0, 1.24, 0.02, 0.5, 0.5, 0.5, steel),
    b(0, 1.6, 0.02, 0.6, 0.24, 0.56, copper),
    b(0, 2.12, 0.02, 0.56, 0.8, 0.56, copper),
    b(0, 2.6, 0.02, 0.96, 0.28, 0.86, copperHi),
    b(0, 2.82, 0.02, 0.7, 0.16, 0.6, trim),
    b(0, 2.42, 0.34, 0.34, 0.2, 0.12, dk),
    b(-0.12, 2.42, 0.41, 0.09, 0.08, 0.05, eye, true),
    b(0.12, 2.42, 0.41, 0.09, 0.08, 0.05, eye, true),
    b(0, 1.86, 0.34, 0.3, 0.14, 0.08, glow, true),
    b(-0.52, 0.9, 0.02, 0.14, 0.5, 0.2, copper),
    b(0.52, 0.9, 0.02, 0.14, 0.5, 0.2, copper),
    b(-0.7, 1.24, 0.02, 0.24, 0.2, 0.24, trim),
    b(0.7, 1.24, 0.02, 0.24, 0.2, 0.24, trim),
    b(0, 0.5, 0.5, 0.6, 0.18, 0.1, glow, true),
    b(-0.36, 2.2, -0.06, 0.1, 0.5, 0.3, copperHi),
    b(0.36, 2.2, -0.06, 0.1, 0.5, 0.3, copperHi),
    b(0, 2.96, 0.02, 0.3, 0.1, 0.3, copper),
    b(0, 0.28, 0.52, 0.9, 0.1, 0.12, trim),
  ];
})();

// --------------------------------------------------------------- LE SIPHON (v1.79)
// Sanglier-sangsue carmin : socle et pieds sombres, bassin et ventre, tête à masque sombre et deux yeux luisants, longue
// trompe tendue devant (bout rose et pointe blanche), deux bras à gros suçoirs, bosse dorsale à épines et dorsale luisante.
const SIPHON: Vox[] = (() => {
  const dk = 0x3a1020;
  const mid = 0x8a2440;
  const hi = 0xe84a6a;
  const glow = 0xff8aa8;
  const glowHi = 0xffd0dc;
  return [
    b(0, 0.12, 0, 0.9, 0.24, 0.84, dk),
    b(0, 0.42, -0.06, 0.62, 0.36, 0.56, mid),
    b(0, 0.76, 0.02, 0.7, 0.32, 0.6, hi),
    b(0, 1.08, 0.06, 0.5, 0.32, 0.46, mid),
    b(0, 1.42, 0.12, 0.6, 0.38, 0.5, hi),
    b(0, 1.36, 0.36, 0.36, 0.14, 0.1, dk),
    b(-0.14, 1.5, 0.38, 0.1, 0.08, 0.06, glowHi, true),
    b(0.14, 1.5, 0.38, 0.1, 0.08, 0.06, glowHi, true),
    b(0, 1.22, 0.5, 0.12, 0.12, 0.5, dk),
    b(0, 1.22, 0.76, 0.16, 0.16, 0.12, hi),
    b(0, 1.22, 0.84, 0.08, 0.08, 0.06, glowHi, true),
    b(-0.46, 1.0, 0.14, 0.28, 0.34, 0.36, mid),
    b(0.46, 1.0, 0.14, 0.28, 0.34, 0.36, mid),
    b(-0.6, 1.24, 0.26, 0.16, 0.14, 0.3, hi),
    b(0.6, 1.24, 0.26, 0.16, 0.14, 0.3, hi),
    b(-0.56, 0.86, 0.4, 0.16, 0.12, 0.24, glow, true),
    b(0.56, 0.86, 0.4, 0.16, 0.12, 0.24, glow, true),
    b(0, 1.7, -0.16, 0.34, 0.3, 0.36, mid),
    b(0, 1.86, -0.22, 0.2, 0.18, 0.24, glow, true),
    b(0, 1.96, -0.24, 0.12, 0.1, 0.14, glowHi, true),
    b(-0.2, 1.72, -0.02, 0.12, 0.16, 0.2, hi),
    b(0.2, 1.72, -0.02, 0.12, 0.16, 0.2, hi),
    b(0, 1.18, -0.32, 0.36, 0.4, 0.26, hi),
    b(0, 0.66, -0.38, 0.44, 0.34, 0.22, mid),
    b(-0.28, 0.12, 0.24, 0.24, 0.14, 0.36, dk),
    b(0.28, 0.12, 0.24, 0.24, 0.14, 0.36, dk),
    b(0, 0.56, 0.34, 0.26, 0.12, 0.1, glow, true),
  ];
})();

// --------------------------------------------------------------- LE TISON (v1.79)
// Braise qui marche : socle et pieds de mâchefer, foyer ouvert à braise devant, buste et poitrine luisante, tête à deux
// yeux, deux bras tendus à mains de braise, couronne de quatre langues de flamme et dos de mâchefer fendu de lumière.
const TISON: Vox[] = (() => {
  const dk = 0x2c1608;
  const crust = 0x5a2c10;
  const mid = 0x9a4818;
  const hi = 0xff9a3a;
  const glow = 0xffd060;
  const glowHi = 0xfff4c8;
  return [
    b(0, 0.12, 0, 0.92, 0.24, 0.88, dk),
    b(-0.32, 0.14, 0.22, 0.26, 0.16, 0.36, crust),
    b(0.32, 0.14, 0.22, 0.26, 0.16, 0.36, crust),
    b(0, 0.44, -0.02, 0.72, 0.42, 0.64, crust),
    b(0, 0.5, 0.24, 0.4, 0.22, 0.2, hi, true),
    b(0, 0.86, 0.02, 0.62, 0.38, 0.56, mid),
    b(0, 0.94, 0.26, 0.44, 0.24, 0.12, glow, true),
    b(0, 1.24, 0.04, 0.54, 0.34, 0.48, hi),
    b(0, 1.26, 0.28, 0.3, 0.16, 0.08, glowHi, true),
    b(0, 1.5, 0.12, 0.42, 0.26, 0.4, crust),
    b(-0.12, 1.52, 0.32, 0.1, 0.08, 0.06, glowHi, true),
    b(0.12, 1.52, 0.32, 0.1, 0.08, 0.06, glowHi, true),
    b(-0.44, 1.0, 0.16, 0.24, 0.36, 0.32, mid),
    b(0.44, 1.0, 0.16, 0.24, 0.36, 0.32, mid),
    b(-0.5, 0.82, 0.4, 0.2, 0.2, 0.34, hi),
    b(0.5, 0.82, 0.4, 0.2, 0.2, 0.34, hi),
    b(-0.44, 0.76, 0.58, 0.14, 0.14, 0.14, glow, true),
    b(0.44, 0.76, 0.58, 0.14, 0.14, 0.14, glow, true),
    b(0, 1.68, 0.1, 0.2, 0.3, 0.2, glow, true),
    b(0, 1.9, 0.1, 0.14, 0.22, 0.14, glowHi, true),
    b(-0.22, 1.7, 0.02, 0.14, 0.22, 0.14, hi, true),
    b(0.22, 1.7, 0.02, 0.14, 0.22, 0.14, hi, true),
    b(-0.16, 1.86, -0.06, 0.1, 0.14, 0.1, glow, true),
    b(0.16, 1.86, -0.06, 0.1, 0.14, 0.1, glow, true),
    b(0, 1.26, -0.32, 0.44, 0.5, 0.22, crust),
    b(0, 1.62, -0.34, 0.2, 0.16, 0.16, glow, true),
    b(0, 0.72, -0.34, 0.34, 0.22, 0.14, dk),
  ];
})();

// --------------------------------------------------------------- LE PÊNE (gardien, v1.79)
// Serrure de cuivre vivante : socle et patins sombres, bloc et plaque de cuivre à trou de serrure luisant (cœur blanc froid
// et tige vert-de-gris), couronne à trois boulons, deux pênes latéraux à pointes luisantes, colonnes avant, fente basse.
// Exporté à part : le gardien LE PÊNE a son propre modèle voxel, pool peneVis.
export const PENE_BOSS: Vox[] = (() => {
  const dk = 0x1c1c18;
  const steel = 0x6a6660;
  const copper = 0x9a5a2c;
  const copperHi = 0xe0924a;
  const trim = 0xffc070;
  const patina = 0x4affd0;
  const glow = 0xd8fff4;
  const eye = 0xf4fffc;
  return [
    b(0, 0.14, 0, 1.5, 0.28, 1.24, dk),
    b(-0.56, 0.4, 0.18, 0.34, 0.32, 0.9, steel),
    b(0.56, 0.4, 0.18, 0.34, 0.32, 0.9, steel),
    b(0, 0.62, 0, 1.0, 0.62, 0.86, copper),
    b(0, 0.96, 0.04, 0.8, 0.24, 0.72, copperHi),
    b(0, 1.34, 0.04, 0.66, 0.56, 0.6, copper),
    b(0, 1.4, 0.34, 0.42, 0.42, 0.08, dk),
    b(0, 1.48, 0.38, 0.2, 0.2, 0.06, eye, true),
    b(0, 1.26, 0.38, 0.1, 0.2, 0.06, patina, true),
    b(0, 1.84, 0.04, 0.72, 0.3, 0.64, copperHi),
    b(-0.26, 2.04, 0.04, 0.18, 0.24, 0.18, steel),
    b(0, 2.1, 0.04, 0.2, 0.3, 0.2, trim),
    b(0.26, 2.04, 0.04, 0.18, 0.24, 0.18, steel),
    b(-0.82, 1.22, 0.1, 0.42, 0.26, 0.34, copper),
    b(0.82, 1.22, 0.1, 0.42, 0.26, 0.34, copper),
    b(-1.08, 1.22, 0.1, 0.22, 0.16, 0.24, trim),
    b(1.08, 1.22, 0.1, 0.22, 0.16, 0.24, trim),
    b(-1.22, 1.22, 0.1, 0.1, 0.1, 0.16, patina, true),
    b(1.22, 1.22, 0.1, 0.1, 0.1, 0.16, patina, true),
    b(-0.58, 0.74, 0.36, 0.16, 0.5, 0.16, steel),
    b(0.58, 0.74, 0.36, 0.16, 0.5, 0.16, steel),
    b(0, 0.62, 0.46, 0.5, 0.14, 0.1, patina, true),
    b(0, 1.6, -0.3, 0.44, 0.3, 0.2, steel),
    b(0, 0.98, -0.44, 0.6, 0.4, 0.12, copperHi),
    b(-0.34, 0.22, 0.46, 0.6, 0.1, 0.12, trim),
    b(0.34, 0.22, 0.46, 0.6, 0.1, 0.12, trim),
    b(0, 1.34, 0.36, 0.3, 0.08, 0.04, glow, true),
  ];
})();


// --------------------------------------------------------------- LE FILET (v1.80)
// Tisseur de toile indigo : socle et pattes sombres, ventre et buste indigo, tête à masque clair et deux yeux blancs,
// deux bras portant un cadre de toile à quatre montants luisants, échevaux croisés devant et capteur dorsal lumineux.
const FILET: Vox[] = (() => {
  const dk = 0x1e1840;
  const mid = 0x4a3aa0;
  const hi = 0x8a7aff;
  const glow = 0xc8b8ff;
  const glowHi = 0xf0e8ff;
  return [
    b(0, 0.12, 0, 0.86, 0.24, 0.8, dk),
    b(-0.3, 0.13, 0.22, 0.24, 0.14, 0.34, dk),
    b(0.3, 0.13, 0.22, 0.24, 0.14, 0.34, dk),
    b(0, 0.42, -0.04, 0.64, 0.38, 0.58, mid),
    b(0, 0.72, 0.02, 0.56, 0.28, 0.5, hi),
    b(0, 1.0, 0.04, 0.48, 0.3, 0.44, mid),
    b(0, 1.34, 0.08, 0.58, 0.4, 0.52, hi),
    b(0, 1.32, 0.34, 0.4, 0.2, 0.08, dk),
    b(-0.14, 1.44, 0.38, 0.1, 0.09, 0.06, glowHi, true),
    b(0.14, 1.44, 0.38, 0.1, 0.09, 0.06, glowHi, true),
    b(0, 1.58, 0.06, 0.3, 0.16, 0.34, mid),
    b(0, 1.68, 0.1, 0.16, 0.12, 0.18, glow, true),
    b(-0.46, 0.98, 0.16, 0.26, 0.34, 0.32, mid),
    b(0.46, 0.98, 0.16, 0.26, 0.34, 0.32, mid),
    b(-0.56, 0.78, 0.42, 0.16, 0.16, 0.36, hi),
    b(0.56, 0.78, 0.42, 0.16, 0.16, 0.36, hi),
    b(-0.56, 1.22, 0.62, 0.1, 0.62, 0.1, dk),
    b(0.56, 1.22, 0.62, 0.1, 0.62, 0.1, dk),
    b(-0.56, 1.52, 0.62, 0.12, 0.1, 0.12, glow, true),
    b(0.56, 1.52, 0.62, 0.12, 0.1, 0.12, glow, true),
    b(0, 0.94, 0.62, 0.06, 1.0, 0.06, glow, true),
    b(-0.26, 1.06, 0.64, 0.04, 0.82, 0.04, glow, true),
    b(0.26, 1.06, 0.64, 0.04, 0.82, 0.04, glow, true),
    b(0, 1.3, 0.66, 0.96, 0.05, 0.05, hi, true),
    b(0, 0.8, 0.66, 0.96, 0.05, 0.05, hi, true),
    b(0, 1.5, -0.28, 0.34, 0.34, 0.24, mid),
    b(0, 1.76, -0.3, 0.18, 0.2, 0.16, glow, true),
    b(0, 0.62, -0.34, 0.4, 0.3, 0.16, dk),
  ];
})();

// --------------------------------------------------------------- LE VAN (v1.80)
// Vanneur fuchsia : socle et pieds de fer sombre, tambour et caisse fuchsia, grille d'aérations luisantes devant,
// tête à deux yeux clairs, deux bras à pales, grand éventail dorsal à cinq rayons et moyeu de lumière.
const VAN: Vox[] = (() => {
  const dk = 0x2a1028;
  const crust = 0x6a1a56;
  const mid = 0xb02a8a;
  const hi = 0xff6ad8;
  const glow = 0xff9ae8;
  const glowHi = 0xffd8f4;
  return [
    b(0, 0.12, 0, 0.94, 0.24, 0.9, dk),
    b(-0.34, 0.14, 0.22, 0.26, 0.16, 0.38, crust),
    b(0.34, 0.14, 0.22, 0.26, 0.16, 0.38, crust),
    b(0, 0.46, -0.02, 0.76, 0.44, 0.68, crust),
    b(0, 0.52, 0.3, 0.56, 0.26, 0.12, mid),
    b(-0.2, 0.52, 0.38, 0.1, 0.16, 0.05, glow, true),
    b(0, 0.52, 0.38, 0.1, 0.16, 0.05, glow, true),
    b(0.2, 0.52, 0.38, 0.1, 0.16, 0.05, glow, true),
    b(0, 0.9, 0.02, 0.66, 0.4, 0.58, mid),
    b(0, 1.24, 0.04, 0.58, 0.34, 0.5, hi),
    b(0, 1.24, 0.3, 0.34, 0.18, 0.08, glow, true),
    b(0, 1.52, 0.1, 0.46, 0.28, 0.42, crust),
    b(-0.13, 1.56, 0.32, 0.11, 0.09, 0.06, glowHi, true),
    b(0.13, 1.56, 0.32, 0.11, 0.09, 0.06, glowHi, true),
    b(0, 1.74, 0.1, 0.24, 0.18, 0.24, mid),
    b(0, 1.86, 0.12, 0.14, 0.12, 0.14, glowHi, true),
    b(-0.46, 1.0, 0.16, 0.26, 0.36, 0.34, mid),
    b(0.46, 1.0, 0.16, 0.26, 0.36, 0.34, mid),
    b(-0.52, 0.82, 0.42, 0.18, 0.22, 0.36, hi),
    b(0.52, 0.82, 0.42, 0.18, 0.22, 0.36, hi),
    b(-0.52, 0.76, 0.62, 0.14, 0.14, 0.12, glow, true),
    b(0.52, 0.76, 0.62, 0.14, 0.14, 0.12, glow, true),
    b(0, 1.12, -0.36, 0.5, 0.5, 0.22, crust),
    b(0, 1.12, -0.48, 0.3, 0.3, 0.1, mid),
    b(0, 1.12, -0.54, 0.16, 0.16, 0.1, glow, true),
    b(0, 1.12, -0.6, 0.08, 0.08, 0.06, glowHi, true),
    b(0, 1.6, -0.36, 0.1, 0.5, 0.1, hi),
    b(0, 0.64, -0.36, 0.1, 0.5, 0.1, hi),
    b(-0.36, 1.12, -0.36, 0.5, 0.1, 0.1, hi),
    b(0.36, 1.12, -0.36, 0.5, 0.1, 0.1, hi),
    b(0, 0.76, -0.34, 0.42, 0.18, 0.12, dk),
  ];
})();

// --------------------------------------------------------------- LA SÈVE (v1.81)
// Plante-bourgeon verdeoyante : socle et pieds de mousse sombre, bulbe ventru à sève luisante, buste et tête claire,
// deux yeux jaune-vert, deux bras-feuilles à bourgeons luisants, épaules en feuilles, tige dorsale et cœur de sève au dos.
const SEVE: Vox[] = (() => {
  const dk = 0x1c3a14;
  const leaf = 0x3a8a2c;
  const mid = 0x4ac83a;
  const hi = 0x8af05a;
  const glow = 0xb8ff6a;
  const glowHi = 0xe8ffc0;
  return [
    b(0, 0.12, 0, 0.94, 0.24, 0.9, dk),
    b(-0.34, 0.14, 0.2, 0.26, 0.16, 0.34, leaf),
    b(0.34, 0.14, 0.2, 0.26, 0.16, 0.34, leaf),
    b(0, 0.42, 0, 0.72, 0.4, 0.64, leaf),
    b(0, 0.48, 0.22, 0.42, 0.2, 0.18, hi, true),
    b(0, 0.86, 0.02, 0.6, 0.4, 0.56, mid),
    b(0, 0.92, 0.26, 0.38, 0.22, 0.1, glow, true),
    b(0, 1.24, 0.04, 0.52, 0.36, 0.48, hi),
    b(0, 1.26, 0.28, 0.3, 0.16, 0.08, glowHi, true),
    b(0, 1.5, 0.12, 0.42, 0.26, 0.4, mid),
    b(-0.12, 1.52, 0.32, 0.1, 0.08, 0.06, glowHi, true),
    b(0.12, 1.52, 0.32, 0.1, 0.08, 0.06, glowHi, true),
    b(-0.44, 1.0, 0.14, 0.24, 0.36, 0.32, leaf),
    b(0.44, 1.0, 0.14, 0.24, 0.36, 0.32, leaf),
    b(-0.5, 0.82, 0.38, 0.2, 0.2, 0.32, mid),
    b(0.5, 0.82, 0.38, 0.2, 0.2, 0.32, mid),
    b(-0.46, 0.76, 0.56, 0.12, 0.12, 0.12, glow, true),
    b(0.46, 0.76, 0.56, 0.12, 0.12, 0.12, glow, true),
    b(0, 1.64, 0.1, 0.2, 0.24, 0.2, mid),
    b(0, 1.82, 0.12, 0.34, 0.2, 0.3, hi),
    b(0, 1.98, 0.14, 0.18, 0.16, 0.18, glow, true),
    b(-0.24, 1.84, 0.1, 0.16, 0.12, 0.18, leaf),
    b(0.24, 1.84, 0.1, 0.16, 0.12, 0.18, leaf),
    b(-0.36, 1.2, -0.1, 0.12, 0.5, 0.3, leaf),
    b(0.36, 1.2, -0.1, 0.12, 0.5, 0.3, leaf),
    b(0, 0.72, -0.34, 0.4, 0.34, 0.18, leaf),
    b(0, 1.14, -0.42, 0.3, 0.3, 0.12, glow, true),
    b(0, 1.16, -0.46, 0.14, 0.14, 0.08, glowHi, true),
  ];
})();

// --------------------------------------------------------------- L'ÉTOUPE (v1.81)
// Étoupe lilas aux bras croisés sur un tampon : socle et bottes sombres, jupe de toile, ventre clair, tête ronde à deux
// yeux blancs, bouchon de liège lilas tenu devant la bouche, deux bras en tenaille, houpette et filament au dos.
const ETOUPE: Vox[] = (() => {
  const dk = 0x2a2036;
  const cloth = 0x5a4a78;
  const mid = 0x9a80c0;
  const hi = 0xd0b4f0;
  const glow = 0xe8d4ff;
  const glowHi = 0xfaf2ff;
  return [
    b(0, 0.12, 0, 0.92, 0.24, 0.88, dk),
    b(-0.32, 0.14, 0.22, 0.26, 0.16, 0.36, cloth),
    b(0.32, 0.14, 0.22, 0.26, 0.16, 0.36, dk),
    b(0, 0.44, 0, 0.74, 0.42, 0.66, cloth),
    b(0, 0.5, 0.24, 0.42, 0.22, 0.18, mid),
    b(0, 0.86, 0.02, 0.62, 0.4, 0.56, mid),
    b(0, 0.92, 0.26, 0.4, 0.22, 0.1, hi, true),
    b(0, 1.24, 0.04, 0.54, 0.36, 0.5, hi),
    b(0, 1.28, 0.3, 0.3, 0.16, 0.08, glow, true),
    b(0, 1.5, 0.12, 0.42, 0.26, 0.4, mid),
    b(-0.12, 1.52, 0.32, 0.1, 0.08, 0.06, glowHi, true),
    b(0.12, 1.52, 0.32, 0.1, 0.08, 0.06, glowHi, true),
    b(-0.46, 1.02, 0.16, 0.24, 0.36, 0.32, cloth),
    b(0.46, 1.02, 0.16, 0.24, 0.36, 0.32, cloth),
    b(-0.44, 0.84, 0.42, 0.2, 0.2, 0.36, mid),
    b(0.44, 0.84, 0.42, 0.2, 0.2, 0.36, mid),
    b(-0.3, 0.84, 0.62, 0.14, 0.14, 0.14, hi, true),
    b(0.3, 0.84, 0.62, 0.14, 0.14, 0.14, hi, true),
    b(0, 0.86, 0.62, 0.3, 0.3, 0.18, hi),
    b(0, 1.0, 0.7, 0.18, 0.18, 0.1, glow, true),
    b(0, 0.26, 0.5, 0.42, 0.14, 0.16, dk),
    b(0, 1.66, 0.04, 0.24, 0.2, 0.22, mid),
    b(0, 1.8, 0.04, 0.16, 0.14, 0.16, glow, true),
    b(0, 1.9, 0.02, 0.1, 0.14, 0.1, glowHi, true),
    b(-0.24, 1.34, -0.1, 0.12, 0.44, 0.3, cloth),
    b(0.24, 1.34, -0.1, 0.12, 0.44, 0.3, cloth),
    b(0, 0.74, -0.34, 0.4, 0.36, 0.18, cloth),
    b(0, 1.12, -0.42, 0.28, 0.28, 0.12, mid),
    b(0, 1.14, -0.46, 0.14, 0.14, 0.08, glow, true),
  ];
})();

// --------------------------------------------------------------- LE MASSICOT (gardien, v1.80)
// Massicot de fonte et de cuivre : socle et patins sombres, bâti de fonte à deux montants, table de coupe claire,
// grand couteau de cuivre à tranchant luisant, tête à œil unique braise, deux bras à lames courtes, fente et croix au sol.
// Exporté à part : le gardien LE MASSICOT a son propre modèle voxel, pool massicotVis.
export const MASSICOT_BOSS: Vox[] = (() => {
  const dk = 0x1a1614;
  const steel = 0x6a6660;
  const copper = 0x9a5a2c;
  const copperHi = 0xe0924a;
  const trim = 0xffc070;
  const ember = 0xff7a3c;
  const glow = 0xffe8c0;
  const eye = 0xfff8e8;
  return [
    b(0, 0.14, 0, 1.5, 0.28, 1.24, dk),
    b(-0.56, 0.4, 0.18, 0.34, 0.32, 0.9, steel),
    b(0.56, 0.4, 0.18, 0.34, 0.32, 0.9, steel),
    b(0, 0.62, 0, 1.05, 0.62, 0.9, steel),
    b(0, 0.96, 0.08, 0.96, 0.18, 0.76, copperHi),
    b(0, 0.96, 0.46, 0.7, 0.1, 0.08, glow, true),
    b(-0.52, 1.32, 0.06, 0.24, 0.96, 0.5, steel),
    b(0.52, 1.32, 0.06, 0.24, 0.96, 0.5, steel),
    b(0, 1.86, 0.06, 1.3, 0.24, 0.56, copper),
    b(0, 1.82, 0.36, 1.0, 0.14, 0.14, trim),
    b(-0.5, 1.84, 0.34, 0.16, 0.26, 0.12, copperHi),
    b(0.5, 1.84, 0.34, 0.16, 0.26, 0.12, copperHi),
    b(0, 1.4, 0.3, 0.62, 0.72, 0.16, copperHi),
    b(0, 1.22, 0.4, 0.5, 0.34, 0.1, glow, true),
    b(0, 1.06, 0.4, 0.36, 0.1, 0.08, eye, true),
    b(0, 2.12, 0.04, 0.56, 0.34, 0.52, copper),
    b(0, 2.26, 0.32, 0.34, 0.2, 0.08, dk),
    b(0, 2.28, 0.36, 0.16, 0.12, 0.06, eye, true),
    b(-0.24, 2.3, 0.02, 0.14, 0.2, 0.16, steel),
    b(0.24, 2.3, 0.02, 0.14, 0.2, 0.16, steel),
    b(0, 2.42, 0.04, 0.2, 0.16, 0.2, trim),
    b(-0.86, 1.36, 0.14, 0.4, 0.26, 0.34, copper),
    b(0.86, 1.36, 0.14, 0.4, 0.26, 0.34, copper),
    b(-1.12, 1.36, 0.14, 0.24, 0.16, 0.3, trim),
    b(1.12, 1.36, 0.14, 0.24, 0.16, 0.3, trim),
    b(-1.26, 1.36, 0.14, 0.1, 0.1, 0.2, ember, true),
    b(1.26, 1.36, 0.14, 0.1, 0.1, 0.2, ember, true),
    b(-0.36, 0.72, 0.46, 0.1, 0.44, 0.1, ember, true),
    b(0.36, 0.72, 0.46, 0.1, 0.44, 0.1, ember, true),
    b(0, 0.22, 0.46, 0.72, 0.1, 0.12, trim),
    b(0, 1.6, -0.32, 0.5, 0.3, 0.18, steel),
    b(0, 1.0, -0.46, 0.66, 0.42, 0.12, copperHi),
  ];
})();

// --------------------------------------------------------------- LE GOUFFRE (gardien, v1.81)
// Gouffre de pierre et de nuit : socle et patins sombres, fosse cerclée d'ardoise, mâchoire de pierre à dents claires,
// anneau bleu luisant autour de la fosse, deux yeux pâles sous la voûte, bras-rampes de pierre, cœur bleu au fond.
// Exporté à part : le gardien LE GOUFFRE a son propre modèle voxel, pool gouffreVis.
export const GOUFFRE_BOSS: Vox[] = (() => {
  const dk = 0x141020;
  const stone = 0x4a4660;
  const edge = 0x8a86b8;
  const blue = 0x6a9aff;
  const glow = 0xc8e0ff;
  const eye = 0xf0f8ff;
  return [
    b(0, 0.14, 0, 1.6, 0.28, 1.32, dk),
    b(-0.58, 0.4, 0.18, 0.36, 0.32, 0.94, stone),
    b(0.58, 0.4, 0.18, 0.36, 0.32, 0.94, stone),
    b(0, 0.56, 0, 1.2, 0.5, 1.04, stone),
    b(0, 0.82, 0, 0.86, 0.16, 0.74, dk),
    b(0, 0.84, 0, 0.66, 0.1, 0.56, blue, true),
    b(0, 0.86, 0, 0.34, 0.08, 0.3, glow, true),
    b(-0.62, 0.9, 0.3, 0.2, 0.68, 0.5, edge),
    b(0.62, 0.9, 0.3, 0.2, 0.68, 0.5, edge),
    b(0, 1.24, 0.24, 0.9, 0.18, 0.22, edge),
    b(-0.3, 1.12, 0.34, 0.12, 0.16, 0.1, glow, true),
    b(-0.1, 1.12, 0.34, 0.12, 0.16, 0.1, eye, true),
    b(0.1, 1.12, 0.34, 0.12, 0.16, 0.1, eye, true),
    b(0.3, 1.12, 0.34, 0.12, 0.16, 0.1, glow, true),
    b(0, 1.66, 0.04, 1.06, 0.26, 0.62, stone),
    b(0, 1.78, 0.28, 0.7, 0.14, 0.16, edge),
    b(0, 1.92, 0.04, 0.56, 0.3, 0.46, stone),
    b(0, 2.04, 0.26, 0.36, 0.2, 0.1, dk),
    b(-0.1, 2.06, 0.3, 0.08, 0.1, 0.06, eye, true),
    b(0.1, 2.06, 0.3, 0.08, 0.1, 0.06, eye, true),
    b(0, 1.5, 0.34, 0.5, 0.2, 0.1, blue, true),
    b(-0.86, 1.32, 0.14, 0.4, 0.26, 0.34, edge),
    b(0.86, 1.32, 0.14, 0.4, 0.26, 0.34, edge),
    b(-1.12, 1.32, 0.14, 0.24, 0.16, 0.3, stone),
    b(1.12, 1.32, 0.14, 0.24, 0.16, 0.3, stone),
    b(-1.28, 1.32, 0.14, 0.1, 0.1, 0.2, blue, true),
    b(1.28, 1.32, 0.14, 0.1, 0.1, 0.2, blue, true),
    b(-0.3, 0.7, 0.54, 0.08, 0.4, 0.1, blue, true),
    b(0.3, 0.7, 0.54, 0.08, 0.4, 0.1, blue, true),
    b(0, 0.2, 0.56, 0.8, 0.1, 0.12, glow, true),
    b(0, 1.5, -0.34, 0.5, 0.34, 0.2, stone),
    b(0, 0.9, -0.56, 0.7, 0.44, 0.12, edge),
  ];
})();

// --------------------------------------------------------------- LA SECOUSSE (v1.82)
// Cloche de terre battue et d'or : socle de pierre, tambour large cerclé d'or, fente lumineuse au ventre, marteau-
// pendule sur la tête, deux bras à masse, ondes dorées au dos et aux pieds.
const SECOUSSE: Vox[] = (() => {
  const dk = 0x3a2e16;
  const stone = 0x7a6a3a;
  const mid = 0xb89a46;
  const hi = 0xf0dc8a;
  const glow = 0xfff2b0;
  return [
    b(0, 0.12, 0, 0.96, 0.24, 0.92, dk),
    b(-0.34, 0.14, 0.22, 0.28, 0.16, 0.36, stone),
    b(0.34, 0.14, 0.22, 0.28, 0.16, 0.36, stone),
    b(0, 0.42, 0, 0.78, 0.36, 0.7, stone),
    b(0, 0.44, 0.26, 0.44, 0.2, 0.16, hi),
    b(0, 0.84, 0.02, 0.86, 0.44, 0.74, mid),
    b(0, 0.86, 0.3, 0.52, 0.22, 0.1, glow, true),
    b(0, 1.22, 0.04, 0.72, 0.34, 0.62, mid),
    b(0, 1.24, 0.28, 0.4, 0.14, 0.08, hi, true),
    b(-0.2, 1.46, 0.04, 0.2, 0.24, 0.24, stone),
    b(0.2, 1.46, 0.04, 0.2, 0.24, 0.24, stone),
    b(0, 1.62, 0.1, 0.64, 0.26, 0.5, hi),
    b(-0.14, 1.66, 0.34, 0.1, 0.08, 0.06, glow, true),
    b(0.14, 1.66, 0.34, 0.1, 0.08, 0.06, glow, true),
    b(0, 1.82, 0.1, 0.36, 0.18, 0.3, mid),
    b(0, 1.94, 0.12, 0.2, 0.16, 0.2, glow, true),
    b(-0.5, 1.06, 0.12, 0.22, 0.36, 0.3, stone),
    b(0.5, 1.06, 0.12, 0.22, 0.36, 0.3, stone),
    b(-0.56, 0.84, 0.36, 0.22, 0.2, 0.26, mid),
    b(0.56, 0.84, 0.36, 0.22, 0.2, 0.26, mid),
    b(-0.56, 0.7, 0.48, 0.14, 0.14, 0.14, hi, true),
    b(0.56, 0.7, 0.48, 0.14, 0.14, 0.14, hi, true),
    b(0, 0.7, -0.36, 0.5, 0.34, 0.16, stone),
    b(0, 1.06, -0.42, 0.36, 0.3, 0.12, mid),
    b(0, 1.08, -0.46, 0.18, 0.18, 0.08, glow, true),
  ];
})();

// --------------------------------------------------------------- LE MUET (v1.82)
// Garde-feu bleu glacier : bottes et socle sombres, longue robe de veille, large plaque de poitrine à trois barres
// lumineuses (le cadenas du tir), tête encapuchonnée à deux yeux pâles, mains pressées sur la bouche, ressort au dos.
const MUET: Vox[] = (() => {
  const dk = 0x1a303a;
  const cloth = 0x35586a;
  const mid = 0x5a94ac;
  const hi = 0x8ad0e0;
  const glow = 0xd8f4ff;
  return [
    b(0, 0.12, 0, 0.94, 0.24, 0.9, dk),
    b(-0.3, 0.14, 0.24, 0.26, 0.16, 0.38, cloth),
    b(0.3, 0.14, 0.24, 0.26, 0.16, 0.38, dk),
    b(0, 0.48, 0, 0.72, 0.46, 0.62, cloth),
    b(0, 0.9, 0.02, 0.8, 0.42, 0.6, mid),
    b(0, 0.92, 0.32, 0.46, 0.26, 0.08, hi),
    b(0, 0.98, 0.36, 0.36, 0.05, 0.05, glow, true),
    b(0, 0.88, 0.36, 0.36, 0.05, 0.05, glow, true),
    b(0, 0.78, 0.36, 0.36, 0.05, 0.05, glow, true),
    b(0, 1.28, 0.04, 0.66, 0.34, 0.5, hi),
    b(0, 1.32, 0.28, 0.4, 0.16, 0.08, mid),
    b(-0.12, 1.54, 0.3, 0.1, 0.08, 0.06, glow, true),
    b(0.12, 1.54, 0.3, 0.1, 0.08, 0.06, glow, true),
    b(0, 1.68, 0.06, 0.52, 0.28, 0.44, cloth),
    b(0, 1.86, 0.08, 0.42, 0.16, 0.38, hi),
    b(-0.44, 1.26, 0.14, 0.22, 0.34, 0.3, cloth),
    b(0.44, 1.26, 0.14, 0.22, 0.34, 0.3, cloth),
    b(-0.36, 1.42, 0.36, 0.22, 0.2, 0.34, mid),
    b(0.36, 1.42, 0.36, 0.22, 0.2, 0.34, mid),
    b(-0.16, 1.44, 0.56, 0.22, 0.22, 0.14, hi),
    b(0.16, 1.44, 0.56, 0.22, 0.22, 0.14, hi),
    b(0, 1.4, 0.64, 0.16, 0.14, 0.08, glow, true),
    b(0, 1.0, -0.36, 0.5, 0.44, 0.16, cloth),
    b(0, 1.24, -0.42, 0.32, 0.3, 0.12, mid),
    b(0, 1.26, -0.46, 0.16, 0.16, 0.08, glow, true),
  ];
})();

// --------------------------------------------------------------- LE BALANCIER (gardien, v1.82)
// Balance de cuivre et d'acier : socle de fonte, tour de cuivre, fléau horizontal à deux plateaux, balancier-pendule
// à disque d'or au centre, aiguille lumineuse, œil pâle sous le chapiteau.
// Exporté à part : le gardien LE BALANCIER a son propre modèle voxel, pool balancierVis.
export const BALANCIER_BOSS: Vox[] = (() => {
  const dk = 0x1a1612;
  const iron = 0x4a4038;
  const steel = 0x8a8078;
  const brass = 0xb06a2a;
  const gold = 0xffc05a;
  const glow = 0xffe6a8;
  const eye = 0xfff8e0;
  return [
    b(0, 0.14, 0, 1.7, 0.28, 1.4, dk),
    b(0, 0.46, 0, 1.2, 0.4, 1.0, iron),
    b(-0.5, 0.3, 0.24, 0.34, 0.28, 0.7, steel),
    b(0.5, 0.3, 0.24, 0.34, 0.28, 0.7, steel),
    b(0, 0.9, 0, 0.52, 0.52, 0.5, brass),
    b(0, 1.0, 0.26, 0.3, 0.2, 0.08, gold, true),
    b(0, 1.8, 0, 0.36, 1.4, 0.36, steel),
    b(-0.7, 2.46, 0, 1.76, 0.2, 0.26, brass),
    b(0.7, 2.46, 0, 1.76, 0.2, 0.26, brass),
    b(-1.5, 2.3, 0, 0.3, 0.3, 0.3, gold, true),
    b(1.5, 2.3, 0, 0.3, 0.3, 0.3, gold, true),
    b(-1.5, 1.66, 0, 0.86, 0.1, 0.86, brass),
    b(1.5, 1.66, 0, 0.86, 0.1, 0.86, brass),
    b(-1.5, 1.76, 0, 0.66, 0.06, 0.66, glow, true),
    b(1.5, 1.76, 0, 0.66, 0.06, 0.66, glow, true),
    b(-1.5, 2.1, 0, 0.08, 0.38, 0.08, steel),
    b(1.5, 2.1, 0, 0.08, 0.38, 0.08, steel),
    b(0, 2.86, 0.04, 0.6, 0.16, 0.5, iron),
    b(0, 2.64, 0, 0.34, 0.4, 0.34, brass),
    b(0, 2.2, 0.3, 0.8, 0.9, 0.14, dk),
    b(0, 2.2, 0.39, 0.66, 0.76, 0.06, gold, true),
    b(0, 2.2, 0.44, 0.34, 0.42, 0.06, glow, true),
    b(-0.16, 2.52, 0.1, 0.12, 0.16, 0.1, eye, true),
    b(0.16, 2.52, 0.1, 0.12, 0.16, 0.1, eye, true),
    b(0, 3.0, 0, 0.3, 0.18, 0.26, gold, true),
    b(0, 2.56, 0.5, 0.12, 0.86, 0.06, glow, true),
    b(-0.36, 1.46, 0.34, 0.16, 0.44, 0.2, gold),
    b(0.36, 1.46, 0.34, 0.16, 0.44, 0.2, gold),
  ];
})();

// --------------------------------------------------------------- LA LICE (v1.83)
// Palis d'arène vert lime : socle et pieds de fonte, jupe de pieux verticaux, tablier à losange de lice, heaume à
// créneaux et deux yeux pâles, deux bras à pieu ferré, trois fanions d'arène dans le dos.
const LICE: Vox[] = (() => {
  const dk = 0x28320e;
  const iron = 0x4a4a2c;
  const mid = 0x8fa632;
  const hi = 0xd8ff5a;
  const glow = 0xf4ffb8;
  return [
    b(0, 0.12, 0, 0.96, 0.24, 0.92, dk),
    b(-0.34, 0.14, 0.24, 0.26, 0.16, 0.38, iron),
    b(0.34, 0.14, 0.24, 0.26, 0.16, 0.38, iron),
    b(0, 0.4, 0, 0.82, 0.34, 0.72, iron),
    b(-0.3, 0.74, 0, 0.16, 0.5, 0.16, mid),
    b(-0.1, 0.74, 0, 0.16, 0.5, 0.16, mid),
    b(0.1, 0.74, 0, 0.16, 0.5, 0.16, mid),
    b(0.3, 0.74, 0, 0.16, 0.5, 0.16, mid),
    b(0, 0.86, 0.34, 0.74, 0.16, 0.1, iron),
    b(0, 1.12, 0.02, 0.8, 0.4, 0.66, mid),
    b(0, 1.14, 0.3, 0.5, 0.26, 0.1, hi),
    b(0, 1.16, 0.36, 0.24, 0.24, 0.06, dk),
    b(0, 1.16, 0.4, 0.12, 0.12, 0.05, glow, true),
    b(0, 1.42, 0.02, 0.7, 0.26, 0.56, hi),
    b(-0.2, 1.5, 0.3, 0.18, 0.2, 0.1, mid),
    b(0.2, 1.5, 0.3, 0.18, 0.2, 0.1, mid),
    b(0, 1.66, 0.04, 0.58, 0.3, 0.48, iron),
    b(-0.18, 1.8, 0.04, 0.14, 0.2, 0.14, mid),
    b(0, 1.82, 0.04, 0.14, 0.26, 0.14, hi),
    b(0.18, 1.8, 0.04, 0.14, 0.2, 0.14, mid),
    b(-0.12, 1.68, 0.28, 0.1, 0.08, 0.06, glow, true),
    b(0.12, 1.68, 0.28, 0.1, 0.08, 0.06, glow, true),
    b(-0.5, 1.2, 0.08, 0.24, 0.34, 0.3, mid),
    b(0.5, 1.2, 0.08, 0.24, 0.34, 0.3, mid),
    b(-0.56, 0.98, 0.34, 0.2, 0.2, 0.26, hi),
    b(0.56, 0.98, 0.34, 0.2, 0.2, 0.26, hi),
    b(-0.56, 0.98, 0.56, 0.12, 0.12, 0.24, iron),
    b(0.56, 0.98, 0.56, 0.12, 0.12, 0.24, iron),
    b(-0.56, 0.98, 0.72, 0.16, 0.16, 0.1, glow, true),
    b(0.56, 0.98, 0.72, 0.16, 0.16, 0.1, glow, true),
    b(-0.2, 1.42, -0.34, 0.12, 0.5, 0.1, mid),
    b(0.2, 1.42, -0.34, 0.12, 0.5, 0.1, mid),
    b(0, 1.16, -0.38, 0.3, 0.66, 0.12, hi),
    b(0, 1.46, -0.42, 0.14, 0.1, 0.05, glow, true),
    b(0, 0.92, -0.38, 0.14, 0.1, 0.05, glow, true),
  ];
})();

// --------------------------------------------------------------- LE BOULET (v1.83)
// Mortier de cuivre sur pattes : socle et roues de fonte, affût, gros tube de cuivre à bouche luisante braquée devant,
// pile de trois boulets dans le dos, bras à pince, tête casquée à deux yeux pâles au-dessus du tube.
const BOULET: Vox[] = (() => {
  const dk = 0x2c1c0e;
  const iron = 0x5a4a32;
  const mid = 0x9a6226;
  const hi = 0xe8963a;
  const glow = 0xffd98a;
  return [
    b(0, 0.12, 0, 0.94, 0.24, 0.9, dk),
    b(-0.38, 0.3, 0.14, 0.2, 0.5, 0.5, iron),
    b(0.38, 0.3, 0.14, 0.2, 0.5, 0.5, iron),
    b(-0.42, 0.3, -0.26, 0.24, 0.24, 0.24, iron),
    b(0.42, 0.3, -0.26, 0.24, 0.24, 0.24, iron),
    b(0, 0.5, 0, 0.84, 0.32, 0.76, iron),
    b(0, 0.86, 0.04, 0.8, 0.4, 0.82, mid),
    b(0, 0.9, 0.26, 0.56, 0.3, 0.36, hi),
    b(0, 0.86, 0.62, 0.42, 0.42, 0.3, mid),
    b(0, 0.86, 0.79, 0.32, 0.32, 0.06, dk),
    b(0, 0.86, 0.82, 0.18, 0.18, 0.04, glow, true),
    b(0, 1.16, 0.02, 0.62, 0.28, 0.56, hi),
    b(0, 1.22, 0.24, 0.4, 0.14, 0.12, mid),
    b(-0.12, 1.24, 0.33, 0.1, 0.08, 0.06, glow, true),
    b(0.12, 1.24, 0.33, 0.1, 0.08, 0.06, glow, true),
    b(0, 1.42, 0.06, 0.5, 0.22, 0.44, iron),
    b(0, 1.56, 0.06, 0.22, 0.1, 0.2, hi),
    b(-0.46, 1.0, 0.04, 0.22, 0.3, 0.28, mid),
    b(0.46, 1.0, 0.04, 0.22, 0.3, 0.28, mid),
    b(-0.5, 0.86, 0.3, 0.2, 0.18, 0.26, hi),
    b(0.5, 0.86, 0.3, 0.2, 0.18, 0.26, hi),
    b(-0.5, 0.84, 0.48, 0.1, 0.1, 0.16, dk),
    b(0.5, 0.84, 0.48, 0.1, 0.1, 0.16, dk),
    b(-0.5, 0.68, 0.48, 0.1, 0.1, 0.16, dk),
    b(0.5, 0.68, 0.48, 0.1, 0.1, 0.16, dk),
    b(-0.2, 0.62, -0.42, 0.28, 0.28, 0.28, iron),
    b(0.2, 0.62, -0.42, 0.28, 0.28, 0.28, iron),
    b(0, 0.86, -0.42, 0.28, 0.28, 0.28, mid),
    b(-0.2, 0.62, -0.5, 0.12, 0.12, 0.06, glow, true),
    b(0.2, 0.62, -0.5, 0.12, 0.12, 0.06, glow, true),
    b(0, 0.86, -0.58, 0.12, 0.12, 0.06, glow, true),
    b(-0.28, 0.86, 0.6, 0.1, 0.1, 0.3, iron),
    b(0.28, 0.86, 0.6, 0.1, 0.1, 0.3, iron),
  ];
})();

// --------------------------------------------------------------- LE MENEUR (v1.83)
// Porte-étendard bleu-roi : socle et bottes sombres, longue tunique à brandebourgs, épaulières à ailettes, bras levé à
// bâton lumineux, bras bas à cloche, hampe dorsale à fanion et trois ailettes d'aura, tête à chapeau à deux yeux pâles.
const MENEUR: Vox[] = (() => {
  const dk = 0x141c34;
  const cloth = 0x2a3a6a;
  const mid = 0x4462b4;
  const hi = 0x6a8aff;
  const glow = 0xcadcff;
  return [
    b(0, 0.12, 0, 0.9, 0.24, 0.86, dk),
    b(-0.28, 0.14, 0.24, 0.24, 0.16, 0.36, dk),
    b(0.28, 0.14, 0.24, 0.24, 0.16, 0.36, dk),
    b(0, 0.54, 0, 0.68, 0.62, 0.56, cloth),
    b(0, 0.54, 0.28, 0.3, 0.56, 0.08, mid),
    b(0, 0.72, 0.31, 0.34, 0.06, 0.05, hi),
    b(0, 0.56, 0.31, 0.34, 0.06, 0.05, hi),
    b(0, 0.4, 0.31, 0.34, 0.06, 0.05, hi),
    b(0, 1.06, 0.02, 0.76, 0.42, 0.58, mid),
    b(0, 1.1, 0.28, 0.44, 0.26, 0.1, hi),
    b(-0.46, 1.24, 0.02, 0.3, 0.2, 0.36, hi),
    b(0.46, 1.24, 0.02, 0.3, 0.2, 0.36, hi),
    b(-0.62, 1.24, 0.02, 0.1, 0.34, 0.28, cloth),
    b(0.62, 1.24, 0.02, 0.1, 0.34, 0.28, cloth),
    b(-0.46, 1.02, 0.16, 0.22, 0.4, 0.26, cloth),
    b(0.46, 1.02, 0.16, 0.22, 0.4, 0.26, cloth),
    b(-0.5, 1.36, 0.3, 0.18, 0.2, 0.22, mid),
    b(0.5, 1.36, 0.3, 0.18, 0.2, 0.22, mid),
    b(-0.5, 1.36, 0.48, 0.1, 0.1, 0.14, hi),
    b(0.5, 1.36, 0.48, 0.1, 0.1, 0.14, hi),
    b(-0.5, 1.62, 0.5, 0.08, 0.42, 0.08, hi),
    b(-0.5, 1.86, 0.5, 0.14, 0.12, 0.14, glow, true),
    b(0.5, 1.5, 0.44, 0.16, 0.2, 0.16, hi),
    b(0.5, 1.32, 0.44, 0.1, 0.16, 0.1, glow, true),
    b(0, 1.42, 0.04, 0.54, 0.3, 0.46, hi),
    b(0, 1.6, 0.04, 0.62, 0.14, 0.54, dk),
    b(0, 1.74, 0.04, 0.34, 0.16, 0.3, mid),
    b(-0.12, 1.5, 0.27, 0.1, 0.08, 0.06, glow, true),
    b(0.12, 1.5, 0.27, 0.1, 0.08, 0.06, glow, true),
    b(0, 1.32, -0.34, 0.12, 1.7, 0.12, cloth),
    b(0, 1.94, -0.44, 0.4, 0.3, 0.08, hi),
    b(0, 1.9, -0.47, 0.2, 0.16, 0.04, glow, true),
    b(0, 1.6, -0.44, 0.24, 0.24, 0.06, mid),
    b(-0.38, 1.02, -0.34, 0.2, 0.42, 0.08, mid),
    b(0.38, 1.02, -0.34, 0.2, 0.42, 0.08, mid),
    b(-0.38, 1.28, -0.38, 0.1, 0.1, 0.04, glow, true),
    b(0.38, 1.28, -0.38, 0.1, 0.1, 0.04, glow, true),
    b(0, 2.12, -0.02, 0.14, 0.14, 0.14, glow, true),
  ];
})();

// --------------------------------------------------------------- LE VANTAIL (gardien, v1.83)
// Porte de cuivre vivante : seuil et socle de fonte, deux grands battants de cuivre à rivets et liseré vert-de-gris sur les
// épaules (charnières, verrous et poignées d'anneau), colonne centrale à serrure lumineuse, heaume à deux yeux pâles,
// plaque de seuil au sol et deux linteaux à pointe. Exporté à part : pool vantailVis.
export const VANTAIL_BOSS: Vox[] = (() => {
  const dk = 0x1c1a14;
  const iron = 0x4a4438;
  const steel = 0x8a8274;
  const copper = 0xa8642c;
  const copperHi = 0xe89a4a;
  const patina = 0x4ac8a0;
  const glow = 0xffe6b8;
  const eye = 0xfff8e0;
  return [
    b(0, 0.14, 0, 1.8, 0.28, 1.5, dk),
    b(0, 0.44, 0, 1.3, 0.36, 1.05, iron),
    b(0, 0.24, 0.72, 2.3, 0.2, 0.26, steel),
    b(0, 0.26, 0.76, 1.5, 0.1, 0.12, patina, true),
    b(0, 0.86, 0, 0.86, 0.56, 0.82, copper),
    b(0, 0.9, 0.42, 0.54, 0.32, 0.1, copperHi),
    b(0, 0.9, 0.48, 0.2, 0.2, 0.06, dk),
    b(0, 0.88, 0.52, 0.1, 0.12, 0.04, glow, true),
    b(0, 1.5, 0, 0.7, 0.72, 0.66, copperHi),
    b(-0.2, 1.5, 0.34, 0.12, 0.56, 0.08, patina),
    b(0.2, 1.5, 0.34, 0.12, 0.56, 0.08, patina),
    b(0, 2.02, 0.02, 0.86, 0.34, 0.78, iron),
    b(0, 2.26, 0.04, 0.56, 0.3, 0.52, copper),
    b(-0.14, 2.28, 0.31, 0.1, 0.09, 0.06, eye, true),
    b(0.14, 2.28, 0.31, 0.1, 0.09, 0.06, eye, true),
    b(0, 2.48, 0.02, 0.72, 0.16, 0.6, copperHi),
    b(-0.26, 2.56, 0.02, 0.14, 0.14, 0.14, patina, true),
    b(0.26, 2.56, 0.02, 0.14, 0.14, 0.14, patina, true),
    b(0, 2.64, 0.02, 0.24, 0.16, 0.22, copper),
    b(0, 2.78, 0.02, 0.1, 0.12, 0.1, glow, true),
    b(-1.08, 1.42, 0.04, 0.78, 1.9, 0.3, copper),
    b(1.08, 1.42, 0.04, 0.78, 1.9, 0.3, copper),
    b(-1.08, 2.36, 0.04, 0.9, 0.18, 0.38, copperHi),
    b(1.08, 2.36, 0.04, 0.9, 0.18, 0.38, copperHi),
    b(-1.08, 0.52, 0.04, 0.9, 0.2, 0.38, iron),
    b(1.08, 0.52, 0.04, 0.9, 0.2, 0.38, iron),
    b(-1.08, 1.44, 0.22, 0.5, 0.9, 0.06, copperHi),
    b(1.08, 1.44, 0.22, 0.5, 0.9, 0.06, copperHi),
    b(-1.08, 1.44, 0.27, 0.24, 0.24, 0.05, patina, true),
    b(1.08, 1.44, 0.27, 0.24, 0.24, 0.05, patina, true),
    b(-0.78, 2.14, 0.24, 0.08, 0.6, 0.08, iron),
    b(0.78, 2.14, 0.24, 0.08, 0.6, 0.08, iron),
    b(-0.78, 0.72, 0.24, 0.08, 0.6, 0.08, iron),
    b(0.78, 0.72, 0.24, 0.08, 0.6, 0.08, iron),
    b(-1.4, 1.42, 0.04, 0.2, 0.34, 0.34, iron),
    b(1.4, 1.42, 0.04, 0.2, 0.34, 0.34, iron),
    b(-1.54, 1.42, 0.04, 0.14, 0.18, 0.18, glow, true),
    b(1.54, 1.42, 0.04, 0.14, 0.18, 0.18, glow, true),
    b(0, 2.42, -0.4, 0.94, 0.5, 0.14, dk),
    b(0, 2.42, -0.46, 0.5, 0.3, 0.06, copperHi),
    b(0, 1.24, -0.42, 0.42, 0.94, 0.14, dk),
    b(0, 1.24, -0.48, 0.12, 0.6, 0.05, patina, true),
    b(-0.18, 0.72, 0.5, 0.16, 0.16, 0.08, patina),
    b(0.18, 0.72, 0.5, 0.16, 0.16, 0.08, patina),
  ];
})();

// --------------------------------------------------------------- LE PLANTON (v1.84)
// Sentinelle de pierre vert d'eau : socle de fonte, jambières et tabard à liseré clair, hallebarde verticale à lame
// lumineuse dans la main droite, casque à crête et deux yeux pâles, cape courte dans le dos.
const PLANTON: Vox[] = (() => {
  const dk = 0x1c3832;
  const iron = 0x3e5a52;
  const mid = 0x5fa894;
  const hi = 0x8ce8d0;
  const glow = 0xd8fff2;
  return [
    b(0, 0.12, 0, 0.94, 0.24, 0.9, dk),
    b(-0.28, 0.14, 0.22, 0.26, 0.18, 0.38, iron),
    b(0.28, 0.14, 0.22, 0.26, 0.18, 0.38, iron),
    b(-0.2, 0.56, 0, 0.28, 0.62, 0.32, mid),
    b(0.2, 0.56, 0, 0.28, 0.62, 0.32, mid),
    b(0, 0.62, 0.06, 0.56, 0.58, 0.44, iron),
    b(0, 0.56, 0.3, 0.3, 0.44, 0.08, hi),
    b(0, 0.84, 0.31, 0.32, 0.06, 0.05, glow, true),
    b(0, 1.12, 0.02, 0.78, 0.42, 0.56, mid),
    b(0, 1.14, 0.3, 0.46, 0.28, 0.1, hi),
    b(-0.48, 1.2, 0.02, 0.26, 0.2, 0.34, hi),
    b(0.48, 1.2, 0.02, 0.26, 0.2, 0.34, hi),
    b(-0.48, 0.96, 0.14, 0.22, 0.36, 0.26, iron),
    b(0.48, 0.96, 0.14, 0.22, 0.36, 0.26, iron),
    b(0.5, 1.0, 0.34, 0.14, 0.18, 0.16, mid),
    b(-0.5, 1.0, 0.34, 0.14, 0.18, 0.16, mid),
    b(0.5, 1.0, 0.48, 0.08, 2.3, 0.08, iron),
    b(0.5, 2.18, 0.48, 0.2, 0.3, 0.1, hi),
    b(0.5, 2.24, 0.54, 0.1, 0.14, 0.05, glow, true),
    b(-0.5, 1.0, 0.44, 0.1, 0.34, 0.1, mid),
    b(0, 1.46, 0.02, 0.54, 0.3, 0.46, hi),
    b(0, 1.62, 0.02, 0.34, 0.14, 0.3, dk),
    b(0, 1.78, 0.02, 0.14, 0.26, 0.26, mid),
    b(0, 1.84, 0.02, 0.08, 0.2, 0.12, glow, true),
    b(-0.12, 1.48, 0.26, 0.1, 0.08, 0.06, glow, true),
    b(0.12, 1.48, 0.26, 0.1, 0.08, 0.06, glow, true),
    b(0, 1.14, -0.34, 0.64, 0.9, 0.1, dk),
    b(0, 1.36, -0.4, 0.4, 0.12, 0.06, hi),
    b(0, 0.8, -0.4, 0.3, 0.1, 0.05, glow, true),
  ];
})();

// --------------------------------------------------------------- LE CHAROGNARD (v1.84)
// Charognard rouge braise : socle et serres sombres, dos voûté à plume, lanterne de braise au poing, bec crochu et deux
// yeux pâles, cape en lambeaux et deux fanons rouges dans le dos.
const CHAROGNARD: Vox[] = (() => {
  const dk = 0x2c120e;
  const iron = 0x6a2e22;
  const mid = 0xb04a36;
  const hi = 0xff8a6a;
  const glow = 0xffd8a8;
  return [
    b(0, 0.12, 0, 0.92, 0.24, 0.88, dk),
    b(-0.24, 0.16, 0.26, 0.2, 0.2, 0.36, iron),
    b(0.24, 0.16, 0.26, 0.2, 0.2, 0.36, iron),
    b(-0.24, 0.14, 0.5, 0.16, 0.1, 0.14, hi),
    b(0.24, 0.14, 0.5, 0.16, 0.1, 0.14, hi),
    b(0, 0.62, 0.02, 0.62, 0.66, 0.52, mid),
    b(0, 0.94, 0.06, 0.72, 0.34, 0.64, iron),
    b(0, 1.12, -0.06, 0.66, 0.28, 0.56, mid),
    b(-0.26, 0.72, 0.28, 0.14, 0.44, 0.08, hi),
    b(0.26, 0.72, 0.28, 0.14, 0.44, 0.08, hi),
    b(-0.46, 0.94, 0.14, 0.22, 0.3, 0.28, hi),
    b(0.46, 0.94, 0.14, 0.22, 0.3, 0.28, hi),
    b(-0.46, 0.8, 0.4, 0.18, 0.18, 0.2, mid),
    b(0.46, 0.8, 0.4, 0.18, 0.18, 0.2, mid),
    b(0.46, 1.0, 0.52, 0.18, 0.22, 0.18, iron),
    b(0.46, 1.02, 0.64, 0.12, 0.16, 0.06, glow, true),
    b(-0.46, 0.72, 0.52, 0.12, 0.1, 0.16, dk),
    b(-0.46, 0.54, 0.52, 0.12, 0.1, 0.16, dk),
    b(0, 1.38, 0.1, 0.5, 0.3, 0.46, hi),
    b(0, 1.34, 0.38, 0.24, 0.16, 0.22, mid),
    b(0, 1.28, 0.54, 0.14, 0.1, 0.2, iron),
    b(0, 1.24, 0.66, 0.1, 0.08, 0.12, glow, true),
    b(-0.14, 1.44, 0.34, 0.1, 0.08, 0.06, glow, true),
    b(0.14, 1.44, 0.34, 0.1, 0.08, 0.06, glow, true),
    b(0, 1.56, 0.02, 0.3, 0.12, 0.26, iron),
    b(0, 1.06, -0.4, 0.62, 0.8, 0.1, dk),
    b(-0.2, 0.72, -0.46, 0.16, 0.5, 0.06, hi),
    b(0.2, 0.72, -0.46, 0.16, 0.5, 0.06, hi),
    b(0, 0.96, -0.5, 0.16, 0.16, 0.05, glow, true),
  ];
})();

// --------------------------------------------------------------- LA FEINTE (v1.84)
// Bouffon violet à deux masques : socle et grelots sombres, tunique à deux pans (violet et or pâle), masque clair à
// deux yeux pâles, second masque en arrière-plan, bras levé à dague et grelots lumineux aux poignets.
const FEINTE: Vox[] = (() => {
  const dk = 0x2a1a3e;
  const cloth = 0x4a2e72;
  const mid = 0x7a4ab8;
  const hi = 0xd07aff;
  const pale = 0xf0d8a8;
  const glow = 0xf8e8ff;
  return [
    b(0, 0.12, 0, 0.9, 0.24, 0.86, dk),
    b(-0.3, 0.14, 0.26, 0.22, 0.18, 0.36, dk),
    b(0.3, 0.14, 0.26, 0.22, 0.18, 0.36, dk),
    b(0, 0.6, 0, 0.66, 0.7, 0.52, cloth),
    b(-0.2, 0.48, 0.28, 0.28, 0.72, 0.08, mid),
    b(0.2, 0.48, 0.28, 0.28, 0.72, 0.08, pale),
    b(-0.2, 0.66, 0.31, 0.16, 0.1, 0.05, glow, true),
    b(0.2, 0.3, 0.31, 0.16, 0.1, 0.05, glow, true),
    b(0, 1.1, 0.02, 0.74, 0.4, 0.56, mid),
    b(0, 1.14, 0.28, 0.44, 0.26, 0.1, hi),
    b(-0.46, 1.26, 0.02, 0.28, 0.22, 0.36, hi),
    b(0.46, 1.26, 0.02, 0.28, 0.22, 0.36, hi),
    b(-0.58, 1.08, 0.04, 0.24, 0.34, 0.26, cloth),
    b(0.58, 1.08, 0.04, 0.24, 0.34, 0.26, cloth),
    b(-0.58, 0.9, 0.3, 0.18, 0.16, 0.2, mid),
    b(-0.58, 0.72, 0.3, 0.14, 0.14, 0.14, glow, true),
    b(0.58, 1.42, 0.3, 0.18, 0.2, 0.2, mid),
    b(0.58, 1.62, 0.42, 0.1, 0.44, 0.1, pale),
    b(0.58, 1.86, 0.46, 0.08, 0.14, 0.06, glow, true),
    b(0, 1.5, 0.04, 0.52, 0.32, 0.46, pale),
    b(-0.14, 1.52, 0.29, 0.1, 0.08, 0.06, glow, true),
    b(0.14, 1.52, 0.29, 0.1, 0.08, 0.06, glow, true),
    b(0, 1.46, 0.3, 0.12, 0.1, 0.06, dk),
    b(-0.26, 1.74, 0.04, 0.2, 0.16, 0.2, hi),
    b(0.26, 1.74, 0.04, 0.2, 0.16, 0.2, mid),
    b(0, 1.9, 0.04, 0.2, 0.16, 0.2, hi),
    b(0, 1.98, 0.04, 0.1, 0.1, 0.1, glow, true),
    b(0, 1.5, -0.34, 0.44, 0.36, 0.1, mid),
    b(-0.12, 1.52, -0.4, 0.08, 0.08, 0.05, glow, true),
    b(0.12, 1.52, -0.4, 0.08, 0.08, 0.05, glow, true),
    b(0, 1.14, -0.34, 0.5, 0.42, 0.08, hi),
  ];
})();

// --------------------------------------------------------------- LA RANCUNE (v1.85)
// Duelliste rose blessée : socle et bottes sombres, tunique fendue à pans roses, écharpe claire, bicorne à plumet, longue
// rapière tenue pointe au sol dans la main droite, deux yeux pâles et une balafre lumineuse en travers du torse.
const RANCUNE: Vox[] = (() => {
  const dk = 0x3a1424;
  const cloth = 0x7a2444;
  const mid = 0xc8386a;
  const hi = 0xff4a7a;
  const pale = 0xffc8d8;
  const glow = 0xffe0ea;
  return [
    b(0, 0.1, 0, 0.86, 0.2, 0.8, dk),
    b(-0.2, 0.36, 0.02, 0.24, 0.42, 0.28, dk),
    b(0.2, 0.36, 0.02, 0.24, 0.42, 0.28, dk),
    b(-0.22, 0.12, 0.26, 0.22, 0.14, 0.34, cloth),
    b(0.22, 0.12, 0.26, 0.22, 0.14, 0.34, cloth),
    b(0, 0.72, 0.02, 0.6, 0.34, 0.44, cloth),
    b(-0.18, 0.5, 0.24, 0.24, 0.62, 0.08, mid),
    b(0.18, 0.5, 0.24, 0.24, 0.62, 0.08, mid),
    b(-0.18, 0.78, 0.27, 0.14, 0.08, 0.05, glow, true),
    b(0.18, 0.22, 0.27, 0.14, 0.08, 0.05, glow, true),
    b(0, 1.04, 0.02, 0.7, 0.42, 0.5, mid),
    b(0, 1.06, 0.25, 0.4, 0.24, 0.1, hi),
    b(0, 0.92, 0.3, 0.46, 0.06, 0.04, glow, true),
    b(-0.44, 1.16, 0.02, 0.26, 0.22, 0.34, hi),
    b(0.44, 1.16, 0.02, 0.26, 0.22, 0.34, hi),
    b(-0.46, 0.96, 0.16, 0.22, 0.36, 0.24, cloth),
    b(0.46, 0.96, 0.2, 0.22, 0.36, 0.24, cloth),
    b(-0.46, 0.78, 0.3, 0.16, 0.14, 0.16, dk),
    b(0.46, 0.78, 0.34, 0.16, 0.16, 0.18, mid),
    b(0.46, 0.9, 0.46, 0.08, 1.5, 0.08, pale),
    b(0.46, 1.68, 0.46, 0.16, 0.22, 0.18, hi),
    b(0.46, 1.72, 0.5, 0.06, 0.12, 0.05, glow, true),
    b(0, 1.34, 0.04, 0.36, 0.22, 0.32, pale),
    b(0, 1.52, 0.02, 0.48, 0.18, 0.46, hi),
    b(-0.28, 1.6, 0.02, 0.14, 0.26, 0.36, mid),
    b(0.28, 1.6, 0.02, 0.14, 0.26, 0.36, mid),
    b(0, 1.74, 0.02, 0.2, 0.34, 0.2, cloth),
    b(0.06, 1.9, 0.02, 0.1, 0.3, 0.16, hi),
    b(-0.12, 1.4, 0.22, 0.09, 0.07, 0.06, glow, true),
    b(0.12, 1.4, 0.22, 0.09, 0.07, 0.06, glow, true),
    b(0, 1.12, -0.32, 0.56, 0.72, 0.1, dk),
    b(0, 1.3, -0.38, 0.34, 0.1, 0.06, hi),
    b(0, 0.82, -0.38, 0.24, 0.08, 0.05, glow, true),
  ];
})();

// --------------------------------------------------------------- LA DÎME (v1.85)
// Collecteur or pâle : socle et jambières sombres, longue robe à tablier d'or, bourse et plateau de pièces lumineuses,
// haut col à deux pointes, visage masqué et deux yeux pâles, balance brisée dans le dos.
const DIME: Vox[] = (() => {
  const dk = 0x3a3014;
  const cloth = 0x7a6424;
  const mid = 0xc8a43a;
  const hi = 0xffe066;
  const pale = 0xfff0b8;
  const glow = 0xfffbe0;
  return [
    b(0, 0.1, 0, 0.9, 0.2, 0.84, dk),
    b(-0.18, 0.42, 0.02, 0.28, 0.5, 0.34, cloth),
    b(0.18, 0.42, 0.02, 0.28, 0.5, 0.34, cloth),
    b(0, 0.62, 0.02, 0.62, 0.66, 0.46, mid),
    b(0, 0.5, 0.26, 0.3, 0.7, 0.08, pale),
    b(0, 0.82, 0.3, 0.16, 0.1, 0.05, glow, true),
    b(0, 0.44, 0.3, 0.2, 0.08, 0.05, hi),
    b(0, 0.28, 0.31, 0.1, 0.1, 0.05, glow, true),
    b(-0.42, 1.02, 0.02, 0.24, 0.24, 0.34, hi),
    b(0.42, 1.02, 0.02, 0.24, 0.24, 0.34, hi),
    b(-0.48, 0.82, 0.16, 0.22, 0.36, 0.24, cloth),
    b(0.48, 0.78, 0.2, 0.22, 0.36, 0.24, cloth),
    b(-0.48, 0.62, 0.3, 0.2, 0.14, 0.2, mid),
    b(-0.48, 0.74, 0.3, 0.14, 0.08, 0.06, glow, true),
    b(0.48, 0.58, 0.34, 0.22, 0.2, 0.2, dk),
    b(0.48, 0.7, 0.34, 0.16, 0.08, 0.06, glow, true),
    b(0.48, 0.86, 0.44, 0.26, 0.08, 0.26, mid),
    b(0.48, 0.94, 0.44, 0.18, 0.1, 0.18, hi),
    b(0.48, 1.0, 0.44, 0.08, 0.06, 0.08, glow, true),
    b(0, 1.24, 0.04, 0.34, 0.34, 0.34, cloth),
    b(0, 1.46, 0.02, 0.42, 0.22, 0.42, hi),
    b(-0.22, 1.62, 0.0, 0.12, 0.3, 0.3, mid),
    b(0.22, 1.62, 0.0, 0.12, 0.3, 0.3, mid),
    b(-0.1, 1.38, 0.23, 0.09, 0.07, 0.06, glow, true),
    b(0.1, 1.38, 0.23, 0.09, 0.07, 0.06, glow, true),
    b(0, 1.08, -0.36, 0.12, 0.9, 0.1, mid),
    b(0, 1.52, -0.38, 0.76, 0.1, 0.08, hi),
    b(-0.38, 1.36, -0.4, 0.12, 0.3, 0.06, pale),
    b(0.38, 1.42, -0.4, 0.16, 0.24, 0.06, pale),
    b(-0.38, 1.2, -0.42, 0.24, 0.08, 0.05, glow, true),
  ];
})();

// --------------------------------------------------------------- LE CORTÈGE (v1.85)
// Porte-bannière cyan : socle et bottes sombres, longue tunique bleue à étole claire, grand mât sur l'épaule droite à
// fanion lumineux, deux acolytes en bas-relief sur les pans, charlatan à deux yeux pâles et deux rubans dans le dos.
const CORTEGE: Vox[] = (() => {
  const dk = 0x122a36;
  const cloth = 0x1e5a74;
  const mid = 0x3290b8;
  const hi = 0x5ac8ff;
  const pale = 0xd8f4ff;
  const glow = 0xe8fbff;
  return [
    b(0, 0.1, 0, 0.94, 0.2, 0.86, dk),
    b(-0.24, 0.38, 0.02, 0.26, 0.46, 0.3, cloth),
    b(0.24, 0.38, 0.02, 0.26, 0.46, 0.3, dk),
    b(-0.24, 0.12, 0.26, 0.24, 0.14, 0.34, dk),
    b(0.24, 0.12, 0.26, 0.24, 0.14, 0.34, cloth),
    b(0, 0.78, 0.02, 0.66, 0.5, 0.48, mid),
    b(0, 0.7, 0.27, 0.26, 0.64, 0.08, pale),
    b(0, 0.92, 0.31, 0.14, 0.08, 0.05, glow, true),
    b(-0.14, 0.5, 0.3, 0.16, 0.14, 0.06, hi),
    b(0.14, 0.5, 0.3, 0.16, 0.14, 0.06, hi),
    b(0, 1.12, 0.02, 0.72, 0.3, 0.52, hi),
    b(0, 1.14, 0.28, 0.42, 0.2, 0.1, mid),
    b(-0.48, 1.14, 0.02, 0.26, 0.24, 0.34, mid),
    b(0.48, 1.14, 0.02, 0.26, 0.24, 0.34, mid),
    b(-0.52, 0.92, 0.2, 0.22, 0.36, 0.24, cloth),
    b(0.52, 0.98, 0.2, 0.22, 0.36, 0.24, cloth),
    b(-0.52, 0.72, 0.34, 0.16, 0.14, 0.16, pale),
    b(0.52, 0.78, 0.34, 0.16, 0.14, 0.16, pale),
    b(0.52, 1.08, 0.36, 0.08, 2.2, 0.08, pale),
    b(0.52, 2.2, 0.56, 0.04, 0.44, 0.44, hi),
    b(0.52, 2.26, 0.6, 0.05, 0.2, 0.2, glow, true),
    b(0.52, 2.0, 0.56, 0.04, 0.1, 0.44, mid),
    b(0, 1.4, 0.04, 0.4, 0.26, 0.36, pale),
    b(0, 1.58, 0.02, 0.46, 0.16, 0.44, hi),
    b(0, 1.74, 0.02, 0.22, 0.2, 0.22, cloth),
    b(-0.11, 1.5, 0.24, 0.09, 0.08, 0.06, glow, true),
    b(0.11, 1.5, 0.24, 0.09, 0.08, 0.06, glow, true),
    b(0, 1.16, -0.34, 0.6, 0.84, 0.1, dk),
    b(-0.2, 0.8, -0.4, 0.14, 0.6, 0.06, hi),
    b(0.2, 0.8, -0.4, 0.14, 0.6, 0.06, hi),
    b(0, 1.1, -0.42, 0.18, 0.14, 0.05, glow, true),
  ];
})();

// --------------------------------------------------------------- LA POIGNE (v1.86)
// Boxeur rouge : socle et bottes sombres, torse large rouge à ceinture claire, deux gros poings lumineux projetés
// devant, casque à deux cornes, yeux pâles et éclat rouge sur l'épaule.
const POIGNE: Vox[] = (() => {
  const dk = 0x3a1212;
  const cloth = 0x7a1e1e;
  const mid = 0xc82a2a;
  const hi = 0xff2e2e;
  const pale = 0xffc8c0;
  const glow = 0xffe8e0;
  return [
    b(0, 0.1, 0, 0.92, 0.2, 0.84, dk),
    b(-0.22, 0.38, 0.02, 0.28, 0.46, 0.32, dk),
    b(0.22, 0.38, 0.02, 0.28, 0.46, 0.32, dk),
    b(-0.22, 0.12, 0.28, 0.24, 0.16, 0.36, cloth),
    b(0.22, 0.12, 0.28, 0.24, 0.16, 0.36, cloth),
    b(0, 0.78, 0.02, 0.78, 0.66, 0.5, mid),
    b(0, 0.5, 0.03, 0.7, 0.14, 0.54, pale),
    b(0, 1.0, 0.27, 0.5, 0.2, 0.08, hi),
    b(0, 0.84, 0.29, 0.14, 0.08, 0.05, glow, true),
    b(-0.56, 1.08, 0.02, 0.28, 0.26, 0.38, hi),
    b(0.56, 1.08, 0.02, 0.28, 0.26, 0.38, hi),
    b(-0.6, 0.9, 0.26, 0.26, 0.34, 0.5, cloth),
    b(0.6, 0.9, 0.26, 0.26, 0.34, 0.5, cloth),
    b(-0.6, 0.76, 0.56, 0.38, 0.4, 0.44, mid),
    b(0.6, 0.76, 0.56, 0.38, 0.4, 0.44, mid),
    b(-0.6, 0.94, 0.6, 0.24, 0.1, 0.1, glow, true),
    b(0.6, 0.94, 0.6, 0.24, 0.1, 0.1, glow, true),
    b(-0.6, 0.62, 0.62, 0.32, 0.08, 0.3, dk),
    b(0.6, 0.62, 0.62, 0.32, 0.08, 0.3, dk),
    b(0, 1.38, 0.02, 0.56, 0.44, 0.48, mid),
    b(-0.28, 1.62, 0.02, 0.16, 0.36, 0.2, hi),
    b(0.28, 1.62, 0.02, 0.16, 0.36, 0.2, hi),
    b(-0.3, 1.58, 0.2, 0.1, 0.12, 0.1, pale),
    b(0.3, 1.58, 0.2, 0.1, 0.12, 0.1, pale),
    b(0, 1.6, 0.04, 0.44, 0.14, 0.4, dk),
    b(-0.14, 1.38, 0.25, 0.1, 0.08, 0.06, glow, true),
    b(0.14, 1.38, 0.25, 0.1, 0.08, 0.06, glow, true),
    b(0, 1.06, -0.32, 0.6, 0.72, 0.1, dk),
    b(0, 1.26, -0.38, 0.4, 0.1, 0.06, hi),
    b(0, 0.86, -0.38, 0.24, 0.08, 0.05, glow, true),
  ];
})();

// --------------------------------------------------------------- LE PALET (v1.86)
// Lanceur vert : socle et bottes sombres, tunique verte à tablier clair, disque lumineux tenu haut dans la main droite,
// carquois de palets dans le dos, capuche à deux pointes, deux yeux pâles.
const PALET: Vox[] = (() => {
  const dk = 0x1c3a0c;
  const cloth = 0x3a7a18;
  const mid = 0x62c02c;
  const hi = 0x8aff3a;
  const pale = 0xd8ffc0;
  const glow = 0xeaffdc;
  return [
    b(0, 0.1, 0, 0.86, 0.2, 0.8, dk),
    b(-0.2, 0.4, 0.02, 0.26, 0.5, 0.3, cloth),
    b(0.2, 0.4, 0.02, 0.26, 0.5, 0.3, dk),
    b(-0.2, 0.12, 0.26, 0.22, 0.14, 0.34, dk),
    b(0.2, 0.12, 0.26, 0.22, 0.14, 0.34, cloth),
    b(0, 0.8, 0.02, 0.62, 0.5, 0.46, mid),
    b(0, 0.66, 0.25, 0.26, 0.62, 0.08, pale),
    b(0, 0.88, 0.29, 0.14, 0.08, 0.05, glow, true),
    b(0, 0.42, 0.29, 0.2, 0.08, 0.05, hi),
    b(-0.42, 1.08, 0.02, 0.26, 0.24, 0.34, hi),
    b(0.42, 1.08, 0.02, 0.26, 0.24, 0.34, hi),
    b(-0.48, 0.86, 0.18, 0.22, 0.38, 0.24, cloth),
    b(0.48, 1.0, 0.2, 0.22, 0.44, 0.24, cloth),
    b(-0.5, 0.62, 0.34, 0.2, 0.16, 0.2, pale),
    b(0.56, 1.46, 0.5, 0.5, 0.1, 0.5, hi),
    b(0.56, 1.46, 0.5, 0.26, 0.14, 0.26, glow, true),
    b(0.52, 1.24, 0.3, 0.14, 0.3, 0.14, mid),
    b(0, 1.32, 0.04, 0.36, 0.26, 0.34, pale),
    b(0, 1.52, 0.02, 0.44, 0.18, 0.42, hi),
    b(-0.2, 1.68, 0.0, 0.12, 0.26, 0.28, mid),
    b(0.2, 1.68, 0.0, 0.12, 0.26, 0.28, mid),
    b(-0.1, 1.36, 0.22, 0.09, 0.07, 0.06, glow, true),
    b(0.1, 1.36, 0.22, 0.09, 0.07, 0.06, glow, true),
    b(0, 1.08, -0.34, 0.5, 0.66, 0.12, dk),
    b(-0.14, 1.34, -0.4, 0.2, 0.12, 0.06, hi),
    b(0.14, 1.16, -0.4, 0.2, 0.12, 0.06, mid),
    b(0, 0.86, -0.4, 0.2, 0.08, 0.05, glow, true),
  ];
})();

// --------------------------------------------------------------- LA NOURRICE (v1.86)
// Infirmière rose pâle : socle et bottes sombres, longue robe rose à tablier clair, lanterne de soin lumineuse levée dans la
// main gauche, capeline à voile, deux yeux pâles, croix claire sur le dos.
const NOURRICE: Vox[] = (() => {
  const dk = 0x3a1c2c;
  const cloth = 0x8a4060;
  const mid = 0xc86890;
  const hi = 0xff8fd0;
  const pale = 0xffe0f0;
  const glow = 0xfff0f8;
  return [
    b(0, 0.1, 0, 0.9, 0.2, 0.84, dk),
    b(-0.18, 0.4, 0.02, 0.28, 0.46, 0.32, cloth),
    b(0.18, 0.4, 0.02, 0.28, 0.46, 0.32, dk),
    b(0, 0.68, 0.02, 0.66, 0.72, 0.48, mid),
    b(0, 0.56, 0.26, 0.34, 0.76, 0.08, pale),
    b(0, 0.84, 0.31, 0.2, 0.08, 0.05, hi),
    b(0, 0.46, 0.31, 0.08, 0.24, 0.05, hi),
    b(-0.44, 1.06, 0.02, 0.26, 0.24, 0.34, hi),
    b(0.44, 1.06, 0.02, 0.26, 0.24, 0.34, hi),
    b(-0.5, 0.86, 0.18, 0.22, 0.38, 0.24, cloth),
    b(0.5, 0.96, 0.2, 0.22, 0.4, 0.24, cloth),
    b(-0.52, 0.6, 0.32, 0.18, 0.16, 0.2, mid),
    b(-0.52, 0.78, 0.32, 0.16, 0.08, 0.06, glow, true),
    b(0.56, 1.34, 0.34, 0.3, 0.28, 0.3, pale),
    b(0.56, 1.36, 0.49, 0.18, 0.18, 0.06, glow, true),
    b(0.56, 1.52, 0.34, 0.22, 0.08, 0.22, hi),
    b(0, 1.32, 0.04, 0.38, 0.3, 0.36, pale),
    b(0, 1.56, 0.02, 0.52, 0.2, 0.46, hi),
    b(-0.26, 1.44, 0.16, 0.12, 0.44, 0.28, mid),
    b(0.26, 1.44, 0.16, 0.12, 0.44, 0.28, mid),
    b(-0.1, 1.38, 0.23, 0.09, 0.07, 0.06, glow, true),
    b(0.1, 1.38, 0.23, 0.09, 0.07, 0.06, glow, true),
    b(0, 1.06, -0.34, 0.6, 0.8, 0.1, dk),
    b(0, 1.26, -0.4, 0.14, 0.44, 0.06, glow, true),
    b(0, 1.26, -0.4, 0.36, 0.12, 0.06, glow, true),
  ];
})();

// --------------------------------------------------------------- LE FARAUD (v1.87)
// Paon doré : socle et bottes sombres, long manteau d'or à plastron clair, hautes épaulettes, poings lumineux levés, col
// montant, crête de plumes et éventail de plumes dans le dos.
const FARAUD: Vox[] = (() => {
  const dk = 0x3a2c0e;
  const cloth = 0x8a6a1a;
  const mid = 0xc89a2c;
  const hi = 0xffd23a;
  const pale = 0xfff0c0;
  const glow = 0xfff6d8;
  return [
    b(0, 0.1, 0, 0.9, 0.2, 0.84, dk),
    b(-0.22, 0.4, 0.02, 0.28, 0.5, 0.32, cloth),
    b(0.22, 0.4, 0.02, 0.28, 0.5, 0.32, dk),
    b(-0.22, 0.12, 0.28, 0.24, 0.16, 0.36, dk),
    b(0.22, 0.12, 0.28, 0.24, 0.16, 0.36, cloth),
    b(0, 0.86, 0.02, 0.72, 0.62, 0.48, mid),
    b(0, 0.62, 0.03, 0.68, 0.14, 0.52, pale),
    b(0, 1.04, 0.27, 0.46, 0.2, 0.08, hi),
    b(0, 0.9, 0.29, 0.14, 0.08, 0.05, glow, true),
    // Épaulettes hautes.
    b(-0.56, 1.24, 0.02, 0.34, 0.3, 0.42, hi),
    b(0.56, 1.24, 0.02, 0.34, 0.3, 0.42, hi),
    b(-0.62, 1.42, 0.02, 0.22, 0.14, 0.28, mid),
    b(0.62, 1.42, 0.02, 0.22, 0.14, 0.28, mid),
    // Bras et poings lumineux levés.
    b(-0.6, 1.0, 0.24, 0.24, 0.4, 0.26, cloth),
    b(0.6, 1.0, 0.24, 0.24, 0.4, 0.26, cloth),
    b(-0.6, 0.8, 0.44, 0.3, 0.3, 0.3, mid),
    b(0.6, 0.8, 0.44, 0.3, 0.3, 0.3, mid),
    b(-0.6, 0.86, 0.6, 0.2, 0.1, 0.08, glow, true),
    b(0.6, 0.86, 0.6, 0.2, 0.1, 0.08, glow, true),
    // Col montant, tête, crête de plumes, yeux.
    b(0, 1.4, 0.04, 0.5, 0.24, 0.44, hi),
    b(0, 1.66, 0.04, 0.4, 0.34, 0.38, pale),
    b(0, 1.9, 0.02, 0.34, 0.16, 0.34, hi),
    b(0, 2.04, 0.0, 0.14, 0.22, 0.3, mid),
    b(-0.18, 1.96, 0.06, 0.1, 0.18, 0.22, mid),
    b(0.18, 1.96, 0.06, 0.1, 0.18, 0.22, mid),
    b(-0.1, 1.66, 0.23, 0.09, 0.07, 0.06, glow, true),
    b(0.1, 1.66, 0.23, 0.09, 0.07, 0.06, glow, true),
    // Cape et éventail de plumes dans le dos.
    b(0, 0.96, -0.34, 0.66, 0.9, 0.1, dk),
    b(-0.34, 1.62, -0.4, 0.14, 0.7, 0.08, hi),
    b(0.34, 1.62, -0.4, 0.14, 0.7, 0.08, hi),
    b(0, 1.72, -0.42, 0.14, 0.86, 0.08, mid),
    b(0, 1.36, -0.42, 0.12, 0.44, 0.06, glow, true),
    b(0, 0.86, -0.4, 0.3, 0.08, 0.05, glow, true),
  ];
})();

// --------------------------------------------------------------- LA BIELLE (v1.87)
// Piston bleu acier : socle et bottes sombres, châssis à tablier clair, deux gros pistons tendus devant à tête lumineuse,
// tête à visière claire, bielle dorsale et volant.
const BIELLE: Vox[] = (() => {
  const dk = 0x14233a;
  const cloth = 0x25476c;
  const mid = 0x4a86c0;
  const hi = 0x6ab8ff;
  const pale = 0xd8f0ff;
  const glow = 0xe8f8ff;
  return [
    b(0, 0.1, 0, 0.94, 0.2, 0.86, dk),
    b(-0.24, 0.42, 0.02, 0.3, 0.5, 0.34, cloth),
    b(0.24, 0.42, 0.02, 0.3, 0.5, 0.34, dk),
    b(-0.24, 0.12, 0.28, 0.26, 0.16, 0.38, dk),
    b(0.24, 0.12, 0.28, 0.26, 0.16, 0.38, cloth),
    b(0, 0.92, 0.02, 0.8, 0.6, 0.54, mid),
    b(0, 0.74, 0.3, 0.5, 0.16, 0.1, pale),
    b(0, 0.98, 0.3, 0.16, 0.1, 0.08, glow, true),
    // Deux pistons tendus devant.
    b(-0.44, 1.06, 0.3, 0.22, 0.66, 0.22, hi),
    b(0.44, 1.06, 0.3, 0.22, 0.66, 0.22, hi),
    b(-0.44, 1.46, 0.62, 0.3, 0.3, 0.42, mid),
    b(0.44, 1.46, 0.62, 0.3, 0.3, 0.42, mid),
    b(-0.44, 1.46, 0.86, 0.2, 0.2, 0.06, glow, true),
    b(0.44, 1.46, 0.86, 0.2, 0.2, 0.06, glow, true),
    b(-0.44, 0.74, 0.3, 0.16, 0.3, 0.16, cloth),
    b(0.44, 0.74, 0.3, 0.16, 0.3, 0.16, cloth),
    // Tête à visière.
    b(0, 1.42, 0.04, 0.44, 0.36, 0.42, pale),
    b(0, 1.66, 0.02, 0.52, 0.16, 0.46, hi),
    b(0, 1.44, 0.26, 0.34, 0.1, 0.06, glow, true),
    b(0, 1.82, 0.02, 0.16, 0.18, 0.3, mid),
    // Bielle dorsale et volant.
    b(0, 1.12, -0.4, 0.24, 0.86, 0.14, hi),
    b(0, 1.62, -0.42, 0.42, 0.12, 0.12, pale),
    b(0, 0.78, -0.44, 0.12, 0.2, 0.06, glow, true),
    b(0, 1.1, -0.48, 0.14, 0.5, 0.05, glow, true),
  ];
})();

// --------------------------------------------------------------- LE COULIS (v1.87)
// Fondeur d'étain pâle : socle et bottes sombres, buste penché à tablier clair, louche de fonte tenue à deux mains devant,
// coulée lumineuse qui tombe au sol, capuche à deux yeux pâles et réservoir dorsal.
const COULIS: Vox[] = (() => {
  const dk = 0x2c2c34;
  const cloth = 0x5c5c6a;
  const mid = 0xa8a8b8;
  const hi = 0xf0f0ff;
  const pale = 0xffffff;
  const glow = 0xffffff;
  return [
    b(0, 0.1, 0, 0.92, 0.2, 0.86, dk),
    b(-0.24, 0.38, 0.02, 0.3, 0.44, 0.34, cloth),
    b(0.24, 0.38, 0.02, 0.3, 0.44, 0.34, dk),
    // Buste penché et tablier clair.
    b(0, 0.8, 0.04, 0.72, 0.58, 0.5, mid),
    b(0, 0.7, 0.3, 0.36, 0.5, 0.08, hi),
    b(0, 0.9, 0.31, 0.2, 0.08, 0.06, glow, true),
    // Bras tendus tenant la louche.
    b(-0.5, 0.94, 0.22, 0.24, 0.24, 0.4, hi),
    b(0.5, 0.94, 0.22, 0.24, 0.24, 0.4, hi),
    b(-0.5, 0.8, 0.5, 0.2, 0.34, 0.24, cloth),
    b(0.5, 0.8, 0.5, 0.2, 0.34, 0.24, cloth),
    // Louche de fonte penchée vers l'avant.
    b(0, 1.2, 0.62, 0.9, 0.28, 0.62, mid),
    b(0, 1.36, 0.62, 0.6, 0.08, 0.4, hi),
    b(0, 1.22, 0.94, 0.42, 0.1, 0.1, glow, true),
    b(0, 1.42, 0.3, 0.16, 0.44, 0.16, hi),
    // Coulée lumineuse qui tombe devant.
    b(0, 0.86, 0.98, 0.14, 0.62, 0.12, glow, true),
    b(0, 1.02, 0.98, 0.2, 0.2, 0.14, pale, true),
    b(0, 0.14, 1.04, 0.6, 0.1, 0.8, hi),
    b(0, 0.2, 1.04, 0.3, 0.06, 0.44, glow, true),
    // Capuche et yeux.
    b(0, 1.34, 0.04, 0.44, 0.34, 0.42, hi),
    b(0, 1.56, 0.0, 0.54, 0.18, 0.46, mid),
    b(-0.1, 1.36, 0.25, 0.09, 0.07, 0.06, glow, true),
    b(0.1, 1.36, 0.25, 0.09, 0.07, 0.06, glow, true),
    // Réservoir dorsal.
    b(0, 1.0, -0.38, 0.56, 0.7, 0.14, dk),
    b(0, 1.24, -0.44, 0.26, 0.2, 0.06, glow, true),
  ];
})();

// --------------------------------------------------------------- LE RÉPONS (v1.88)
// Chantre d'or blanc : socle et bottes sombres, longue robe en cloche, livre ouvert tenu devant à deux mains, bras levés,
// tête à bouche grande ouverte lumineuse, auréole et cape dorsale.
const REPONS: Vox[] = (() => {
  const dk = 0x3a3420;
  const cloth = 0x8a7a3a;
  const mid = 0xc8b060;
  const hi = 0xfff0c8;
  const pale = 0xfffbe8;
  const glow = 0xfff8e0;
  return [
    b(0, 0.1, 0, 0.9, 0.2, 0.84, dk),
    b(-0.22, 0.3, 0.02, 0.26, 0.3, 0.3, cloth),
    b(0.22, 0.3, 0.02, 0.26, 0.3, 0.3, dk),
    // Robe en cloche.
    b(0, 0.6, 0.02, 0.8, 0.5, 0.62, mid),
    b(0, 0.92, 0.02, 0.66, 0.42, 0.5, cloth),
    b(0, 0.56, 0.32, 0.5, 0.36, 0.08, hi),
    // Livre ouvert tenu devant.
    b(-0.2, 0.94, 0.44, 0.34, 0.06, 0.44, pale),
    b(0.2, 0.94, 0.44, 0.34, 0.06, 0.44, pale),
    b(0, 0.94, 0.44, 0.06, 0.08, 0.46, hi),
    b(-0.2, 0.99, 0.44, 0.26, 0.04, 0.34, glow, true),
    b(0.2, 0.99, 0.44, 0.26, 0.04, 0.34, glow, true),
    b(0, 0.86, 0.34, 0.5, 0.16, 0.06, hi),
    // Bras et mains sur le livre.
    b(-0.46, 1.0, 0.24, 0.22, 0.24, 0.3, hi),
    b(0.46, 1.0, 0.24, 0.22, 0.24, 0.3, hi),
    b(-0.46, 0.82, 0.38, 0.2, 0.22, 0.24, mid),
    b(0.46, 0.82, 0.38, 0.2, 0.22, 0.24, mid),
    // Épaules, col, tête à bouche ouverte, auréole.
    b(-0.44, 1.26, 0.02, 0.32, 0.22, 0.42, mid),
    b(0.44, 1.26, 0.02, 0.32, 0.22, 0.42, mid),
    b(0, 1.36, 0.04, 0.5, 0.22, 0.44, hi),
    b(0, 1.6, 0.04, 0.4, 0.34, 0.38, pale),
    b(0, 1.5, 0.24, 0.2, 0.14, 0.06, dk),
    b(0, 1.51, 0.27, 0.12, 0.08, 0.04, glow, true),
    b(-0.1, 1.7, 0.23, 0.08, 0.06, 0.06, glow, true),
    b(0.1, 1.7, 0.23, 0.08, 0.06, 0.06, glow, true),
    b(0, 1.9, 0.02, 0.34, 0.14, 0.34, hi),
    b(-0.2, 1.84, 0.02, 0.14, 0.24, 0.2, mid),
    b(0.2, 1.84, 0.02, 0.14, 0.24, 0.2, mid),
    b(0, 2.04, 0.0, 0.5, 0.08, 0.16, glow, true),
    // Cape dorsale.
    b(0, 0.86, -0.34, 0.66, 0.86, 0.1, dk),
    b(0, 1.36, -0.4, 0.3, 0.12, 0.06, hi),
    b(0, 0.74, -0.4, 0.2, 0.5, 0.05, glow, true),
  ];
})();

// --------------------------------------------------------------- LE DÉCLIC (v1.88)
// Machine à déclic vert d'eau : socle et bottes sombres, châssis à tablier clair, grand levier de détente dressé devant,
// ressort à trois spires dans le dos, tête à visière lumineuse et antenne.
const DECLIC: Vox[] = (() => {
  const dk = 0x123028;
  const cloth = 0x1f5a4a;
  const mid = 0x4fa88c;
  const hi = 0xa8ffd8;
  const pale = 0xe0fff2;
  const glow = 0xf0fff8;
  return [
    b(0, 0.1, 0, 0.94, 0.2, 0.86, dk),
    b(-0.24, 0.4, 0.02, 0.3, 0.46, 0.34, cloth),
    b(0.24, 0.4, 0.02, 0.3, 0.46, 0.34, dk),
    b(-0.24, 0.12, 0.28, 0.26, 0.16, 0.38, dk),
    b(0.24, 0.12, 0.28, 0.26, 0.16, 0.38, cloth),
    // Châssis et tablier clair.
    b(0, 0.86, 0.02, 0.78, 0.56, 0.52, mid),
    b(0, 0.7, 0.3, 0.46, 0.2, 0.08, pale),
    b(0, 0.92, 0.3, 0.18, 0.1, 0.06, glow, true),
    // Grand levier de détente dressé devant, poignée lumineuse.
    b(0, 1.1, 0.42, 0.2, 0.7, 0.18, hi),
    b(0, 1.48, 0.5, 0.34, 0.22, 0.3, mid),
    b(0, 1.62, 0.56, 0.22, 0.12, 0.16, glow, true),
    b(0, 0.74, 0.42, 0.34, 0.2, 0.2, cloth),
    // Bras et mains sur le levier.
    b(-0.48, 0.98, 0.26, 0.22, 0.22, 0.34, hi),
    b(0.48, 0.98, 0.26, 0.22, 0.22, 0.34, hi),
    b(-0.36, 0.9, 0.42, 0.18, 0.2, 0.2, mid),
    b(0.36, 0.9, 0.42, 0.18, 0.2, 0.2, mid),
    // Tête à visière et antenne.
    b(0, 1.4, 0.04, 0.44, 0.34, 0.42, pale),
    b(0, 1.62, 0.02, 0.52, 0.14, 0.46, hi),
    b(0, 1.44, 0.26, 0.34, 0.1, 0.06, glow, true),
    b(0, 1.8, 0.0, 0.12, 0.24, 0.16, mid),
    b(0, 1.96, 0.0, 0.18, 0.1, 0.18, glow, true),
    // Ressort à trois spires dans le dos.
    b(0, 1.1, -0.4, 0.44, 0.12, 0.2, hi),
    b(0, 1.28, -0.4, 0.32, 0.12, 0.2, pale),
    b(0, 1.46, -0.4, 0.44, 0.12, 0.2, hi),
    b(0, 0.84, -0.4, 0.2, 0.4, 0.14, dk),
  ];
})();

// --------------------------------------------------------------- L'AVANCE (v1.88)
// Forgeron cuivre rouge : socle et bottes sombres, tablier clair, bourse de cuivre tenue à deux mains devant le ventre,
// marteau levé à droite, capuche à deux yeux pâles et sac dorsal.
const AVANCE: Vox[] = (() => {
  const dk = 0x3a1a10;
  const cloth = 0x7a3a20;
  const mid = 0xc86a3a;
  const hi = 0xff8a4a;
  const pale = 0xffd8b0;
  const glow = 0xfff0d8;
  return [
    b(0, 0.1, 0, 0.92, 0.2, 0.86, dk),
    b(-0.24, 0.36, 0.02, 0.3, 0.42, 0.34, cloth),
    b(0.24, 0.36, 0.02, 0.3, 0.42, 0.34, dk),
    b(-0.24, 0.12, 0.28, 0.26, 0.16, 0.38, dk),
    b(0.24, 0.12, 0.28, 0.26, 0.16, 0.38, cloth),
    // Buste penché et tablier.
    b(0, 0.82, 0.04, 0.74, 0.56, 0.52, mid),
    b(0, 0.72, 0.31, 0.44, 0.46, 0.08, pale),
    // Bourse de cuivre tenue devant.
    b(0, 0.76, 0.5, 0.46, 0.42, 0.3, hi),
    b(0, 0.98, 0.5, 0.3, 0.12, 0.22, mid),
    b(0, 0.78, 0.66, 0.2, 0.2, 0.05, glow, true),
    b(0, 1.06, 0.5, 0.14, 0.1, 0.12, glow, true),
    b(-0.4, 0.76, 0.44, 0.2, 0.22, 0.22, mid),
    b(0.4, 0.76, 0.44, 0.2, 0.22, 0.22, mid),
    // Bras gauche le long du corps, bras droit levé avec le marteau.
    b(-0.5, 1.0, 0.18, 0.22, 0.34, 0.28, hi),
    b(-0.5, 0.74, 0.32, 0.2, 0.26, 0.24, cloth),
    b(0.5, 1.1, 0.18, 0.22, 0.4, 0.28, hi),
    b(0.52, 1.38, 0.24, 0.2, 0.22, 0.24, cloth),
    b(0.52, 1.54, 0.24, 0.16, 0.44, 0.16, mid),
    b(0.52, 1.76, 0.24, 0.42, 0.24, 0.3, pale),
    b(0.52, 1.78, 0.4, 0.24, 0.12, 0.06, glow, true),
    // Capuche et yeux pâles.
    b(0, 1.34, 0.04, 0.46, 0.34, 0.44, hi),
    b(0, 1.58, 0.0, 0.56, 0.18, 0.48, mid),
    b(-0.1, 1.36, 0.26, 0.09, 0.07, 0.06, glow, true),
    b(0.1, 1.36, 0.26, 0.09, 0.07, 0.06, glow, true),
    // Sac dorsal.
    b(0, 0.9, -0.4, 0.54, 0.74, 0.18, dk),
    b(0, 1.16, -0.48, 0.3, 0.22, 0.06, glow, true),
    b(0, 0.7, -0.48, 0.36, 0.1, 0.05, hi),
  ];
})();

// --------------------------------------------------------------- L'ÉTEINT (v1.89)
// Veilleur noir indigo : socle et bottes sombres, longue cape d'encre, grande lanterne éteinte tenue à deux mains devant le ventre
// (verre pâle, flamme éteinte), capuche profonde à deux yeux lavande, bras écartés et ourlet clair.
const ETEINT: Vox[] = (() => {
  const dk = 0x14122a;
  const cloth = 0x2c2860;
  const mid = 0x4a44a0;
  const hi = 0x7c6cff;
  const pale = 0xc8c0ff;
  const glow = 0xf0ecff;
  return [
    b(0, 0.1, 0, 0.94, 0.2, 0.86, dk),
    b(-0.24, 0.36, 0.02, 0.3, 0.46, 0.34, cloth),
    b(0.24, 0.36, 0.02, 0.3, 0.46, 0.34, dk),
    // Cape d'encre et bas clair.
    b(0, 0.86, -0.04, 0.82, 0.86, 0.56, mid),
    b(0, 0.52, 0.04, 0.9, 0.16, 0.62, hi),
    b(0, 1.0, -0.34, 0.72, 0.9, 0.1, dk),
    b(0, 1.42, -0.4, 0.34, 0.12, 0.06, hi),
    // Lanterne éteinte tenue devant.
    b(0, 0.74, 0.42, 0.36, 0.44, 0.32, dk),
    b(0, 0.76, 0.44, 0.24, 0.3, 0.28, pale),
    b(0, 1.02, 0.42, 0.28, 0.1, 0.26, hi),
    b(0, 0.5, 0.42, 0.26, 0.1, 0.24, mid),
    b(0, 1.14, 0.42, 0.08, 0.16, 0.08, mid),
    // Bras et mains sur la lanterne.
    b(-0.5, 1.0, 0.2, 0.22, 0.3, 0.3, hi),
    b(0.5, 1.0, 0.2, 0.22, 0.3, 0.3, hi),
    b(-0.34, 0.84, 0.36, 0.18, 0.2, 0.22, mid),
    b(0.34, 0.84, 0.36, 0.18, 0.2, 0.22, mid),
    // Capuche profonde et deux yeux lavande.
    b(0, 1.34, 0.04, 0.46, 0.36, 0.44, mid),
    b(0, 1.62, 0.0, 0.58, 0.2, 0.5, dk),
    b(-0.1, 1.36, 0.26, 0.09, 0.07, 0.06, glow, true),
    b(0.1, 1.36, 0.26, 0.09, 0.07, 0.06, glow, true),
    b(0, 1.76, -0.06, 0.18, 0.2, 0.18, hi),
  ];
})();

// --------------------------------------------------------------- LE REVENANT (v1.89)
// Ressuscité or pâle : socle et linceul sombres, robe longue dorée, mains jointes devant la poitrine, étole claire, tête à yeux
// lumineux et auréole creuse derrière la tête, deux pans de linceul qui traînent.
const REVENANT: Vox[] = (() => {
  const dk = 0x3a3220;
  const cloth = 0x8a7c4a;
  const mid = 0xd0b870;
  const hi = 0xfff0a8;
  const pale = 0xfffbe0;
  const glow = 0xffffe8;
  return [
    b(0, 0.1, 0, 0.9, 0.2, 0.84, dk),
    b(-0.3, 0.14, -0.1, 0.36, 0.16, 0.72, dk),
    b(0.3, 0.14, -0.1, 0.36, 0.16, 0.72, dk),
    b(-0.2, 0.5, 0.02, 0.28, 0.56, 0.34, cloth),
    b(0.2, 0.5, 0.02, 0.28, 0.56, 0.34, cloth),
    // Robe et étole claire.
    b(0, 0.86, 0.02, 0.72, 0.62, 0.5, mid),
    b(0, 0.78, 0.28, 0.3, 0.56, 0.06, pale),
    b(0, 0.6, 0.28, 0.3, 0.1, 0.06, hi),
    b(0, 0.96, 0.28, 0.3, 0.1, 0.06, hi),
    // Mains jointes devant la poitrine.
    b(-0.28, 1.02, 0.34, 0.18, 0.22, 0.24, mid),
    b(0.28, 1.02, 0.34, 0.18, 0.22, 0.24, mid),
    b(-0.1, 1.16, 0.4, 0.16, 0.26, 0.16, pale),
    b(0.1, 1.16, 0.4, 0.16, 0.26, 0.16, pale),
    b(0, 1.3, 0.42, 0.12, 0.1, 0.12, glow, true),
    // Épaules, tête et auréole creuse.
    b(-0.44, 1.26, 0.02, 0.3, 0.24, 0.44, mid),
    b(0.44, 1.26, 0.02, 0.3, 0.24, 0.44, mid),
    b(0, 1.6, 0.04, 0.4, 0.34, 0.38, pale),
    b(-0.1, 1.64, 0.24, 0.09, 0.06, 0.06, glow, true),
    b(0.1, 1.64, 0.24, 0.09, 0.06, 0.06, glow, true),
    b(0, 1.9, 0.02, 0.56, 0.36, 0.1, hi),
    b(0, 1.9, 0.02, 0.34, 0.18, 0.12, dk),
    b(0, 2.1, 0.02, 0.3, 0.08, 0.14, glow, true),
    // Linceul dorsal.
    b(0, 0.94, -0.34, 0.66, 0.86, 0.1, dk),
    b(0, 1.4, -0.4, 0.3, 0.12, 0.06, hi),
  ];
})();

// --------------------------------------------------------------- LE CALQUE (v1.89)
// Copieur lilas : socle et bottes sombres, châssis mince, grand miroir de poitrine clair cerclé de lilas, deux bras levés qui
// encadrent le miroir, tête à visière pâle et plaque dorsale avec trois traits lumineux.
const CALQUE: Vox[] = (() => {
  const dk = 0x241a34;
  const cloth = 0x4a3468;
  const mid = 0x8a64c8;
  const hi = 0xd0a0ff;
  const pale = 0xf0dcff;
  const glow = 0xfff4ff;
  return [
    b(0, 0.1, 0, 0.9, 0.2, 0.84, dk),
    b(-0.22, 0.38, 0.02, 0.28, 0.44, 0.32, cloth),
    b(0.22, 0.38, 0.02, 0.28, 0.44, 0.32, dk),
    b(-0.22, 0.12, 0.28, 0.26, 0.16, 0.36, dk),
    b(0.22, 0.12, 0.28, 0.26, 0.16, 0.36, cloth),
    // Châssis mince et grand miroir de poitrine.
    b(0, 0.9, 0.02, 0.62, 0.62, 0.44, mid),
    b(0, 0.94, 0.26, 0.46, 0.5, 0.08, hi),
    b(0, 0.94, 0.3, 0.34, 0.38, 0.06, pale),
    b(0, 0.94, 0.34, 0.24, 0.28, 0.04, glow, true),
    b(0, 1.22, 0.28, 0.5, 0.06, 0.1, glow, true),
    // Deux bras levés qui encadrent le miroir.
    b(-0.44, 1.0, 0.16, 0.2, 0.42, 0.28, hi),
    b(0.44, 1.0, 0.16, 0.2, 0.42, 0.28, hi),
    b(-0.44, 1.3, 0.28, 0.18, 0.2, 0.22, mid),
    b(0.44, 1.3, 0.28, 0.18, 0.2, 0.22, mid),
    b(-0.44, 1.44, 0.32, 0.12, 0.12, 0.12, glow, true),
    b(0.44, 1.44, 0.32, 0.12, 0.12, 0.12, glow, true),
    // Tête à visière pâle.
    b(0, 1.44, 0.04, 0.44, 0.34, 0.4, pale),
    b(0, 1.64, 0.02, 0.52, 0.14, 0.44, hi),
    b(0, 1.48, 0.26, 0.32, 0.1, 0.06, glow, true),
    // Plaque dorsale et trois traits lumineux.
    b(0, 1.0, -0.34, 0.5, 0.7, 0.16, dk),
    b(0, 1.2, -0.44, 0.36, 0.07, 0.06, glow, true),
    b(0, 1.0, -0.44, 0.36, 0.07, 0.06, hi),
    b(0, 0.8, -0.44, 0.36, 0.07, 0.06, glow, true),
  ];
})();

// --------------------------------------------------------------- LE LOQUET (gardien, v1.86)
// Serrure de cuivre : socle de fonte et de cuivre, tambour cylindrique à coque blindée, anneau de verrous, quatre dents de clé
// rayonnantes, canon central lumineux, anse de cuivre au-dessus et éclats clairs sur les dents. Exporté à part : pool loquetVis.
export const LOQUET_BOSS: Vox[] = (() => {
  const dk = 0x24160c;
  const iron = 0x4a3624;
  const copper = 0xa86a3a;
  const bright = 0xffb050;
  const glow = 0xffe0a0;
  const spark = 0xfff2c8;
  return [
    b(0, 0.14, 0, 2.2, 0.28, 2.2, dk),
    b(0, 0.4, 0, 1.7, 0.26, 1.7, iron),
    b(0, 0.62, 0, 1.3, 0.2, 1.3, copper),
    // Coque : tambour central blindé (haut, bas, avant, arrière, joues).
    b(0, 1.5, 0, 1.7, 1.7, 1.7, iron),
    b(0, 2.42, 0, 1.5, 0.26, 1.5, copper),
    b(0, 1.5, 0.86, 1.3, 1.2, 0.24, copper),
    b(0, 1.5, -0.86, 1.3, 1.2, 0.24, iron),
    b(-0.86, 1.5, 0, 0.24, 1.2, 1.3, copper),
    b(0.86, 1.5, 0, 0.24, 1.2, 1.3, copper),
    // Quatre dents de clé rayonnantes (croix de cuivre) et leurs éclats.
    b(0, 1.5, 1.2, 0.5, 0.34, 0.5, bright),
    b(0, 1.5, -1.2, 0.5, 0.34, 0.5, bright),
    b(1.2, 1.5, 0, 0.5, 0.34, 0.5, bright),
    b(-1.2, 1.5, 0, 0.5, 0.34, 0.5, bright),
    b(0, 1.5, 1.44, 0.26, 0.14, 0.06, glow, true),
    b(0, 1.5, -1.44, 0.26, 0.14, 0.06, glow, true),
    b(1.44, 1.5, 0, 0.06, 0.14, 0.26, glow, true),
    b(-1.44, 1.5, 0, 0.06, 0.14, 0.26, glow, true),
    // Canon de serrure central, œil et verrous.
    b(0, 1.5, 1.0, 0.66, 0.66, 0.2, dk),
    b(0, 1.6, 1.1, 0.2, 0.3, 0.08, glow, true),
    b(0, 1.36, 1.1, 0.14, 0.24, 0.08, bright, true),
    b(0, 1.5, 1.14, 0.12, 0.12, 0.06, spark, true),
    // Anse de cuivre au-dessus.
    b(0, 2.9, 0, 1.4, 0.24, 0.34, copper),
    b(-0.6, 2.72, 0, 0.24, 0.42, 0.34, copper),
    b(0.6, 2.72, 0, 0.24, 0.42, 0.34, copper),
    b(0, 3.06, 0, 0.5, 0.14, 0.24, bright),
    // Éclats clairs sur la base.
    b(-1.2, 0.44, 1.0, 0.22, 0.22, 0.22, bright),
    b(1.2, 0.44, 1.0, 0.22, 0.22, 0.22, bright),
    b(-1.2, 0.44, -1.0, 0.22, 0.22, 0.22, bright),
    b(1.2, 0.44, -1.0, 0.22, 0.22, 0.22, bright),
    b(-1.2, 0.42, 1.0, 0.1, 0.1, 0.1, glow, true),
    b(1.2, 0.42, 1.0, 0.1, 0.1, 0.1, glow, true),
  ];
})();

// --------------------------------------------------------------- LE PIGNON (gardien, v1.87)
// Roue dentée de cuivre : socle de fonte et de cuivre, moyeu cylindrique blindé, huit dents de cuivre 0xffc070 réparties
// tous les 45°, couronne supérieure, arbre vertical lumineux et quatre clous clairs sur le socle. Exporté à part : pool pignonVis.
export const PIGNON_BOSS: Vox[] = (() => {
  const dk = 0x24160c;
  const iron = 0x4a3624;
  const copper = 0xa86a3a;
  const bright = 0xffc070;
  const glow = 0xffe6b8;
  const spark = 0xfff6d8;
  const out: Vox[] = [
    b(0, 0.14, 0, 2.4, 0.28, 2.4, dk),
    b(0, 0.42, 0, 1.9, 0.28, 1.9, iron),
    // Moyeu : tambour central blindé.
    b(0, 1.36, 0, 1.7, 1.6, 1.7, iron),
    b(0, 2.14, 0, 1.5, 0.24, 1.5, copper),
    b(0, 1.36, 0.86, 1.2, 1.1, 0.2, copper),
    b(0, 1.36, -0.86, 1.2, 1.1, 0.2, iron),
    b(-0.86, 1.36, 0, 0.2, 1.1, 1.2, copper),
    b(0.86, 1.36, 0, 0.2, 1.1, 1.2, copper),
    // Couronne supérieure et arbre vertical.
    b(0, 2.34, 0, 1.0, 0.2, 1.0, bright),
    b(0, 3.0, 0, 0.42, 1.2, 0.42, copper),
    b(0, 3.68, 0, 0.9, 0.2, 0.9, bright),
    b(0, 3.12, 0, 0.16, 0.9, 0.16, glow, true),
    // Moyeu lumineux central.
    b(0, 1.36, 1.0, 0.62, 0.62, 0.14, dk),
    b(0, 1.36, 1.08, 0.32, 0.32, 0.06, glow, true),
    b(0, 1.36, 1.12, 0.14, 0.14, 0.05, spark, true),
    // Quatre clous clairs sur le socle.
    b(-1.0, 0.3, 1.0, 0.22, 0.22, 0.22, bright),
    b(1.0, 0.3, 1.0, 0.22, 0.22, 0.22, bright),
    b(-1.0, 0.3, -1.0, 0.22, 0.22, 0.22, bright),
    b(1.0, 0.3, -1.0, 0.22, 0.22, 0.22, bright),
    b(-1.0, 0.3, 1.0, 0.1, 0.1, 0.1, glow, true),
    b(1.0, 0.3, 1.0, 0.1, 0.1, 0.1, glow, true),
  ];
  // Huit dents de cuivre réparties tous les 45° autour du moyeu.
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4;
    const tx = Math.sin(a) * 1.18;
    const tz = Math.cos(a) * 1.18;
    const w = k % 2 === 0 ? 0.4 : 0.5;
    out.push(b(tx, 1.36, tz, w, 0.54, w, bright));
    out.push(b(tx, 1.36, tz, w * 0.5, 0.2, w * 0.5, glow, true));
  }
  return out;
})();

// --------------------------------------------------------------- LE MANDAT (gardien, v1.88)
// Pupitre d'huissier de cuivre : socle de fonte et de cuivre, pupitre massif à lutrin incliné, grand parchemin clair
// déroulé devant, trois sceaux lumineux en triangle sur le parchemin, deux bras levés, couronne de trois pointes et
// œil central. Exporté à part : pool mandatVis.
export const MANDAT_BOSS: Vox[] = (() => {
  const dk = 0x24160c;
  const iron = 0x4a3624;
  const copper = 0xa86a3a;
  const bright = 0xffc070;
  const glow = 0xffe6b8;
  const spark = 0xfff6d8;
  const out: Vox[] = [
    b(0, 0.14, 0, 2.4, 0.28, 2.4, dk),
    b(0, 0.42, 0, 1.9, 0.28, 1.9, iron),
    // Pupitre : caisse centrale blindée et lutrin incliné.
    b(0, 1.3, -0.1, 1.6, 1.5, 1.3, iron),
    b(0, 2.06, -0.1, 1.8, 0.2, 1.5, copper),
    b(0, 1.24, 0.62, 1.4, 1.1, 0.22, copper),
    b(0, 0.68, 0.5, 1.8, 0.18, 1.5, bright),
    // Parchemin clair déroulé devant, avec ses trois sceaux.
    b(0, 1.36, 0.8, 1.0, 1.0, 0.1, glow),
    b(0, 1.9, 0.84, 1.1, 0.12, 0.14, spark),
    b(0, 0.84, 0.84, 1.1, 0.12, 0.14, spark),
    b(-0.26, 1.64, 0.9, 0.24, 0.24, 0.08, bright, true),
    b(0.26, 1.64, 0.9, 0.24, 0.24, 0.08, bright, true),
    b(0, 1.2, 0.9, 0.26, 0.26, 0.08, spark, true),
    // Deux bras levés de chaque côté, mains lumineuses.
    b(-1.0, 1.6, 0.1, 0.3, 0.9, 0.34, copper),
    b(1.0, 1.6, 0.1, 0.3, 0.9, 0.34, copper),
    b(-1.04, 2.16, 0.12, 0.36, 0.28, 0.4, iron),
    b(1.04, 2.16, 0.12, 0.36, 0.28, 0.4, iron),
    b(-1.04, 2.34, 0.16, 0.16, 0.12, 0.2, spark, true),
    b(1.04, 2.34, 0.16, 0.16, 0.12, 0.2, spark, true),
    // Couronne de trois pointes et œil central.
    b(0, 2.3, -0.1, 0.7, 0.3, 0.7, copper),
    b(0, 2.6, -0.1, 0.2, 0.5, 0.2, bright),
    b(-0.32, 2.52, -0.1, 0.18, 0.32, 0.18, bright),
    b(0.32, 2.52, -0.1, 0.18, 0.32, 0.18, bright),
    b(0, 2.9, -0.1, 0.3, 0.16, 0.3, glow, true),
    b(0, 1.44, -0.78, 0.5, 0.5, 0.14, dk),
    b(0, 1.44, -0.86, 0.26, 0.26, 0.06, glow, true),
    // Quatre clous clairs sur le socle.
    b(-1.0, 0.3, 1.0, 0.22, 0.22, 0.22, bright),
    b(1.0, 0.3, 1.0, 0.22, 0.22, 0.22, bright),
    b(-1.0, 0.3, -1.0, 0.22, 0.22, 0.22, bright),
    b(1.0, 0.3, -1.0, 0.22, 0.22, 0.22, bright),
  ];
  // Deux ailes latérales de cuivre, à l'arrière du pupitre.
  for (const side of [-1, 1]) {
    out.push(b(side * 1.16, 1.3, -0.7, 0.3, 1.0, 0.9, copper));
    out.push(b(side * 1.24, 1.56, -0.74, 0.14, 0.36, 0.5, bright));
  }
  return out;
})();

// --------------------------------------------------------------- LA GÂCHETTE (gardien, v1.89)
// Détente de cuivre : socle de fonte et de cuivre, bâti blindé à deux joues, long canon de cuivre pointé devant, grand levier
// de détente courbe sous le canon, verrou de patine sur le flanc, moyeu lumineux central et anneau de retenue au-dessus.
// Exporté à part : pool gachetteVis.
export const GACHETTE_BOSS: Vox[] = (() => {
  const dk = 0x24160c;
  const iron = 0x4a3624;
  const copper = 0xa86a3a;
  const bright = 0xffc070;
  const patina = 0x8ce8d0;
  const glow = 0xffe6b8;
  const spark = 0xfff6d8;
  const out: Vox[] = [
    b(0, 0.14, 0, 2.4, 0.28, 2.4, dk),
    b(0, 0.42, 0, 1.9, 0.28, 1.9, iron),
    // Bâti central blindé et deux joues latérales.
    b(0, 1.2, -0.1, 1.4, 1.3, 1.1, iron),
    b(-0.86, 1.1, -0.1, 0.3, 1.1, 1.0, copper),
    b(0.86, 1.1, -0.1, 0.3, 1.1, 1.0, copper),
    b(0, 1.9, -0.1, 1.7, 0.2, 1.3, copper),
    // Long canon de cuivre pointé devant, bouche claire.
    b(0, 1.36, 0.72, 0.56, 0.56, 0.9, copper),
    b(0, 1.36, 1.2, 0.72, 0.72, 0.22, bright),
    b(0, 1.36, 1.34, 0.44, 0.44, 0.1, dk),
    b(0, 1.36, 1.38, 0.24, 0.24, 0.06, spark, true),
    b(0, 1.68, 0.72, 0.3, 0.14, 0.7, iron),
    // Grand levier de détente courbe sous le canon.
    b(0, 0.98, 0.78, 0.3, 0.44, 0.26, bright),
    b(0, 0.72, 0.94, 0.3, 0.26, 0.26, copper),
    b(0, 0.58, 1.14, 0.3, 0.2, 0.26, copper),
    b(0, 0.56, 1.32, 0.36, 0.14, 0.16, spark, true),
    b(0, 0.82, 0.58, 0.46, 0.18, 0.42, dk),
    // Verrou de patine sur le flanc gauche et moyeu lumineux central.
    b(-1.04, 1.2, 0.1, 0.16, 0.62, 0.62, patina),
    b(-1.12, 1.2, 0.1, 0.08, 0.3, 0.3, spark, true),
    b(1.04, 1.2, 0.1, 0.16, 0.62, 0.62, copper),
    b(0, 1.3, -0.68, 0.56, 0.56, 0.14, dk),
    b(0, 1.3, -0.76, 0.3, 0.3, 0.06, glow, true),
    // Anneau de retenue au-dessus, pointe lumineuse.
    b(0, 2.16, -0.1, 0.7, 0.3, 0.7, copper),
    b(0, 2.34, -0.1, 0.3, 0.22, 0.3, bright),
    b(0, 2.5, -0.1, 0.18, 0.16, 0.18, spark, true),
    // Quatre clous clairs sur le socle.
    b(-1.0, 0.3, 1.0, 0.22, 0.22, 0.22, bright),
    b(1.0, 0.3, 1.0, 0.22, 0.22, 0.22, bright),
    b(-1.0, 0.3, -1.0, 0.22, 0.22, 0.22, bright),
    b(1.0, 0.3, -1.0, 0.22, 0.22, 0.22, bright),
  ];
  // Deux contrepoids latéraux de cuivre à l'arrière du bâti.
  for (const side of [-1, 1]) {
    out.push(b(side * 1.1, 1.46, -0.66, 0.3, 0.72, 0.72, copper));
    out.push(b(side * 1.18, 1.9, -0.7, 0.14, 0.24, 0.4, bright));
  }
  return out;
})();

// --------------------------------------------------------------- LE BÂILLANT (espèce, v1.90)
// Huître de bronze : coquille inférieure sombre, valve supérieure ouverte en éventail derrière, corps ambre clair et deux yeux blancs.
const BAILLANT: Vox[] = (() => {
  const dk = 0x4a3a1c;
  const shell = 0x9a7230;
  const mid = 0xd8a850;
  const bright = 0xffd27a;
  const pale = 0xfff0c0;
  const glow = 0xfffbe8;
  return [
    b(0, 0.1, 0, 0.86, 0.2, 0.8, dk),
    b(0, 0.3, 0.02, 0.96, 0.24, 0.9, shell),
    b(0, 0.5, 0.04, 0.86, 0.18, 0.8, dk),
    // Corps ambre et lueur centrale.
    b(0, 0.74, 0.08, 0.64, 0.34, 0.56, mid),
    b(0, 0.78, 0.34, 0.4, 0.22, 0.12, bright),
    b(0, 0.78, 0.42, 0.22, 0.1, 0.06, glow, true),
    // Valve supérieure ouverte, dressée vers l'arrière.
    b(0, 1.1, -0.34, 0.96, 0.3, 0.34, shell),
    b(0, 1.34, -0.56, 0.86, 0.26, 0.3, mid),
    b(0, 1.54, -0.74, 0.64, 0.22, 0.24, dk),
    b(-0.3, 1.28, -0.4, 0.08, 0.42, 0.36, bright),
    b(0.3, 1.28, -0.4, 0.08, 0.42, 0.36, bright),
    b(0, 1.72, -0.84, 0.34, 0.1, 0.16, bright),
    // Deux yeux clairs sur le devant, petits pieds sombres.
    b(-0.16, 0.96, 0.3, 0.1, 0.08, 0.06, glow, true),
    b(0.16, 0.96, 0.3, 0.1, 0.08, 0.06, glow, true),
    b(-0.3, 0.12, 0.3, 0.2, 0.14, 0.22, dk),
    b(0.3, 0.12, 0.3, 0.2, 0.14, 0.22, dk),
    b(-0.2, 1.66, -0.74, 0.06, 0.2, 0.2, pale),
    b(0.2, 1.66, -0.74, 0.06, 0.2, 0.2, pale),
  ];
})();

// --------------------------------------------------------------- LA VRILLE (espèce, v1.90)
// Foreuse vert d'eau : trois pieds sombres, corps cylindrique, mèche en escalier pointée devant, ailettes et voyant clair.
const VRILLE: Vox[] = (() => {
  const dk = 0x173b34;
  const mid = 0x2c6a5e;
  const teal = 0x5fc0a6;
  const bright = 0x9be8c8;
  const glow = 0xe8fff6;
  return [
    b(-0.34, 0.1, -0.1, 0.26, 0.2, 0.5, dk),
    b(0.34, 0.1, -0.1, 0.26, 0.2, 0.5, dk),
    b(0, 0.1, -0.44, 0.26, 0.2, 0.36, dk),
    // Corps et collerette.
    b(0, 0.62, 0, 0.72, 0.86, 0.72, mid),
    b(0, 0.36, 0, 0.9, 0.18, 0.86, dk),
    b(0, 0.94, 0.02, 0.8, 0.16, 0.78, teal),
    b(0, 1.2, -0.06, 0.5, 0.36, 0.5, mid),
    b(0, 1.42, -0.08, 0.3, 0.14, 0.3, bright),
    b(0, 0.62, -0.42, 0.36, 0.5, 0.12, dk),
    b(0, 0.66, -0.5, 0.18, 0.22, 0.08, glow, true),
    // Mèche en escalier vers l'avant.
    b(0, 0.6, 0.5, 0.44, 0.44, 0.34, teal),
    b(0, 0.6, 0.8, 0.32, 0.32, 0.32, bright),
    b(0, 0.6, 1.04, 0.2, 0.2, 0.26, bright),
    b(0, 0.6, 1.22, 0.1, 0.1, 0.2, glow, true),
    b(-0.42, 0.7, 0.24, 0.14, 0.5, 0.3, teal),
    b(0.42, 0.7, 0.24, 0.14, 0.5, 0.3, teal),
    // Deux yeux sur le haut du corps.
    b(-0.12, 1.06, 0.4, 0.09, 0.07, 0.06, glow, true),
    b(0.12, 1.06, 0.4, 0.09, 0.07, 0.06, glow, true),
  ];
})();

// --------------------------------------------------------------- LE RENVOI (espèce, v1.90)
// Miroir blindé : socle et jambes de fer, torse à trois plaques réfléchissantes bleu clair, tête ronde à lentille, bouclier-miroir au bras.
const RENVOI: Vox[] = (() => {
  const dk = 0x25324a;
  const iron = 0x3e557a;
  const plate = 0x7f9cc8;
  const bright = 0xc8e0ff;
  const glow = 0xffffff;
  return [
    b(0, 0.1, 0, 0.86, 0.2, 0.74, dk),
    b(-0.24, 0.4, 0, 0.3, 0.44, 0.34, iron),
    b(0.24, 0.4, 0, 0.3, 0.44, 0.34, dk),
    // Torse et trois plaques à réflexion sur le devant.
    b(0, 0.94, -0.04, 0.86, 0.72, 0.56, iron),
    b(0, 1.08, 0.26, 0.66, 0.22, 0.08, bright),
    b(0, 0.84, 0.26, 0.66, 0.22, 0.08, plate),
    b(0, 1.3, 0.26, 0.5, 0.14, 0.08, bright),
    b(0, 0.94, 0.32, 0.2, 0.5, 0.04, glow, true),
    // Tête ronde, lentille bleue et capuchon.
    b(0, 1.54, 0, 0.44, 0.36, 0.42, iron),
    b(0, 1.76, -0.02, 0.52, 0.14, 0.48, dk),
    b(0, 1.54, 0.22, 0.18, 0.14, 0.08, bright),
    b(0, 1.54, 0.28, 0.08, 0.06, 0.04, glow, true),
    // Bras gauche et bouclier-miroir tenu devant, bras droit le long du corps.
    b(-0.54, 1.0, 0.16, 0.22, 0.3, 0.3, plate),
    b(-0.6, 1.0, 0.42, 0.62, 0.78, 0.12, bright),
    b(-0.6, 1.0, 0.48, 0.3, 0.44, 0.06, glow, true),
    b(0.54, 1.0, 0.04, 0.22, 0.36, 0.26, iron),
    b(0.54, 0.78, 0.1, 0.2, 0.2, 0.22, dk),
    b(0, 1.86, -0.06, 0.14, 0.14, 0.14, plate),
  ];
})();

// --------------------------------------------------------------- LE TAMPON (gardien, v1.90)
// Sceau de bureau monumental : socle et plateau de tampon cuivre, manche de bois à trois étages, bouton clair au sommet, tampon d'encre
// violette couché à côté et deux attaches de cuivre sur les flancs. Exporté à part : pool tamponVis.
export const TAMPON_BOSS: Vox[] = (() => {
  const dk = 0x2e1c0e;
  const wood = 0x7a4e26;
  const copper = 0xb07a40;
  const bright = 0xffb050;
  const ink = 0xb07cff;
  const pale = 0xe0c8ff;
  const glow = 0xffe6b8;
  const spark = 0xfff6d8;
  return [
    b(0, 0.14, 0, 2.3, 0.28, 2.3, dk),
    b(0, 0.4, 0, 1.9, 0.24, 1.9, copper),
    // Plateau de tampon (face encreuse) et liseré clair.
    b(0, 0.68, 0, 1.6, 0.34, 1.6, bright),
    b(0, 0.68, 0, 1.66, 0.1, 1.66, ink),
    b(0, 0.68, 0.84, 1.3, 0.1, 0.06, spark, true),
    b(0, 0.68, -0.84, 1.3, 0.1, 0.06, spark, true),
    // Manche de bois à trois étages.
    b(0, 1.06, 0, 1.1, 0.42, 1.1, wood),
    b(0, 1.48, 0, 0.78, 0.44, 0.78, wood),
    b(0, 1.9, 0, 0.5, 0.44, 0.5, wood),
    b(0, 2.16, 0, 0.72, 0.18, 0.72, copper),
    b(0, 2.4, 0, 0.5, 0.3, 0.5, bright),
    b(0, 2.62, 0, 0.28, 0.18, 0.28, spark, true),
    // Deux attaches de cuivre sur les flancs et moyeu lumineux central.
    b(-1.06, 0.74, 0, 0.24, 0.5, 0.9, copper),
    b(1.06, 0.74, 0, 0.24, 0.5, 0.9, copper),
    b(-1.14, 0.98, 0, 0.12, 0.16, 0.4, bright),
    b(1.14, 0.98, 0, 0.12, 0.16, 0.4, bright),
    b(-1.06, 1.06, 0.36, 0.2, 0.26, 0.2, bright),
    b(1.06, 1.06, 0.36, 0.2, 0.26, 0.2, bright),
    b(0, 1.06, 0.6, 0.4, 0.3, 0.14, dk),
    b(0, 1.06, 0.68, 0.18, 0.18, 0.06, glow, true),
    // Tampon d'encre violette couché près de lui (côté droit, au sol).
    b(1.62, 0.3, 0.9, 0.7, 0.3, 0.7, dk),
    b(1.62, 0.5, 0.9, 0.56, 0.14, 0.56, ink),
    b(1.62, 0.58, 0.9, 0.3, 0.06, 0.3, pale, true),
    b(1.62, 0.7, 0.9, 0.12, 0.2, 0.12, copper),
  ];
})();

// --------------------------------------------------------------- LE RÂLE (espèce, v1.91)
// Spectre voilé de l'Abîme : robe violette, capuche sombre, visage et mains pâles luisants, cape arrière et cimier clair.
const RALE: Vox[] = (() => {
  const dk = 0x241c4a;
  const mid = 0x4a3a86;
  const bright = 0x9a8cff;
  const pale = 0xd8d0ff;
  const glow = 0xf0ecff;
  return [
    b(0, 0.12, 0, 0.8, 0.24, 0.7, dk),
    b(0, 0.5, 0, 0.92, 0.52, 0.74, mid),
    b(0, 0.96, 0, 0.78, 0.42, 0.62, mid),
    b(0, 1.28, 0, 0.62, 0.26, 0.5, bright),
    b(0, 1.56, 0, 0.5, 0.34, 0.44, dk),
    b(0, 1.54, 0.22, 0.3, 0.2, 0.08, bright),
    b(-0.1, 1.56, 0.27, 0.07, 0.08, 0.04, glow, true),
    b(0.1, 1.56, 0.27, 0.07, 0.08, 0.04, glow, true),
    b(-0.52, 1.0, 0.1, 0.18, 0.6, 0.24, mid),
    b(0.52, 1.0, 0.1, 0.18, 0.6, 0.24, mid),
    b(-0.58, 0.66, 0.24, 0.16, 0.16, 0.18, pale),
    b(0.58, 0.66, 0.24, 0.16, 0.16, 0.18, pale),
    b(0, 1.82, -0.06, 0.16, 0.2, 0.16, bright),
    b(0, 1.94, -0.1, 0.08, 0.12, 0.08, glow, true),
    b(-0.3, 0.2, 0.3, 0.22, 0.14, 0.2, dk),
    b(0.3, 0.2, 0.3, 0.22, 0.14, 0.2, dk),
    b(0, 0.76, 0.36, 0.34, 0.1, 0.06, bright),
    b(0, 0.5, -0.38, 0.5, 0.7, 0.08, dk),
  ];
})();

// --------------------------------------------------------------- L'UNIQUE (espèce, v1.91)
// Statue rose du Panthéon : socle et épaules de pierre, robe et torse roses, couronne pâle à pointe lumineuse, bras tombants.
const UNIQUE: Vox[] = (() => {
  const dk = 0x3a1c2e;
  const stone = 0x7a4a5e;
  const pink = 0xffb8d8;
  const pale = 0xffe0f0;
  const glow = 0xfff8fc;
  return [
    b(0, 0.14, 0, 1.0, 0.28, 0.9, dk),
    b(0, 0.4, 0, 0.84, 0.26, 0.76, stone),
    b(0, 0.78, 0, 0.7, 0.5, 0.62, pink),
    b(0, 1.24, 0, 0.62, 0.46, 0.5, pink),
    b(0, 1.46, 0, 0.84, 0.16, 0.54, stone),
    b(0, 1.68, 0, 0.38, 0.34, 0.36, pink),
    b(0, 1.86, 0, 0.44, 0.1, 0.4, pale),
    b(0, 1.98, 0, 0.14, 0.14, 0.14, glow, true),
    b(0, 1.68, 0.19, 0.22, 0.16, 0.06, pale),
    b(-0.07, 1.7, 0.23, 0.06, 0.06, 0.04, glow, true),
    b(0.07, 1.7, 0.23, 0.06, 0.06, 0.04, glow, true),
    b(-0.46, 1.22, 0.06, 0.2, 0.46, 0.24, stone),
    b(0.46, 1.22, 0.06, 0.2, 0.46, 0.24, stone),
    b(-0.46, 0.94, 0.2, 0.16, 0.16, 0.18, pale),
    b(0.46, 0.94, 0.2, 0.16, 0.16, 0.18, pale),
    b(0, 1.22, 0.27, 0.3, 0.3, 0.06, dk),
    b(0, 1.22, 0.31, 0.12, 0.12, 0.04, glow, true),
    b(0, 0.4, 0.4, 0.6, 0.08, 0.06, pink),
  ];
})();

// --------------------------------------------------------------- LE LAMINOIR (espèce, v1.91)
// Rouleau vert d'eau de la Machine-Monde : bâti de fonte, deux rouleaux verticaux à bandes claires et moyeux luisants, fente et tête à visière.
const LAMINOIR: Vox[] = (() => {
  const dk = 0x183038;
  const iron = 0x2c5a52;
  const mid = 0x4a9a86;
  const bright = 0x8cf0c0;
  const glow = 0xeafff6;
  return [
    b(0, 0.12, 0, 0.9, 0.24, 0.8, dk),
    b(-0.3, 0.4, 0, 0.26, 0.36, 0.3, iron),
    b(0.3, 0.4, 0, 0.26, 0.36, 0.3, iron),
    b(-0.72, 0.98, 0, 0.3, 0.84, 0.72, mid),
    b(0.72, 0.98, 0, 0.3, 0.84, 0.72, mid),
    b(-0.72, 1.12, 0.33, 0.18, 0.3, 0.12, bright),
    b(0.72, 1.12, 0.33, 0.18, 0.3, 0.12, bright),
    b(-0.72, 0.98, 0.4, 0.1, 0.1, 0.05, glow, true),
    b(0.72, 0.98, 0.4, 0.1, 0.1, 0.05, glow, true),
    b(0, 0.98, 0, 0.72, 0.64, 0.6, iron),
    b(0, 1.04, 0.32, 0.46, 0.18, 0.08, bright),
    b(0, 1.04, 0.37, 0.22, 0.08, 0.04, glow, true),
    b(0, 1.44, 0, 0.5, 0.28, 0.44, mid),
    b(0, 1.44, 0.24, 0.26, 0.14, 0.08, dk),
    b(-0.08, 1.45, 0.29, 0.07, 0.06, 0.04, glow, true),
    b(0.08, 1.45, 0.29, 0.07, 0.06, 0.04, glow, true),
    b(0, 1.64, -0.02, 0.34, 0.12, 0.3, bright),
    b(0, 1.74, -0.06, 0.14, 0.1, 0.14, dk),
  ];
})();

// --------------------------------------------------------------- LA GUEUSE (espèce, v1.92)
// Boulet de l'Abîme : masse trapue de fonte et de laiton, tête à visière pâle, grosse boule de fonte luisante tenue devant.
const GUEUSE: Vox[] = (() => {
  const dk = 0x2e2618;
  const iron = 0x6a5a3a;
  const mid = 0xa88e58;
  const bright = 0xd8bc78;
  const glow = 0xfff2c8;
  return [
    b(0, 0.14, 0, 1.0, 0.28, 0.9, dk),
    b(-0.32, 0.48, 0, 0.3, 0.44, 0.34, iron),
    b(0.32, 0.48, 0, 0.3, 0.44, 0.34, iron),
    b(0, 0.92, 0, 0.96, 0.56, 0.78, mid),
    b(0, 0.98, 0.34, 0.6, 0.3, 0.14, bright),
    b(0, 1.34, 0, 0.72, 0.34, 0.6, iron),
    b(0, 1.6, 0, 0.52, 0.3, 0.46, mid),
    b(-0.13, 1.62, 0.24, 0.1, 0.09, 0.05, glow, true),
    b(0.13, 1.62, 0.24, 0.1, 0.09, 0.05, glow, true),
    b(0, 1.82, -0.04, 0.36, 0.12, 0.3, bright),
    b(0.78, 0.86, 0.42, 0.62, 0.62, 0.62, dk),
    b(0.78, 0.86, 0.74, 0.34, 0.34, 0.06, bright),
    b(0.78, 0.86, 0.78, 0.18, 0.18, 0.05, glow, true),
    b(0.5, 1.06, 0.16, 0.34, 0.2, 0.3, iron),
    b(-0.52, 1.02, 0.12, 0.22, 0.52, 0.26, mid),
    b(-0.54, 0.72, 0.2, 0.18, 0.18, 0.2, bright),
    b(0, 0.92, -0.42, 0.6, 0.7, 0.1, dk),
    b(-0.26, 0.42, 0.32, 0.26, 0.16, 0.24, dk),
  ];
})();

// --------------------------------------------------------------- LE CARREAU (espèce, v1.92)
// Dalle du Panthéon : socle carré de pierre, robe d'ivoire, tête carrée à visière claire et dalle carrée lumineuse portée sur le torse.
const CARREAU: Vox[] = (() => {
  const dk = 0x3a3428;
  const stone = 0x9a8e6a;
  const ivory = 0xe8dcb8;
  const bright = 0xfff4d0;
  const glow = 0xffffff;
  return [
    b(0, 0.12, 0, 1.1, 0.24, 1.1, dk),
    b(0, 0.32, 0, 0.9, 0.18, 0.9, stone),
    b(0, 0.74, 0, 0.64, 0.64, 0.56, ivory),
    b(0, 1.16, 0, 0.78, 0.22, 0.62, stone),
    b(0, 1.44, 0, 0.66, 0.34, 0.56, stone),
    b(0, 1.46, 0.29, 0.46, 0.24, 0.06, bright),
    b(-0.13, 1.48, 0.33, 0.09, 0.09, 0.04, glow, true),
    b(0.13, 1.48, 0.33, 0.09, 0.09, 0.04, glow, true),
    b(0, 1.7, 0, 0.5, 0.14, 0.46, bright),
    b(0, 1.84, -0.02, 0.26, 0.14, 0.26, stone),
    b(-0.48, 1.12, 0.1, 0.2, 0.62, 0.26, ivory),
    b(0.48, 1.12, 0.1, 0.2, 0.62, 0.26, ivory),
    b(-0.5, 0.8, 0.26, 0.18, 0.18, 0.2, bright),
    b(0.5, 0.8, 0.26, 0.18, 0.18, 0.2, bright),
    b(0, 0.94, 0.3, 0.46, 0.46, 0.08, stone),
    b(0, 0.94, 0.35, 0.34, 0.34, 0.05, bright),
    b(0, 0.94, 0.38, 0.16, 0.16, 0.04, glow, true),
    b(0, 0.2, 0.42, 0.7, 0.06, 0.3, bright),
  ];
})();

// --------------------------------------------------------------- LE BLINDEUR (espèce, v1.92)
// Automate d'acier cyan de la Machine-Monde : petit corps à cœur clair, grand panneau-bouclier à liseré lumineux déployé sur le côté gauche.
const BLINDE: Vox[] = (() => {
  const dk = 0x16303a;
  const iron = 0x2c6478;
  const mid = 0x3a9ab8;
  const bright = 0x58d8f0;
  const glow = 0xe8fbff;
  return [
    b(0, 0.12, 0, 0.82, 0.24, 0.72, dk),
    b(-0.26, 0.4, 0, 0.24, 0.36, 0.28, iron),
    b(0.26, 0.4, 0, 0.24, 0.36, 0.28, iron),
    b(0, 0.84, 0, 0.8, 0.62, 0.66, mid),
    b(0, 0.86, 0.34, 0.5, 0.42, 0.1, bright),
    b(0, 0.86, 0.4, 0.24, 0.24, 0.05, glow, true),
    b(0, 1.3, 0, 0.56, 0.3, 0.48, iron),
    b(0, 1.52, 0, 0.42, 0.26, 0.38, mid),
    b(0, 1.54, 0.2, 0.3, 0.14, 0.06, dk),
    b(-0.09, 1.55, 0.24, 0.07, 0.06, 0.04, glow, true),
    b(0.09, 1.55, 0.24, 0.07, 0.06, 0.04, glow, true),
    b(0, 1.72, -0.02, 0.3, 0.12, 0.26, bright),
    b(-0.72, 0.96, 0.06, 0.16, 0.9, 0.86, iron),
    b(-0.72, 0.96, 0.5, 0.1, 0.66, 0.06, bright),
    b(-0.72, 0.96, 0.54, 0.08, 0.28, 0.04, glow, true),
    b(0.52, 1.0, 0.1, 0.2, 0.5, 0.26, mid),
    b(0.54, 0.76, 0.24, 0.18, 0.18, 0.2, bright),
    b(0, 0.86, -0.38, 0.56, 0.5, 0.1, dk),
  ];
})();

// --------------------------------------------------------------- LA TUYÈRE (gardien, v1.91)
// Gueule de four monumental : socle et chambre de cuivre, bouche à braise claire, cheminée à collerette, deux tuyaux d'acier à buse
// luisante, contrepoids arrière et trappe pâle. Exporté à part : pool tuyereVis.
export const TUYERE_BOSS: Vox[] = (() => {
  const dk = 0x2e1c0e;
  const iron = 0x4a3a2e;
  const copper = 0xb0703a;
  const bright = 0xff9a40;
  const ember = 0xffd27a;
  const pale = 0xffe8d0;
  const steel = 0xa8e8e0;
  const glow = 0xfff6d8;
  return [
    b(0, 0.14, 0, 2.2, 0.28, 2.2, dk),
    b(0, 0.44, 0, 1.8, 0.34, 1.8, iron),
    b(0, 0.8, 0, 1.5, 0.4, 1.5, copper),
    b(0, 0.8, 0.72, 1.1, 0.3, 0.14, bright),
    b(0, 0.8, 0.8, 0.7, 0.16, 0.06, ember, true),
    b(0, 1.12, 0, 1.1, 0.28, 1.1, dk),
    b(0, 1.5, 0, 0.82, 0.52, 0.82, copper),
    b(0, 1.84, 0, 0.96, 0.2, 0.96, bright),
    b(0, 2.1, 0, 0.66, 0.36, 0.66, iron),
    b(0, 2.36, 0, 0.8, 0.18, 0.8, copper),
    b(0, 2.54, 0, 0.54, 0.2, 0.54, dk),
    b(0, 2.58, 0, 0.34, 0.12, 0.34, bright, true),
    b(-0.92, 0.8, 0, 0.26, 0.9, 0.9, copper),
    b(0.92, 0.8, 0, 0.26, 0.9, 0.9, copper),
    b(-0.92, 1.2, 0.3, 0.14, 0.2, 0.3, bright),
    b(0.92, 1.2, 0.3, 0.14, 0.2, 0.3, bright),
    b(-0.7, 0.5, 0.9, 0.4, 0.3, 0.24, steel),
    b(0.7, 0.5, 0.9, 0.4, 0.3, 0.24, steel),
    b(-0.7, 0.5, 1.06, 0.22, 0.18, 0.06, glow, true),
    b(0.7, 0.5, 1.06, 0.22, 0.18, 0.06, glow, true),
    b(0, 1.5, 0.4, 0.5, 0.16, 0.08, bright),
    b(0, 1.5, 0.45, 0.2, 0.1, 0.04, glow, true),
    b(0, 1.24, -0.62, 0.9, 0.5, 0.14, dk),
    b(0, 0.8, -0.8, 0.6, 0.3, 0.12, pale),
  ];
})();


// --------------------------------------------------------------- LA NASSE (espèce, v1.93)
// Fileuse du Panthéon : socle de marbre sombre, robe de lilas pâle, tête à visière claire et grand cerceau de fil lumineux tenu
// devant elle — le cercle qui se referme.
const NASSE: Vox[] = (() => {
  const dk = 0x2a2040;
  const stone = 0x6a5a8a;
  const lilac = 0xb8a0d8;
  const bright = 0xd0a8ff;
  const glow = 0xf4e8ff;
  return [
    b(0, 0.12, 0, 1.0, 0.24, 1.0, dk),
    b(0, 0.3, 0, 0.8, 0.16, 0.8, stone),
    b(0, 0.72, 0, 0.62, 0.68, 0.54, lilac),
    b(0, 1.14, 0, 0.7, 0.2, 0.58, stone),
    b(0, 1.38, 0, 0.5, 0.3, 0.46, lilac),
    b(0, 1.4, 0.24, 0.34, 0.16, 0.06, bright),
    b(-0.1, 1.42, 0.28, 0.07, 0.07, 0.04, glow, true),
    b(0.1, 1.42, 0.28, 0.07, 0.07, 0.04, glow, true),
    b(0, 1.62, -0.02, 0.24, 0.12, 0.24, stone),
    b(-0.46, 1.04, 0.08, 0.2, 0.54, 0.24, lilac),
    b(0.46, 1.04, 0.08, 0.2, 0.54, 0.24, lilac),
    b(-0.48, 0.74, 0.22, 0.18, 0.18, 0.18, bright),
    b(0.48, 0.74, 0.22, 0.18, 0.18, 0.18, bright),
    b(0, 0.9, 0.4, 0.86, 0.86, 0.08, stone),
    b(0, 0.9, 0.45, 0.72, 0.72, 0.05, bright),
    b(0, 0.9, 0.48, 0.3, 0.3, 0.04, glow, true),
    b(0, 0.9, 0.5, 0.1, 0.1, 0.03, glow, true),
    b(0, 0.2, 0.36, 0.6, 0.06, 0.26, bright),
  ];
})();

// --------------------------------------------------------------- L'AMORCE (espèce, v1.93)
// Automate d'amorçage de la Machine-Monde : socle de fonte, corps de laiton à bobine claire, tête à visière jaune et longue
// mèche levée dont la pointe luit pendant la charge.
const AMORCE: Vox[] = (() => {
  const dk = 0x3a2e14;
  const iron = 0x8a6a2a;
  const mid = 0xc8a040;
  const bright = 0xffd870;
  const glow = 0xfff6c8;
  return [
    b(0, 0.12, 0, 0.86, 0.24, 0.76, dk),
    b(-0.24, 0.38, 0, 0.24, 0.34, 0.28, iron),
    b(0.24, 0.38, 0, 0.24, 0.34, 0.28, iron),
    b(0, 0.8, 0, 0.72, 0.58, 0.6, mid),
    b(0, 0.8, 0.32, 0.44, 0.36, 0.08, bright),
    b(0, 0.8, 0.37, 0.2, 0.2, 0.04, glow, true),
    b(0, 1.22, 0, 0.5, 0.28, 0.44, iron),
    b(0, 1.42, 0, 0.38, 0.24, 0.34, mid),
    b(0, 1.44, 0.19, 0.28, 0.12, 0.05, bright),
    b(-0.08, 1.45, 0.22, 0.06, 0.05, 0.03, glow, true),
    b(0.08, 1.45, 0.22, 0.06, 0.05, 0.03, glow, true),
    b(0, 1.6, -0.02, 0.26, 0.1, 0.24, iron),
    b(0.3, 1.02, 0.02, 0.18, 0.46, 0.22, mid),
    b(0.44, 1.3, 0.02, 0.1, 0.5, 0.1, iron),
    b(0.44, 1.58, 0.02, 0.16, 0.16, 0.16, bright),
    b(0.44, 1.6, 0.02, 0.08, 0.08, 0.08, glow, true),
    b(-0.4, 1.0, 0.04, 0.16, 0.4, 0.2, mid),
    b(0, 0.8, -0.36, 0.48, 0.4, 0.08, dk),
  ];
})();

// --------------------------------------------------------------- LE CONTRETEMPS (espèce, v1.93)
// Duelliste de la Porte de Cuivre : bottes et tunique magenta sombre, tête à visière rose et deux longues lames claires
// croisées, prêtes à feinter puis à frapper.
const CONTRETEMPS: Vox[] = (() => {
  const dk = 0x3a1c30;
  const iron = 0x8a3a6a;
  const mid = 0xc85a98;
  const bright = 0xff8ad8;
  const glow = 0xffe8f8;
  return [
    b(0, 0.12, 0, 0.84, 0.24, 0.7, dk),
    b(-0.22, 0.4, 0.06, 0.22, 0.36, 0.26, iron),
    b(0.22, 0.4, -0.06, 0.22, 0.36, 0.26, iron),
    b(0, 0.86, 0, 0.68, 0.62, 0.56, mid),
    b(0, 0.9, 0.3, 0.4, 0.34, 0.08, bright),
    b(0, 1.28, 0, 0.54, 0.28, 0.46, iron),
    b(0, 1.48, 0, 0.4, 0.24, 0.36, mid),
    b(0, 1.5, 0.2, 0.28, 0.12, 0.05, bright),
    b(-0.08, 1.51, 0.23, 0.06, 0.05, 0.03, glow, true),
    b(0.08, 1.51, 0.23, 0.06, 0.05, 0.03, glow, true),
    b(0, 1.66, -0.02, 0.26, 0.1, 0.24, dk),
    b(-0.42, 1.04, 0.1, 0.18, 0.5, 0.22, mid),
    b(0.42, 1.04, 0.1, 0.18, 0.5, 0.22, mid),
    b(-0.72, 1.1, 0.32, 0.08, 0.08, 0.9, bright),
    b(0.72, 1.1, 0.32, 0.08, 0.08, 0.9, bright),
    b(-0.72, 1.1, 0.78, 0.12, 0.12, 0.08, glow, true),
    b(0.72, 1.1, 0.78, 0.12, 0.12, 0.08, glow, true),
    b(0, 0.86, -0.34, 0.44, 0.44, 0.08, dk),
  ];
})();

// --------------------------------------------------------------- L'ALTERNATEUR (gardien, v1.93)
// Dynamo de la Porte de Cuivre : socle de fonte, chambre de cuivre à quatre anneaux vert-de-gris, rotor central luisant,
// deux bornes d'acier, manivelle arrière et trappe pâle. Exporté à part : pool alternateurVis.
export const ALTERNATEUR_BOSS: Vox[] = (() => {
  const dk = 0x241a12;
  const iron = 0x4a3a2e;
  const copper = 0xb0703a;
  const bright = 0xfff0a0;
  const teal = 0x5af0e0;
  const pale = 0xffe8d0;
  const glow = 0xfffbe0;
  return [
    b(0, 0.14, 0, 2.2, 0.28, 2.2, dk),
    b(0, 0.42, 0, 1.8, 0.32, 1.8, iron),
    b(0, 0.86, 0, 1.5, 0.56, 1.5, copper),
    b(0, 0.9, 0.74, 0.9, 0.9, 0.1, iron),
    b(0, 0.9, 0.81, 0.62, 0.62, 0.05, bright),
    b(0, 0.9, 0.84, 0.3, 0.3, 0.04, glow, true),
    b(0, 1.22, 0, 1.3, 0.16, 1.3, teal),
    b(0, 1.5, 0, 1.2, 0.14, 1.2, teal),
    b(0, 1.78, 0, 1.1, 0.16, 1.1, teal),
    b(0, 1.96, 0, 0.9, 0.2, 0.9, copper),
    b(0, 2.14, 0, 0.5, 0.24, 0.5, iron),
    b(0, 2.28, 0, 0.26, 0.12, 0.26, bright, true),
    b(-0.94, 1.3, 0, 0.28, 0.8, 0.8, iron),
    b(0.94, 1.3, 0, 0.28, 0.8, 0.8, iron),
    b(-0.94, 1.62, 0.3, 0.14, 0.2, 0.28, bright),
    b(0.94, 1.62, 0.3, 0.14, 0.2, 0.28, bright),
    b(-0.94, 1.7, 0.4, 0.08, 0.08, 0.1, glow, true),
    b(0.94, 1.7, 0.4, 0.08, 0.08, 0.1, glow, true),
    b(0, 0.86, -0.84, 0.8, 0.4, 0.12, pale),
    b(0, 1.3, -0.72, 0.5, 0.5, 0.12, dk),
    b(0, 1.3, -0.79, 0.2, 0.2, 0.05, glow, true),
    b(0, 2.46, -0.1, 0.14, 0.5, 0.14, iron),
    b(0.18, 2.6, -0.1, 0.5, 0.12, 0.12, copper),
    b(0.42, 2.6, -0.1, 0.12, 0.3, 0.12, bright),
  ];
})();

// --------------------------------------------------------------- LE HUBLOT (gardien, v1.92)
// Fenêtre du foyer : chaudière de cuivre massive, hublot carré cerclé de fer à vitre de braise luisante et quatre verrous d'acier,
// cheminée à collerette, deux tubulures latérales à lueur cuivre, contrepoids arrière et trappe pâle.
// Exporté à part : pool hublotVis.
export const HUBLOT_BOSS: Vox[] = (() => {
  const dk = 0x2e1c0e;
  const iron = 0x4a3a2e;
  const copper = 0xb0703a;
  const bright = 0xffc070;
  const ember = 0xffe0a0;
  const pale = 0xffe8d0;
  const steel = 0xa8e8e0;
  const glow = 0xfff6d8;
  return [
    b(0, 0.14, 0, 2.3, 0.28, 2.3, dk),
    b(0, 0.44, 0, 1.9, 0.34, 1.9, iron),
    b(0, 0.86, 0, 1.7, 0.52, 1.7, copper),
    b(0, 0.9, 0, 1.4, 0.36, 1.4, dk),
    b(0, 0.9, 0.72, 1.06, 1.06, 0.14, iron),
    b(0, 0.9, 0.8, 0.84, 0.84, 0.06, bright),
    b(0, 0.9, 0.84, 0.5, 0.5, 0.05, ember, true),
    b(0, 0.9, 0.87, 0.2, 0.2, 0.04, glow, true),
    b(-0.5, 1.32, 0.8, 0.16, 0.16, 0.08, steel),
    b(0.5, 1.32, 0.8, 0.16, 0.16, 0.08, steel),
    b(-0.5, 0.48, 0.8, 0.16, 0.16, 0.08, steel),
    b(0.5, 0.48, 0.8, 0.16, 0.16, 0.08, steel),
    b(0, 1.5, 0, 1.0, 0.5, 1.0, copper),
    b(0, 1.84, 0, 1.14, 0.2, 1.14, bright),
    b(0, 2.12, 0, 0.72, 0.38, 0.72, iron),
    b(0, 2.42, 0, 0.86, 0.2, 0.86, copper),
    b(0, 2.6, 0, 0.58, 0.2, 0.58, dk),
    b(0, 2.66, 0, 0.34, 0.12, 0.34, bright, true),
    b(-1.0, 0.86, 0, 0.3, 0.92, 0.92, copper),
    b(1.0, 0.86, 0, 0.3, 0.92, 0.92, copper),
    b(-1.0, 1.26, 0.32, 0.16, 0.22, 0.3, bright),
    b(1.0, 1.26, 0.32, 0.16, 0.22, 0.3, bright),
    b(0, 1.5, -0.62, 0.9, 0.5, 0.14, dk),
    b(0, 0.86, -0.86, 0.7, 0.36, 0.12, pale),
  ];
})();

// --------------------------------------------------------------- LE NOYAU (gardien, v1.85)
// Cœur de machine sous coque : socle de fonte et de cuivre, quatre pétales de coque blindée (haut, bas, gauche, droite)
// autour d'un noyau cyan rayonnant, deux électrodes torsadées sur les côtés, anneau de verrouillage à la base et
// éclats clairs sur les pétales. Exporté à part : pool noyauVis.
export const NOYAU_BOSS: Vox[] = (() => {
  const dk = 0x14202a;
  const iron = 0x2e4452;
  const steel = 0x4e7286;
  const copper = 0xa86a3a;
  const core = 0x2a9ac0;
  const glow = 0x9ae8ff;
  const spark = 0xff9a4a;
  return [
    b(0, 0.14, 0, 2.2, 0.28, 2.2, dk),
    b(0, 0.4, 0, 1.6, 0.26, 1.6, iron),
    b(0, 0.64, 0, 1.2, 0.24, 1.2, copper),
    b(-0.7, 0.5, 0, 0.26, 0.5, 0.9, steel),
    b(0.7, 0.5, 0, 0.26, 0.5, 0.9, steel),
    b(0, 0.5, -0.7, 0.9, 0.5, 0.26, steel),
    b(0, 0.5, 0.7, 0.9, 0.5, 0.26, steel),
    // Coque : pétale supérieur, inférieur, gauche, droite.
    b(0, 2.08, 0, 1.5, 0.5, 1.3, steel),
    b(0, 2.36, 0, 1.1, 0.24, 0.96, iron),
    b(0, 0.96, 0, 1.5, 0.44, 1.3, steel),
    b(-0.74, 1.5, 0, 0.36, 1.0, 1.2, iron),
    b(0.74, 1.5, 0, 0.36, 1.0, 1.2, iron),
    b(-0.92, 1.5, 0, 0.14, 0.6, 0.7, copper),
    b(0.92, 1.5, 0, 0.14, 0.6, 0.7, copper),
    // Fentes lumineuses des pétales.
    b(0, 1.84, 0.66, 0.7, 0.08, 0.06, glow, true),
    b(0, 1.14, 0.66, 0.7, 0.08, 0.06, glow, true),
    b(0, 2.2, 0.56, 0.36, 0.08, 0.06, spark, true),
    // Noyau cyan au centre, entre les pétales.
    b(0, 1.5, 0, 0.8, 0.6, 0.8, core),
    b(0, 1.5, 0.34, 0.46, 0.44, 0.18, glow, true),
    b(0, 1.5, -0.34, 0.46, 0.44, 0.18, glow, true),
    b(-0.34, 1.5, 0, 0.18, 0.3, 0.3, glow, true),
    b(0.34, 1.5, 0, 0.18, 0.3, 0.3, glow, true),
    b(0, 1.5, 0.44, 0.2, 0.2, 0.06, 0xffffff, true),
    // Électrodes torsadées.
    b(-1.08, 1.74, 0, 0.18, 0.8, 0.18, copper),
    b(1.08, 1.74, 0, 0.18, 0.8, 0.18, copper),
    b(-1.08, 2.18, 0, 0.26, 0.16, 0.26, glow, true),
    b(1.08, 2.18, 0, 0.26, 0.16, 0.26, glow, true),
    b(-1.08, 1.36, 0, 0.26, 0.14, 0.26, steel),
    b(1.08, 1.36, 0, 0.26, 0.14, 0.26, steel),
    // Œil frontal et verrous.
    b(0, 1.5, 0.6, 0.3, 0.14, 0.12, spark, true),
    b(-1.2, 0.3, 1.0, 0.22, 0.22, 0.22, copper),
    b(1.2, 0.3, 1.0, 0.22, 0.22, 0.22, copper),
    b(-1.2, 0.3, -1.0, 0.22, 0.22, 0.22, copper),
    b(1.2, 0.3, -1.0, 0.22, 0.22, 0.22, copper),
    b(-1.2, 0.46, 1.0, 0.1, 0.1, 0.1, glow, true),
    b(1.2, 0.46, 1.0, 0.1, 0.1, 0.1, glow, true),
    b(-1.2, 0.46, -1.0, 0.1, 0.1, 0.1, glow, true),
    b(1.2, 0.46, -1.0, 0.1, 0.1, 0.1, glow, true),
  ];
})();

// --------------------------------------------------------------- LE LUSTRE (gardien, v1.84)
// Chandelier-couronne d'or : socle de marbre et de fonte, colonne dorée à joyaux, grand cercle de six bras à bougies
// lumineuses, couronne supérieure à pointes et chaîne de suspension au-dessus. Exporté à part : pool lustreVis.
export const LUSTRE_BOSS: Vox[] = (() => {
  const dk = 0x2a2418;
  const iron = 0x5a5240;
  const gold = 0xb8904a;
  const goldHi = 0xffd870;
  const ivory = 0xfff2d8;
  const glow = 0xfff0b8;
  return [
    b(0, 0.14, 0, 1.9, 0.28, 1.7, dk),
    b(0, 0.42, 0, 1.4, 0.3, 1.2, ivory),
    b(0, 0.72, 0, 1.0, 0.34, 0.9, iron),
    b(0, 1.1, 0, 0.56, 0.46, 0.56, gold),
    b(0, 1.34, 0.3, 0.36, 0.2, 0.08, goldHi),
    b(0, 1.34, 0.35, 0.16, 0.14, 0.05, glow, true),
    b(0, 1.72, 0, 0.44, 1.0, 0.44, gold),
    b(0, 1.98, 0.24, 0.24, 0.6, 0.06, goldHi),
    b(0, 1.96, 0.28, 0.12, 0.12, 0.05, glow, true),
    b(0, 2.28, 0, 0.9, 0.22, 0.9, iron),
    b(0, 2.36, 0, 3.4, 0.28, 3.4, gold),
    b(0, 2.54, 0, 3.1, 0.14, 3.1, goldHi),
    b(-1.5, 2.42, 0, 0.3, 0.44, 0.3, goldHi),
    b(1.5, 2.42, 0, 0.3, 0.44, 0.3, goldHi),
    b(0, 2.42, -1.5, 0.3, 0.44, 0.3, goldHi),
    b(0, 2.42, 1.5, 0.3, 0.44, 0.3, goldHi),
    b(-1.06, 2.42, 1.06, 0.26, 0.4, 0.26, gold),
    b(1.06, 2.42, 1.06, 0.26, 0.4, 0.26, gold),
    b(-1.5, 2.76, 0, 0.2, 0.38, 0.2, ivory),
    b(1.5, 2.76, 0, 0.2, 0.38, 0.2, ivory),
    b(0, 2.76, -1.5, 0.2, 0.38, 0.2, ivory),
    b(0, 2.76, 1.5, 0.2, 0.38, 0.2, ivory),
    b(-1.06, 2.72, 1.06, 0.18, 0.34, 0.18, ivory),
    b(1.06, 2.72, 1.06, 0.18, 0.34, 0.18, ivory),
    b(-1.5, 3.04, 0, 0.14, 0.22, 0.14, glow, true),
    b(1.5, 3.04, 0, 0.14, 0.22, 0.14, glow, true),
    b(0, 3.04, -1.5, 0.14, 0.22, 0.14, glow, true),
    b(0, 3.04, 1.5, 0.14, 0.22, 0.14, glow, true),
    b(-1.06, 2.98, 1.06, 0.12, 0.2, 0.12, glow, true),
    b(1.06, 2.98, 1.06, 0.12, 0.2, 0.12, glow, true),
    b(0, 3.1, 0, 0.7, 0.5, 0.7, goldHi),
    b(0, 3.5, 0, 0.94, 0.24, 0.94, gold),
    b(0, 3.66, 0, 0.2, 0.3, 0.2, goldHi),
    b(0, 4.0, 0, 0.1, 0.36, 0.1, iron),
    b(-0.44, 3.76, 0, 0.12, 0.26, 0.12, ivory),
    b(0.44, 3.76, 0, 0.12, 0.26, 0.12, ivory),
    b(0, 3.76, 0.44, 0.12, 0.26, 0.12, ivory),
    b(0, 3.84, 0, 0.12, 0.16, 0.12, glow, true),
    b(-0.42, 1.94, 0.22, 0.14, 0.14, 0.12, iron),
    b(0.42, 1.94, 0.22, 0.14, 0.14, 0.12, iron),
    b(-0.34, 2.0, 0.3, 0.18, 0.1, 0.06, ivory),
    b(0.34, 2.0, 0.3, 0.18, 0.1, 0.06, ivory),
    b(0, 2.46, 0, 0.24, 0.24, 0.24, goldHi),
    b(0, 2.46, 0.14, 0.12, 0.12, 0.06, glow, true),
    b(0, 2.9, 0, 0.34, 0.2, 0.34, ivory),
  ];
})();

// --------------------------------------------------------------- LA VIGIE (espèce, v1.94)
// Guetteuse du Prélude : socle de pierre sombre, cape vert-de-gris, tête à visière claire et lanterne levée dont la flamme verte
// regarde devant elle.
const VIGIE: Vox[] = (() => {
  const dk = 0x1e3a24;
  const iron = 0x3e6a4c;
  const mid = 0x6aa87c;
  const bright = 0x9fe8a0;
  const glow = 0xf0fff0;
  return [
    b(0, 0.12, 0, 0.9, 0.24, 0.8, dk),
    b(-0.22, 0.4, 0.04, 0.22, 0.36, 0.26, iron),
    b(0.22, 0.4, -0.04, 0.22, 0.36, 0.26, iron),
    b(0, 0.84, 0, 0.7, 0.6, 0.56, mid),
    b(0, 0.86, 0.3, 0.42, 0.36, 0.08, bright),
    b(0, 1.24, 0, 0.56, 0.26, 0.46, iron),
    b(0, 1.44, 0, 0.4, 0.26, 0.36, mid),
    b(0, 1.46, 0.2, 0.3, 0.12, 0.05, bright),
    b(-0.09, 1.47, 0.23, 0.07, 0.06, 0.03, glow, true),
    b(0.09, 1.47, 0.23, 0.07, 0.06, 0.03, glow, true),
    b(0, 1.62, -0.02, 0.44, 0.14, 0.42, dk),
    b(-0.44, 1.0, 0.06, 0.18, 0.48, 0.22, mid),
    b(0.44, 1.0, 0.06, 0.18, 0.48, 0.22, mid),
    b(0.5, 1.3, 0.2, 0.2, 0.24, 0.2, iron),
    b(0.5, 1.3, 0.32, 0.12, 0.16, 0.06, glow, true),
    b(-0.5, 0.74, 0.24, 0.18, 0.18, 0.18, bright),
    b(0, 0.86, -0.34, 0.44, 0.4, 0.08, dk),
  ];
})();

// --------------------------------------------------------------- LA CENDRE (espèce, v1.94)
// Braise de la Fournaise : socle de basalte, corps fendu de lave, tête à visière orange et éclats de braise aux poings.
const CENDRE: Vox[] = (() => {
  const dk = 0x3a2412;
  const ash = 0x7a5a3a;
  const mid = 0xc07038;
  const bright = 0xffb070;
  const glow = 0xfff0d8;
  return [
    b(0, 0.12, 0, 0.94, 0.24, 0.84, dk),
    b(-0.24, 0.4, 0.04, 0.24, 0.36, 0.28, ash),
    b(0.24, 0.4, -0.04, 0.24, 0.36, 0.28, ash),
    b(0, 0.86, 0, 0.76, 0.62, 0.6, mid),
    b(0, 0.9, 0.32, 0.46, 0.4, 0.08, bright),
    b(0, 1.28, 0, 0.58, 0.26, 0.48, ash),
    b(0, 1.48, 0, 0.42, 0.26, 0.36, mid),
    b(0, 1.5, 0.2, 0.3, 0.12, 0.05, bright),
    b(-0.09, 1.51, 0.23, 0.07, 0.06, 0.03, glow, true),
    b(0.09, 1.51, 0.23, 0.07, 0.06, 0.03, glow, true),
    b(0, 1.68, -0.02, 0.34, 0.16, 0.32, dk),
    b(-0.46, 1.02, 0.08, 0.2, 0.5, 0.24, mid),
    b(0.46, 1.02, 0.08, 0.2, 0.5, 0.24, mid),
    b(-0.48, 0.72, 0.24, 0.2, 0.2, 0.2, bright),
    b(0.48, 0.72, 0.24, 0.2, 0.2, 0.2, bright),
    b(-0.48, 0.72, 0.36, 0.1, 0.1, 0.05, glow, true),
    b(0.48, 0.72, 0.36, 0.1, 0.1, 0.05, glow, true),
    b(0, 0.86, -0.36, 0.46, 0.42, 0.08, dk),
  ];
})();

// --------------------------------------------------------------- LE GUET-APENS (espèce, v1.94)
// Traître de la Porte de Cuivre : cape de cuivre sombre, plastron pâle, tête à visière claire et long couteau tenu bas derrière lui.
const GUETAPENS: Vox[] = (() => {
  const dk = 0x3a2a18;
  const iron = 0x7a5a3a;
  const mid = 0xc09060;
  const bright = 0xffe0b0;
  const glow = 0xfff8e8;
  return [
    b(0, 0.12, 0, 0.86, 0.24, 0.74, dk),
    b(-0.22, 0.4, 0.06, 0.22, 0.36, 0.26, iron),
    b(0.22, 0.4, -0.06, 0.22, 0.36, 0.26, iron),
    b(0, 0.9, 0, 0.7, 0.64, 0.58, mid),
    b(0, 0.94, 0.3, 0.42, 0.36, 0.08, bright),
    b(0, 1.32, 0, 0.54, 0.28, 0.46, iron),
    b(0, 1.54, 0, 0.4, 0.24, 0.36, mid),
    b(0, 1.56, 0.2, 0.28, 0.12, 0.05, bright),
    b(-0.08, 1.57, 0.23, 0.06, 0.05, 0.03, glow, true),
    b(0.08, 1.57, 0.23, 0.06, 0.05, 0.03, glow, true),
    b(0, 1.72, -0.02, 0.32, 0.12, 0.3, dk),
    b(-0.42, 1.08, 0.06, 0.18, 0.52, 0.22, mid),
    b(0.42, 1.08, 0.06, 0.18, 0.52, 0.22, mid),
    b(0.46, 0.66, -0.3, 0.08, 0.08, 0.8, bright),
    b(0.46, 0.66, -0.72, 0.12, 0.12, 0.08, glow, true),
    b(0, 0.92, -0.36, 0.56, 0.5, 0.1, dk),
    b(-0.5, 0.8, 0.18, 0.16, 0.16, 0.16, bright),
  ];
})();

// --------------------------------------------------------------- LE LAMPADAIRE (gardien, v1.94)
// Lampadaire de la Veille : socle de pierre, fût de laiton à trois anneaux, trois bras porteurs de flammes pâles et une couronne
// de veilleuses. Exporté à part : pool lampadaireVis.
export const LAMPADAIRE_BOSS: Vox[] = (() => {
  const dk = 0x2a2018;
  const stone = 0x6a5a48;
  const brass = 0xc89a4a;
  const bright = 0xffe0a0;
  const pale = 0xfff4d0;
  const glow = 0xfffbe8;
  return [
    b(0, 0.14, 0, 2.2, 0.28, 2.2, dk),
    b(0, 0.42, 0, 1.8, 0.32, 1.8, stone),
    b(0, 0.72, 0, 1.4, 0.3, 1.4, stone),
    b(0, 0.94, 0, 0.9, 0.18, 0.9, brass),
    b(0, 1.4, 0, 0.62, 0.8, 0.62, brass),
    b(0, 1.86, 0, 0.9, 0.16, 0.9, dk),
    b(0, 2.3, 0, 0.54, 0.8, 0.54, brass),
    b(0, 2.74, 0, 0.82, 0.16, 0.82, dk),
    b(0, 3.1, 0, 0.5, 0.6, 0.5, brass),
    b(0, 3.42, 0, 0.7, 0.14, 0.7, bright, true),
    b(0, 3.64, 0, 0.44, 0.34, 0.44, pale),
    b(0, 3.86, 0, 0.24, 0.16, 0.24, glow, true),
    b(-1.0, 2.96, 0, 0.18, 0.16, 0.18, brass),
    b(1.0, 2.96, 0, 0.18, 0.16, 0.18, brass),
    b(0, 2.96, -1.0, 0.18, 0.16, 0.18, brass),
    b(0, 2.96, 1.0, 0.18, 0.16, 0.18, brass),
    b(-1.0, 3.16, 0, 0.3, 0.34, 0.3, pale),
    b(1.0, 3.16, 0, 0.3, 0.34, 0.3, pale),
    b(0, 3.16, -1.0, 0.3, 0.34, 0.3, pale),
    b(0, 3.16, 1.0, 0.3, 0.34, 0.3, pale),
    b(-1.0, 3.42, 0, 0.16, 0.2, 0.16, glow, true),
    b(1.0, 3.42, 0, 0.16, 0.2, 0.16, glow, true),
    b(0, 3.42, -1.0, 0.16, 0.2, 0.16, glow, true),
    b(0, 3.42, 1.0, 0.16, 0.2, 0.16, glow, true),
    b(0, 2.0, 0.36, 0.34, 0.34, 0.08, bright),
    b(0, 2.0, 0.41, 0.16, 0.16, 0.04, glow, true),
    b(0, 1.1, -0.34, 0.5, 0.34, 0.08, dk),
  ];
})();

// --------------------------------------------------------------- LE COFFRE (espèce, v1.95)
// Coffre-fort du Coffre : caisse d'acier sombre à bandes cyan, couvercle bombé, serrure lumineuse au centre et deux pieds griffus.
const COFFRE: Vox[] = (() => {
  const dk = 0x1c3a4a;
  const iron = 0x3e6a8c;
  const mid = 0x2e90c0;
  const bright = 0x5ac8ff;
  const glow = 0xe8f8ff;
  return [
    b(0, 0.12, 0.3, 0.34, 0.24, 0.34, dk),
    b(0.36, 0.12, 0.3, 0.3, 0.24, 0.3, dk),
    b(-0.36, 0.12, 0.3, 0.3, 0.24, 0.3, dk),
    b(0, 0.7, 0, 1.0, 0.86, 0.76, iron),
    b(0, 0.7, 0.39, 0.72, 0.6, 0.06, mid),
    b(-0.46, 0.7, 0, 0.1, 0.9, 0.8, dk),
    b(0.46, 0.7, 0, 0.1, 0.9, 0.8, dk),
    b(0, 1.2, 0, 1.04, 0.24, 0.8, mid),
    b(0, 1.36, 0, 0.82, 0.16, 0.64, iron),
    b(0, 1.46, 0, 0.5, 0.08, 0.42, bright, true),
    b(0, 0.96, 0.44, 0.22, 0.26, 0.06, bright, true),
    b(0, 0.94, 0.48, 0.08, 0.14, 0.04, glow, true),
    b(0, 0.56, 0.43, 0.3, 0.08, 0.05, dk),
    b(-0.3, 0.56, 0.43, 0.08, 0.3, 0.05, dk),
    b(0.3, 0.56, 0.43, 0.08, 0.3, 0.05, dk),
    b(-0.62, 0.7, 0.14, 0.16, 0.4, 0.24, mid),
    b(0.62, 0.7, 0.14, 0.16, 0.4, 0.24, mid),
    b(0, 0.7, -0.4, 0.8, 0.7, 0.08, dk),
  ];
})();

// --------------------------------------------------------------- LE GLAS (espèce, v1.95)
// Cloche de L'Abîme : cloche de bronze violet surmontée d'un battant, jupe évasée, lueur pâle sous le rebord.
const GLAS: Vox[] = (() => {
  const dk = 0x2a1c44;
  const iron = 0x5a4a8c;
  const mid = 0x8a70c8;
  const bright = 0xc0a0ff;
  const glow = 0xf0e8ff;
  return [
    b(0, 0.1, 0, 0.9, 0.2, 0.9, dk),
    b(0, 0.4, 0.14, 0.24, 0.34, 0.24, iron),
    b(0.24, 0.4, 0.14, 0.24, 0.34, 0.24, iron),
    b(0, 0.92, 0, 0.72, 0.7, 0.7, mid),
    b(0, 1.34, 0, 0.86, 0.22, 0.86, bright),
    b(0, 1.5, 0, 0.6, 0.16, 0.6, iron),
    b(0, 1.68, 0, 0.34, 0.24, 0.34, mid),
    b(0, 1.86, 0, 0.16, 0.16, 0.16, dk),
    b(0, 1.98, 0, 0.08, 0.14, 0.08, bright, true),
    b(0, 1.06, 0.36, 0.3, 0.3, 0.06, bright),
    b(0, 1.06, 0.4, 0.12, 0.12, 0.04, glow, true),
    b(-0.42, 0.86, 0.1, 0.16, 0.5, 0.22, mid),
    b(0.42, 0.86, 0.1, 0.16, 0.5, 0.22, mid),
    b(-0.42, 0.56, 0.18, 0.2, 0.16, 0.2, bright),
    b(0.42, 0.56, 0.18, 0.2, 0.16, 0.2, bright),
    b(0, 0.56, 0.34, 0.18, 0.22, 0.16, dk),
    b(0, 1.1, -0.36, 0.5, 0.4, 0.08, dk),
  ];
})();

// --------------------------------------------------------------- LE PANTHÉON (espèce, v1.95)
// Statue du Panthéon : marbre doré, couronne de laurier rayonnante, paume levée, socle à deux degrés.
const PANTHEON: Vox[] = (() => {
  const dk = 0x3a2e14;
  const stone = 0x8a7a5a;
  const mid = 0xd8b860;
  const bright = 0xffe08a;
  const glow = 0xfff8e0;
  return [
    b(0, 0.12, 0, 0.96, 0.24, 0.96, stone),
    b(0, 0.32, 0, 0.72, 0.18, 0.72, dk),
    b(0, 0.9, 0, 0.62, 0.96, 0.56, mid),
    b(0, 1.0, 0.3, 0.4, 0.56, 0.06, bright),
    b(0, 1.46, 0, 0.5, 0.22, 0.46, stone),
    b(0, 1.64, 0, 0.36, 0.26, 0.34, mid),
    b(0, 1.66, 0.19, 0.26, 0.1, 0.05, bright),
    b(-0.08, 1.67, 0.22, 0.06, 0.05, 0.03, glow, true),
    b(0.08, 1.67, 0.22, 0.06, 0.05, 0.03, glow, true),
    b(0, 1.84, 0, 0.62, 0.1, 0.62, bright, true),
    b(-0.26, 1.94, 0, 0.1, 0.2, 0.1, bright, true),
    b(0.26, 1.94, 0, 0.1, 0.2, 0.1, bright, true),
    b(0, 1.96, 0.26, 0.1, 0.2, 0.1, bright, true),
    b(0, 1.96, -0.26, 0.1, 0.2, 0.1, bright, true),
    b(-0.4, 1.1, 0.12, 0.18, 0.56, 0.22, mid),
    b(0.46, 1.36, 0.2, 0.18, 0.8, 0.2, mid),
    b(0.46, 1.8, 0.24, 0.24, 0.2, 0.24, bright),
    b(0.46, 1.94, 0.24, 0.12, 0.12, 0.12, glow, true),
  ];
})();

// --------------------------------------------------------------- LE REMOUS (gardien, v1.95)
// Gardien de la Dernière Porte : tourbillon de basalte violet, trois anneaux tournants, moyeu clair et œil pâle. Exporté à part : pool remousVis.
export const REMOUS_BOSS: Vox[] = (() => {
  const dk = 0x1e1430;
  const stone = 0x4a3a6a;
  const mid = 0x7a5ab8;
  const bright = 0xb46cff;
  const pale = 0xd8c0ff;
  const glow = 0xf4ecff;
  return [
    b(0, 0.12, 0, 2.4, 0.24, 2.4, dk),
    b(0, 0.4, 0, 2.0, 0.32, 2.0, stone),
    b(0, 0.66, 0, 1.5, 0.2, 1.5, mid),
    b(-0.9, 0.82, 0, 0.7, 0.14, 1.8, bright, true),
    b(0.9, 0.82, 0, 0.7, 0.14, 1.8, bright, true),
    b(0, 0.82, -0.9, 1.8, 0.14, 0.7, bright, true),
    b(0, 0.82, 0.9, 1.8, 0.14, 0.7, bright, true),
    b(0, 1.24, 0, 0.7, 0.7, 0.7, stone),
    b(-0.66, 1.5, 0, 0.5, 0.2, 1.2, mid),
    b(0.66, 1.5, 0, 0.5, 0.2, 1.2, mid),
    b(0, 1.5, -0.66, 1.2, 0.2, 0.5, mid),
    b(0, 1.5, 0.66, 1.2, 0.2, 0.5, mid),
    b(0, 1.86, 0, 0.9, 0.26, 0.9, mid),
    b(0, 2.1, 0, 0.5, 0.24, 0.5, stone),
    b(-0.86, 2.06, 0, 0.24, 0.24, 0.24, bright, true),
    b(0.86, 2.06, 0, 0.24, 0.24, 0.24, bright, true),
    b(0, 2.06, -0.86, 0.24, 0.24, 0.24, bright, true),
    b(0, 2.06, 0.86, 0.24, 0.24, 0.24, bright, true),
    b(0, 2.38, 0, 0.64, 0.3, 0.64, pale),
    b(0, 2.62, 0, 0.42, 0.2, 0.42, bright, true),
    b(0, 2.78, 0, 0.22, 0.16, 0.22, glow, true),
    b(0, 2.1, 0.42, 0.3, 0.3, 0.08, bright),
    b(0, 2.1, 0.46, 0.16, 0.16, 0.04, glow, true),
    b(-0.42, 1.24, 0.3, 0.2, 0.5, 0.2, stone),
    b(0.42, 1.24, 0.3, 0.2, 0.5, 0.2, stone),
    b(0, 1.1, -0.5, 0.7, 0.6, 0.12, dk),
    b(0, 0.66, 0, 0.9, 0.06, 0.9, pale, true),
  ];
})();

// --------------------------------------------------------------- LA PERSIENNE (espèce, v1.96)
// Persienne du Prélude : cadre d'acier sombre à lames horizontales, lueur rouge-orangé entre les lames, deux pieds.
const PERSIENNE: Vox[] = (() => {
  const dk = 0x3a1e18;
  const iron = 0x7a3a2a;
  const mid = 0xc05a3a;
  const bright = 0xff7a5a;
  const glow = 0xffd0b0;
  return [
    b(0, 0.1, 0, 0.9, 0.2, 0.5, dk),
    b(-0.34, 0.1, 0.1, 0.2, 0.2, 0.4, dk),
    b(0.34, 0.1, 0.1, 0.2, 0.2, 0.4, dk),
    b(-0.46, 1.05, 0, 0.12, 1.9, 0.42, iron),
    b(0.46, 1.05, 0, 0.12, 1.9, 0.42, iron),
    b(0, 2.0, 0, 1.04, 0.16, 0.46, mid),
    b(0, 0.98, 0.2, 0.78, 0.12, 0.06, bright, true),
    b(0, 1.26, 0.2, 0.78, 0.12, 0.06, bright, true),
    b(0, 1.54, 0.2, 0.78, 0.12, 0.06, bright, true),
    b(0, 1.82, 0.2, 0.78, 0.1, 0.06, bright, true),
    b(0, 0.72, 0.2, 0.5, 0.08, 0.05, mid),
    b(0, 1.12, 0.24, 0.5, 0.26, 0.05, glow, true),
    b(0, 1.4, 0.24, 0.5, 0.26, 0.05, glow, true),
    b(0, 1.68, 0.24, 0.42, 0.18, 0.05, glow, true),
    b(-0.52, 1.8, 0, 0.14, 0.3, 0.34, mid),
    b(0.52, 1.8, 0, 0.14, 0.3, 0.34, mid),
    b(0, 2.14, 0, 0.46, 0.14, 0.4, iron),
    b(0, 1.1, -0.24, 0.82, 1.5, 0.06, dk),
  ];
})();

// --------------------------------------------------------------- LA MONTÉE (espèce, v1.96)
// Marche du Panthéon : escalier de marbre et de pierre claire qui monte en spirale, lueur bleu pâle au sommet.
const MONTEE: Vox[] = (() => {
  const dk = 0x1c3040;
  const stone = 0x5a7a90;
  const mid = 0x8ab8d0;
  const bright = 0x9fd8ff;
  const glow = 0xe8f8ff;
  return [
    b(0, 0.1, 0, 0.96, 0.2, 0.96, dk),
    b(-0.24, 0.3, 0.22, 0.5, 0.22, 0.44, stone),
    b(0.2, 0.52, 0.14, 0.5, 0.22, 0.44, mid),
    b(-0.14, 0.74, 0.02, 0.5, 0.22, 0.44, stone),
    b(0.24, 0.96, -0.1, 0.5, 0.22, 0.44, mid),
    b(-0.18, 1.18, -0.22, 0.5, 0.22, 0.44, stone),
    b(0.16, 1.4, -0.26, 0.5, 0.22, 0.4, bright),
    b(0, 1.66, -0.18, 0.66, 0.3, 0.62, mid),
    b(0, 1.86, -0.18, 0.4, 0.14, 0.38, bright, true),
    b(0, 1.98, -0.18, 0.22, 0.12, 0.2, glow, true),
    b(-0.34, 1.6, -0.12, 0.14, 0.4, 0.16, bright, true),
    b(0.34, 1.6, -0.12, 0.14, 0.4, 0.16, bright, true),
    b(0, 1.6, 0.16, 0.44, 0.4, 0.1, bright),
    b(0, 1.6, 0.22, 0.18, 0.18, 0.06, glow, true),
    b(-0.3, 1.36, 0.08, 0.14, 0.36, 0.18, mid),
    b(0.3, 1.36, 0.08, 0.14, 0.36, 0.18, mid),
    b(0, 0.28, -0.34, 0.8, 0.24, 0.14, mid),
    b(0, 0.52, -0.36, 0.06, 0.5, 0.06, bright, true),
  ];
})();

// --------------------------------------------------------------- LE SIFFLET (espèce, v1.96)
// Sifflet de la Machine-Monde : coque d'acier vert-de-gris, sifflet à anche sur le flanc, trois évents lumineux en couronne.
const SIFFLET: Vox[] = (() => {
  const dk = 0x183a30;
  const steel = 0x2e6a5a;
  const mid = 0x3e9a80;
  const bright = 0x7dffc8;
  const glow = 0xe0fff4;
  return [
    b(0, 0.1, 0, 0.86, 0.2, 0.86, dk),
    b(0, 0.5, 0, 0.72, 0.6, 0.7, steel),
    b(0, 0.94, 0, 0.9, 0.34, 0.86, mid),
    b(0, 1.24, 0, 0.6, 0.32, 0.58, steel),
    b(0, 1.48, 0, 0.34, 0.2, 0.34, mid),
    b(0, 1.64, 0, 0.16, 0.16, 0.16, bright, true),
    b(-0.62, 1.06, 0.22, 0.34, 0.16, 0.16, mid),
    b(-0.82, 1.06, 0.22, 0.18, 0.22, 0.22, bright, true),
    b(-0.9, 1.06, 0.22, 0.08, 0.1, 0.1, glow, true),
    b(0.52, 1.08, 0.3, 0.2, 0.24, 0.12, dk),
    b(0, 1.06, 0.44, 0.42, 0.2, 0.06, bright, true),
    b(0, 1.06, 0.48, 0.2, 0.08, 0.04, glow, true),
    b(-0.34, 1.16, 0.36, 0.12, 0.12, 0.06, bright, true),
    b(0.34, 1.16, 0.36, 0.12, 0.12, 0.06, bright, true),
    b(0, 1.38, 0.3, 0.12, 0.12, 0.06, bright, true),
    b(-0.66, 0.56, 0, 0.14, 0.34, 0.5, mid),
    b(0.66, 0.56, 0, 0.14, 0.34, 0.5, mid),
    b(0, 0.86, -0.4, 0.6, 0.5, 0.06, dk),
  ];
})();

// --------------------------------------------------------------- LE CIBOIRE (gardien, v1.96)
// Gardien du Seuil de Cuivre : ciboire d'or — large pied godronné, tige à nœud, coupe profonde, couvercle bombé et croix radiante.
// Exporté à part : pool ciboireVis.
export const CIBOIRE_BOSS: Vox[] = (() => {
  const dk = 0x3a2a10;
  const bronze = 0x8a6a2a;
  const gold = 0xd8a848;
  const bright = 0xffe8a0;
  const pale = 0xfff4d0;
  const glow = 0xffffff;
  return [
    b(0, 0.12, 0, 2.2, 0.24, 2.2, dk),
    b(0, 0.36, 0, 1.7, 0.24, 1.7, bronze),
    b(0, 0.62, 0, 1.3, 0.28, 1.3, gold),
    b(-0.5, 0.72, 0, 0.36, 0.5, 0.9, bright),
    b(0.5, 0.72, 0, 0.36, 0.5, 0.9, bright),
    b(0, 0.72, -0.5, 0.9, 0.5, 0.36, bright),
    b(0, 0.72, 0.5, 0.9, 0.5, 0.36, bright),
    b(0, 1.1, 0, 0.52, 0.56, 0.52, bronze),
    b(0, 1.4, 0, 0.86, 0.2, 0.86, gold),
    b(0, 1.4, 0, 0.5, 0.24, 0.5, bright),
    b(0, 1.76, 0, 1.24, 0.54, 1.24, gold),
    b(0, 2.06, 0, 1.44, 0.14, 1.44, bright),
    b(-0.62, 1.76, 0.5, 0.16, 0.3, 0.16, pale, true),
    b(0.62, 1.76, 0.5, 0.16, 0.3, 0.16, pale, true),
    b(-0.62, 1.76, -0.5, 0.16, 0.3, 0.16, pale, true),
    b(0.62, 1.76, -0.5, 0.16, 0.3, 0.16, pale, true),
    b(0, 1.9, 0.68, 0.42, 0.3, 0.08, pale, true),
    b(0, 1.9, 0.72, 0.2, 0.16, 0.04, glow, true),
    b(0, 2.24, 0, 1.1, 0.26, 1.1, bronze),
    b(0, 2.46, 0, 0.74, 0.24, 0.74, gold),
    b(0, 2.66, 0, 0.4, 0.2, 0.4, bright, true),
    b(0, 2.86, 0, 0.16, 0.26, 0.16, bright, true),
    b(0, 3.02, 0, 0.56, 0.14, 0.16, bright, true),
    b(0, 3.02, 0, 0.16, 0.14, 0.56, bright, true),
    b(0, 3.12, 0, 0.16, 0.14, 0.16, glow, true),
    b(0, 3.02, 0.06, 0.1, 0.1, 0.1, glow, true),
    b(0, 2.3, -0.6, 0.8, 0.5, 0.08, dk),
    b(-0.9, 1.7, 0.7, 0.2, 0.44, 0.2, gold),
    b(0.9, 1.7, 0.7, 0.2, 0.44, 0.2, gold),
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
  guepe: GUEPE,
  martyr: MARTYR,
  ballista: BALISTE,
  belier: BELIER,
  tisseur: TISSEUR,
  bombardier: BOMBARDIER,
  lameur: LAMEUR,
  mineur: MINEUR,
  bobine: BOBINE,
  fouisseur: FOUISSEUR,
  sosie: SOSIE,
  aimant: AIMANT,
  carillon: CARILLON,
  fondeur: FONDEUR,
  harpon: HARPON,
  pendu: PENDU,
  ricocheur: RICOCHEUR,
  pavios: PAVIOS,
  gemeau: GEMEAU,
  ouvreur: OUVREUR,
  epine: EPINE,
  nocturne: NOCTURNE,
  rafale: RAFALE,
  souriciere: SOURICIERE,
  bouclier: BOUCLIER,
  soufflet: SOUFFLET,
  jouteur: JOUTEUR,
  jeteur: JETEUR,
  rempart: REMPART,
  ventouse: VENTOUSE,
  soudeur: SOUDEUR,
  marteleur: MARTELEUR,
  bondisseur: BONDISSEUR,
  lucarne: LUCARNE,
  tenaille: TENAILLE,
  guetteur: GUETTEUR,
  bourron: BOURRON,
  crocheteur: CROCHETEUR,
  riveteur: RIVETEUR,
  portesceau: PORTESCEAU,
  basculeur: BASCULEUR,
  clairon: CLAIRON,
  repiqueur: REPIQUEUR,
  soufflerie: SOUFFLERIE,
  clou: CLOU,
  tisserand: TISSERAND,
  prieure: PRIEURE,
  volant: VOLANT,
  sceleur: SCELLEUR,
  coulee: COULEE,
  repeteur: REPETEUR,
  perforateur: PERFORATEUR,
  accumulateur: ACCUMULATEUR,
  graveur: GRAVEUR,
  balayeur: BALAYEUR,
  cloison: CLOISON,
  miroir: MIROIR,
  loupe: LOUPE,
  peseor: PESEOR,
  soupape: SOUPAPE,
  enrayeur: ENRAYEUR,
  suintement: SUINTEMENT,
  boutoir: BOUTOIR,
  ronde: RONDE,
  mortier: MORTIER,
  chantre: CHANTRE,
  rodeur: RODEUR,
  phare: PHARE,
  pivot: PIVOT,
  entrave: ENTRAVE,
  echo: ECHO,
  ecueil: ECUEIL,
  pisteur: PISTEUR,
  eventail: EVENTAIL,
  aureole: AUREOLE,
  devin: DEVIN,
  projecteur: PROJECTEUR,
  vitrail: VITRAIL,
  bucher: BUCHER,
  dedouble: DEDOUBLE,
  trappe: TRAPPE,
  tourniquet: TOURNIQUET,
  glu: GLU,
  verglas: VERGLAS,
  voute: VOUTE,
  crible: CRIBLE,
  entonnoir: ENTONNOIR,
  bride: BRIDE,
  chapelle: CHAPELLE,
  etau: ETAU,
  argus: ARGUS,
  ciseaux: CISEAUX,
  girandole: GIRANDOLE,
  niche: NICHE,
  basilic: BASILIC,
  ressac: RESSAC,
  etreinte: ETREINTE,
  siphon: SIPHON,
  tison: TISON,
  filet: FILET,
  van: VAN,
  seve: SEVE,
  etoupe: ETOUPE,
  secousse: SECOUSSE,
  muet: MUET,
  lice: LICE,
  boulet: BOULET,
  meneur: MENEUR,
  planton: PLANTON,
  charognard: CHAROGNARD,
  feinte: FEINTE,
  rancune: RANCUNE,
  dime: DIME,
  cortege: CORTEGE,
  poigne: POIGNE,
  palet: PALET,
  nourrice: NOURRICE,
  faraud: FARAUD,
  bielle: BIELLE,
  coulis: COULIS,
  repons: REPONS,
  declic: DECLIC,
  avance: AVANCE,
  eteint: ETEINT,
  revenant: REVENANT,
  calque: CALQUE,
  baillant: BAILLANT,
  vrille: VRILLE,
  renvoi: RENVOI,
  rale: RALE,
  unique: UNIQUE,
  laminoir: LAMINOIR,
  gueuse: GUEUSE,
  carreau: CARREAU,
  blinde: BLINDE,
  nasse: NASSE,
  amorce: AMORCE,
  contretemps: CONTRETEMPS,
  vigie: VIGIE,
  cendre: CENDRE,
  guetapens: GUETAPENS,
  coffre: COFFRE,
  glas: GLAS,
  pantheon: PANTHEON,
  persienne: PERSIENNE,
  montee: MONTEE,
  sifflet: SIFFLET,
  salle: SALLE,
  sentinelle: SENTINELLE,
  target: TARGET,
};

// Accroches affichées sur la fiche d'espèce (lues dans le roster partagé).
const ROSTER_TAGS = ENEMY_ROSTER.reduce(
  (acc, entry) => {
    acc[entry.type] = entry.tag;
    return acc;
  },
  {} as Record<string, string>,
);

export const ENEMY_TAGS: Record<EnemyModelType, string> = {
  ...(ROSTER_TAGS as Record<Exclude<EnemyModelType, 'target' | 'sentinelle' | 'salle'>, string>),
  sentinelle: 'SENTINELLE — GARDIENNE DE SALLE (MINI-BOSS, HORS BESTIAIRE)',
  salle: 'BOSS DE SALLE — GARDIEN COURT (HORS BESTIAIRE)',
  target: 'CIBLE MOBILE — SALLE D’ENTRAÎNEMENT',
};

// Ré-export pratique pour les modules qui n'ont besoin que du roster typé.
export { ENEMY_ROSTER_BY_TYPE };
