// Les boss du jeu : Gabriel (zone historique) + six archetypes originaux
// (gardien, mère des larves, chœur, avare, creuset, wyrm), un par niveau,
// et le boss secret (l'Écho du Trône), réservé aux musées complets à 100 %.
// Chaque archetype a ses statistiques et répliques (bossData.ts), un sprite
// pixel-art 128×192 généré depuis son modèle voxel et un modèle 3D articulé.

import * as THREE from 'three';
import { b, dupX, makeVoxMats, shift, voxMesh, type Vox, type VoxMats } from '../engine/voxel';
import { BOSS_DEFS, type BossKind } from '../bossData';

export type { BossKind } from '../bossRoster';
export type { BossDef, BossSpecial, BossSpriteKey } from '../bossData';
export { BOSS_DEFS, BOSS_SPECIALS, BOSS_PATTERNS, bossForLevel, bossPattern } from '../bossData';

// ------------------------------------------------------ modèles voxel des boss

export interface VoxPart {
  pivot: [number, number, number];
  parts: Vox[];
}

export interface SpinnerPart extends VoxPart {
  axis: 'x' | 'y' | 'z';
  speed: number;
}

export interface BossBlueprint {
  body: Vox[];
  head?: VoxPart;
  armL?: VoxPart;
  armR?: VoxPart;
  weapon?: VoxPart;
  wingsL?: VoxPart[];
  wingsR?: VoxPart[];
  spinners?: SpinnerPart[];
  legs?: VoxPart[];
  tails?: VoxPart[];
  abdomen?: VoxPart;
}

function mirror(parts: Vox[]): Vox[] {
  return parts.map((p) => ({ ...p, x: -p.x }));
}

// ------------------------------------------------------------ WARDEN
function wardenBlueprint(): BossBlueprint {
  const iron = 0x454b55;
  const ironHi = 0x6a727e;
  const ironDk = 0x23272d;
  const rust = 0x8a4424;
  const cloth = 0x5a1c1c;
  const clothDk = 0x2e0e10;
  const gold = 0xc89038;
  const goldHi = 0xffd870;
  const glow = 0xff5a2a;
  const bone = 0xd8ccb0;

  const body: Vox[] = [
    // Jambes et cuissards.
    ...dupX([
      b(0.38, 0.14, 0.06, 0.46, 0.28, 0.66, ironDk),
      b(0.38, 0.64, 0, 0.38, 0.72, 0.46, iron),
      b(0.38, 0.52, 0.26, 0.36, 0.32, 0.12, ironHi),
      b(0.38, 0.9, 0.02, 0.48, 0.3, 0.54, rust),
      b(0.38, 0.06, 0.4, 0.48, 0.12, 0.16, ironDk),
    ]),
    // Tabard, pagne et ceinture à crâne.
    b(0, 1.05, 0.02, 0.9, 0.42, 0.62, cloth),
    b(0, 0.9, -0.28, 0.94, 0.52, 0.14, clothDk),
    b(0, 0.86, 0.36, 0.42, 0.66, 0.1, cloth),
    b(0, 0.58, 0.37, 0.46, 0.08, 0.12, gold),
    b(0, 1.3, 0.02, 1.06, 0.18, 0.76, ironDk),
    b(0, 1.3, 0.42, 0.32, 0.3, 0.12, bone),
    b(-0.08, 1.32, 0.49, 0.07, 0.06, 0.03, glow, true),
    b(0.08, 1.32, 0.49, 0.07, 0.06, 0.03, glow, true),
    b(-0.34, 1.0, 0.36, 0.12, 0.44, 0.09, ironDk),
    b(0.34, 1.04, 0.36, 0.12, 0.36, 0.09, ironDk),
    b(-0.34, 0.74, 0.38, 0.22, 0.18, 0.13, ironHi),
    b(0.34, 0.82, 0.38, 0.22, 0.18, 0.13, ironHi),
    // Torse massif, plastron et fente ardente.
    b(0, 1.78, 0.02, 1.2, 0.88, 0.84, iron),
    b(0, 1.84, 0.46, 0.88, 0.62, 0.14, ironHi),
    b(0, 1.84, 0.54, 0.15, 0.38, 0.05, glow, true),
    b(-0.34, 2.06, 0.52, 0.09, 0.09, 0.07, gold),
    b(0.34, 2.06, 0.52, 0.09, 0.09, 0.07, gold),
    b(-0.34, 1.62, 0.52, 0.09, 0.09, 0.07, gold),
    b(0.34, 1.62, 0.52, 0.09, 0.09, 0.07, gold),
    b(0, 1.42, 0.38, 0.62, 0.2, 0.14, ironDk),
    b(0, 1.56, 0.39, 0.52, 0.08, 0.12, iron),
    b(0, 1.9, -0.46, 1.0, 0.74, 0.24, ironDk),
    // Épaulières à pointes.
    ...dupX([
      b(0.9, 2.18, 0.02, 0.64, 0.52, 0.78, iron),
      b(0.94, 2.46, 0.02, 0.52, 0.14, 0.66, ironHi),
      b(1.02, 2.64, 0.0, 0.26, 0.3, 0.28, rust),
      b(1.1, 2.9, -0.02, 0.15, 0.36, 0.17, gold),
    ]),
    b(0, 2.34, 0.02, 0.52, 0.24, 0.52, ironDk),
  ];

  const head: VoxPart = {
    pivot: [0, 2.46, 0.02],
    parts: [
      b(0, 0.28, 0, 0.62, 0.58, 0.6, iron),
      b(0, 0.6, 0, 0.68, 0.1, 0.64, ironHi),
      b(0, 0.26, 0.31, 0.52, 0.46, 0.06, ironDk),
      b(0, 0.38, 0.345, 0.44, 0.075, 0.03, glow, true),
      b(0, 0.15, 0.35, 0.38, 0.15, 0.03, iron),
      ...dupX([
        b(0.42, 0.34, 0.02, 0.19, 0.36, 0.22, ironDk),
        b(0.58, 0.62, 0.02, 0.15, 0.38, 0.17, ironDk),
        b(0.74, 0.9, 0.02, 0.13, 0.28, 0.13, gold),
      ]),
      b(0, 0.68, -0.02, 0.13, 0.24, 0.5, gold),
      b(0, 0.82, -0.02, 0.09, 0.18, 0.32, goldHi),
    ],
  };

  const armLParts: Vox[] = [
    b(-0.06, -0.2, 0, 0.42, 0.56, 0.48, iron),
    b(-0.1, -0.58, 0.04, 0.36, 0.32, 0.4, rust),
    b(-0.12, -0.92, 0.1, 0.38, 0.46, 0.44, iron),
    b(-0.12, -0.76, 0.08, 0.48, 0.14, 0.52, gold),
    b(-0.14, -1.3, 0.14, 0.46, 0.36, 0.48, ironHi),
    b(-0.14, -1.48, 0.24, 0.42, 0.1, 0.2, ironDk),
    b(-0.14, -1.1, 0.44, 0.11, 0.36, 0.09, ironDk),
    b(-0.14, -1.42, 0.44, 0.18, 0.15, 0.13, ironDk),
  ];

  const armRParts: Vox[] = [
    b(0.06, -0.2, 0.02, 0.42, 0.54, 0.48, iron),
    b(0.1, -0.56, 0.08, 0.36, 0.32, 0.4, rust),
    b(0.12, -0.88, 0.18, 0.38, 0.44, 0.44, iron),
    b(0.14, -1.24, 0.28, 0.42, 0.36, 0.46, ironHi),
  ];

  const weapon: VoxPart = {
    pivot: [0.14, -1.3, 0.3],
    parts: [
      b(0, -0.5, 0.0, 0.16, 2.2, 0.16, ironDk),
      b(0, 0.66, 0, 0.26, 0.16, 0.26, gold),
      b(0, -1.8, 0, 0.74, 0.52, 0.58, iron),
      b(0, -1.8, 0.34, 0.58, 0.4, 0.1, ironHi),
      b(0, -1.8, -0.34, 0.58, 0.4, 0.1, ironHi),
      b(-0.34, -1.8, 0, 0.1, 0.58, 0.64, gold),
      b(0.34, -1.8, 0, 0.1, 0.58, 0.64, gold),
      b(0, -1.8, 0.4, 0.32, 0.09, 0.04, glow, true),
      b(0, -1.8, -0.4, 0.32, 0.09, 0.04, glow, true),
      b(0, -2.12, 0, 0.38, 0.14, 0.42, rust),
      b(0, -1.5, 0, 0.2, 0.1, 0.24, goldHi),
    ],
  };

  return {
    body,
    head,
    armL: { pivot: [-0.98, 2.12, 0.02], parts: armLParts },
    armR: { pivot: [0.98, 2.12, 0.02], parts: armRParts },
    weapon,
  };
}

// ------------------------------------------------------------ HIVE
function hiveBlueprint(): BossBlueprint {
  const chitin = 0x4a2c1e;
  const chitinHi = 0x7a4a2c;
  const chitinDk = 0x2a160f;
  const sac = 0xc85a1e;
  const sacHi = 0xffa040;
  const glow = 0xffb040;
  const slime = 0x9ab040;
  const eye = 0xff5a2a;
  const bone = 0xe0d2b0;

  // Six pattes : trois par côté, articulées autour du thorax.
  const legs: VoxPart[] = [];
  for (let i = 0; i < 3; i++) {
    const z = 0.5 - i * 0.38;
    const right: Vox[] = [
      b(0.42, 0.16, 0, 0.84, 0.22, 0.26, chitin),
      b(0.86, 0.4, 0, 0.26, 0.56, 0.26, chitinHi),
      b(1.04, 0.02, 0, 0.2, 0.62, 0.2, chitin),
      b(1.1, -0.38, 0, 0.14, 0.3, 0.14, bone),
    ];
    legs.push({ pivot: [0.56, 1.58, z], parts: right });
    legs.push({ pivot: [-0.56, 1.58, z], parts: mirror(right) });
  }

  const body: Vox[] = [
    // Thorax et plaque dorsale.
    b(0, 1.66, 0.2, 1.34, 1.02, 1.32, chitin),
    b(0, 1.98, 0.0, 1.04, 0.5, 1.04, chitinDk),
    b(0, 1.42, 0.74, 0.92, 0.62, 0.42, chitinHi),
    b(0, 1.38, 0.96, 0.6, 0.38, 0.1, slime, true),
    // Collerette de pointes.
    ...dupX([
      b(0.52, 2.2, 0.46, 0.17, 0.52, 0.17, bone),
      b(0.72, 2.0, 0.2, 0.17, 0.42, 0.17, bone),
    ]),
    b(0, 2.24, -0.1, 0.2, 0.5, 0.24, bone),
  ];

  const head: VoxPart = {
    pivot: [0, 1.38, 0.86],
    parts: [
      b(0, 0, 0.06, 0.84, 0.56, 0.64, chitin),
      b(0, 0.2, 0.32, 0.58, 0.34, 0.16, chitinHi),
      ...dupX([
        b(0.15, 0.13, 0.4, 0.11, 0.1, 0.05, eye, true),
        b(0.28, 0.02, 0.35, 0.08, 0.08, 0.05, eye, true),
        b(0.21, 0.25, 0.35, 0.07, 0.06, 0.05, glow, true),
        b(0.27, -0.22, 0.36, 0.17, 0.36, 0.22, chitinHi),
        b(0.21, -0.46, 0.5, 0.13, 0.24, 0.17, bone),
        b(0.32, -0.06, 0.52, 0.11, 0.15, 0.13, slime, true),
        b(0.44, -0.08, 0.12, 0.13, 0.32, 0.13, chitinDk),
      ]),
    ],
  };

  const abdomen: VoxPart = {
    pivot: [0, 1.6, -0.86],
    parts: [
      b(0, 0, -0.4, 1.74, 1.54, 1.74, sac),
      b(0, 0.8, -0.44, 1.34, 0.16, 1.34, sacHi),
      b(0, 0.42, -0.4, 1.78, 0.15, 1.78, chitinDk),
      b(0, -0.08, -0.4, 1.8, 0.15, 1.8, chitinDk),
      b(0, -0.58, -0.4, 1.7, 0.15, 1.7, chitinDk),
      b(0, 0.12, -1.3, 0.52, 0.84, 0.07, sacHi, true),
      b(0.52, 0.12, -1.26, 0.09, 0.52, 0.06, glow, true),
      b(-0.52, 0.12, -1.26, 0.09, 0.52, 0.06, glow, true),
      b(0.42, -0.5, -1.06, 0.32, 0.32, 0.15, glow, true),
      b(-0.36, -0.34, -1.14, 0.24, 0.24, 0.13, glow, true),
      b(0, 0.96, -0.5, 0.13, 0.44, 0.13, bone),
      b(0.4, 0.94, -0.4, 0.12, 0.34, 0.12, bone),
      b(-0.4, 0.94, -0.4, 0.12, 0.34, 0.12, bone),
    ],
  };

  return { body, head, abdomen, legs };
}

// ------------------------------------------------------------ CHOIR
function choirBlueprint(): BossBlueprint {
  const robe = 0x1c2a52;
  const robeDk = 0x0f1730;
  const robeHi = 0x2e4278;
  const gold = 0xe8b83a;
  const goldHi = 0xffeaa0;
  const goldDk = 0x9a6a1e;
  const mask = 0xf0e0b0;
  const glow = 0x6ad8ff;
  const blade = 0xdfe8ff;

  const body: Vox[] = [
    // Robe en cône, ourlet et étole.
    b(0, 0.78, 0, 1.52, 0.6, 1.24, robeDk),
    b(0, 1.34, 0, 1.28, 0.52, 1.02, robe),
    b(0, 1.84, 0, 1.02, 0.52, 0.86, robe),
    b(0, 2.3, 0, 0.88, 0.46, 0.72, robeHi),
    b(0, 0.46, 0, 1.6, 0.12, 1.32, goldDk),
    b(0, 1.5, 0.44, 0.34, 1.3, 0.1, gold),
    b(0, 1.5, 0.5, 0.14, 1.1, 0.05, glow, true),
    b(0, 1.74, 0, 1.06, 0.16, 0.9, goldDk),
    b(0, 1.74, 0.47, 0.22, 0.22, 0.1, glow, true),
    // Col, épaulières dorées.
    b(0, 2.58, 0, 0.94, 0.3, 0.82, gold),
    b(0, 2.52, 0.38, 0.52, 0.2, 0.12, goldHi),
    ...dupX([
      b(0.64, 2.42, 0, 0.44, 0.3, 0.58, robeHi),
      b(0.68, 2.6, 0, 0.36, 0.12, 0.46, gold),
      b(0.82, 2.78, 0, 0.13, 0.24, 0.13, goldHi),
    ]),
    // Voile dans le dos.
    b(0, 1.8, -0.5, 0.5, 1.4, 0.16, robeDk),
    b(0, 1.2, -0.62, 0.36, 0.7, 0.12, robe),
  ];

  const head: VoxPart = {
    pivot: [0, 2.7, 0.05],
    parts: [
      b(0, 0.02, 0, 0.38, 0.2, 0.38, goldDk),
      b(0, 0.38, 0.04, 0.54, 0.62, 0.46, mask),
      b(0, 0.38, 0.28, 0.42, 0.52, 0.08, gold),
      b(0, 0.54, 0.33, 0.46, 0.1, 0.06, goldHi),
      b(-0.11, 0.42, 0.34, 0.13, 0.065, 0.04, glow, true),
      b(0.11, 0.42, 0.34, 0.13, 0.065, 0.04, glow, true),
      b(0, 0.2, 0.33, 0.17, 0.045, 0.04, glow, true),
      // Mitre à pointes.
      b(0, 0.82, 0, 0.68, 0.3, 0.52, gold),
      b(-0.24, 1.08, 0, 0.13, 0.3, 0.11, goldHi),
      b(0, 1.2, 0, 0.15, 0.46, 0.13, goldHi),
      b(0.24, 1.08, 0, 0.13, 0.3, 0.11, goldHi),
      b(0, 0.84, 0.28, 0.15, 0.15, 0.07, glow, true),
      // Voile derrière la tête.
      b(0, 0.46, -0.28, 0.62, 0.94, 0.15, robeDk),
    ],
  };

  const sleeve = (side: number): VoxPart => ({
    pivot: [side * 0.62, 2.32, 0.05],
    parts: [
      b(side * 0.2, -0.2, 0, 0.36, 0.62, 0.42, robe),
      b(side * 0.34, -0.66, 0.06, 0.36, 0.52, 0.44, robeHi),
      b(side * 0.44, -0.98, 0.1, 0.38, 0.2, 0.46, gold),
      b(side * 0.46, -1.18, 0.16, 0.25, 0.21, 0.27, glow, true),
    ],
  });

  // Auréole dorée tournante derrière la tête.
  const haloParts: Vox[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    haloParts.push(b(Math.cos(a) * 0.86, Math.sin(a) * 0.86, 0, 0.17, 0.17, 0.11, i % 2 === 0 ? gold : goldHi, i % 2 === 1));
  }
  const halo: SpinnerPart = { pivot: [0, 3.0, -0.36], parts: haloParts, axis: 'z', speed: 2.6 };

  // Lames orbitales autour du corps.
  const blades: Vox[] = [];
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    const x = Math.cos(a) * 1.95;
    const z = Math.sin(a) * 1.95;
    blades.push(
      b(x, 0.2, z, 0.2, 1.5, 0.2, blade),
      b(x, 1.04, z, 0.15, 0.22, 0.15, glow, true),
      b(x, -0.66, z, 0.32, 0.13, 0.32, gold),
    );
  }
  const orbit: SpinnerPart = { pivot: [0, 2.0, 0], parts: blades, axis: 'y', speed: 1.5 };

  // Deux petites lames plus proches, contrarotatives.
  const blades2: Vox[] = [];
  for (let i = 0; i < 2; i++) {
    const a = i * Math.PI + Math.PI / 2;
    const x = Math.cos(a) * 1.25;
    const z = Math.sin(a) * 1.25;
    blades2.push(
      b(x, -0.5, z, 0.18, 1.1, 0.18, blade),
      b(x, 0.14, z, 0.14, 0.2, 0.14, glow, true),
      b(x, -1.12, z, 0.28, 0.12, 0.28, gold),
    );
  }
  const orbit2: SpinnerPart = { pivot: [0, 2.95, 0], parts: blades2, axis: 'y', speed: -2.2 };

  return {
    body,
    head,
    armL: sleeve(-1),
    armR: sleeve(1),
    spinners: [halo, orbit, orbit2],
  };
}

