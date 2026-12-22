import * as THREE from 'three';

// COOP v1.17 — avatar voxel simple du coéquipier (vu par l'autre joueur).
// Corps sombre, visière et accents à la couleur du rôle, arme factice devant.
const BODY = 0x343a46;
const BODY_DARK = 0x23272f;
const SKIN = 0xb8b0a2;

export class CoopAvatar {
  readonly group = new THREE.Group();
  private target = new THREE.Vector3();
  private targetYaw = 0;
  private targetPitch = 0;
  private head: THREE.Group;
  private mats: THREE.Material[] = [];
  private geos: THREE.BufferGeometry[] = [];
  private name = '';

  constructor(accent: number) {
    const mat = (color: number, emissive = 0x000000): THREE.MeshLambertMaterial => {
      const m = new THREE.MeshLambertMaterial({ color, emissive, flatShading: true });
      this.mats.push(m);
      return m;
    };
    const bodyMat = mat(BODY);
    const darkMat = mat(BODY_DARK);
    const skinMat = mat(SKIN);
    const accentMat = mat(accent, Math.round(accent * 0.25));

    const box = (w: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D = this.group): THREE.Mesh => {
      const g = new THREE.BoxGeometry(w, h, d);
      this.geos.push(g);
      const mesh = new THREE.Mesh(g, m);
      mesh.position.set(x, y, z);
      parent.add(mesh);
      return mesh;
    };

    // Jambes.
    box(0.22, 0.62, 0.26, darkMat, -0.17, 0.31, 0);
    box(0.22, 0.62, 0.26, darkMat, 0.17, 0.31, 0);
    // Torse + ceinture d'accent.
    box(0.64, 0.7, 0.36, bodyMat, 0, 1.02, 0);
    box(0.66, 0.1, 0.38, accentMat, 0, 0.72, 0);
    // Bras + arme factice (côté droit).
    box(0.18, 0.56, 0.2, bodyMat, -0.45, 1.05, 0);
    box(0.18, 0.56, 0.2, bodyMat, 0.45, 1.05, 0);
    box(0.14, 0.16, 0.78, darkMat, 0.45, 1.0, -0.34);
    box(0.1, 0.2, 0.12, accentMat, 0.45, 1.12, -0.3);
    // Tête (groupe pour l'inclinaison du regard).
    this.head = new THREE.Group();
    this.head.position.set(0, 1.62, 0);
    this.group.add(this.head);
    box(0.44, 0.4, 0.42, skinMat, 0, 0, 0, this.head);
    box(0.36, 0.1, 0.05, accentMat, 0, 0.03, -0.215, this.head);
    box(0.46, 0.08, 0.44, darkMat, 0, 0.22, 0, this.head);
  }

  get label(): string {
    return this.name;
  }

  reset(pos: THREE.Vector3, yaw: number, label: string): void {
    this.target.copy(pos);
    this.targetYaw = yaw;
    this.targetPitch = 0;
    this.name = label;
    this.group.position.copy(pos);
    this.group.rotation.y = yaw;
    this.head.rotation.x = 0;
    this.group.visible = true;
  }

  setPose(x: number, y: number, z: number, yaw: number, pitch: number): void {
    this.target.set(x, y, z);
    this.targetYaw = yaw;
    this.targetPitch = pitch;
  }

  setVisible(v: boolean): void {
    this.group.visible = v;
  }

  update(dt: number): void {
    if (!this.group.visible) return;
    const k = 1 - Math.exp(-14 * Math.max(0.001, dt));
    const dx = this.target.x - this.group.position.x;
    const dy = this.target.y - this.group.position.y;
    const dz = this.target.z - this.group.position.z;
    if (dx * dx + dy * dy + dz * dz > 64) {
      this.group.position.copy(this.target);
    } else {
      this.group.position.x += dx * k;
      this.group.position.y += dy * k;
      this.group.position.z += dz * k;
    }
    let dyaw = this.targetYaw - this.group.rotation.y;
    while (dyaw > Math.PI) dyaw -= Math.PI * 2;
    while (dyaw < -Math.PI) dyaw += Math.PI * 2;
    this.group.rotation.y += dyaw * k;
    this.head.rotation.x += (this.targetPitch * 0.6 - this.head.rotation.x) * k;
  }

  dispose(scene: THREE.Scene): void {
    scene.remove(this.group);
    for (const g of this.geos) g.dispose();
    for (const m of this.mats) m.dispose();
    this.geos.length = 0;
    this.mats.length = 0;
  }
}
