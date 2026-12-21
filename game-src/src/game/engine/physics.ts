// Physique maison : monde de boîtes AABB, raycasts et déplacement de capsule
// (capsule approximée par une boîte verticale, radius + hauteur).
// Pas de moteur tiers : le comportement est prévisible et lisible.

import * as THREE from 'three';

export interface Box {
  id: number;
  min: THREE.Vector3;
  max: THREE.Vector3;
  alive: boolean;
  tag: string;
  /** PV pour les murs destructibles / barils (0 = indestructible). */
  hp: number;
  maxHp: number;
  /** false = cible traversable (sceau doré, zone de dégâts) : aucune collision, aucun blocage. */
  solid: boolean;
}

export interface RayHit {
  t: number;
  point: THREE.Vector3;
  normal: THREE.Vector3;
  box: Box;
}

export interface MoveResult {
  grounded: boolean;
  ceiling: boolean;
  wallX: number;
  wallZ: number;
}

export class World {
  readonly boxes: Box[] = [];
  private nextId = 1;

  addBox(min: THREE.Vector3, max: THREE.Vector3, tag = 'world', hp = 0, solid = true): Box {
    const box: Box = { id: this.nextId++, min, max, alive: true, tag, hp, maxHp: hp, solid };
    this.boxes.push(box);
    return box;
  }

  // Boîte centrée (centre XZ, base Y).
  addCentered(cx: number, baseY: number, cz: number, sx: number, sy: number, sz: number, tag = 'world'): Box {
    return this.addBox(
      new THREE.Vector3(cx - sx / 2, baseY, cz - sz / 2),
      new THREE.Vector3(cx + sx / 2, baseY + sy, cz + sz / 2),
      tag,
    );
  }

  remove(box: Box): void {
    box.alive = false;
  }

  clear(): void {
    this.boxes.length = 0;
  }

  private overlapSolid(px: number, py: number, pz: number, radius: number, height: number, box: Box): boolean {
    if (!box.alive || !box.solid) return false;
    return (
      px - radius < box.max.x &&
      px + radius > box.min.x &&
      py < box.max.y &&
      py + height > box.min.y &&
      pz - radius < box.max.z &&
      pz + radius > box.min.z
    );
  }

  pointSolid(x: number, y: number, z: number, pad = 0): boolean {
    for (const box of this.boxes) {
      if (!box.alive || !box.solid) continue;
      if (
        x > box.min.x - pad &&
        x < box.max.x + pad &&
        y > box.min.y - pad &&
        y < box.max.y + pad &&
        z > box.min.z - pad &&
        z < box.max.z + pad
      ) {
        return true;
      }
    }
    return false;
  }

  /**
   * Déplacement d'une boîte verticale avec résolution par axe (glissement le long des murs).
   * `pos` est le point au sol (centre XZ). Les vitesses ne sont pas modifiées ici.
   */
  moveBox(pos: THREE.Vector3, radius: number, height: number, delta: THREE.Vector3, out: MoveResult): void {
    out.grounded = false;
    out.ceiling = false;
    out.wallX = 0;
    out.wallZ = 0;
    const eps = 0.0015;

    if (delta.y !== 0) {
      pos.y += delta.y;
      for (const box of this.boxes) {
        if (!this.overlapSolid(pos.x, pos.y, pos.z, radius, height, box)) continue;
        if (delta.y < 0) {
          pos.y = box.max.y + eps;
          out.grounded = true;
        } else {
          pos.y = box.min.y - height - eps;
          out.ceiling = true;
        }
      }
    }

    if (delta.x !== 0) {
      pos.x += delta.x;
      for (const box of this.boxes) {
        if (!this.overlapSolid(pos.x, pos.y, pos.z, radius, height, box)) continue;
        if (delta.x > 0) {
          pos.x = box.min.x - radius - eps;
          out.wallX = -1;
        } else {
          pos.x = box.max.x + radius + eps;
          out.wallX = 1;
        }
      }
    }

    if (delta.z !== 0) {
      pos.z += delta.z;
      for (const box of this.boxes) {
        if (!this.overlapSolid(pos.x, pos.y, pos.z, radius, height, box)) continue;
        if (delta.z > 0) {
          pos.z = box.min.z - radius - eps;
          out.wallZ = -1;
        } else {
          pos.z = box.max.z + radius + eps;
          out.wallZ = 1;
        }
      }
    }
  }

  /** Rayon contre toutes les AABB. `dir` doit être normalisé. */
  raycast(origin: THREE.Vector3, dir: THREE.Vector3, maxDist: number, skipTag?: string, solidOnly = false): RayHit | null {
    let bestT = maxDist;
    let bestBox: Box | null = null;
    let bestNormal = new THREE.Vector3();
    const ix = 1 / (dir.x || 1e-9);
    const iy = 1 / (dir.y || 1e-9);
    const iz = 1 / (dir.z || 1e-9);

    for (const box of this.boxes) {
      if (!box.alive) continue;
      if (solidOnly && !box.solid) continue;
      if (skipTag && box.tag === skipTag) continue;
      let tmin = (box.min.x - origin.x) * ix;
      let tmax = (box.max.x - origin.x) * ix;
      let axis = 0;
      let sign = -1;
      if (tmin > tmax) {
        const tmp = tmin;
        tmin = tmax;
        tmax = tmp;
        sign = 1;
      }
      let t1 = (box.min.y - origin.y) * iy;
      let t2 = (box.max.y - origin.y) * iy;
      let sy = -1;
      if (t1 > t2) {
        const tmp = t1;
        t1 = t2;
        t2 = tmp;
        sy = 1;
      }
      if (t1 > tmin) {
        tmin = t1;
        tmax = Math.min(tmax, t2);
        axis = 1;
        sign = sy;
      } else {
        tmax = Math.min(tmax, t2);
      }
      t1 = (box.min.z - origin.z) * iz;
      t2 = (box.max.z - origin.z) * iz;
      let sz = -1;
      if (t1 > t2) {
        const tmp = t1;
        t1 = t2;
        t2 = tmp;
        sz = 1;
      }
      if (t1 > tmin) {
        tmin = t1;
        tmax = Math.min(tmax, t2);
        axis = 2;
        sign = sz;
      } else {
        tmax = Math.min(tmax, t2);
      }
      if (tmax < 0 || tmin > tmax || tmin > bestT || tmin < 0.0001) continue;
      bestT = tmin;
      bestBox = box;
      bestNormal = new THREE.Vector3(axis === 0 ? sign : 0, axis === 1 ? sign : 0, axis === 2 ? sign : 0);
    }

    if (!bestBox) return null;
    return {
      t: bestT,
      point: origin.clone().addScaledVector(dir, bestT),
      normal: bestNormal,
      box: bestBox,
    };
  }

  raycastDown(x: number, y: number, z: number, maxDist: number): RayHit | null {
    return this.raycast(new THREE.Vector3(x, y, z), new THREE.Vector3(0, -1, 0), maxDist, undefined, true);
  }

  /** Hauteur du sol sous un point (pour gibs et cadavres). */
  groundAt(x: number, y: number, z: number): number {
    const hit = this.raycastDown(x, y, z, 60);
    return hit ? hit.point.y : -60;
  }

  /** Est-ce qu'un mur vertical est proche (saut mural) ? */
  wallProbe(x: number, y: number, z: number, radius: number, dirX: number, dirZ: number): boolean {
    const origin = new THREE.Vector3(x, y + 0.5, z);
    const hit = this.raycast(origin, new THREE.Vector3(dirX, 0, dirZ), radius + 0.22, undefined, true);
    return hit !== null;
  }
}