// ------------------------------------------------------------ MISER
function miserBlueprint(): BossBlueprint {
  const gold = 0xdfae3c;
  const goldHi = 0xffe27a;
  const goldDk = 0x94661c;
  const teal = 0x1e5a66;
  const tealHi = 0x3a9aa8;
  const dark = 0x2a2016;
  const glow = 0xffe27a;
  const cyan = 0x7af0ff;
  const cloth = 0x3a2a1c;

  const body: Vox[] = [
    ...dupX([
      b(0.44, 0.16, 0.06, 0.52, 0.32, 0.7, dark),
      b(0.44, 0.62, 0, 0.46, 0.62, 0.54, goldDk),
      b(0.44, 0.6, 0.31, 0.38, 0.3, 0.12, gold),
      b(0.44, 0.92, 0.02, 0.56, 0.24, 0.62, teal),
    ]),
    // Pagne de pièces.
    b(0, 1.1, 0.02, 1.02, 0.36, 0.74, cloth),
    b(-0.36, 0.92, 0.4, 0.22, 0.22, 0.08, gold),
    b(-0.12, 0.9, 0.42, 0.22, 0.22, 0.08, goldHi),
    b(0.12, 0.92, 0.42, 0.22, 0.22, 0.08, goldDk),
    b(0.36, 0.9, 0.4, 0.22, 0.22, 0.08, gold),
    // Ventre rond à fente de coffre-fort.
    b(0, 1.56, 0.06, 1.36, 0.62, 1.08, gold),
    b(0, 1.58, 0.63, 0.88, 0.46, 0.1, goldDk),
    b(0, 1.58, 0.69, 0.52, 0.09, 0.05, glow, true),
    b(0, 1.56, 0.7, 0.15, 0.22, 0.06, dark),
    // Torse, plastron de jade et gemmes.
    b(0, 2.18, 0.02, 1.58, 0.72, 1.08, gold),
    b(0, 2.58, 0.02, 1.42, 0.16, 0.96, goldHi),
    b(0, 2.2, 0.59, 1.02, 0.5, 0.1, teal),
    b(0, 2.2, 0.64, 0.8, 0.1, 0.04, tealHi),
    b(-0.3, 2.2, 0.65, 0.15, 0.15, 0.05, cyan, true),
    b(0.3, 2.2, 0.65, 0.15, 0.15, 0.05, cyan, true),
    b(0, 2.2, 0.66, 0.16, 0.16, 0.05, glow, true),
    // Chaînes d'or.
    b(-0.52, 2.56, 0.52, 0.17, 0.2, 0.11, goldHi),
    b(-0.24, 2.44, 0.58, 0.17, 0.2, 0.11, goldHi),
    b(0.24, 2.44, 0.58, 0.17, 0.2, 0.11, goldHi),
    b(0.52, 2.56, 0.52, 0.17, 0.2, 0.11, goldHi),
    // Épaulières en piles de pièces.
    ...dupX([
      b(1.02, 2.52, 0.02, 0.62, 0.46, 0.74, goldDk),
      b(1.04, 2.8, 0.02, 0.52, 0.14, 0.62, gold),
      b(1.02, 2.96, 0.02, 0.36, 0.16, 0.44, goldHi),
      b(1.02, 3.1, 0.02, 0.22, 0.12, 0.28, gold),
    ]),
    b(0, 2.74, 0.06, 0.5, 0.22, 0.5, goldDk),
  ];

  const head: VoxPart = {
    pivot: [0, 2.82, 0.06],
    parts: [
      b(0, 0.3, 0, 0.74, 0.64, 0.64, gold),
      b(0, 0.3, 0.34, 0.58, 0.5, 0.08, goldDk),
      b(0, 0.32, 0.4, 0.36, 0.36, 0.08, gold),
      b(0, 0.32, 0.46, 0.15, 0.15, 0.08, dark),
      b(-0.22, 0.4, 0.4, 0.1, 0.075, 0.04, cyan, true),
      b(0.22, 0.4, 0.4, 0.1, 0.075, 0.04, cyan, true),
      b(0, 0.7, 0, 0.62, 0.13, 0.56, goldHi),
      b(-0.2, 0.86, 0, 0.15, 0.22, 0.15, gold),
      b(0, 0.94, 0, 0.17, 0.32, 0.17, goldHi),
      b(0.2, 0.86, 0, 0.15, 0.22, 0.15, gold),
    ],
  };

  const armL: VoxPart = {
    pivot: [-1.28, 2.44, 0.02],
    parts: [
      b(-0.1, -0.24, 0, 0.48, 0.6, 0.54, gold),
      b(-0.16, -0.64, 0.04, 0.42, 0.3, 0.46, goldDk),
      b(-0.2, -1.0, 0.1, 0.46, 0.46, 0.52, gold),
      // Bouclier-balance.
      b(-0.36, -1.16, 0.36, 1.04, 1.04, 0.13, goldDk),
      b(-0.36, -1.16, 0.45, 0.8, 0.8, 0.08, teal),
      b(-0.36, -1.16, 0.5, 0.17, 0.46, 0.05, goldHi),
      b(-0.36, -1.16, 0.51, 0.46, 0.16, 0.05, goldHi),
      b(-0.36, -1.16, 0.52, 0.26, 0.26, 0.05, glow, true),
    ],
  };

  const armR: VoxPart = {
    pivot: [1.28, 2.44, 0.02],
    parts: [
      b(0.1, -0.22, 0, 0.48, 0.56, 0.54, gold),
      b(0.16, -0.6, 0.04, 0.42, 0.3, 0.46, goldDk),
    ],
  };

  // Canon doré tenu par le bras droit.
  const weapon: VoxPart = {
    pivot: [0.2, -0.86, 0.24],
    parts: [
      b(0, 0, 0, 0.54, 0.52, 0.92, goldDk),
      b(0, 0, 0.66, 0.44, 0.44, 0.46, gold),
      b(0, 0, 0.93, 0.36, 0.36, 0.12, dark),
      b(0, 0, 0.99, 0.24, 0.24, 0.05, glow, true),
      b(0, -0.3, 0.12, 0.32, 0.13, 0.52, gold),
      b(0, 0.3, -0.1, 0.2, 0.1, 0.3, tealHi),
    ],
  };

  // Anneaux de pièces tournants autour de la taille.
  const coins: Vox[] = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    coins.push(
      b(Math.cos(a) * 1.4, 0, Math.sin(a) * 1.4, 0.34, 0.34, 0.12, i % 2 === 0 ? gold : goldHi),
      b(Math.cos(a) * 1.4, 0, Math.sin(a) * 1.4, 0.18, 0.18, 0.16, goldDk),
    );
  }
  const ring: SpinnerPart = { pivot: [0, 1.95, 0], parts: coins, axis: 'y', speed: 1.7 };

  const bigCoin: Vox[] = [
    b(0, 0, 0, 0.9, 0.9, 0.14, goldHi),
    b(0, 0, 0.08, 0.56, 0.56, 0.07, goldDk),
    b(0, 0, 0.13, 0.26, 0.26, 0.06, glow, true),
  ];
  const coinSpinner: SpinnerPart = { pivot: [0, 2.3, -0.86], parts: bigCoin, axis: 'z', speed: -2.4 };

  return { body, head, armL, armR, weapon, spinners: [ring, coinSpinner] };
}

// ------------------------------------------------------------ CRUCIBLE
function crucibleBlueprint(): BossBlueprint {
  const iron = 0x2e2a28;
  const ironHi = 0x4a423e;
  const ironDk = 0x181514;
  const rust = 0x8a4424;
  const glow = 0xff7a20;
  const hot = 0xffe0a0;
  const ember = 0xffb040;
  const brass = 0xb88030;
  const soot = 0x1a0f0a;

  const body: Vox[] = [
    ...dupX([
      b(0.48, 0.16, 0.06, 0.58, 0.32, 0.74, ironDk),
      b(0.48, 0.64, 0, 0.5, 0.66, 0.58, iron),
      b(0.48, 0.66, 0.33, 0.42, 0.34, 0.12, ironHi),
      b(0.48, 0.4, 0.0, 0.53, 0.075, 0.61, glow, true),
    ]),
    b(0, 1.12, 0.02, 1.18, 0.38, 0.88, ironDk),
    b(0, 1.3, 0.02, 1.26, 0.16, 0.94, ironHi),
    b(-0.44, 1.3, 0.5, 0.11, 0.11, 0.06, brass),
    b(0.44, 1.3, 0.5, 0.11, 0.11, 0.06, brass),
    // Foyer central : cadre, gouffre incandescent, grille.
    b(0, 2.0, 0.02, 1.52, 1.08, 1.08, iron),
    b(0, 2.0, 0.57, 0.92, 0.74, 0.12, soot),
    b(0, 2.0, 0.61, 0.76, 0.58, 0.07, glow, true),
    b(0, 1.94, 0.645, 0.42, 0.36, 0.06, hot, true),
    b(-0.24, 2.0, 0.68, 0.07, 0.72, 0.05, ironDk),
    b(0.24, 2.0, 0.68, 0.07, 0.72, 0.05, ironDk),
    b(0, 2.0, 0.68, 0.92, 0.07, 0.05, ironDk),
    b(0, 1.72, 0.69, 0.74, 0.1, 0.045, ember, true),
    b(0, 2.56, 0.02, 1.6, 0.15, 1.12, ironHi),
    ...dupX([
      b(0.7, 2.52, 0.52, 0.17, 0.17, 0.1, brass),
      b(0.7, 1.5, 0.52, 0.17, 0.17, 0.1, brass),
      b(0.58, 1.95, 0.53, 0.075, 0.56, 0.05, glow, true),
    ]),
    b(0, 2.0, -0.5, 1.3, 0.86, 0.26, ironDk),
    // Épaulières-cheminées.
    ...dupX([
      b(0.94, 2.2, 0.02, 0.62, 0.5, 0.68, rust),
      b(0.94, 2.66, 0.0, 0.44, 0.74, 0.48, iron),
      b(0.94, 3.08, 0.0, 0.54, 0.16, 0.58, ironHi),
      b(0.94, 3.2, 0.0, 0.38, 0.12, 0.4, glow, true),
      b(0.94, 3.34, 0.0, 0.22, 0.14, 0.24, ember, true),
    ]),
    b(0, 2.72, 0.12, 0.56, 0.22, 0.54, ironDk),
  ];

  const head: VoxPart = {
    pivot: [0, 2.7, 0.12],
    parts: [
      b(0, 0.24, 0, 0.68, 0.46, 0.58, iron),
      b(0, 0.28, 0.31, 0.52, 0.32, 0.08, ironHi),
      b(-0.15, 0.3, 0.36, 0.13, 0.075, 0.04, hot, true),
      b(0.15, 0.3, 0.36, 0.13, 0.075, 0.04, hot, true),
      b(0, 0.11, 0.34, 0.32, 0.085, 0.045, glow, true),
      b(-0.09, 0.11, 0.37, 0.04, 0.1, 0.03, ironDk),
      b(0.09, 0.11, 0.37, 0.04, 0.1, 0.03, ironDk),
      ...dupX([
        b(0.38, 0.38, 0, 0.17, 0.32, 0.21, ironDk),
        b(0.48, 0.62, 0, 0.13, 0.3, 0.15, brass),
      ]),
      b(0, 0.52, 0, 0.52, 0.1, 0.46, ironDk),
    ],
  };

  const armLParts: Vox[] = [
    b(-0.08, -0.22, 0, 0.48, 0.56, 0.52, iron),
    b(-0.14, -0.62, 0.04, 0.42, 0.32, 0.46, rust),
    b(-0.16, -0.96, 0.1, 0.48, 0.46, 0.52, iron),
    b(-0.18, -1.34, 0.14, 0.64, 0.46, 0.64, ironHi),
    b(-0.18, -1.34, 0.48, 0.42, 0.11, 0.05, glow, true),
  ];

  const armRParts: Vox[] = [
    b(0.08, -0.2, 0.02, 0.48, 0.54, 0.52, iron),
    b(0.14, -0.58, 0.08, 0.42, 0.32, 0.46, rust),
    b(0.16, -0.9, 0.18, 0.48, 0.44, 0.52, iron),
    b(0.18, -1.26, 0.28, 0.52, 0.42, 0.56, ironHi),
  ];

  const weapon: VoxPart = {
    pivot: [0.18, -1.34, 0.3],
    parts: [
      b(0, -0.4, 0.1, 0.19, 1.5, 0.19, ironDk),
      b(0, -1.16, 0.1, 0.94, 0.58, 0.74, iron),
      b(0, -1.16, 0.5, 0.68, 0.13, 0.06, glow, true),
      b(-0.52, -1.16, 0.1, 0.13, 0.46, 0.54, brass),
      b(0.52, -1.16, 0.1, 0.13, 0.46, 0.54, brass),
      b(0, -1.54, 0.1, 0.42, 0.18, 0.42, rust),
      b(0, -0.72, 0.1, 0.3, 0.12, 0.3, brass),
    ],
  };

  // Braises en orbite autour des cheminées.
  const embersParts: Vox[] = [];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    embersParts.push(b(Math.cos(a) * 1.3, Math.sin(i * 1.3) * 0.3, Math.sin(a) * 1.3, 0.17, 0.17, 0.17, i % 2 === 0 ? ember : hot, true));
  }
  const embers: SpinnerPart = { pivot: [0, 3.4, 0], parts: embersParts, axis: 'y', speed: 1.9 };

  return {
    body,
    head,
    armL: { pivot: [-1.1, 2.38, 0.02], parts: armLParts },
    armR: { pivot: [1.1, 2.38, 0.02], parts: armRParts },
    weapon,
    spinners: [embers],
  };
}

