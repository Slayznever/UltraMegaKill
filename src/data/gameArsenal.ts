// Arsenal réel du jeu : construit par import direct du catalogue pur
// game-src/src/game/weapons/catalog.ts (aucun générateur, aucune expression régulière).

import { ARMS, FAMILIES, WEAPONS } from '../../game-src/src/game/weapons/catalog';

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

/** Les 7 familles et leurs modes, dans l'ordre des touches du jeu (1-5, 0, 6). */
export const arsenalFamilies: GameArsenalFamily[] = FAMILIES.map((family) => {
  const modes: GameArsenalMode[] = WEAPONS.filter((weapon) => weapon.family === family.index).map(
    (weapon) => ({
      id: `${family.id}-${weapon.slug}`,
      name: weapon.name,
      color: weapon.color,
      cooldown: weapon.cooldown,
      altCooldown: weapon.altCooldown,
      desc: weapon.desc,
      primary: [...weapon.primary],
      alt: [...weapon.altFacts],
    }),
  );
  if (family.id === 'arms') {
    for (const arm of ARMS) {
      modes.push({
        id: `${family.id}-${arm.slug}`,
        name: arm.name,
        color: arm.color,
        cooldown: arm.cooldown,
        altCooldown: arm.cooldown,
        desc: arm.desc,
        primary: [...arm.facts],
        alt: [],
      });
    }
  }
  return { id: family.id, index: family.index, name: family.name, modes };
});
