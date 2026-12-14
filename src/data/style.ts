import type { StyleBonus, StyleRank } from './types';

export const styleRanks: StyleRank[] = [
  { name: 'DESTRUCTIVE', letter: 'D', points: 200, decay: '15 / s', color: '#6f8fa8' },
  { name: 'CHAOTIC', letter: 'C', points: 300, decay: '18,75 / s', color: '#5d9b7a' },
  { name: 'BRUTAL', letter: 'B', points: 400, decay: '22,5 / s', color: '#b39a3e' },
  { name: 'ANARCHIC', letter: 'A', points: 500, decay: '30 / s', color: '#c07a2e' },
  { name: 'SUPREME', letter: 'S', points: 700, decay: '45 / s', color: '#d9542d' },
  { name: 'SSADISTIC', letter: 'SS', points: 850, decay: '60 / s', color: '#c81e2a' },
  { name: 'SSSHITSTORM', letter: 'SSS', points: 1000, decay: '90 / s', color: '#e01020' },
  { name: 'ULTRAKILL', letter: 'U', points: 1500, decay: '120 / s', color: '#ff2020' },
];

export const styleBonuses: StyleBonus[] = [
  { name: '+ PARRY', points: '100', how: 'Parer une attaque ennemie avec le Feedbacker.' },
  { name: '+ HEADSHOT', points: '80', how: 'Tuer un petit ennemi d’une balle dans la tête.' },
  { name: '+ BIG HEADSHOT', points: '150', how: 'Tuer un gros ennemi ou un boss à la tête.' },
  { name: '+ BIG KILL', points: '100 / 125', how: 'Tuer un gros ennemi. 125 au shotgun collé.' },
  { name: '+ RICOSHOT', points: '50 + 15 × pièces', how: 'Toucher un ennemi avec une balle déviée par une pièce.' },
  { name: '+ AIR SLAM', points: '160', how: 'Tuer un ennemi en l’air avec le ground slam.' },
  { name: '+ FRIENDLY FIRE', points: '200 / 250', how: 'Faire toucher un ennemi par un autre, ou renvoyer un projectile.' },
  { name: '+ FULL IMPACT', points: '240', how: 'Tuer avec un coup de shotgun alternatif chargé au maximum.' },
  { name: '+ ATTRAPTOR', points: '60', how: 'Tuer avec un clou ou une scie collée à un aimant.' },
  { name: '+ EXPLODED', points: '45', how: 'Tuer avec une explosion.' },
];

export const simulatorActions = [
  { label: 'HEADSHOT', points: 80, sound: 'hit' },
  { label: 'PARRY', points: 100, sound: 'parry' },
  { label: 'RICOSHOT', points: 95, sound: 'coin' },
  { label: 'BIG KILL', points: 100, sound: 'kill' },
  { label: 'FRIENDLY FIRE', points: 200, sound: 'hit' },
  { label: 'AIR SLAM', points: 160, sound: 'slam' },
  { label: 'PARRY', points: 100, sound: 'parry' },
  { label: 'FULL IMPACT', points: 240, sound: 'boom' },
  { label: 'HEADSHOT COMBO ×3', points: 60, sound: 'hit' },
  { label: 'RICOSHOT ×2', points: 110, sound: 'coin' },
  { label: 'MULTIKILL ×3', points: 110, sound: 'kill' },
  { label: 'BIG HEADSHOT', points: 150, sound: 'kill' },
  { label: 'ULTRAKILL', points: 0, sound: 'ultra' },
];

export const pRank = [
  'Rang S en temps.',
  'Rang S en kills.',
  'Rang S en style.',
  'Aucune mort, aucun respawn de checkpoint.',
  'Aucune assistance majeure activée.',
];