// ------------------------------------------------------------ WYRM
function wyrmBlueprint(): BossBlueprint {
  const scale = 0x3a1410;
  const scaleHi = 0x7a2a1a;
  const scaleDk = 0x220c09;
  const belly = 0xc85a22;
  const bellyHi = 0xf08a3a;
  const bone = 0xe8d0a0;
  const wing = 0xa8261a;
  const wingDk = 0x5c1410;
  const wingHi = 0xff6a20;
  const glow = 0xffb040;
  const fire = 0xff7a20;

  const body: Vox[] = [
    // Torse, poitrail et dos.
    b(0, 1.72, 0.1, 1.0, 0.92, 1.5, scale),
    b(0, 1.58, 0.6, 0.72, 0.62, 0.26, belly),
    b(0, 1.62, 0.76, 0.52, 0.42, 0.1, bellyHi),
    b(0, 2.24, 0, 0.82, 0.26, 1.32, scaleDk),
    b(0, 2.46, -0.3, 0.15, 0.3, 0.24, bone),
    b(0, 2.44, -0.66, 0.14, 0.26, 0.2, bone),
    b(0, 2.34, -0.98, 0.12, 0.2, 0.18, bone),
    b(0, 1.4, -0.34, 0.7, 0.3, 0.6, belly),
    // Cou.
    b(0, 2.34, 0.58, 0.56, 0.72, 0.56, scale),
    b(0, 2.28, 0.86, 0.42, 0.54, 0.14, belly),
    b(0, 2.52, 0.5, 0.46, 0.2, 0.4, scaleHi),
  ];

  const head: VoxPart = {
    pivot: [0, 2.76, 0.86],
    parts: [
      b(0, 0.1, 0.18, 0.62, 0.48, 0.68, scale),
      b(0, 0.38, 0.14, 0.48, 0.1, 0.52, scaleHi),
      b(0, -0.04, 0.6, 0.44, 0.28, 0.38, scaleHi),
      b(-0.11, 0.05, 0.8, 0.075, 0.055, 0.04, glow, true),
      b(0.11, 0.05, 0.8, 0.075, 0.055, 0.04, glow, true),
      b(0, -0.26, 0.48, 0.4, 0.15, 0.46, belly),
      b(0, -0.13, 0.54, 0.31, 0.1, 0.4, fire, true),
      b(-0.15, -0.13, 0.73, 0.075, 0.22, 0.07, bone),
      b(0.15, -0.13, 0.73, 0.075, 0.22, 0.07, bone),
      b(0.21, 0.17, 0.44, 0.11, 0.075, 0.04, glow, true),
      b(-0.21, 0.17, 0.44, 0.11, 0.075, 0.04, glow, true),
      // Cornes recourbées.
      ...dupX([
        b(0.27, 0.38, 0, 0.17, 0.25, 0.19, scaleDk),
        b(0.39, 0.64, -0.16, 0.15, 0.42, 0.17, bone),
        b(0.49, 0.9, -0.34, 0.11, 0.3, 0.13, bone),
      ]),
      b(0, 0.52, -0.1, 0.11, 0.27, 0.31, bone),
      b(0, 0.44, -0.36, 0.11, 0.21, 0.25, bone),
    ],
  };

  const armL: VoxPart = {
    pivot: [-0.56, 2.02, 0.46],
    parts: [
      b(-0.16, -0.16, 0.1, 0.25, 0.46, 0.25, scale),
      b(-0.22, -0.44, 0.3, 0.23, 0.21, 0.27, scaleHi),
      b(-0.31, -0.55, 0.44, 0.065, 0.17, 0.065, bone),
      b(-0.22, -0.57, 0.46, 0.065, 0.19, 0.065, bone),
      b(-0.13, -0.55, 0.44, 0.065, 0.17, 0.065, bone),
    ],
  };
  const armR: VoxPart = {
    pivot: [0.56, 2.02, 0.46],
    parts: mirror(armL.parts),
  };

  // Ailes de chauve-souris enflammées (posées déployées, animées ensuite).
  const wingRParts: Vox[] = [
    b(0.5, 0.42, 0, 1.0, 0.2, 0.25, scaleDk),
    b(1.12, 0.72, 0, 0.23, 0.72, 0.23, scaleDk),
    b(1.52, 0.1, 0, 0.17, 1.72, 0.17, scaleDk),
    b(1.0, -0.4, 0, 0.15, 1.6, 0.15, scaleDk),
    b(0.5, -0.32, 0, 0.13, 1.24, 0.13, scaleDk),
    b(1.26, 0.28, 0, 1.0, 1.0, 0.1, wing),
    b(1.3, -0.62, 0, 0.86, 0.8, 0.09, wingDk),
    b(0.72, -0.92, 0, 0.86, 0.82, 0.09, wing),
    b(0.56, -0.3, 0, 0.5, 0.5, 0.085, wingDk),
    b(1.52, 1.02, 0, 0.12, 0.26, 0.12, glow, true),
    b(1.7, 0.5, 0, 0.1, 0.2, 0.1, wingHi, true),
    b(0.9, 1.0, 0, 0.12, 0.22, 0.12, wingHi, true),
  ];
  const wingsL: VoxPart[] = [{ pivot: [-0.42, 2.32, 0.12], parts: mirror(wingRParts) }];
  const wingsR: VoxPart[] = [{ pivot: [0.42, 2.32, 0.12], parts: wingRParts }];

  // Queue articulée en trois segments (pivots relatifs au segment précédent).
  const tails: VoxPart[] = [
    {
      pivot: [0, 1.34, -0.72],
      parts: [
        b(0, -0.06, -0.5, 0.58, 0.52, 1.0, scale),
        b(0, 0.2, -0.5, 0.18, 0.2, 0.84, scaleDk),
        b(0, -0.34, -0.5, 0.42, 0.1, 0.9, belly),
        b(0, 0.34, -0.4, 0.14, 0.22, 0.24, bone),
      ],
    },
    {
      pivot: [0, -0.16, -1.0],
      parts: [
        b(0, 0, -0.42, 0.42, 0.4, 0.9, scale),
        b(0, 0.24, -0.36, 0.13, 0.2, 0.3, bone),
        b(0, -0.22, -0.42, 0.3, 0.08, 0.8, belly),
        b(0, 0.06, -0.42, 0.14, 0.14, 0.76, scaleDk),
      ],
    },
    {
      pivot: [0, -0.08, -0.84],
      parts: [
        b(0, 0, -0.4, 0.28, 0.27, 0.84, scaleHi),
        b(0, 0.03, -0.92, 0.32, 0.32, 0.32, glow, true),
        b(0, 0.03, -1.14, 0.2, 0.2, 0.18, fire, true),
      ],
    },
  ];

  return { body, head, armL, armR, wingsL, wingsR, tails };
}

// ------------------------------------------------------------ SECRET (L'ÉCHO DU TRÔNE)
// Roi d'obsidienne couronné, né du musée complet : armure noire et or, braise violette,
// grande couronne à pointes, ailes d'or et de lumière, sceptre à cristal et éclats en orbite.
function secretBlueprint(): BossBlueprint {
  const obs = 0x1c1a28;
  const obsHi = 0x35304e;
  const iron = 0x55506e;
  const gold = 0xd8a848;
  const goldHi = 0xffe08a;
  const violet = 0x6a34b8;
  const violetHi = 0xb478ff;
  const glow = 0xe2b8ff;
  const crimson = 0x8a1c3a;
  const bone = 0xe0d4bc;

  const body: Vox[] = [
    // Jambes et cuissards d'obsidienne.
    ...dupX([
      b(0.34, 0.12, 0.08, 0.5, 0.24, 0.78, obsHi),
      b(0.34, 0.5, 0, 0.42, 0.8, 0.56, obs),
      b(0.34, 0.5, 0.26, 0.26, 0.6, 0.1, iron),
      b(0.34, 0.84, 0.24, 0.46, 0.28, 0.24, gold),
      b(0.34, 0.18, 0.36, 0.34, 0.1, 0.14, goldHi),
    ]),
    // Ceinture, tabard pourpre et pagne.
    b(0, 1.16, 0, 1.04, 0.3, 0.72, gold),
    b(0, 1.22, 0.3, 0.34, 0.34, 0.16, violet, true),
    b(0, 0.86, 0.26, 0.5, 0.72, 0.1, crimson),
    b(0, 0.86, -0.32, 0.58, 0.84, 0.1, crimson),
    b(0, 0.64, 0.32, 0.26, 0.3, 0.06, gold),
    // Torse et plastron.
    b(0, 1.72, 0, 1.12, 0.92, 0.76, obs),
    b(0, 1.82, 0.34, 0.82, 0.62, 0.16, iron),
    ...dupX([b(0.3, 1.96, 0.4, 0.32, 0.2, 0.12, gold), b(0.42, 1.7, 0.34, 0.14, 0.3, 0.14, obsHi)]),
    b(0, 1.45, 0.3, 0.64, 0.12, 0.16, obsHi),
    b(0, 1.32, 0.28, 0.52, 0.1, 0.14, obsHi),
    b(0, 1.78, 0.42, 0.42, 0.42, 0.08, gold),
    b(0, 1.78, 0.46, 0.24, 0.24, 0.1, glow, true),
    // Épaulières à pointes dorées.
    ...dupX([
      b(0.74, 2.12, 0.02, 0.52, 0.38, 0.76, obsHi),
      b(0.86, 2.36, 0.02, 0.22, 0.36, 0.3, gold),
      b(1.0, 2.6, 0.0, 0.14, 0.32, 0.18, goldHi),
      b(0.68, 2.24, 0.3, 0.3, 0.2, 0.2, gold),
    ]),
    // Col haut et dos.
    b(0, 2.24, -0.12, 0.74, 0.4, 0.56, obsHi),
    ...dupX([b(0.36, 2.48, -0.12, 0.16, 0.36, 0.3, gold)]),
    b(0, 1.9, -0.44, 1.0, 0.74, 0.22, obs),
  ];

  const head: VoxPart = {
    pivot: [0, 2.46, 0.04],
    parts: [
      b(0, 0.12, 0, 0.52, 0.52, 0.52, obs),
      b(0, 0.3, 0.02, 0.58, 0.14, 0.56, obsHi),
      b(0, 0.4, 0, 0.46, 0.1, 0.48, gold),
      // Yeux et masque.
      b(-0.11, 0.14, 0.27, 0.1, 0.06, 0.05, glow, true),
      b(0.11, 0.14, 0.27, 0.1, 0.06, 0.05, glow, true),
      b(0, 0.02, 0.27, 0.2, 0.16, 0.06, bone),
      b(-0.06, 0.0, 0.31, 0.05, 0.14, 0.03, obs),
      b(0.06, 0.0, 0.31, 0.05, 0.14, 0.03, obs),
      // Grande couronne à pointes.
      b(0, 0.62, 0, 0.12, 0.38, 0.14, goldHi),
      ...dupX([
        b(0.17, 0.58, 0, 0.1, 0.3, 0.12, gold),
        b(0.29, 0.5, 0, 0.08, 0.22, 0.1, gold),
        b(0.24, 0.62, 0, 0.07, 0.12, 0.08, violetHi, true),
      ]),
      b(0, 0.88, 0, 0.09, 0.14, 0.09, glow, true),
      b(0, 0.44, 0.24, 0.12, 0.12, 0.06, violet, true),
    ],
  };

  const armLParts: Vox[] = [
    b(-0.04, -0.2, 0.04, 0.32, 0.62, 0.34, obs),
    b(-0.06, -0.52, 0.2, 0.32, 0.28, 0.36, obsHi),
    b(-0.06, -0.54, 0.38, 0.34, 0.1, 0.08, gold),
    b(-0.19, -0.78, 0.38, 0.07, 0.24, 0.08, bone),
    b(-0.06, -0.82, 0.42, 0.07, 0.26, 0.08, bone),
    b(0.07, -0.78, 0.38, 0.07, 0.24, 0.08, bone),
  ];
  const armRParts: Vox[] = [
    b(0.04, -0.2, 0.04, 0.32, 0.62, 0.34, obs),
    b(0.06, -0.52, 0.2, 0.32, 0.28, 0.36, obsHi),
    b(0.06, -0.54, 0.38, 0.34, 0.1, 0.08, gold),
    b(0.19, -0.78, 0.38, 0.07, 0.24, 0.08, bone),
    b(0.06, -0.82, 0.42, 0.07, 0.26, 0.08, bone),
    b(-0.07, -0.78, 0.38, 0.07, 0.24, 0.08, bone),
  ];

  // Sceptre à cristal tenu dans la main droite.
  const weapon: VoxPart = {
    pivot: [0.06, -1.3, 0.42],
    parts: [
      b(0, 0.0, 0, 0.11, 2.3, 0.11, obsHi),
      b(0, -0.2, 0, 0.16, 0.14, 0.16, gold),
      b(0, 0.62, 0, 0.18, 0.14, 0.18, gold),
      b(0, 0.92, 0, 0.16, 0.5, 0.16, gold),
      b(0, 1.34, 0, 0.24, 0.34, 0.24, violetHi, true),
      b(0, 1.58, 0, 0.12, 0.2, 0.12, glow, true),
      ...dupX([
        b(0.3, 1.04, 0, 0.38, 0.1, 0.12, goldHi),
        b(0.5, 1.2, 0, 0.1, 0.38, 0.1, gold),
        b(0.5, 1.44, 0, 0.08, 0.14, 0.08, glow, true),
      ]),
      b(0, -1.1, 0, 0.16, 0.22, 0.16, gold),
      b(0, -1.28, 0, 0.1, 0.16, 0.1, glow, true),
    ],
  };

  // Ailes d'or et de lumière violette.
  const wingRParts: Vox[] = [
    b(0.5, 0.5, 0, 1.2, 0.16, 0.2, obsHi),
    b(1.24, 0.95, 0, 0.16, 0.95, 0.16, gold),
    b(1.66, 1.34, 0, 0.12, 0.72, 0.12, violet, true),
    b(1.98, 1.62, 0, 0.08, 0.42, 0.08, glow, true),
    b(0.5, -0.38, 0, 0.13, 1.0, 0.13, gold),
    b(0.96, -0.64, 0, 0.12, 0.8, 0.12, violet, true),
    b(1.36, -0.82, 0, 0.08, 0.5, 0.08, glow, true),
    b(0.78, -0.1, 0, 0.13, 0.74, 0.13, gold),
    b(1.2, 0.2, 0, 0.1, 0.6, 0.1, violet, true),
    b(1.52, 0.44, 0, 0.08, 0.36, 0.08, glow, true),
    b(1.24, 1.42, 0, 0.14, 0.14, 0.14, goldHi),
  ];
  const wingsL: VoxPart[] = [{ pivot: [-0.36, 2.14, -0.28], parts: mirror(wingRParts) }];
  const wingsR: VoxPart[] = [{ pivot: [0.36, 2.14, -0.28], parts: wingRParts }];

  // Éclats de couronne en orbite autour du boss (rotation continue).
  const spinners: SpinnerPart[] = [
    {
      axis: 'y',
      speed: 1.5,
      pivot: [0, 2.86, 0],
      parts: [
        b(1.25, 0, 0, 0.18, 0.18, 0.18, goldHi, true),
        b(-1.25, 0, 0, 0.18, 0.18, 0.18, goldHi, true),
        b(0, 0, 1.25, 0.18, 0.18, 0.18, violetHi, true),
        b(0, 0, -1.25, 0.18, 0.18, 0.18, violetHi, true),
        b(0.88, 0.16, 0.88, 0.12, 0.12, 0.12, glow, true),
        b(-0.88, 0.16, -0.88, 0.12, 0.12, 0.12, glow, true),
      ],
    },
  ];

  return {
    body,
    head,
    armL: { pivot: [-0.76, 2.1, 0.04], parts: armLParts },
    armR: { pivot: [0.76, 2.1, 0.04], parts: armRParts },
    weapon,
    wingsL,
    wingsR,
    spinners,
  };
}

