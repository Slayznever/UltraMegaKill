// Types partagés entre les modules du jeu (ennemis, armes, joueur).
// Aucune logique ici : uniquement des contrats.

import type * as THREE from 'three';

export type DamageSource =
  | 'revolver'
  | 'shotgun'
  | 'nail'
  | 'rail'
  | 'rocket'
  | 'melee'
  | 'explosion'
  | 'reflect'
  | 'environment'
  | 'whiplash'
  | 'saw'
  | 'fire'
  | 'arc'
  | 'coin'
  | 'copper';

export interface HitInfo {
  point: THREE.Vector3;
  dir: THREE.Vector3;
  headshot: boolean;
  source: DamageSource;
  /** Soin immédiat quand on touche (créature de sang). */
  healOnHit?: number;
  /** v1.27 — Dégât répercuté sur la moitié liée d'un GÉMEAU (évite la récursion). */
  linked?: boolean;
}

export interface EnemyLike {
  readonly id: number;
  readonly type: string;
  readonly boss: boolean;
  alive: boolean;
  pos: THREE.Vector3;
  headPos: THREE.Vector3;
  radius: number;
  height: number;
  hp: number;
  maxHp: number;
  stunned: boolean;
  /** Fenêtre de parry active (télégraphe d'attaque). */
  parryWindow: boolean;
  takeDamage(amount: number, info: HitInfo): void;
  applyKnockback(dir: THREE.Vector3, force: number): void;
}
