// Fantôme translucide du mode MIROIR : silhouette du joueur reconstruite à partir
// des échantillons enregistrés (position, visée, glissade, dash, tir, arme, mort).

import * as THREE from 'three';
import { MIRROR_ACT, clampMirror, type GhostFrame } from '../mirror';
import { MIRROR_FAMILY_COLORS, MIRROR_GHOST_COLORS, MIRROR_RIVAL_COLORS, type MirrorGhostPalette } from '../mirrorData';

/** Couleur hexadécimale du module partagé (« #8fe4ff ») → entier Three.js. */
function hexColor(hex: string): number {
  return parseInt(hex.replace('#', ''), 16);
}

export class MirrorGhost {
  readonly group = new THREE.Group();
  private readonly body = new THREE.Group();
  private readonly head = new THREE.Group();
  private readonly geoList: THREE.BufferGeometry[] = [];
  private readonly matBody: THREE.MeshBasicMaterial;
  private readonly matHead: THREE.MeshBasicMaterial;
  private readonly matVisor: THREE.MeshBasicMaterial;
  private readonly matGun: THREE.MeshBasicMaterial;
  private readonly matFlash: THREE.MeshBasicMaterial;
  private readonly matRing: THREE.MeshBasicMaterial;
  private readonly flashMesh: THREE.Mesh;
  private readonly ringMesh: THREE.Mesh;
  private flashTimer = 0;
  private time = 0;
  private slideCur = 1;
  private dashCur = 1;
  private deadCur = 0;
  /** Rival du DUEL : même silhouette, palette orange chaude (MIRROR_RIVAL_COLORS). */
  private rival = false;

  constructor(scene: THREE.Scene) {
    const basic = (color: number, opacity: number): THREE.MeshBasicMaterial =>
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
    const ghost = MIRROR_GHOST_COLORS;
    this.matBody = basic(hexColor(ghost.body), 0.3);
    this.matHead = basic(hexColor(ghost.head), 0.44);
    this.matVisor = basic(hexColor(ghost.visor), 0.85);
    this.matGun = basic(hexColor(MIRROR_FAMILY_COLORS[0]!), 0.78);
    this.matFlash = basic(0xffe8a0, 0.95);
    this.matRing = basic(hexColor(ghost.ring), 0.42);

    const mesh = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D = this.body): THREE.Mesh => {
      this.geoList.push(geo);
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      m.renderOrder = 20;
      parent.add(m);
      return m;
    };

    // Torse, épaules, jambes : silhouette lisible de loin, translucide de près.
    mesh(new THREE.CapsuleGeometry(0.27, 0.44, 4, 10), this.matBody, 0, 1.0, 0);
    mesh(new THREE.BoxGeometry(0.74, 0.13, 0.26), this.matBody, 0, 1.32, 0);
    mesh(new THREE.BoxGeometry(0.16, 0.62, 0.2), this.matBody, -0.14, 0.31, 0);
    mesh(new THREE.BoxGeometry(0.16, 0.62, 0.2), this.matBody, 0.14, 0.31, 0);

    // Tête pivotante (suit le pitch enregistré) : sphère + visière vers l'avant (−Z).
    this.head.position.set(0, 1.62, 0);
    this.body.add(this.head);
    mesh(new THREE.SphereGeometry(0.2, 12, 10), this.matHead, 0, 0, 0, this.head);
    mesh(new THREE.BoxGeometry(0.26, 0.07, 0.07), this.matVisor, 0, 0.02, -0.17, this.head);

    // Arme tenue devant, colorée par famille ; éclair de bouche quand le fantôme tire.
    mesh(new THREE.BoxGeometry(0.1, 0.18, 0.66), this.matGun, 0.27, 1.06, -0.36);
    this.flashMesh = mesh(new THREE.SphereGeometry(0.13, 8, 6), this.matFlash, 0.27, 1.06, -0.76);
    this.flashMesh.visible = false;