// ------------------------------------------------------ MÉTAMORPHE (v1.24, chapitre 7)
// Masque de cuivre à quatre faces superposées : le corps change de plaques à chaque palier de PV.
// Robe de cuivre rouge, épaulières en tenailles, disque-masque lumineux et anneau de mues.
function metamorpheBlueprint(): BossBlueprint {
  const copper = 0xc06a34;
  const copperHi = 0xf4a45a;
  const copperDk = 0x5c2a12;
  const verd = 0x2f6a5a;
  const verdHi = 0x7ae0b8;
  const ember = 0xff7a2a;
  const emberHi = 0xffe0a0;

  const body: Vox[] = [
    // Robe évasée en trois étages de plaques.
    b(0, 0.14, 0, 1.4, 0.26, 0.98, copperDk),
    b(0, 0.46, 0, 1.14, 0.36, 0.8, verd),
    b(0, 0.82, 0, 0.94, 0.34, 0.66, copper),
    b(0, 1.18, 0, 1.02, 0.42, 0.66, copper),
    b(0, 1.24, 0.32, 0.66, 0.3, 0.08, copperHi),
    // Cœur-mue : losange incandescent sur la poitrine.
    b(0, 1.26, 0.37, 0.3, 0.3, 0.04, ember, true),
    b(0, 1.26, 0.4, 0.14, 0.14, 0.03, emberHi, true),
    // Col haut et épaulières en tenailles.
    b(0, 1.56, 0, 1.16, 0.2, 0.66, copperDk),
    ...dupX([
      b(0.72, 1.48, 0, 0.34, 0.26, 0.5, copperDk),
      b(0.76, 1.66, 0, 0.24, 0.12, 0.42, copperHi),
      b(0.86, 1.92, 0.02, 0.14, 0.36, 0.16, copper),
      b(0.86, 2.14, 0.04, 0.1, 0.14, 0.1, verdHi, true),
    ]),
  ];

  const head: VoxPart = {
    pivot: [0, 1.62, 0.02],
    parts: [
      b(0, 0.08, 0, 0.36, 0.2, 0.34, verd),
      // Masque de cuivre et ses quatre yeux de mue.
      b(0, 0.48, 0, 0.66, 0.62, 0.58, copper),
      b(0, 0.52, 0.28, 0.54, 0.42, 0.08, copperHi),
      ...dupX([
        b(0.15, 0.66, 0.33, 0.13, 0.09, 0.03, emberHi, true),
        b(0.15, 0.42, 0.33, 0.11, 0.07, 0.03, verdHi, true),
      ]),
      b(0, 0.24, 0.32, 0.26, 0.1, 0.04, copperDk),
      // Couronne de pointes recourbées.
      ...dupX([
        b(0.26, 0.86, 0, 0.14, 0.28, 0.16, copperDk),
        b(0.3, 1.04, 0, 0.1, 0.16, 0.12, copperHi),
      ]),
      b(0, 0.92, 0, 0.16, 0.26, 0.16, copperDk),
      b(0, 1.1, 0, 0.1, 0.14, 0.1, ember, true),
    ],
  };

  const armLParts: Vox[] = [
    b(-0.12, -0.24, 0.04, 0.3, 0.48, 0.32, copperDk),
    b(-0.18, -0.6, 0.18, 0.24, 0.36, 0.24, verd),
    b(-0.2, -0.86, 0.3, 0.2, 0.18, 0.2, copperHi),
    b(-0.2, -0.98, 0.32, 0.12, 0.1, 0.12, ember, true),
  ];
  const armRParts: Vox[] = [
    b(0.12, -0.24, 0.04, 0.3, 0.48, 0.32, copperDk),
    b(0.18, -0.6, 0.18, 0.24, 0.38, 0.24, verd),
    b(0.2, -0.88, 0.3, 0.2, 0.18, 0.2, copperHi),
    b(0.2, -1.0, 0.32, 0.12, 0.1, 0.12, ember, true),
  ];
  const weapon: VoxPart = {
    pivot: [0.2, -0.94, 0.36],
    parts: [
      // Lame-mue : longue tenaille de cuivre à pointe incandescente.
      b(0, -0.34, 0.04, 0.1, 0.78, 0.1, copperHi),
      b(0.12, -0.66, 0.04, 0.12, 0.36, 0.14, copper),
      b(-0.12, -0.66, 0.04, 0.12, 0.36, 0.14, copper),
      b(0, -0.82, 0.04, 0.16, 0.2, 0.16, ember, true),
      b(0, -0.94, 0.04, 0.08, 0.12, 0.08, emberHi, true),
    ],
  };

  const spinners: SpinnerPart[] = [
    {
      // Anneau de mues : quatre éclats de cuivre en orbite autour du masque.
      pivot: [0, 0, 0],
      axis: 'y',
      speed: 1.2,
      parts: [
        b(-0.98, 2.42, 0, 0.3, 0.1, 0.16, copperHi),
        b(0.98, 2.42, 0, 0.3, 0.1, 0.16, copperHi),
        b(0, 2.42, -0.98, 0.16, 0.1, 0.3, copperHi),
        b(0, 2.42, 0.98, 0.16, 0.1, 0.3, copperHi),
        b(-0.98, 2.52, 0, 0.14, 0.08, 0.14, ember, true),
        b(0.98, 2.52, 0, 0.14, 0.08, 0.14, ember, true),
        b(0, 2.52, -0.98, 0.14, 0.08, 0.14, ember, true),
        b(0, 2.52, 0.98, 0.14, 0.08, 0.14, ember, true),
      ],
    },
  ];

  return {
    body,
    head,
    armL: { pivot: [-0.72, 1.48, 0.04], parts: armLParts },
    armR: { pivot: [0.72, 1.48, 0.04], parts: armRParts },
    weapon,
    spinners,
  };
}

// ------------------------------------------------------ INVOCATEUR (v1.24, chapitre 7)
// Prêtre de cuivre vert-de-gris : capuche à cornes, bras ouverts en chaire, lanterne d'appel
// et couronne de portes flottantes qui tournent autour de lui.
function invocateurBlueprint(): BossBlueprint {
  const copper = 0xb0622e;
  const copperHi = 0xec9a54;
  const copperDk = 0x4a2410;
  const vert = 0x2c5c50;
  const vertHi = 0x66d8b4;
  const green = 0x6affc8;
  const greenHi = 0xe0fff4;
  const gold = 0xffd27a;

  const body: Vox[] = [
    // Chasuble et socle en cuivre vert-de-gris.
    b(0, 0.12, 0, 1.32, 0.24, 0.92, copperDk),
    b(0, 0.5, 0, 1.08, 0.52, 0.78, vert),
    b(0, 0.98, 0, 0.92, 0.46, 0.66, copper),
    b(0, 1.26, 0, 1.04, 0.2, 0.66, copperDk),
    // Collet d'appel : arche de cuivre sur la poitrine.
    b(0, 1.14, 0.34, 0.6, 0.1, 0.08, copperHi),
    b(0, 1.02, 0.36, 0.42, 0.24, 0.06, green, true),
    b(0, 1.02, 0.39, 0.16, 0.16, 0.04, greenHi, true),
    // Chaîne de médaillons verts.
    ...dupX([
      b(0.3, 1.3, 0.33, 0.14, 0.14, 0.06, vertHi, true),
      b(0.6, 1.38, 0.2, 0.12, 0.12, 0.1, vertHi, true),
    ]),
    // Épaulières hautes en cuivre.
    ...dupX([
      b(0.74, 1.48, 0, 0.36, 0.24, 0.52, copperDk),
      b(0.8, 1.64, 0, 0.26, 0.12, 0.42, copperHi),
      b(0.86, 1.84, 0, 0.12, 0.28, 0.14, vert),
    ]),
  ];

  const head: VoxPart = {
    pivot: [0, 1.52, 0.02],
    parts: [
      b(0, 0.08, 0, 0.34, 0.2, 0.32, copperDk),
      // Capuche de cuivre et visage-vert : trois fentes lumineuses.
      b(0, 0.5, 0, 0.64, 0.64, 0.58, copper),
      b(0, 0.52, 0.3, 0.46, 0.44, 0.06, copperHi),
      b(0, 0.5, 0.34, 0.34, 0.3, 0.04, green, true),
      b(0, 0.58, 0.36, 0.28, 0.07, 0.03, greenHi, true),
      b(0, 0.44, 0.36, 0.2, 0.06, 0.03, greenHi, true),
      // Cornes de cuivre recourbées vers le haut.
      ...dupX([
        b(0.3, 0.86, 0.02, 0.16, 0.24, 0.2, copperDk),
        b(0.4, 1.06, 0.02, 0.12, 0.22, 0.16, copperHi),
        b(0.46, 1.22, 0.02, 0.1, 0.14, 0.12, gold, true),
      ]),
      b(0, 0.9, 0, 0.14, 0.2, 0.16, copperDk),
      b(0, 1.02, 0, 0.1, 0.1, 0.1, gold, true),
    ],
  };

  const armLParts: Vox[] = [
    b(-0.14, -0.24, 0.04, 0.34, 0.48, 0.36, copperDk),
    b(-0.26, -0.6, 0.1, 0.28, 0.38, 0.28, vert),
    b(-0.36, -0.86, 0.22, 0.3, 0.22, 0.3, copperHi),
    ...[
      b(-0.44, -1.0, 0.24, 0.08, 0.2, 0.1, copper),
      b(-0.34, -1.0, 0.3, 0.08, 0.2, 0.1, copper),
      b(-0.26, -0.96, 0.36, 0.08, 0.18, 0.1, copper),
    ],
    b(-0.36, -0.88, 0.38, 0.12, 0.1, 0.08, green, true),
  ];
  const armRParts: Vox[] = [
    b(0.14, -0.24, 0.04, 0.34, 0.48, 0.36, copperDk),
    b(0.26, -0.6, 0.1, 0.28, 0.38, 0.28, vert),
    b(0.36, -0.86, 0.22, 0.3, 0.22, 0.3, copperHi),
    b(0.44, -1.0, 0.24, 0.08, 0.2, 0.1, copper),
    b(0.34, -1.0, 0.3, 0.08, 0.2, 0.1, copper),
    b(0.26, -0.96, 0.36, 0.08, 0.18, 0.1, copper),
    b(0.36, -0.88, 0.38, 0.12, 0.1, 0.08, green, true),
  ];
  const weapon: VoxPart = {
    pivot: [0.36, -0.94, 0.42],
    parts: [
      // Lanterne d'appel : cage de cuivre et flamme verte.
      b(0, -0.2, 0, 0.08, 0.3, 0.08, copperDk),
      b(0, -0.46, 0, 0.34, 0.34, 0.34, copper),
      b(0, -0.46, 0.18, 0.22, 0.22, 0.04, green, true),
      b(0, -0.46, -0.18, 0.22, 0.22, 0.04, green, true),
      b(0, -0.46, 0, 0.12, 0.12, 0.4, greenHi, true),
      b(0, -0.68, 0, 0.22, 0.1, 0.22, copperHi),
    ],
  };

  const spinners: SpinnerPart[] = [
    {
      // Couronne de portes flottantes : quatre cadres de cuivre en orbite.
      pivot: [0, 0, 0],
      axis: 'y',
      speed: 0.85,
      parts: [
        b(-1.4, 2.2, 0, 0.12, 0.62, 0.44, copperHi),
        b(-1.4, 2.2, 0, 0.1, 0.36, 0.2, green, true),
        b(1.4, 2.2, 0, 0.12, 0.62, 0.44, copperHi),
        b(1.4, 2.2, 0, 0.1, 0.36, 0.2, green, true),
        b(0, 2.2, -1.4, 0.44, 0.62, 0.12, copperHi),
        b(0, 2.2, -1.4, 0.2, 0.36, 0.1, green, true),
        b(0, 2.2, 1.4, 0.44, 0.62, 0.12, copperHi),
        b(0, 2.2, 1.4, 0.2, 0.36, 0.1, green, true),
      ],
    },
  ];

  return {
    body,
    head,
    armL: { pivot: [-0.74, 1.48, 0.04], parts: armLParts },
    armR: { pivot: [0.74, 1.48, 0.04], parts: armRParts },
    weapon,
    spinners,
  };
}

const BLUEPRINTS: Record<Exclude<BossKind, 'boss'>, () => BossBlueprint> = {
  metamorphe: metamorpheBlueprint,
  invocateur: invocateurBlueprint,
  warden: wardenBlueprint,
  hive: hiveBlueprint,
  choir: choirBlueprint,
  miser: miserBlueprint,
  crucible: crucibleBlueprint,
  wyrm: wyrmBlueprint,
  secret: secretBlueprint,
  titan: titanBlueprint,
  oracle: oracleBlueprint,
  duelliste: duellisteBlueprint,
  inquisiteur: inquisiteurBlueprint,
  horloge: horlogeBlueprint,
  machine: machineBlueprint,
};

// Aplatit un blueprint en liste de boîtes (pose de repos) pour le sprite.
// Angle de vue 3/4 du sprite : on montre le côté qui porte l'arme du boss.
export function bossSpriteYaw(kind: BossKind): number {
  switch (kind) {
    case 'warden':
    case 'miser':
    case 'crucible':
    case 'wyrm':
    case 'secret':
    case 'titan':
    case 'oracle':
    case 'duelliste':
    case 'inquisiteur':
    case 'horloge':
    case 'machine':
    case 'metamorphe':
    case 'invocateur':
      return -0.5;
    default:
      return 0.52;
  }
}

export function bossSpriteParts(kind: BossKind): Vox[] {
  if (kind === 'boss') return [];
  const bp = BLUEPRINTS[kind]();
  const out: Vox[] = [...bp.body];
  const flat = (p: VoxPart, base: [number, number, number] = [0, 0, 0]): Vox[] =>
    shift(p.parts, base[0] + p.pivot[0], base[1] + p.pivot[1], base[2] + p.pivot[2]);
  const add = (p: VoxPart | undefined, base: [number, number, number] = [0, 0, 0]): void => {
    if (p) out.push(...flat(p, base));
  };
  add(bp.head);
  add(bp.armL);
  // Le gardien tient son marteau relevé devant lui sur le sprite (au repos,
  // la masse traîne au sol et sort du cadre).
  if (kind === 'warden' && bp.armR) {
    const pivot: [number, number, number] = [bp.armR.pivot[0], bp.armR.pivot[1], bp.armR.pivot[2]];
    const lifted = bp.armR.parts.map((p) => ({ ...p }));
    if (bp.weapon) lifted.push(...flat(bp.weapon, bp.armR.pivot));
    const ang = -0.95;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    for (const p of lifted) {
      const dx = p.x - pivot[0];
      const dy = p.y - pivot[1];
      const dz = p.z - pivot[2];
      out.push({ ...p, x: pivot[0] + dx, y: pivot[1] + dy * c - dz * s, z: pivot[2] + dy * s + dz * c });
    }
  } else {
    add(bp.armR);
    add(bp.weapon, bp.armR ? bp.armR.pivot : [0, 0, 0]);
  }
  for (const w of bp.wingsL ?? []) add(w);
  for (const w of bp.wingsR ?? []) add(w);
  for (const s of bp.spinners ?? []) add(s);
  for (const l of bp.legs ?? []) add(l);
  add(bp.abdomen);
  let prev: [number, number, number] = [0, 0, 0];
  for (const t of bp.tails ?? []) {
    prev = [prev[0] + t.pivot[0], prev[1] + t.pivot[1], prev[2] + t.pivot[2]];
    out.push(...shift(t.parts, prev[0], prev[1], prev[2]));
  }
  return out;
}

