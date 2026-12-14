import * as THREE from 'three';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rnd = (a, b) => a + Math.random() * (b - a);

const TYPES = {
  husk: { hp: 42, speed: 3.15, radius: 0.55, scale: 1, damage: 9, range: 2.1, color: 0x8a5a4c },
  stray: { hp: 32, speed: 2.3, radius: 0.5, scale: 0.95, damage: 10, range: 15, color: 0x6d7a72 },
  brute: { hp: 420, speed: 2.6, radius: 1.4, scale: 2.3, damage: 24, range: 4.2, color: 0x7a2f24 },
};

export class Enemies {
  constructor(scene, world, audio, callbacks) {
    this.scene = scene;
    this.world = world;
    this.audio = audio;
    this.cb = callbacks || {};
    this.group = new THREE.Group();
    this.group.name = 'enemies';
    scene.add(this.group);
    this.list = [];
    this.hitMeshes = [];
    this.projectiles = [];
    this.orbs = [];
    this.particles = [];
    this.boss = null;
    this.geo = {
      torso: new THREE.BoxGeometry(0.92, 1.15, 0.52),
      head: new THREE.SphereGeometry(0.28, 8, 6),
      limb: new THREE.BoxGeometry(0.2, 0.9, 0.2),
      eye: new THREE.BoxGeometry(0.09, 0.05, 0.05),
      nail: new THREE.SphereGeometry(0.13, 6, 5),
      orb: new THREE.SphereGeometry(0.16, 8, 6),
      particle: new THREE.BoxGeometry(0.085, 0.085, 0.085),
      bruteTorso: new THREE.BoxGeometry(1.9, 2, 1.1),
      bruteHead: new THREE.SphereGeometry(0.5, 8, 6),
      horn: new THREE.ConeGeometry(0.16, 0.9, 5),
    };
    this.mat = {
      eye: new THREE.MeshBasicMaterial({ color: 0xff2a18 }),
      nail: new THREE.MeshBasicMaterial({ color: 0xff6a3a }),
      orb: new THREE.MeshBasicMaterial({ color: 0xff1a10 }),
      blood: new THREE.MeshBasicMaterial({ color: 0x8b0000 }),
    };
  }