    // Anneau au sol : repère le fantôme même à travers la fumée.
    this.ringMesh = mesh(new THREE.RingGeometry(0.4, 0.5, 24), this.matRing, 0, 0.03, 0, this.group);
    this.ringMesh.rotation.x = -Math.PI / 2;

    this.group.add(this.body);
    this.group.visible = false;
    scene.add(this.group);
  }

  setVisible(visible: boolean): void {
    this.group.visible = visible;
  }

  /** DUEL : le fantôme devient un rival visible (palette orange) ; désactivé, il reprend le bleu glacé. */
  setRival(rival: boolean): void {
    this.rival = rival;
    const palette: MirrorGhostPalette = rival ? MIRROR_RIVAL_COLORS : MIRROR_GHOST_COLORS;
    this.matBody.color.setHex(hexColor(palette.body));
    this.matHead.color.setHex(hexColor(palette.head));
    this.matVisor.color.setHex(hexColor(palette.visor));
    this.matRing.color.setHex(hexColor(palette.ring));
  }

  /** Vrai si le fantôme est affiché en rival de DUEL. */
  isRival(): boolean {
    return this.rival;
  }

  /** Remet la pose à zéro entre deux niveaux (glissade, dash, mort, éclair de tir). */
  reset(): void {
    this.time = 0;
    this.flashTimer = 0;
    this.slideCur = 1;
    this.dashCur = 1;
    this.deadCur = 0;
    this.flashMesh.visible = false;
    this.body.scale.set(1, 1, 1);
    this.body.rotation.x = 0;
    this.body.position.y = 0;
    this.ringMesh.rotation.z = 0;
  }

  update(frame: GhostFrame, dt: number): void {
    this.time += dt;
    const slide = (frame.act & MIRROR_ACT.SLIDE) !== 0;
    const dash = (frame.act & MIRROR_ACT.DASH) !== 0;
    const dead = (frame.act & MIRROR_ACT.DEAD) !== 0;
    const blend = Math.min(1, dt * 14);
    this.slideCur += ((slide ? 0.56 : 1) - this.slideCur) * blend;
    this.dashCur += ((dash ? 1.22 : 1) - this.dashCur) * blend;
    this.deadCur += ((dead ? 1 : 0) - this.deadCur) * blend;

    this.group.position.set(frame.x, frame.y, frame.z);
    this.group.rotation.y = frame.yaw;
    this.body.scale.set(1, Math.max(0.3, this.slideCur * (1 - this.deadCur * 0.35)), this.dashCur);
    this.body.rotation.x = -this.deadCur * 1.25;
    this.body.position.y = this.deadCur * 0.25;
    this.head.rotation.x = clampMirror(frame.pitch * 0.6, -0.75, 0.75);

    const famColor = hexColor(MIRROR_FAMILY_COLORS[frame.fam] ?? MIRROR_FAMILY_COLORS[6]!);
    this.matGun.color.setHex(famColor);

    if ((frame.act & MIRROR_ACT.FIRE) !== 0) this.flashTimer = 0.12;
    this.flashTimer = Math.max(0, this.flashTimer - dt);
    this.flashMesh.visible = this.flashTimer > 0 && !dead;

    const pulse = 0.5 + Math.sin(this.time * 3.2) * 0.5;
    this.matBody.opacity = 0.25 + pulse * 0.08;
    this.matHead.opacity = 0.38 + pulse * 0.1;
    this.matGun.opacity = 0.62 + pulse * 0.2;
    this.matRing.opacity = 0.3 + pulse * 0.22;
    if (!dead) this.ringMesh.rotation.z += dt * 0.8;
  }

  dispose(): void {
    this.group.parent?.remove(this.group);
    for (const geo of this.geoList) geo.dispose();
    this.geoList.length = 0;
    this.matBody.dispose();
    this.matHead.dispose();
    this.matVisor.dispose();
    this.matGun.dispose();
    this.matFlash.dispose();
    this.matRing.dispose();
  }
}