// ------------------------------------------------------------ TITAN (LE TITAN)
// Colosse de pierre et de fer : jambes-piliers, torse de blocs fissuré de lave, épaulières
// massives, tête enfoncée dans les épaules et mailloche sismique au poing droit.
function titanBlueprint(): BossBlueprint {
  const stone = 0x6a655c;
  const stoneHi = 0x948d80;
  const stoneDk = 0x39352f;
  const iron = 0x3e434c;
  const ironHi = 0x6a727e;
  const gold = 0xb08840;
  const glow = 0xffb050;
  const magma = 0xff6a20;
  const hot = 0xffe090;

  const body: Vox[] = [
    // Jambes-piliers et pieds blocs.
    ...dupX([
      b(0.56, 0.16, 0.08, 0.66, 0.32, 1.0, stoneDk),
      b(0.56, 0.34, 0.34, 0.58, 0.12, 0.5, iron),
      b(0.56, 0.8, 0, 0.48, 0.94, 0.58, stone),
      b(0.56, 1.22, 0.22, 0.58, 0.32, 0.34, stoneHi),
      b(0.56, 0.82, 0.3, 0.1, 0.56, 0.05, magma, true),
      b(0.56, 0.82, -0.3, 0.12, 0.3, 0.05, glow, true),
      b(0.56, 1.62, 0, 0.54, 0.64, 0.62, stoneDk),
      b(0.62, 1.5, 0.28, 0.26, 0.3, 0.1, iron),
    ]),
    // Bassin, ceinture et pagne de pierre.
    b(0, 2.04, 0, 1.56, 0.5, 0.94, stoneDk),
    b(0, 2.1, 0, 1.76, 0.22, 1.04, iron),
    b(0, 2.1, 0.5, 0.34, 0.34, 0.1, gold),
    b(0, 2.1, 0.55, 0.18, 0.18, 0.06, glow, true),
    b(0, 1.62, 0.44, 0.5, 0.68, 0.14, stoneDk),
    b(0, 1.36, 0.46, 0.24, 0.16, 0.08, gold),
    // Torse de blocs et plastron.
    b(0, 2.86, 0, 2.0, 1.22, 1.24, stone),
    b(0, 2.9, 0.62, 1.5, 0.86, 0.22, stoneHi),
    b(0, 2.94, 0.74, 0.46, 0.46, 0.12, magma, true),
    b(0, 2.96, 0.78, 0.22, 0.22, 0.1, hot, true),
    ...dupX([
      b(0.56, 2.86, 0.74, 0.14, 0.7, 0.08, stoneDk),
      b(0.88, 3.14, 0.7, 0.08, 0.3, 0.06, glow, true),
      b(0.88, 2.6, 0.7, 0.08, 0.2, 0.06, glow, true),
    ]),
    // Épaulières cyclopéennes à pointes.
    ...dupX([
      b(1.36, 3.44, 0, 0.92, 0.7, 1.08, stoneHi),
      b(1.42, 3.82, 0, 0.62, 0.14, 0.86, ironHi),
      b(1.5, 4.16, -0.04, 0.26, 0.56, 0.28, stoneDk),
      b(1.5, 4.44, -0.04, 0.16, 0.14, 0.18, gold),
      b(1.2, 3.44, 0.56, 0.34, 0.3, 0.06, gold),
      b(0.96, 3.24, -0.66, 0.3, 0.5, 0.16, iron),
    ]),
    // Dos bossué, cheminée et évents.
    b(0, 3.1, -0.7, 1.5, 0.94, 0.42, stoneDk),
    b(0, 3.74, -0.74, 0.8, 0.34, 0.32, iron),
    ...dupX([
      b(0.5, 3.56, -0.92, 0.24, 0.24, 0.08, ironHi),
      b(0.5, 3.56, -0.97, 0.14, 0.14, 0.05, magma, true),
    ]),
    b(0, 3.3, -0.94, 0.44, 0.5, 0.08, stone),
  ];

  const head: VoxPart = {
    pivot: [0, 3.56, 0.14],
    parts: [
      b(0, 0.02, 0, 0.68, 0.24, 0.66, stoneDk),
      b(0, 0.32, 0, 0.64, 0.5, 0.62, stone),
      b(0, 0.58, 0, 0.84, 0.18, 0.72, stoneHi),
      b(0, 0.3, 0.32, 0.5, 0.14, 0.06, stoneDk),
      b(-0.16, 0.32, 0.36, 0.13, 0.08, 0.04, glow, true),
      b(0.16, 0.32, 0.36, 0.13, 0.08, 0.04, glow, true),
      b(0, 0.1, 0.3, 0.42, 0.14, 0.14, stoneDk),
      b(-0.1, 0.06, 0.38, 0.07, 0.1, 0.04, hot, true),
      b(0.1, 0.06, 0.38, 0.07, 0.1, 0.04, hot, true),
      // Couronne de pierre à trois pointes.
      b(0, 0.9, -0.02, 0.18, 0.36, 0.3, stoneHi),
      b(0, 1.06, -0.02, 0.1, 0.14, 0.16, gold),
      ...dupX([
        b(0.26, 0.82, -0.02, 0.12, 0.24, 0.24, stone),
        b(0.3, 0.96, -0.02, 0.08, 0.1, 0.12, gold),
      ]),
    ],
  };

  // Bras gauche : poing de fer massif.
  const armLParts: Vox[] = [
    b(-0.14, -0.34, 0, 0.6, 0.76, 0.7, stoneDk),
    b(-0.2, -0.96, 0.08, 0.52, 0.66, 0.58, stone),
    b(-0.2, -1.3, 0.1, 0.58, 0.14, 0.62, gold),
    b(-0.22, -1.58, 0.16, 0.64, 0.44, 0.66, iron),
    b(-0.22, -1.82, 0.3, 0.56, 0.14, 0.3, ironHi),
    b(-0.22, -1.4, 0.44, 0.3, 0.3, 0.08, magma, true),
  ];
  // Bras droit : tient la mailloche sismique.
  const armRParts: Vox[] = [
    b(0.14, -0.34, 0, 0.6, 0.76, 0.7, stoneDk),
    b(0.2, -0.94, 0.1, 0.52, 0.66, 0.58, stone),
    b(0.2, -1.26, 0.12, 0.58, 0.14, 0.62, gold),
    b(0.22, -1.52, 0.2, 0.6, 0.42, 0.62, iron),
  ];
  const weapon: VoxPart = {
    pivot: [0.22, -1.58, 0.22],
    parts: [
      b(0, -0.5, 0.06, 0.18, 1.7, 0.18, ironHi),
      b(0, 0.28, 0.06, 0.24, 0.14, 0.24, gold),
      b(0, -0.06, 0.06, 0.24, 0.1, 0.24, iron),
      // Tête de la mailloche : bloc de pierre cerclé de fer.
      b(0, -1.46, 0.08, 0.98, 0.72, 0.78, stoneHi),
      b(0, -1.46, 0.08, 1.08, 0.16, 0.88, iron),
      b(0, -1.46, 0.08, 0.7, 0.86, 0.14, iron),
      b(-0.3, -1.14, 0.08, 0.16, 0.14, 0.8, gold),
      b(0.3, -1.14, 0.08, 0.16, 0.14, 0.8, gold),
      b(0, -1.86, 0.08, 0.56, 0.12, 0.6, magma, true),
      b(0, -1.46, 0.48, 0.34, 0.34, 0.06, glow, true),
      b(0, -1.46, -0.32, 0.34, 0.34, 0.06, glow, true),
    ],
  };

  return {
    body,
    head,
    armL: { pivot: [-1.36, 3.34, 0.04], parts: armLParts },
    armR: { pivot: [1.36, 3.34, 0.04], parts: armRParts },
    weapon,
  };
}

// ------------------------------------------------------------ ORACLE (L'ORACLE)
// Voyante flottante : longue robe d'indigo à ourlet d'or, grand col, masque d'ivoire, tiare
// de rayons, auréoles en orbite, sceptre à œil et orbe de lumière dans la main gauche.
function oracleBlueprint(): BossBlueprint {
  const robe = 0x34487e;
  const robeDk = 0x1b2548;
  const robeHi = 0x5c78b8;
  const gold = 0xe2b44a;
  const goldHi = 0xffe890;
  const ivory = 0xf0e9d8;
  const ivoryDk = 0xb8ae96;
  const glow = 0x9ae8ff;
  const glowHi = 0xe8fcff;

  const body: Vox[] = [
    // Bas de robe effilé qui flotte au-dessus du sol.
    b(0, 0.42, 0, 0.88, 0.52, 0.72, robeDk),
    b(0, 0.82, 0, 0.74, 0.34, 0.62, robe),
    b(0, 0.14, 0, 0.98, 0.14, 0.82, gold),
    b(0, 0.06, 0, 0.7, 0.1, 0.58, glow, true),
    ...dupX([
      b(0.36, 0.24, 0.1, 0.2, 0.34, 0.22, robeDk),
      b(0.42, 0.08, 0.1, 0.12, 0.12, 0.14, glow, true),
    ]),
    // Écharpe, tabard et œil brodé.
    b(0, 1.04, 0, 0.82, 0.2, 0.66, gold),
    b(0, 1.06, 0.34, 0.2, 0.2, 0.06, glow, true),
    b(0, 0.62, 0.34, 0.36, 0.82, 0.1, robeHi),
    b(0, 0.3, 0.34, 0.4, 0.1, 0.12, gold),
    b(0, 0.64, 0.4, 0.16, 0.24, 0.05, gold),
    b(0, 0.66, 0.43, 0.07, 0.12, 0.03, glowHi, true),
    // Torse, plastron et grand œil pectoral.
    b(0, 1.5, 0, 0.96, 0.74, 0.64, robe),
    b(0, 1.52, 0.3, 0.72, 0.56, 0.12, ivory),
    b(0, 1.56, 0.38, 0.36, 0.24, 0.07, gold),
    b(0, 1.56, 0.43, 0.16, 0.16, 0.05, glow, true),
    b(0, 1.56, 0.47, 0.07, 0.09, 0.03, glowHi, true),
    ...dupX([b(0.26, 1.3, 0.36, 0.08, 0.3, 0.05, gold)]),
    // Grand col en éventail et épaulières.
    b(0, 2.02, -0.3, 0.94, 0.5, 0.18, robeDk),
    b(0, 2.24, -0.32, 0.6, 0.12, 0.16, gold),
    ...dupX([
      b(0.56, 2.06, -0.02, 0.26, 0.56, 0.26, robe),
      b(0.62, 2.36, -0.04, 0.18, 0.12, 0.2, gold),
      b(0.74, 1.86, 0.02, 0.44, 0.3, 0.58, robeDk),
      b(0.74, 2.04, 0.02, 0.5, 0.08, 0.64, gold),
      b(0.82, 2.18, 0.02, 0.14, 0.2, 0.2, goldHi),
    ]),
  ];

  const head: VoxPart = {
    pivot: [0, 2.3, 0.06],
    parts: [
      b(0, 0.02, 0, 0.32, 0.22, 0.32, robeDk),
      b(0, 0.44, -0.02, 0.58, 0.64, 0.58, robe),
      b(0, 0.62, 0.02, 0.66, 0.14, 0.62, robeHi),
      // Masque d'ivoire, yeux et troisième œil.
      b(0, 0.44, 0.28, 0.42, 0.5, 0.1, ivory),
      b(0, 0.7, 0.3, 0.52, 0.1, 0.1, gold),
      b(-0.1, 0.5, 0.35, 0.1, 0.06, 0.04, glow, true),
      b(0.1, 0.5, 0.35, 0.1, 0.06, 0.04, glow, true),
      b(0, 0.22, 0.33, 0.18, 0.06, 0.05, ivoryDk),
      b(0, 0.86, 0.02, 0.42, 0.16, 0.44, gold),
      b(0, 0.88, 0.26, 0.12, 0.2, 0.06, goldHi),
      b(0, 0.92, 0.3, 0.07, 0.12, 0.04, glow, true),
      // Tiare de rayons.
      b(0, 1.3, 0.02, 0.11, 0.56, 0.14, gold),
      b(0, 1.62, 0.02, 0.08, 0.14, 0.1, glow, true),
      ...dupX([
        b(0.2, 1.18, 0.02, 0.1, 0.4, 0.12, gold),
        b(0.23, 1.42, 0.02, 0.07, 0.1, 0.09, glow, true),
        b(0.38, 1.04, 0.02, 0.09, 0.28, 0.11, gold),
        b(0.42, 1.22, 0.02, 0.06, 0.08, 0.08, glow, true),
        b(0.06, 1.1, 0.26, 0.07, 0.26, 0.06, gold),
      ]),
    ],
  };

  const armLParts: Vox[] = [
    b(-0.12, -0.32, 0.04, 0.4, 0.7, 0.48, robe),
    b(-0.16, -0.64, 0.08, 0.36, 0.14, 0.44, gold),
    b(-0.18, -0.86, 0.2, 0.2, 0.28, 0.22, ivory),
    b(-0.18, -1.14, 0.36, 0.22, 0.22, 0.22, glow, true),
    b(-0.18, -1.14, 0.48, 0.1, 0.1, 0.06, glowHi, true),
  ];
  const armRParts: Vox[] = [
    b(0.12, -0.32, 0.04, 0.4, 0.7, 0.48, robe),
    b(0.16, -0.64, 0.08, 0.36, 0.14, 0.44, gold),
    b(0.18, -0.88, 0.2, 0.2, 0.28, 0.22, ivory),
  ];
  // Sceptre à œil : hampe d'argent, anneau d'or et prunelle lumineuse.
  const weapon: VoxPart = {
    pivot: [0.2, -0.96, 0.26],
    parts: [
      b(0, 0.14, 0.06, 0.09, 2.1, 0.09, 0xc8d8f0),
      b(0, -0.9, 0.06, 0.13, 0.26, 0.13, glow, true),
      b(0, 0.08, 0.06, 0.16, 0.12, 0.16, gold),
      b(0, 1.3, 0.06, 0.42, 0.42, 0.13, gold),
      b(0, 1.3, 0.08, 0.22, 0.22, 0.14, glow, true),
      b(0, 1.3, 0.12, 0.09, 0.13, 0.05, glowHi, true),
      b(0, 1.58, 0.06, 0.1, 0.16, 0.1, goldHi),
      b(0, 1.02, 0.06, 0.1, 0.16, 0.1, goldHi),
      b(-0.28, 1.3, 0.06, 0.14, 0.08, 0.1, goldHi),
      b(0.28, 1.3, 0.06, 0.14, 0.08, 0.1, goldHi),
    ],
  };

  // Auréole dorsale (tourne autour de l'axe z) et constellation d'éclats en orbite (axe y).
  const halo: SpinnerPart = {
    axis: 'z',
    speed: 0.9,
    pivot: [0, 2.86, -0.36],
    parts: [
      ...dupX([b(0.66, 0, 0, 0.34, 0.1, 0.09, gold)]),
      b(0, 0.66, 0, 0.1, 0.34, 0.09, gold),
      b(0, -0.66, 0, 0.1, 0.34, 0.09, gold),
      ...dupX([
        b(0.46, 0.46, 0, 0.12, 0.12, 0.1, glow, true),
        b(0.46, -0.46, 0, 0.12, 0.12, 0.1, glow, true),
        b(0.86, 0, 0, 0.12, 0.12, 0.08, glow, true),
      ]),
      b(0, 0.86, 0, 0.12, 0.12, 0.08, glow, true),
    ],
  };
  const orbit: SpinnerPart = {
    axis: 'y',
    speed: 1.5,
    pivot: [0, 1.78, 0],
    parts: [
      b(1.3, 0, 0, 0.24, 0.16, 0.24, glow, true),
      ...dupX([b(0.92, 0.1, 0.92, 0.16, 0.12, 0.16, gold)]),
      b(0.92, 0.1, -0.92, 0.16, 0.12, 0.16, gold),
      b(-0.92, 0.1, -0.92, 0.16, 0.12, 0.16, gold),
    ],
  };

  return {
    body,
    head,
    armL: { pivot: [-0.72, 1.84, 0.06], parts: armLParts },
    armR: { pivot: [0.72, 1.84, 0.06], parts: armRParts },
    weapon,
    spinners: [halo, orbit],
  };
}