  spawn(type, position) {
    const cfg = TYPES[type] || TYPES.husk;
    const group = new THREE.Group();
    const mats = [];
    const mkMat = (color) => {
      const m = new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.15 });
      mats.push(m);
      return m;
    };
    const bodyMat = mkMat(cfg.color);

    if (type === 'brute') {
      const torso = new THREE.Mesh(this.geo.bruteTorso, bodyMat);
      torso.position.y = 2.1;
      group.add(torso);
      const head = new THREE.Mesh(this.geo.bruteHead, bodyMat);
      head.position.y = 3.45;
      group.add(head);
      const eye = new THREE.Mesh(this.geo.eye, this.mat.eye);
      eye.scale.set(4, 3, 2);
      eye.position.set(0, 3.5, -0.46);
      group.add(eye);
      for (const s of [-1, 1]) {
        const horn = new THREE.Mesh(this.geo.horn, bodyMat);
        horn.position.set(0.35 * s, 3.85, 0);
        horn.rotation.z = -0.5 * s;
        group.add(horn);
        const arm = new THREE.Mesh(this.geo.limb, bodyMat);
        arm.scale.set(2.2, 2.4, 2.2);
        arm.position.set(1.25 * s, 2.05, 0);
        group.add(arm);
        const leg = new THREE.Mesh(this.geo.limb, bodyMat);
        leg.scale.set(2.4, 2.2, 2.4);
        leg.position.set(0.55 * s, 0.85, 0);
        group.add(leg);
      }
    } else {
      const torso = new THREE.Mesh(this.geo.torso, bodyMat);
      torso.position.y = 1.25;
      group.add(torso);
      const head = new THREE.Mesh(this.geo.head, bodyMat);
      head.position.y = 2.06;
      group.add(head);

      for (const s of [-1, 1]) {
        const eye = new THREE.Mesh(this.geo.eye, this.mat.eye);
        eye.position.set(0.1 * s, 2.08, -0.25);
        group.add(eye);
        const arm = new THREE.Mesh(this.geo.limb, bodyMat);
        arm.position.set(0.55 * s, 1.2, 0);
        group.add(arm);
        const leg = new THREE.Mesh(this.geo.limb, bodyMat);
        leg.position.set(0.22 * s, 0.45, 0);
        group.add(leg);
      }

      if (type === 'stray') {
        const cloak = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.5, 7), mkMat(0x2e2a26));
        cloak.position.y = 0.95;
        group.add(cloak);
        const orb = new THREE.Mesh(this.geo.orb, this.mat.nail);
        orb.position.set(0.45, 1.35, -0.35);
        group.add(orb);
      }
    }

    const enemy = {
      type,
      group,
      hp: cfg.hp,
      maxHp: cfg.hp,
      speed: cfg.speed,
      radius: cfg.radius,
      damage: cfg.damage,
      range: cfg.range,
      mats,
      baseMat: bodyMat,
      cd: rnd(0.6, 2),
      spawnT: 0.55,
      dead: false,
      deathT: 0,
      flash: 0,
      strafe: Math.random() > 0.5 ? 1 : -1,
      strafeT: rnd(0.8, 2),
      bobPhase: Math.random() * 10,
      attackAnim: 0,
    };

    group.position.copy(position);
    group.position.y = 0;
    group.scale.setScalar(type === 'brute' ? 0.02 : 0.02);
    this.group.add(group);

    group.traverse((o) => {
      if (o.isMesh) {
        o.userData.enemy = enemy;
        this.hitMeshes.push(o);
      }
    });

    this.list.push(enemy);
    if (type === 'brute') this.boss = enemy;
    return enemy;
  }

  spawnWave(config, playerPos) {
    const points = this.world.spawnPoints;
    const total = config.count;
    const ranged = Math.min(config.ranged || 0, total - 1);
    let spawned = 0;

    const pickPoint = () => {
      for (let tries = 0; tries < 30; tries++) {
        const p = points[Math.floor(Math.random() * points.length)];
        if (Math.hypot(p.x - playerPos.x, p.z - playerPos.z) > 14) return p.clone();
      }
      return points[0].clone();
    };

    for (let i = 0; i < total; i++) {
      const isRanged = i >= total - ranged;
      const p = pickPoint();
      p.x += rnd(-2, 2);
      p.z += rnd(-2, 2);
      this.spawn(isRanged ? 'stray' : 'husk', p);
      spawned++;
    }

    if (config.boss) {
      const p = pickPoint();
      this.spawn('brute', p);
      spawned++;
    }
    return spawned;
  }

  aliveCount() {
    return this.list.filter((e) => !e.dead).length;
  }

  raycast(raycaster) {
    const hits = raycaster.intersectObjects(this.hitMeshes, false);
    for (const hit of hits) {
      const e = hit.object.userData.enemy;
      if (e && !e.dead) return { enemy: e, point: hit.point, distance: hit.distance };
    }
    return null;
  }

  melee(playerPos, dir) {
    let hitCount = 0;
    for (const e of this.list) {
      if (e.dead) continue;
      const dx = e.group.position.x - playerPos.x;
      const dz = e.group.position.z - playerPos.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 3.4 + e.radius) continue;
      const dot = (dx / (dist || 1)) * dir.x + (dz / (dist || 1)) * dir.z;
      if (dot < 0.15) continue;
      this.damage(e, 46, true);
      this.burst(e.group.position.clone().setY(1.1), 0x8b0000, 10);
      hitCount++;
    }
    return hitCount;
  }

  damage(enemy, amount, melee = false) {
    if (enemy.dead) return;
    enemy.hp -= amount;
    enemy.flash = 0.09;
    enemy.mats.forEach((m) => {
      m.emissive = new THREE.Color(0xff2010);
      m.emissiveIntensity = 0.9;
    });
    this.cb.onHit?.(enemy, Math.round(amount), melee);
    if (enemy.hp <= 0) this.kill(enemy);
  }

  kill(enemy) {
    if (enemy.dead) return;
    enemy.dead = true;
    enemy.deathT = 0;
    this.hitMeshes = this.hitMeshes.filter((m) => m.userData.enemy !== enemy);
    this.audio?.kill();
    const pos = enemy.group.position.clone();
    pos.y = enemy.type === 'brute' ? 2.2 : 1.1;
    this.burst(pos, 0x9c0a04, enemy.type === 'brute' ? 34 : 16);

    const orbs = enemy.type === 'brute' ? 10 : 4;
    for (let i = 0; i < orbs; i++) {
      const mesh = new THREE.Mesh(this.geo.orb, this.mat.orb);
      mesh.position.copy(pos);
      mesh.position.x += rnd(-0.4, 0.4);
      mesh.position.z += rnd(-0.4, 0.4);
      this.group.add(mesh);
      this.orbs.push({
        mesh,
        vel: new THREE.Vector3(rnd(-2.5, 2.5), rnd(2, 5), rnd(-2.5, 2.5)),
        life: 9,
        delay: 0.35,
      });
    }

    if (enemy === this.boss) this.boss = null;
    this.cb.onKill?.(enemy);
  }

  burst(pos, color, count) {
    for (let i = 0; i < count; i++) {
      if (this.particles.length > 190) break;
      const mat = new THREE.MeshBasicMaterial({ color, transparent: true });
      const mesh = new THREE.Mesh(this.geo.particle, mat);
      mesh.position.copy(pos);
      mesh.position.x += rnd(-0.3, 0.3);
      mesh.position.z += rnd(-0.3, 0.3);
      this.group.add(mesh);
      this.particles.push({
        mesh,
        mat,
        vel: new THREE.Vector3(rnd(-3.4, 3.4), rnd(1, 5.5), rnd(-3.4, 3.4)),
        life: rnd(0.4, 0.9),
        max: 0.9,
      });
    }
  }

  spawnProjectile(from, target, damage) {
    const mesh = new THREE.Mesh(this.geo.nail, this.mat.nail);
    mesh.position.copy(from);
    this.group.add(mesh);
    const dir = new THREE.Vector3().subVectors(target, from).normalize();
    this.projectiles.push({
      mesh,
      vel: dir.multiplyScalar(17),
      life: 6,
      damage,
    });
    this.audio?.tone?.(320, 0.12, 'sawtooth', 0.05, 120);
  }

  update(dt, playerPos, playerHeight) {
    const t = performance.now() / 1000;

    for (const e of this.list) {
      if (e.dead) {
        e.deathT += dt;
        if (e.deathT < 0.35) {
          e.group.rotation.z = Math.sin(e.deathT * 40) * 0.12;
        }
        e.group.scale.multiplyScalar(1 - dt * 1.6);
        e.group.position.y -= dt * 1.4;
        if (e.deathT > 1.15) {
          this.group.remove(e.group);
        }
        continue;
      }

      if (e.spawnT > 0) {
        e.spawnT -= dt;
        const k = clamp(1 - e.spawnT / 0.55, 0, 1);
        e.group.scale.setScalar(e.type === 'brute' ? 2.3 * (0.15 + k * 0.85) : 0.15 + k * 0.85);
        if (e.spawnT <= 0) e.group.scale.setScalar(e.type === 'brute' ? 2.3 : 1);
        continue;
      }

      // flash decay
      if (e.flash > 0) {
        e.flash -= dt;
        if (e.flash <= 0) {
          e.mats.forEach((m) => {
            m.emissiveIntensity = 0;
          });
        }
      }

      e.cd -= dt;

      const dx = playerPos.x - e.group.position.x;
      const dz = playerPos.z - e.group.position.z;
      const dist = Math.hypot(dx, dz) || 0.001;
      const nx = dx / dist;
      const nz = dz / dist;

      let speed = e.speed;
      let moveX = 0;
      let moveZ = 0;

      if (e.type === 'stray') {
        if (dist < 9) {
          moveX = -nx;
          moveZ = -nz;
        } else if (dist > 17) {
          moveX = nx;
          moveZ = nz;
        }
        e.strafeT -= dt;
        if (e.strafeT <= 0) {
          e.strafe *= -1;
          e.strafeT = rnd(1, 2.4);
        }
        moveX += -nz * e.strafe * 0.7;
        moveZ += nx * e.strafe * 0.7;

        if (e.cd <= 0 && dist < 24) {
          e.cd = rnd(1.9, 2.9);
          const from = e.group.position.clone().setY(2);
          const target = playerPos.clone().setY(playerHeight * 0.62);
          this.spawnProjectile(from, target, e.damage);
        }
      } else {
        moveX = nx;
        moveZ = nz;
        if (e.type === 'brute') {
          if (dist < e.range && e.cd <= 0) {
            e.cd = 1.7;
            e.attackAnim = 1;
            this.cb.onPlayerDamage?.(e.damage);
          }
        } else if (dist < e.range && e.cd <= 0) {
          e.cd = 1.05;
          e.attackAnim = 1;
          this.cb.onPlayerDamage?.(e.damage);
        }
        if (dist < e.range * 0.85) speed *= 0.1;
      }

      e.attackAnim = Math.max(0, e.attackAnim - dt * 4);

      const len = Math.hypot(moveX, moveZ) || 1;
      const step = speed * dt;
      let targetX = e.group.position.x + (moveX / len) * step;
      let targetZ = e.group.position.z + (moveZ / len) * step;

      // world collision
      const bounds = this.world.bounds;
      targetX = clamp(targetX, -bounds, bounds);
      targetZ = clamp(targetZ, -bounds, bounds);
      for (const c of this.world.colliders) {
        const ddx = targetX - c.x;
        const ddz = targetZ - c.z;
        const d = Math.hypot(ddx, ddz);
        const min = c.r + e.radius;
        if (d < min) {
          const inv = d || 1;
          targetX = c.x + (ddx / inv) * min;
          targetZ = c.z + (ddz / inv) * min;
        }
      }

      e.group.position.x = targetX;
      e.group.position.z = targetZ;
      e.group.rotation.y = Math.atan2(dx, dz) + Math.PI;
      e.bobPhase += dt * 6;
      e.group.position.y = Math.abs(Math.sin(e.bobPhase)) * 0.08;

      if (e.attackAnim > 0.5) {
        e.group.position.y += Math.sin((1 - e.attackAnim) * 9) * 0.12;
      }
    }

    // projectiles
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.mesh.position.addScaledVector(p.vel, dt);
      p.life -= dt;
      p.mesh.rotation.y += dt * 12;
      const dx = p.mesh.position.x - playerPos.x;
      const dy = p.mesh.position.y - playerHeight * 0.6;
      const dz = p.mesh.position.z - playerPos.z;
      if (dx * dx + dy * dy + dz * dz < 0.85) {
        this.cb.onPlayerDamage?.(p.damage);
        this.burst(p.mesh.position, 0x8b0000, 6);
        this.group.remove(p.mesh);
        this.projectiles.splice(i, 1);
        continue;
      }
      if (p.life <= 0 || p.mesh.position.y < 0) {
        this.group.remove(p.mesh);
        this.projectiles.splice(i, 1);
      }
    }

    // blood orbs
    for (let i = this.orbs.length - 1; i >= 0; i--) {
      const o = this.orbs[i];
      o.life -= dt;
      o.delay -= dt;
      if (o.delay > 0) {
        o.vel.y -= 14 * dt;
        o.mesh.position.addScaledVector(o.vel, dt);
        if (o.mesh.position.y < 0.15) {
          o.mesh.position.y = 0.15;
          o.vel.y = 0;
        }
      } else {
        const target = playerPos.clone().setY(playerHeight * 0.55);
        const dir = target.sub(o.mesh.position);
        const dist = dir.length();
        if (dist < 0.9) {
          this.cb.onHeal?.(6);
          this.group.remove(o.mesh);
          this.orbs.splice(i, 1);
          continue;
        }
        dir.normalize();
        o.mesh.position.addScaledVector(dir, (12 + (1 - Math.min(dist / 12, 1)) * 26) * dt);
      }
      if (o.life <= 0) {
        this.group.remove(o.mesh);
        this.orbs.splice(i, 1);
      }
    }

    // particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      p.vel.y -= 13 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      if (p.mesh.position.y < 0.05) {
        p.mesh.position.y = 0.05;
        p.vel.multiplyScalar(0.4);
      }
      p.mat.opacity = clamp(p.life / p.max, 0, 1);
      if (p.life <= 0) {
        this.group.remove(p.mesh);
        p.mat.dispose();
        this.particles.splice(i, 1);
      }
    }

    if (this.boss) {
      this.cb.onBoss?.(this.boss.hp, this.boss.maxHp, this.boss.hp / this.boss.maxHp);
    }
  }

  projectilesCount() {
    return this.projectiles.length;
  }

  dispose() {
    this.group.traverse((o) => {
      if (o.isMesh && o.material && !Object.values(this.mat).includes(o.material)) {
        if (o.geometry && !Object.values(this.geo).includes(o.geometry)) o.geometry.dispose();
        o.material.dispose?.();
      }
    });
    Object.values(this.geo).forEach((g) => g.dispose());
    Object.values(this.mat).forEach((m) => m.dispose());
    this.scene.remove(this.group);
    this.list = [];
    this.hitMeshes = [];
    this.projectiles = [];
    this.orbs = [];
    this.particles = [];
  }
}