// ------------------------------------------------------------ DUELLISTE (LE DUELLISTE)
// Bretteur masqué : grand chapeau à plumet pourpre, manteau cramoisi à pans flottants,
// bottes hautes, masque d'ivoire aux yeux roses et rapière sertie d'un éclat.
function duellisteBlueprint(): BossBlueprint {
  const coat = 0x6a1c32;
  const coatDk = 0x3a0c1a;
  const coatHi = 0xa82c4c;
  const crimson = 0xc0305a;
  const ink = 0x1c1a22;
  const inkHi = 0x3a3846;
  const gold = 0xe0b048;
  const goldHi = 0xffe490;
  const ivory = 0xf0e8d8;
  const steel = 0xc8d2de;
  const glow = 0xff6a8a;
  const glowHi = 0xffd0dc;

  const body: Vox[] = [
    // Bottes hautes et cuissards.
    ...dupX([
      b(0.32, 0.12, 0.1, 0.34, 0.24, 0.68, ink),
      b(0.32, 0.16, 0.42, 0.3, 0.14, 0.16, gold),
      b(0.32, 0.58, 0, 0.3, 0.66, 0.36, ink),
      b(0.32, 0.86, 0, 0.36, 0.12, 0.42, gold),
      b(0.3, 1.22, 0, 0.32, 0.62, 0.36, coatDk),
      b(0.3, 1.24, 0.16, 0.22, 0.4, 0.08, coat),
    ]),
    // Ceinture, boucle et pan d'écharpe.
    b(0, 1.56, 0, 0.82, 0.22, 0.54, inkHi),
    b(0, 1.56, 0.28, 0.22, 0.22, 0.08, gold),
    b(0, 1.56, 0.33, 0.1, 0.1, 0.04, glow, true),
    b(0, 1.12, 0.26, 0.34, 0.9, 0.1, coat),
    ...dupX([b(0.1, 1.0, 0.3, 0.1, 0.7, 0.06, crimson)]),
    b(0, 0.64, 0.3, 0.36, 0.1, 0.1, gold),
    // Torse, gilet ivoire et boutons dorés.
    b(0, 2.02, 0, 0.94, 0.76, 0.56, coat),
    b(0, 1.9, -0.28, 0.9, 0.9, 0.14, coatDk),
    b(0, 2.06, 0.26, 0.42, 0.62, 0.1, ivory),
    b(0, 2.3, 0.32, 0.1, 0.1, 0.05, gold),
    b(0, 2.1, 0.32, 0.1, 0.1, 0.05, gold),
    b(0, 1.9, 0.32, 0.1, 0.1, 0.05, gold),
    // Revers, col montant et épaulières dorées.
    ...dupX([
      b(0.26, 2.22, 0.24, 0.14, 0.5, 0.1, coatHi),
      b(0.24, 2.46, 0.06, 0.2, 0.36, 0.26, coatDk),
      b(0.2, 2.6, 0.12, 0.12, 0.14, 0.14, gold),
      b(0.68, 2.32, 0.02, 0.44, 0.26, 0.54, coat),
      b(0.7, 2.48, 0.02, 0.48, 0.1, 0.58, gold),
      b(0.74, 2.62, 0.02, 0.16, 0.2, 0.2, glow, true),
    ]),
  ];

  const head: VoxPart = {
    pivot: [0, 2.44, 0.04],
    parts: [
      b(0, 0.02, 0, 0.26, 0.2, 0.26, ink),
      b(0, 0.34, 0, 0.46, 0.48, 0.46, ink),
      // Masque d'ivoire, loup noir et yeux roses.
      b(0, 0.32, 0.22, 0.4, 0.4, 0.1, ivory),
      b(0, 0.42, 0.26, 0.42, 0.14, 0.08, ink),
      b(-0.1, 0.42, 0.3, 0.1, 0.07, 0.04, glow, true),
      b(0.1, 0.42, 0.3, 0.1, 0.07, 0.04, glow, true),
      b(0, 0.2, 0.28, 0.14, 0.05, 0.04, inkHi),
      b(0, 0.16, 0.27, 0.24, 0.08, 0.06, ivory),
      // Grand chapeau : bord large, calotte, bandeau doré.
      b(0, 0.64, 0, 1.04, 0.1, 0.9, ink),
      b(0, 0.64, 0.42, 0.76, 0.08, 0.14, inkHi),
      b(0, 0.86, 0, 0.52, 0.36, 0.48, ink),
      b(0, 0.74, 0, 0.56, 0.1, 0.52, gold),
      b(0, 0.8, 0.25, 0.16, 0.14, 0.06, glow, true),
      // Plumet pourpre qui retombe derrière le chapeau.
      b(0, 1.08, -0.18, 0.16, 0.2, 0.6, crimson),
      b(0, 1.06, -0.56, 0.14, 0.2, 0.44, crimson),
      b(0, 0.92, -0.84, 0.1, 0.16, 0.3, coatHi),
      b(0, 0.8, -1.0, 0.08, 0.12, 0.14, glow, true),
      b(0, 1.18, 0.06, 0.12, 0.12, 0.2, goldHi),
    ],
  };

  const armLParts: Vox[] = [
    b(-0.14, -0.3, 0.02, 0.32, 0.58, 0.36, coat),
    b(-0.16, -0.62, 0.04, 0.3, 0.12, 0.34, gold),
    b(-0.2, -0.88, 0.14, 0.26, 0.46, 0.3, coatDk),
    b(-0.2, -1.06, 0.18, 0.32, 0.1, 0.36, ivory),
    b(-0.22, -1.22, 0.24, 0.26, 0.24, 0.3, ink),
    b(-0.22, -1.36, 0.34, 0.18, 0.14, 0.14, ivory),
  ];
  const armRParts: Vox[] = [
    b(0.14, -0.3, 0.02, 0.32, 0.58, 0.36, coat),
    b(0.16, -0.62, 0.04, 0.3, 0.12, 0.34, gold),
    b(0.2, -0.88, 0.14, 0.26, 0.46, 0.3, coatDk),
    b(0.2, -1.06, 0.18, 0.32, 0.1, 0.36, ivory),
    b(0.22, -1.22, 0.24, 0.26, 0.24, 0.3, ink),
  ];
  // Rapière : garde en coupe, pommeau lumineux, lame longue et fine sertie de rose.
  const weapon: VoxPart = {
    pivot: [0.22, -1.26, 0.26],
    parts: [
      b(0, -0.14, 0.02, 0.1, 0.36, 0.1, ink),
      b(0, -0.36, 0.02, 0.13, 0.13, 0.13, glow, true),
      b(0, -0.24, 0.04, 0.26, 0.08, 0.26, gold),
      b(0, 0.02, 0.06, 0.46, 0.16, 0.4, gold),
      b(0, 0.08, 0.06, 0.3, 0.08, 0.26, goldHi),
      b(0, -0.12, 0.24, 0.09, 0.4, 0.09, gold),
      b(0, 0.06, 1.34, 0.08, 0.08, 2.5, steel),
      b(0, 0.06, 1.3, 0.04, 0.1, 2.44, glow, true),
      b(0, 0.06, 2.68, 0.06, 0.06, 0.22, glowHi, true),
      b(0, 0.06, 0.34, 0.14, 0.12, 0.3, gold),
      b(0, 0.06, 0.66, 0.05, 0.1, 0.2, glowHi, true),
    ],
  };

  // Pans du manteau : deux grandes basques qui flottent derrière (ailes du rig).
  const tail: Vox[] = [
    b(0.18, -0.5, -0.26, 0.38, 1.06, 0.12, coat),
    b(0.2, -0.54, -0.2, 0.08, 0.96, 0.08, coatHi),
    b(0.24, -1.12, -0.4, 0.34, 0.5, 0.1, coatDk),
    b(0.22, -1.4, -0.5, 0.3, 0.14, 0.1, gold),
    b(0.28, -0.9, -0.36, 0.1, 0.7, 0.06, crimson),
  ];

  return {
    body,
    head,
    armL: { pivot: [-0.68, 2.28, 0.02], parts: armLParts },
    armR: { pivot: [0.68, 2.28, 0.02], parts: armRParts },
    weapon,
    wingsL: [{ pivot: [-0.26, 1.62, -0.26], parts: mirror(tail) }],
    wingsR: [{ pivot: [0.26, 1.62, -0.26], parts: tail }],
  };
}

// ------------------------------------------------------------ INQUISITEUR (v1.18)
// Juge d'ossements : longue robe pourpre à liserés d'or, mitre pointue à œil ardent,
// lourd encensoir au bout d'une chaîne (arme) et grimoire ouvert à la main gauche.
function inquisiteurBlueprint(): BossBlueprint {
  const robe = 0x3a1e2a;
  const robeDk = 0x1c0e16;
  const robeHi = 0x6a2c40;
  const gold = 0xd8a840;
  const goldHi = 0xffe28a;
  const ash = 0x9a8f84;
  const ashDk = 0x4a4038;
  const bone = 0xf0e6d0;
  const glow = 0xffb24a;
  const glowHi = 0xffeeb0;

  const body: Vox[] = [
    // Robe évasée et liserés d'or.
    b(0, 0.14, 0, 1.36, 0.28, 0.94, robeDk),
    b(0, 0.36, 0, 1.12, 0.34, 0.78, robe),
    b(0, 0.62, 0, 0.92, 0.36, 0.64, robe),
    b(0, 0.06, 0, 1.32, 0.1, 0.92, gold),
    b(0, 0.52, 0.36, 0.72, 0.08, 0.08, gold),
    // Étole et chaînes.
    b(0, 1.06, 0.28, 0.3, 0.86, 0.08, gold),
    b(-0.21, 1.2, 0.3, 0.06, 0.62, 0.05, goldHi),
    b(0.21, 1.2, 0.3, 0.06, 0.62, 0.05, goldHi),
    // Torse et plastron.
    b(0, 1.26, 0, 0.98, 0.62, 0.6, robe),
    b(0, 1.3, 0.28, 0.5, 0.44, 0.08, robeHi),
    b(0, 1.34, 0.32, 0.18, 0.18, 0.04, glow, true),
    // Grand col et épaulières.
    b(0, 1.64, 0, 1.12, 0.2, 0.66, robeDk),
    b(0, 1.74, 0, 0.8, 0.1, 0.5, gold),
    ...dupX([
      b(0.66, 1.5, 0, 0.3, 0.26, 0.48, robeDk),
      b(0.68, 1.66, 0, 0.24, 0.1, 0.4, gold),
      b(0.72, 1.86, 0, 0.14, 0.24, 0.14, glow, true),
    ]),
  ];

  const head: VoxPart = {
    pivot: [0, 1.72, 0.02],
    parts: [
      b(0, 0.04, 0, 0.32, 0.22, 0.32, robeDk),
      // Masque d'ivoire et cagoule.
      b(0, 0.4, 0, 0.52, 0.5, 0.5, ash),
      b(0, 0.42, 0.24, 0.42, 0.34, 0.1, bone),
      b(-0.14, 0.3, 0.3, 0.08, 0.2, 0.03, ashDk),
      b(0.14, 0.3, 0.3, 0.08, 0.2, 0.03, ashDk),
      // Mitre haute à pointe dorée.
      b(0, 0.8, 0, 0.56, 0.3, 0.56, robeDk),
      b(0, 0.66, 0, 0.6, 0.08, 0.6, gold),
      b(0, 1.04, 0, 0.3, 0.26, 0.32, gold),
      b(0, 1.22, 0, 0.12, 0.18, 0.14, glow, true),
      // Œil unique ardent.
      b(0, 0.46, 0.3, 0.16, 0.1, 0.04, glow, true),
      b(0, 0.46, 0.32, 0.07, 0.06, 0.03, glowHi, true),
    ],
  };

  const armLParts: Vox[] = [
    b(-0.1, -0.22, 0.06, 0.3, 0.5, 0.34, robeDk),
    b(-0.16, -0.6, 0.24, 0.24, 0.38, 0.24, robe),
    b(-0.16, -0.8, 0.4, 0.2, 0.14, 0.2, bone),
    // Grimoire ouvert.
    b(-0.16, -0.86, 0.56, 0.36, 0.08, 0.3, robeHi),
    b(-0.16, -0.8, 0.56, 0.32, 0.06, 0.26, bone),
    b(-0.16, -0.78, 0.56, 0.08, 0.05, 0.22, glow, true),
  ];
  const armRParts: Vox[] = [
    b(0.1, -0.22, 0.06, 0.3, 0.5, 0.34, robeDk),
    b(0.16, -0.6, 0.24, 0.24, 0.4, 0.24, robe),
    b(0.16, -0.84, 0.42, 0.2, 0.16, 0.2, bone),
  ];
  const weapon: VoxPart = {
    pivot: [0.16, -0.86, 0.46],
    parts: [
      // Encensoir : chaîne, sphère ajourée et braise.
      b(0, -0.16, 0.1, 0.07, 0.4, 0.07, gold),
      b(0, -0.24, 0.12, 0.18, 0.08, 0.18, goldHi),
      b(0, -0.42, 0.12, 0.36, 0.32, 0.36, gold),
      b(0, -0.42, 0.12, 0.24, 0.2, 0.38, glow, true),
      b(0, -0.6, 0.12, 0.14, 0.1, 0.14, goldHi),
    ],
  };

  const spinners: SpinnerPart[] = [
    {
      pivot: [0, 0, 0],
      axis: 'y',
      speed: 0.8,
      parts: [
        b(-0.7, 2.2, 0, 0.36, 0.08, 0.08, glow, true),
        b(0.7, 2.2, 0, 0.36, 0.08, 0.08, glow, true),
        b(0, 2.2, -0.7, 0.08, 0.08, 0.36, glow, true),
        b(0, 2.2, 0.7, 0.08, 0.08, 0.36, glow, true),
      ],
    },
  ];

  return {
    body,
    head,
    armL: { pivot: [-0.66, 1.5, 0.04], parts: armLParts },
    armR: { pivot: [0.66, 1.5, 0.04], parts: armRParts },
    weapon,
    spinners,
  };
}

// ------------------------------------------------------------ HORLOGER (v1.19)
// Automate d'horlogerie en cuivre : buste à cadran de verre turquoise, anneau de remontoir
// tournant au-dessus de la tête, bras-ressorts et balancier-pendule au poing droit.
function horlogeBlueprint(): BossBlueprint {
  const brass = 0xb8803a;
  const brassHi = 0xe8c070;
  const brassDk = 0x5a3a16;
  const steel = 0x3a4048;
  const steelHi = 0x6a7480;
  const glass = 0x2ad8c8;
  const glow = 0x6affd8;
  const glowHi = 0xd8fff8;

  const body: Vox[] = [
    // Jupe en cloche et socle d'acier.
    b(0, 0.12, 0, 1.3, 0.24, 0.9, brassDk),
    b(0, 0.4, 0, 1.06, 0.34, 0.76, brass),
    b(0, 0.7, 0, 0.88, 0.3, 0.64, brass),
    b(0, 0.06, 0, 1.36, 0.1, 0.94, steel),
    // Torse et cadran de verre sur la poitrine.
    b(0, 1.14, 0, 0.96, 0.6, 0.6, brass),
    b(0, 1.16, 0.3, 0.6, 0.5, 0.06, brassHi),
    b(0, 1.16, 0.34, 0.44, 0.38, 0.04, glass, true),
    b(0, 1.16, 0.37, 0.08, 0.32, 0.03, glowHi, true),
    b(0.1, 1.2, 0.37, 0.22, 0.07, 0.03, glowHi, true),
    // Col, épaulières et rivets lumineux.
    b(0, 1.5, 0, 1.1, 0.16, 0.64, brassDk),
    ...dupX([
      b(0.64, 1.42, 0, 0.3, 0.24, 0.46, brassDk),
      b(0.66, 1.56, 0, 0.22, 0.1, 0.38, brassHi),
      b(0.72, 1.74, 0, 0.12, 0.24, 0.12, glow, true),
    ]),
  ];

  const head: VoxPart = {
    pivot: [0, 1.56, 0.02],
    parts: [
      b(0, 0.06, 0, 0.3, 0.2, 0.3, steel),
      // Boîtier de montre et cadran.
      b(0, 0.44, 0, 0.6, 0.56, 0.54, brass),
      b(0, 0.44, 0.26, 0.46, 0.42, 0.06, brassHi),
      b(0, 0.44, 0.3, 0.36, 0.32, 0.04, glass, true),
      b(0, 0.44, 0.33, 0.06, 0.26, 0.03, glowHi, true),
      b(0.09, 0.46, 0.33, 0.16, 0.06, 0.03, glowHi, true),
      // Cloche de réveil et bouton de sonnerie.
      b(0, 0.78, 0, 0.44, 0.2, 0.42, brassDk),
      b(0, 0.92, 0, 0.24, 0.12, 0.24, brassHi),
      b(0, 1.02, 0, 0.1, 0.12, 0.1, glow, true),
    ],
  };

  const armLParts: Vox[] = [
    b(-0.1, -0.22, 0.04, 0.28, 0.46, 0.3, brassDk),
    b(-0.16, -0.58, 0.2, 0.22, 0.36, 0.22, steel),
    b(-0.16, -0.78, 0.32, 0.18, 0.14, 0.18, brassHi),
  ];
  const armRParts: Vox[] = [
    b(0.1, -0.22, 0.04, 0.28, 0.46, 0.3, brassDk),
    b(0.16, -0.58, 0.2, 0.22, 0.38, 0.22, steel),
    b(0.16, -0.82, 0.34, 0.18, 0.14, 0.18, brassHi),
  ];
  const weapon: VoxPart = {
    pivot: [0.16, -0.86, 0.4],
    parts: [
      // Balancier : tige d'acier et disque de cuivre lumineux.
      b(0, -0.3, 0.06, 0.08, 0.7, 0.08, steelHi),
      b(0, -0.74, 0.06, 0.46, 0.1, 0.46, brassHi),
      b(0, -0.86, 0.06, 0.34, 0.14, 0.34, brass),
      b(0, -0.96, 0.06, 0.16, 0.1, 0.16, glow, true),
    ],
  };

  const spinners: SpinnerPart[] = [
    {
      // Anneau de remontoir tournant au-dessus de la tête.
      pivot: [0, 0, 0],
      axis: 'y',
      speed: 1.1,
      parts: [
        b(-0.66, 2.12, 0, 0.34, 0.08, 0.1, brassHi),
        b(0.66, 2.12, 0, 0.34, 0.08, 0.1, brassHi),
        b(0, 2.12, -0.66, 0.1, 0.08, 0.34, brassHi),
        b(0, 2.12, 0.66, 0.1, 0.08, 0.34, brassHi),
        b(0, 2.12, 0.62, 0.12, 0.12, 0.12, glow, true),
      ],
    },
  ];

  return {
    body,
    head,
    armL: { pivot: [-0.66, 1.42, 0.04], parts: armLParts },
    armR: { pivot: [0.66, 1.42, 0.04], parts: armRParts },
    weapon,
    spinners,
  };
}

// ------------------------------------------------------ CŒUR DE LA MACHINE-MONDE (v1.19)
// Réacteur-cœur suspendu : noyau de cuivre incandescent cerclé de fer, cage de poutres,
// cheminées de refroidissement, marteaux-pistons aux deux bras et couronne d'engrenages.
function machineBlueprint(): BossBlueprint {
  const iron = 0x3a4048;
  const ironHi = 0x6a7480;
  const ironDk = 0x1c2026;
  const copper = 0xb86a30;
  const copperHi = 0xf0a050;
  const copperDk = 0x5a2c10;
  const core = 0xff8a3a;
  const coreHi = 0xffe6a0;
  const teal = 0x5af0e0;

  const body: Vox[] = [
    // Noyau en deux étages et cerclage.
    b(0, 0.9, 0, 1.5, 0.5, 1.2, copperDk),
    b(0, 1.42, 0, 1.74, 0.56, 1.34, copper),
    b(0, 1.42, 0.66, 0.8, 0.44, 0.08, core, true),
    b(0, 1.42, -0.66, 0.8, 0.44, 0.08, core, true),
    b(0, 1.42, 0, 1.2, 0.3, 1.4, core, true),
    b(0, 1.42, 0, 0.54, 0.2, 1.46, coreHi, true),
    b(0, 1.98, 0, 1.4, 0.5, 1.0, iron),
    b(0, 2.5, 0, 1.06, 0.34, 0.8, ironHi),
    // Cage de poutres verticales autour du noyau.
    ...dupX([
      b(1.0, 1.46, 0.6, 0.2, 1.5, 0.2, ironHi),
      b(1.0, 1.46, -0.6, 0.2, 1.5, 0.2, ironHi),
      b(0.62, 2.46, 0.6, 0.2, 0.5, 0.2, teal, true),
      b(0.62, 2.46, -0.6, 0.2, 0.5, 0.2, teal, true),
    ]),
    // Cheminées de refroidissement.
    ...dupX([
      b(0.5, 2.86, 0, 0.2, 0.42, 0.24, ironDk),
      b(0.5, 3.08, 0, 0.3, 0.12, 0.32, copperHi),
    ]),
    // Socle flottant et tuyère.
    b(0, 0.56, 0, 1.2, 0.22, 0.94, ironDk),
    b(0, 0.3, 0, 0.8, 0.26, 0.62, copperDk),
    b(0, 0.12, 0, 0.42, 0.16, 0.42, teal, true),
  ];

  const head: VoxPart = {
    pivot: [0, 2.62, 0.04],
    parts: [
      // Œil-capteur : lentille turquoise sous un casque de cuivre.
      b(0, 0.1, 0, 0.62, 0.3, 0.54, copperDk),
      b(0, 0.24, 0, 0.7, 0.14, 0.6, copperHi),
      b(0, 0.08, 0.28, 0.34, 0.2, 0.08, teal, true),
      b(0, 0.08, 0.33, 0.14, 0.1, 0.05, coreHi, true),
      b(0, 0.42, 0, 0.16, 0.24, 0.16, ironHi),
      b(0, 0.56, 0, 0.24, 0.08, 0.24, teal, true),
    ],
  };

  const armLParts: Vox[] = [
    b(-0.16, -0.26, 0.04, 0.42, 0.5, 0.44, iron),
    b(-0.2, -0.72, 0.1, 0.3, 0.46, 0.3, ironHi),
    b(-0.2, -1.06, 0.32, 0.54, 0.34, 0.54, copper),
  ];
  const armRParts: Vox[] = [
    b(0.16, -0.26, 0.04, 0.42, 0.5, 0.44, iron),
    b(0.2, -0.72, 0.1, 0.3, 0.46, 0.3, ironHi),
    b(0.2, -1.06, 0.32, 0.54, 0.34, 0.54, copper),
  ];
  const weapon: VoxPart = {
    pivot: [0.2, -1.1, 0.36],
    parts: [
      // Marteau-piston : vérin et masse de fonte à foyer incandescent.
      b(0, -0.2, 0, 0.24, 0.36, 0.24, ironHi),
      b(0, -0.5, 0, 0.76, 0.42, 0.76, iron),
      b(0, -0.5, 0, 0.56, 0.48, 0.56, copperHi),
      b(0, -0.5, 0.3, 0.24, 0.24, 0.06, core, true),
    ],
  };

  const spinners: SpinnerPart[] = [
    {
      // Couronne d'engrenages en orbite autour du cœur.
      pivot: [0, 0, 0],
      axis: 'y',
      speed: 0.7,
      parts: [
        b(-1.5, 1.46, 0, 0.46, 0.12, 0.46, copperHi),
        b(1.5, 1.46, 0, 0.46, 0.12, 0.46, copperHi),
        b(0, 1.46, -1.3, 0.46, 0.12, 0.46, copperHi),
        b(0, 1.46, 1.3, 0.46, 0.12, 0.46, copperHi),
        b(-1.5, 1.58, 0, 0.22, 0.1, 0.22, teal, true),
        b(1.5, 1.58, 0, 0.22, 0.1, 0.22, teal, true),
        b(0, 1.58, -1.3, 0.22, 0.1, 0.22, teal, true),
        b(0, 1.58, 1.3, 0.22, 0.1, 0.22, teal, true),
      ],
    },
  ];

  return {
    body,
    head,
    armL: { pivot: [-1.0, 2.1, 0.04], parts: armLParts },
    armR: { pivot: [1.0, 2.1, 0.04], parts: armRParts },
    weapon,
    spinners,
  };
}

// ------------------------------------------------------ rig 3D articulé + animation

export interface BossRig {
  kind: BossKind;
  group: THREE.Group;
  body: THREE.Group;
  head: THREE.Group | null;
  armL: THREE.Group | null;
  armR: THREE.Group | null;
  weapon: THREE.Group | null;
  wingsL: THREE.Group[];
  wingsR: THREE.Group[];
  spinners: THREE.Group[];
  spinAxis: ('x' | 'y' | 'z')[];
  spinSpeed: number[];
  legs: THREE.Group[];
  tails: THREE.Group[];
  abdomen: THREE.Group | null;
  mats: VoxMats;
  aura: THREE.PointLight;
  hover: number;
  scale: number;
  auraColor: number;
  auraRage: number;
  spark: number;
  sparkY: number;
  /** Positions de repos de certains bras (pour les reculs). */
  armRBase: THREE.Vector3;
  armLBase: THREE.Vector3;
  headBaseZ: number;
}

export function buildBossRig(kind: BossKind): BossRig {
  const def = BOSS_DEFS[kind];
  const bp = BLUEPRINTS[kind as Exclude<BossKind, 'boss'>]();
  const mats = makeVoxMats();
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  body.add(voxMesh(bp.body, mats));

  const attach = (part: VoxPart, parent: THREE.Object3D): THREE.Group => {
    const g = new THREE.Group();
    g.position.set(part.pivot[0], part.pivot[1], part.pivot[2]);
    g.add(voxMesh(part.parts, mats));
    parent.add(g);
    return g;
  };

  const head = bp.head ? attach(bp.head, body) : null;
  const armL = bp.armL ? attach(bp.armL, body) : null;
  const armR = bp.armR ? attach(bp.armR, body) : null;
  const weapon = bp.weapon && armR ? attach(bp.weapon, armR) : null;
  const wingsL = (bp.wingsL ?? []).map((p) => attach(p, body));
  const wingsR = (bp.wingsR ?? []).map((p) => attach(p, body));
  const spinners: THREE.Group[] = [];
  const spinAxis: ('x' | 'y' | 'z')[] = [];
  const spinSpeed: number[] = [];
  for (const s of bp.spinners ?? []) {
    spinners.push(attach(s, body));
    spinAxis.push(s.axis);
    spinSpeed.push(s.speed);
  }
  const legs = (bp.legs ?? []).map((p) => attach(p, body));
  const tails: THREE.Group[] = [];
  let parent: THREE.Object3D = body;
  for (const t of bp.tails ?? []) {
    const g = attach(t, parent);
    tails.push(g);
    parent = g;
  }
  const abdomen = bp.abdomen ? attach(bp.abdomen, body) : null;

  const aura = new THREE.PointLight(def.auraColor, 34, 22, 1.4);
  const auraY = kind === 'hive' || kind === 'wyrm' ? 1.6 : 2.2;
  aura.position.set(0, auraY, 0.5);
  body.add(aura);

  group.scale.setScalar(def.scale);
  return {
    kind,
    group,
    body,
    head,
    armL,
    armR,
    weapon,
    wingsL,
    wingsR,
    spinners,
    spinAxis,
    spinSpeed,
    legs,
    tails,
    abdomen,
    mats,
    aura,
    hover: def.hover,
    scale: def.scale,
    auraColor: def.auraColor,
    auraRage: def.auraRage,
    spark: def.sparkColor,
    sparkY: def.sparkY,
    armRBase: armR ? armR.position.clone() : new THREE.Vector3(),
    armLBase: armL ? armL.position.clone() : new THREE.Vector3(),
    headBaseZ: head ? head.position.z : 0,
  };
}

export interface BossRigAnim {
  t: number;
  dt: number;
  phase2: boolean;
  entrance: boolean;
  windup: boolean;
  attack: boolean;
  stateTime: number;
  hit: boolean;
  parry: boolean;
  dead: boolean;
  deathT: number;
}

function dampAngle(cur: number, target: number, rate: number, dt: number): number {
  return cur + (target - cur) * Math.min(1, rate * dt);
}

// Anime le rig complet : flottement, tôle, ailes, pattes, queue, armes, lueurs.
export function animateBossRig(rig: BossRig, o: BossRigAnim): void {
  const t = o.t;
  const dt = Math.max(0.0001, o.dt);

  if (o.dead) {
    const k = Math.min(1, Math.max(0, o.deathT / 1.9));
    rig.mats.glow.color.setRGB(k < 0.5 ? 2.2 : 2.4, k < 0.5 ? 2.2 : 0.8, k < 0.5 ? 2.2 : 0.5);
    rig.aura.color.setHex(0xff3a1a);
    rig.aura.intensity = 70 * (1 - k) + Math.sin(k * 60) * 25 * (1 - k);
    rig.body.position.x = Math.sin(t * 34) * 0.12 * (1 - k);
    for (let i = 0; i < rig.wingsL.length; i++) {
      const wl = rig.wingsL[i];
      const wr = rig.wingsR[i];
      if (wl) wl.rotation.z = -k * 1.5 - Math.sin(t * 22 + i) * 0.1;
      if (wr) wr.rotation.z = k * 1.5 + Math.sin(t * 22 + i) * 0.1;
    }
    if (rig.head) rig.head.rotation.x = k * 0.7;
    return;
  }

  const st = o.stateTime;
  const attackK = o.attack ? Math.min(1, Math.max(0, st / 0.22)) : 0;
  const flip = o.entrance ? Math.sin(Math.min(1, st / 3.2) * Math.PI) * 0.2 : 0;

  // Corps : flottement, inclinaison, secousse quand touché.
  rig.body.position.y = Math.sin(t * 2.2) * 0.06 + (o.windup ? Math.sin(t * 22) * 0.02 : 0);
  rig.body.position.x = o.hit ? Math.sin(t * 80) * 0.07 : 0;
  rig.body.rotation.x =
    flip + (o.windup ? -0.18 : o.attack ? 0.34 : 0.03 + Math.sin(t * 1.7) * 0.02);
  rig.body.rotation.z = Math.sin(t * 1.3) * 0.03 + (o.attack ? -0.1 * attackK : 0);
  rig.body.rotation.y = o.attack ? Math.sin(attackK * Math.PI) * 0.45 : o.windup ? -0.2 : 0;

  if (rig.head) {
    rig.head.rotation.x = o.windup ? 0.22 : o.attack ? -0.16 : Math.sin(t * 1.9) * 0.05;
    rig.head.rotation.y = o.entrance ? Math.sin(t * 2.2) * 0.25 : Math.sin(t * 0.8) * 0.14;
    rig.head.position.z = rig.headBaseZ + (rig.kind === 'wyrm' && o.attack ? 0.36 * attackK : 0);
  }

  // Ailes : battement ample, déployées à l'entrée et en phase 2, repliées en attaque.
  const flapSpeed = o.phase2 ? 7.2 : o.entrance ? 5.2 : 3;
  const spreadK = o.entrance ? 0.22 : o.phase2 ? 0.16 : o.windup ? 0.26 : o.attack ? -0.36 : 0;
  const waveAmp = rig.kind === 'wyrm' ? 0.26 : 0.12;
  for (let i = 0; i < rig.wingsR.length; i++) {
    const wave = Math.sin(t * flapSpeed + i * 0.6) * waveAmp * (o.phase2 ? 1.25 : 1);
    const wr = rig.wingsR[i];
    const wl = rig.wingsL[i];
    if (wr) wr.rotation.z = spreadK + wave;
    if (wl) wl.rotation.z = -(spreadK + wave);
    if (wr) wr.rotation.x = Math.sin(t * 1.4 + i) * 0.06;
    if (wl) wl.rotation.x = Math.sin(t * 1.4 + i) * 0.06;
  }

  // Queue articulée.
  for (let i = 0; i < rig.tails.length; i++) {
    const seg = rig.tails[i];
    if (!seg) continue;
    seg.rotation.y = Math.sin(t * 2.2 - i * 0.7) * (0.16 + i * 0.03) + (o.attack ? 0.12 : 0);
    seg.rotation.x = Math.sin(t * 1.6 - i) * 0.06 - (o.windup ? 0.08 : 0);
  }

  // Patte de la mère des larves : frétillement rapide, accéléré en phase 2.
  for (let i = 0; i < rig.legs.length; i++) {
    const leg = rig.legs[i];
    if (!leg) continue;
    const side = i % 2 === 0 ? 1 : -1;
    leg.rotation.x = Math.sin(t * 8.5 + i * 1.35) * 0.2 * (o.phase2 ? 1.4 : 1) - (o.attack ? 0.25 : 0);
    leg.rotation.z = side * Math.sin(t * 4.2 + i * 0.8) * 0.08;
  }

  // Éléments en rotation continue (auréoles, lames, pièces, braises).
  for (let i = 0; i < rig.spinners.length; i++) {
    const sp = rig.spinners[i];
    if (!sp) continue;
    const speed = (rig.spinSpeed[i] ?? 1) * (o.phase2 ? 2.1 : 1) * (o.entrance ? 1.4 : 1);
    const axis = rig.spinAxis[i] ?? 'y';
    sp.rotation[axis] += dt * speed;
  }

  // Spécifiques par archétype.
  switch (rig.kind) {
    case 'warden': {
      const armTarget = o.entrance ? -2.3 : o.windup ? -2.3 : o.attack ? 0.95 : 0.15 + Math.sin(t * 1.6) * 0.05;
      if (rig.armR) {
        rig.armR.rotation.x = dampAngle(rig.armR.rotation.x, armTarget, o.entrance ? 9 : 16, dt);
        rig.armR.rotation.z = 0.2;
      }
      if (rig.weapon) {
        rig.weapon.rotation.x = dampAngle(rig.weapon.rotation.x, o.entrance ? -0.3 : o.windup ? -0.35 + Math.sin(t * 26) * 0.03 : o.attack ? 0.35 : 0.08, 16, dt);
      }
      if (rig.armL) {
        rig.armL.rotation.x = dampAngle(rig.armL.rotation.x, o.entrance ? -0.9 : o.windup ? -0.6 : 0.05 + Math.sin(t * 1.5) * 0.06, 10, dt);
        rig.armL.rotation.z = -0.22 - Math.sin(t * 1.8) * 0.05;
      }
      break;
    }
    case 'hive': {
      if (rig.abdomen) {
        const pulse = 1 + Math.sin(t * (o.phase2 ? 7 : 4)) * (o.phase2 ? 0.09 : 0.05) + (o.windup ? 0.09 : 0);
        rig.abdomen.scale.setScalar(pulse);
        rig.abdomen.rotation.x = o.windup ? -0.14 : o.attack ? 0.16 : Math.sin(t * 1.5) * 0.04;
      }
      if (rig.armR) rig.armR.rotation.x = o.windup ? -0.5 : 0.1;
      if (rig.armL) rig.armL.rotation.x = o.windup ? -0.5 : 0.1;
      break;
    }
    case 'choir': {
      const raise = o.entrance ? -0.35 : o.windup ? -1.25 : o.attack ? 0.55 : 0.05 + Math.sin(t * 1.6) * 0.06;
      if (rig.armL) {
        rig.armL.rotation.x = dampAngle(rig.armL.rotation.x, raise, 10, dt);
        rig.armL.rotation.z = -(0.12 + (o.windup ? 0.32 : 0) + Math.sin(t * 1.7) * 0.04);
      }
      if (rig.armR) {
        rig.armR.rotation.x = dampAngle(rig.armR.rotation.x, raise, 10, dt);
        rig.armR.rotation.z = 0.12 + (o.windup ? 0.32 : 0) + Math.sin(t * 1.7) * 0.04;
      }
      break;
    }
    case 'miser': {
      if (rig.armR) {
        rig.armR.rotation.x = dampAngle(rig.armR.rotation.x, o.entrance ? -0.5 : o.windup ? -0.42 : 0.06 + Math.sin(t * 1.5) * 0.04, 10, dt);
        rig.armR.position.z = rig.armRBase.z - (o.attack ? 0.22 * attackK : 0);
      }
      if (rig.armL) {
        rig.armL.rotation.x = dampAngle(rig.armL.rotation.x, o.entrance ? -0.6 : o.windup ? -0.72 : o.attack ? 0.38 : 0.06, 10, dt);
        rig.armL.rotation.z = 0.1 + (o.windup ? 0.2 : 0);
      }
      break;
    }
    case 'crucible': {
      const armTarget = o.entrance ? -2.2 : o.windup ? -2.2 : o.attack ? 0.9 : 0.12 + Math.sin(t * 1.4) * 0.05;
      if (rig.armR) {
        rig.armR.rotation.x = dampAngle(rig.armR.rotation.x, armTarget, o.entrance ? 9 : 15, dt);
        rig.armR.rotation.z = 0.2;
      }
      if (rig.weapon) {
        rig.weapon.rotation.x = dampAngle(rig.weapon.rotation.x, o.entrance ? -0.25 : o.windup ? -0.4 + Math.sin(t * 26) * 0.03 : o.attack ? 0.3 : 0.08, 15, dt);
      }
      if (rig.armL) {
        rig.armL.rotation.x = dampAngle(rig.armL.rotation.x, o.entrance ? -1.5 : o.windup ? -1.6 : o.attack ? 0.7 : 0.12 + Math.sin(t * 1.5 + 1) * 0.06, 11, dt);
        rig.armL.rotation.z = -0.22;
      }
      break;
    }
    case 'wyrm': {
      const reach = o.entrance ? -0.8 : o.windup ? -0.85 : o.attack ? 0.7 : 0.1 + Math.sin(t * 3) * 0.1;
      if (rig.armL) {
        rig.armL.rotation.x = dampAngle(rig.armL.rotation.x, reach, 12, dt);
        rig.armL.rotation.z = -0.15;
      }
      if (rig.armR) {
        rig.armR.rotation.x = dampAngle(rig.armR.rotation.x, reach, 12, dt);
        rig.armR.rotation.z = 0.15;
      }
      break;
    }
    case 'secret': {
      // Sceptre levé au repos, brandi en télégraphe puis abattu en attaque ; bras gauche en garde.
      const scepter = o.entrance ? -0.55 : o.windup ? -0.85 + Math.sin(t * 24) * 0.04 : o.attack ? 0.72 : 0.08 + Math.sin(t * 1.8) * 0.05;
      if (rig.armR) {
        rig.armR.rotation.x = dampAngle(rig.armR.rotation.x, scepter, o.entrance ? 8 : 14, dt);
        rig.armR.rotation.z = 0.16;
      }
      if (rig.weapon) {
        rig.weapon.rotation.x = dampAngle(rig.weapon.rotation.x, o.attack ? 0.22 : o.windup ? -0.18 : 0.04, 14, dt);
      }
      if (rig.armL) {
        rig.armL.rotation.x = dampAngle(rig.armL.rotation.x, o.entrance ? -0.9 : o.windup ? -1.05 : o.attack ? 0.5 : 0.06 + Math.sin(t * 1.6 + 1) * 0.05, 10, dt);
        rig.armL.rotation.z = -0.2;
      }
      break;
    }
    case 'titan': {
      // Mailloche levée à deux mains au-dessus de la tête en télégraphe, abattue au sol en attaque.
      const swing = o.entrance ? -1.2 : o.windup ? -2.5 + Math.sin(t * 24) * 0.04 : o.attack ? 0.85 : 0.1 + Math.sin(t * 1.3) * 0.04;
      if (rig.armR) {
        rig.armR.rotation.x = dampAngle(rig.armR.rotation.x, swing, o.entrance ? 7 : 13, dt);
        rig.armR.rotation.z = 0.12;
      }
      if (rig.weapon) {
        rig.weapon.rotation.x = dampAngle(rig.weapon.rotation.x, o.windup ? -0.35 : o.attack ? 0.2 : 0.04, 13, dt);
      }
      if (rig.armL) {
        rig.armL.rotation.x = dampAngle(rig.armL.rotation.x, o.entrance ? -0.6 : o.windup ? -1.9 : o.attack ? 0.6 : 0.08 + Math.sin(t * 1.4 + 1) * 0.05, 10, dt);
        rig.armL.rotation.z = -0.14;
      }
      break;
    }
    case 'oracle': {
      // Sceptre levé haut en télégraphe (le décret se prépare), bras libres en prière au repos.
      const staff = o.entrance ? -0.5 : o.windup ? -1.35 + Math.sin(t * 26) * 0.04 : o.attack ? 0.65 : -0.08 + Math.sin(t * 1.7) * 0.05;
      if (rig.armR) {
        rig.armR.rotation.x = dampAngle(rig.armR.rotation.x, staff, o.entrance ? 8 : 13, dt);
        rig.armR.rotation.z = 0.16;
      }
      if (rig.weapon) {
        rig.weapon.rotation.x = dampAngle(rig.weapon.rotation.x, o.windup ? 0.14 : o.attack ? -0.1 : 0.03, 12, dt);
      }
      if (rig.armL) {
        rig.armL.rotation.x = dampAngle(rig.armL.rotation.x, o.entrance ? -0.9 : o.windup ? -1.1 : o.attack ? 0.45 : -0.22 + Math.sin(t * 1.6 + 1) * 0.06, 10, dt);
        rig.armL.rotation.z = -0.2 - (o.windup ? 0.2 : 0);
      }
      break;
    }
    case 'duelliste': {
      // Salut au repos, rapière tendue en télégraphe puis grand coup droit en attaque.
      const thrust = o.entrance ? -1.0 : o.windup ? -0.72 + Math.sin(t * 28) * 0.03 : o.attack ? 0.42 : -0.08 + Math.sin(t * 1.8) * 0.05;
      if (rig.armR) {
        rig.armR.rotation.x = dampAngle(rig.armR.rotation.x, thrust, o.entrance ? 9 : 18, dt);
        rig.armR.rotation.z = 0.14;
      }
      if (rig.weapon) {
        rig.weapon.rotation.x = dampAngle(rig.weapon.rotation.x, o.windup ? 0.18 : o.attack ? -0.12 : -0.32, 16, dt);
      }
      if (rig.armL) {
        rig.armL.rotation.x = dampAngle(rig.armL.rotation.x, o.entrance ? -0.8 : o.windup ? -0.5 : o.attack ? 0.75 : 0.1 + Math.sin(t * 1.7 + 1) * 0.06, 11, dt);
        rig.armL.rotation.z = -0.26;
      }
      break;
    }
    case 'inquisiteur': {
      // Encensoir balancé au repos, levé haut en télégraphe puis abattu en attaque ; grimoire ouvert.
      const swing = o.entrance ? -1.2 : o.windup ? -1.9 + Math.sin(t * 24) * 0.04 : o.attack ? 0.55 : -0.25 + Math.sin(t * 1.6) * 0.08;
      if (rig.armR) {
        rig.armR.rotation.x = dampAngle(rig.armR.rotation.x, swing, o.entrance ? 8 : 12, dt);
        rig.armR.rotation.z = 0.16;
      }
      if (rig.weapon) {
        rig.weapon.rotation.x = dampAngle(rig.weapon.rotation.x, o.windup ? 0.2 : o.attack ? -0.2 : Math.sin(t * 1.9) * 0.12, 10, dt);
      }
      if (rig.armL) {
        rig.armL.rotation.x = dampAngle(rig.armL.rotation.x, o.entrance ? -0.8 : -0.55, 8, dt);
        rig.armL.rotation.z = -0.24;
      }
      break;
    }
    case 'horloge': {
      // Balancier balancé au repos, relevé en télégraphe puis abattu en attaque.
      const swing = o.entrance ? -1.1 : o.windup ? -1.8 + Math.sin(t * 24) * 0.05 : o.attack ? 0.6 : -0.2 + Math.sin(t * 2.4) * 0.14;
      if (rig.armR) {
        rig.armR.rotation.x = dampAngle(rig.armR.rotation.x, swing, o.entrance ? 8 : 13, dt);
        rig.armR.rotation.z = 0.14;
      }
      if (rig.weapon) {
        rig.weapon.rotation.x = dampAngle(rig.weapon.rotation.x, Math.sin(t * 2.4) * 0.22, 12, dt);
      }
      if (rig.armL) {
        rig.armL.rotation.x = dampAngle(rig.armL.rotation.x, o.entrance ? -0.8 : o.windup ? -1.0 : o.attack ? 0.5 : 0.08 + Math.sin(t * 1.8 + 1) * 0.06, 10, dt);
        rig.armL.rotation.z = -0.22;
      }
      break;
    }
    case 'machine': {
      // Deux pistons- marteaux levés en télégraphe puis abattus ensemble en attaque.
      const slam = o.entrance ? -0.9 : o.windup ? -2.0 + Math.sin(t * 22) * 0.05 : o.attack ? 0.75 : 0.06 + Math.sin(t * 1.4) * 0.06;
      if (rig.armR) {
        rig.armR.rotation.x = dampAngle(rig.armR.rotation.x, slam, o.entrance ? 7 : 13, dt);
        rig.armR.rotation.z = 0.12;
      }
      if (rig.armL) {
        rig.armL.rotation.x = dampAngle(rig.armL.rotation.x, o.entrance ? -0.9 : o.windup ? -1.7 + Math.sin(t * 22 + 1) * 0.05 : o.attack ? 0.65 : 0.06 + Math.sin(t * 1.4 + 1) * 0.06, 9, dt);
        rig.armL.rotation.z = -0.12;
      }
      if (rig.weapon) {
        rig.weapon.rotation.x = dampAngle(rig.weapon.rotation.x, o.windup ? -0.3 : o.attack ? 0.2 : 0.04, 12, dt);
      }
      break;
    }
    case 'metamorphe': {
      // Tenaille levée en télégraphe, abattue en attaque ; les épaulières s'écartent en phase 2.
      const lift = o.entrance ? -0.8 : o.windup ? -2.1 + Math.sin(t * 20) * 0.06 : o.attack ? 0.8 : -0.12 + Math.sin(t * 2.0) * 0.1;
      if (rig.armR) {
        rig.armR.rotation.x = dampAngle(rig.armR.rotation.x, lift, o.entrance ? 7 : 13, dt);
        rig.armR.rotation.z = 0.16 + (o.phase2 ? 0.2 : 0) + Math.sin(t * 1.6) * 0.05;
      }
      if (rig.armL) {
        rig.armL.rotation.x = dampAngle(rig.armL.rotation.x, o.entrance ? -0.8 : o.windup ? -1.6 : o.attack ? 0.5 : 0.1 + Math.sin(t * 1.6 + 1) * 0.08, 10, dt);
        rig.armL.rotation.z = -0.16 - (o.phase2 ? 0.2 : 0);
      }
      if (rig.weapon) {
        rig.weapon.rotation.x = dampAngle(rig.weapon.rotation.x, o.windup ? -0.5 : o.attack ? 0.35 : 0.05 + Math.sin(t * 2.4) * 0.06, 12, dt);
      }
      break;
    }
    case 'invocateur': {
      // Bras ouverts en chaire : écartés en télégraphe et en appel, refermés en attaque.
      const spread = o.entrance ? 0.5 : o.windup ? 1.15 + Math.sin(t * 14) * 0.05 : o.attack ? -0.35 : 0.55 + Math.sin(t * 1.5) * 0.1;
      if (rig.armL) {
        rig.armL.rotation.z = dampAngle(rig.armL.rotation.z, -spread, 9, dt);
        rig.armL.rotation.x = dampAngle(rig.armL.rotation.x, o.attack ? 0.5 : -0.15, 10, dt);
      }
      if (rig.armR) {
        rig.armR.rotation.z = dampAngle(rig.armR.rotation.z, spread, 9, dt);
        rig.armR.rotation.x = dampAngle(rig.armR.rotation.x, o.attack ? 0.5 : -0.15, 10, dt);
      }
      if (rig.weapon) {
        rig.weapon.rotation.x = dampAngle(rig.weapon.rotation.x, o.windup ? Math.sin(t * 16) * 0.3 : Math.sin(t * 2.2) * 0.1, 12, dt);
      }
      break;
    }
    default:
      break;
  }

  // Lueurs : dorées au repos, rouges/incandescentes en phase 2, blanches en télégraphe.
  // v1.38 : pulsation lente des points faibles (plus rapide en phase 2) et pointe d'éclat à l'impact.
  const pulse = 0.9 + 0.1 * Math.sin(t * (o.phase2 ? 9.5 : 5.5));
  if (o.hit || o.parry) {
    rig.mats.glow.color.setRGB(2.7, 2.7, 2.7);
  } else if (o.phase2) {
    rig.mats.glow.color.setRGB(1.12 * pulse, 0.64 * pulse, 0.42 * pulse);
  } else {
    rig.mats.glow.color.setRGB(1.04 * pulse, 0.99 * pulse, 0.92 * pulse);
  }
  rig.aura.color.setHex(o.phase2 ? rig.auraRage : rig.auraColor);
  rig.aura.intensity = (o.entrance ? 50 : 34) + Math.sin(t * (o.phase2 ? 9 : 5)) * (o.phase2 ? 10 : 7) + (o.hit ? 16 : 0);
}

// Libère les géométries et matériaux d'un rig.
export function disposeBossRig(rig: BossRig): void {
  rig.group.traverse((obj) => {
    if (obj instanceof THREE.Mesh) obj.geometry.dispose();
  });
  rig.mats.body.dispose();
  rig.mats.glow.dispose();
}
