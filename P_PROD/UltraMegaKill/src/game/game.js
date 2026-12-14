import * as THREE from 'three';
import { buildWorld } from './world.js';
import { Enemies } from './enemies.js';
import { createHUD } from './hud.js';
import { GameAudio } from './audio.js';

const WEAPONS = [
  {
    id: 'revolver',
    name: 'REVOLVER',
    ammo: 6,
    reload: 0.95,
    cooldown: 0.26,
    damage: 36,
    pellets: 1,
    spread: 0.002,
    auto: false,
  },
  {
    id: 'shotgun',
    name: 'SHOTGUN',
    ammo: 6,
    reload: 1.15,
    cooldown: 0.62,
    damage: 15,
    pellets: 8,
    spread: 0.068,
    auto: false,
  },
  {
    id: 'nailgun',
    name: 'NAILGUN',
    ammo: 40,
    reload: 1.35,
    cooldown: 0.085,
    damage: 10,
    pellets: 1,
    spread: 0.014,
    auto: true,
  },
];

const WAVES = [
  { count: 4, ranged: 1, name: 'FIRST BLOOD' },
  { count: 6, ranged: 2, name: 'THE HUNGER' },
  { count: 8, ranged: 3, name: 'NO REFUGE' },
  { count: 10, ranged: 4, name: 'THE SWARM' },
  { count: 12, ranged: 5, name: 'BLOOD DEBT' },
  { count: 8, ranged: 3, boss: 1, name: 'THE JUDGEMENT' },
];

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const formatTime = (s) => {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
};

export function createGame(container) {
  const audio = new GameAudio();
  const clock = new THREE.Clock();
  const player = {
    pos: new THREE.Vector3(0, 0, 28),
    vel: new THREE.Vector3(),
    yaw: 0,
    pitch: 0,
    health: 100,
    stamina: 100,
    onGround: true,
    bob: 0,
    dashT: 0,
    dashCd: 0,
    invuln: 0,
    staminaDelay: 0,
  };

  let renderer;
  let scene;
  let camera;
  let world;
  let enemies;
  let hud;
  let viewmodel;
  let muzzle;
  let fist;
  let raf = 0;
  let running = false;
  let paused = false;
  let over = false;
  let started = false;
  let elapsed = 0;
  let score = 0;
  let kills = 0;
  let combo = 1;
  let comboTimer = 0;
  let waveIndex = 0;
  let waveActive = false;
  let betweenWaves = false;
  let betweenTimer = 0;
  let nextShot = 0;
  let reloading = false;
  let reloadT = 0;
  let weaponIndex = 0;
  let mags = WEAPONS.map((w) => w.ammo);
  let recoil = 0;
  let muzzleT = 0;
  let meleeT = 0;
  let meleeCd = 0;
  let shake = 0;
  let meleeAnim = 0;
  let muted = false;
  const keys = new Set();
  const cleanups = [];
  const tracers = [];
  let lastStyle = '';

  // ---------------- renderer ----------------
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
  } catch (err) {
    container.innerHTML =
      '<div style="position:absolute;inset:0;display:grid;place-items:center;color:#d8d3ca;font-family:var(--font-mono);font-size:12px;text-align:center;padding:24px">WEBGL INDISPONIBLE — LA SIMULATION NE PEUT PAS DÉMARRER.</div>';
    return () => {};
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x050303, 1);
  renderer.domElement.className = 'game-canvas';
  container.appendChild(renderer.domElement);

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(80, 16 / 9, 0.08, 260);
  camera.rotation.order = 'YXZ';
  scene.add(camera);
  world = buildWorld(scene, renderer);

  // ---------------- viewmodel ----------------
  function buildViewmodel() {
    const group = new THREE.Group();
    group.position.set(0.3, -0.26, -0.52);
    group.rotation.set(0.02, -0.04, 0);

    const dark = new THREE.MeshStandardMaterial({ color: 0x2a2a2c, roughness: 0.55, metalness: 0.75 });
    const light = new THREE.MeshStandardMaterial({ color: 0x9a9994, roughness: 0.4, metalness: 0.85 });
    const grip = new THREE.MeshStandardMaterial({ color: 0x1a1613, roughness: 0.9 });
    const glow = new THREE.MeshBasicMaterial({ color: 0xff2a18 });

    // revolver
    const rev = new THREE.Group();
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.34, 10), light);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 0.03, -0.14);
    rev.add(barrel);
    const cylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.12, 8), dark);
    cylinder.rotation.x = Math.PI / 2;
    cylinder.position.set(0, 0.02, 0.03);
    rev.add(cylinder);
    const gripMesh = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.19, 0.09), grip);
    gripMesh.position.set(0, -0.1, 0.09);
    gripMesh.rotation.x = -0.32;
    rev.add(gripMesh);
    const sight = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.04, 0.04), glow);
    sight.position.set(0, 0.075, -0.26);
    rev.add(sight);
    group.add(rev);

    // shotgun
    const shot = new THREE.Group();
    const sBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.52, 8), light);
    sBarrel.rotation.x = Math.PI / 2;
    sBarrel.position.set(0, 0.03, -0.2);
    shot.add(sBarrel);
    const sUnder = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.3), dark);
    sUnder.position.set(0, -0.03, -0.16);
    shot.add(sUnder);
    const stock = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.13, 0.26), grip);
    stock.position.set(0, -0.06, 0.13);
    shot.add(stock);
    shot.visible = false;
    group.add(shot);

    // nailgun
    const nail = new THREE.Group();
    const nBody = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.14, 0.34), dark);
    nBody.position.set(0, 0.02, -0.1);
    nail.add(nBody);
    const nBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.3, 8), light);
    nBarrel.rotation.x = Math.PI / 2;
    nBarrel.position.set(0, 0.05, -0.31);
    nail.add(nBarrel);
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.09, 10), dark);
    drum.rotation.z = Math.PI / 2;
    drum.position.set(0.04, -0.04, 0.02);
    nail.add(drum);
    const nGlow = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, 0.02), glow);
    nGlow.position.set(0, 0.07, -0.2);
    nail.add(nGlow);
    nail.visible = false;
    group.add(nail);

    // fist (melee)
    const fistGroup = new THREE.Group();
    const fistMesh = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.19, 0.24), light);
    fistMesh.position.set(0, 0, 0);
    fistGroup.add(fistMesh);
    const knuckle = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.06, 0.06), glow);
    knuckle.position.set(0, 0.02, -0.13);
    fistGroup.add(knuckle);
    fistGroup.position.set(0, -0.05, -0.05);
    fistGroup.visible = false;
    group.add(fistGroup);

    muzzle = new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 6, 5),
      new THREE.MeshBasicMaterial({ color: 0xffb070, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending })
    );
    muzzle.position.set(0, 0.04, -0.42);
    muzzle.visible = false;
    group.add(muzzle);

    camera.add(group);
    return { group, rev, shot, nail, fistGroup, fistMesh };
  }
  viewmodel = buildViewmodel();

  // ---------------- hud ----------------
  hud = createHUD(container, {
    onStart: () => startGame(),
    onResume: () => {
      requestLock();
    },
    onRestart: () => {
      startGame();
    },
    onMute: () => {
      muted = !muted;
      audio.setMuted(muted);
      hud.setMuted(muted);
    },
  });
  hud.setHealth(player.health, 100);
  hud.setStamina(player.stamina, 100);
  hud.setWeapon(WEAPONS[0].name, mags[0], false, 0);
  hud.setStyle('DESTRUCTIVE');

  // ---------------- enemies ----------------
  function makeEnemies() {
    enemies = new Enemies(scene, world, audio, {
      onPlayerDamage: (dmg) => {
        if (!running || paused || over) return;
        if (player.invuln > 0) return;
        player.invuln = 0.35;
        player.health = Math.max(0, player.health - dmg);
        shake = 0.22;
        hud.damage(1);
        hud.setHealth(player.health, 100);
        audio.hurt();
        if (player.health <= 0) die();
      },
      onHit: (enemy, dmg) => {
        hud.hitmarker();
        score += Math.round(dmg * 0.4);
        hud.setScore(score);
        audio.hit();
      },
      onKill: (enemy) => {
        kills++;
        combo = Math.min(9, combo + 1);
        comboTimer = 4.2;
        score += Math.round(110 * combo);
        hud.setKills(kills);
        hud.setScore(score);
        hud.setCombo(combo);
        hud.toast('+ BLOOD', 700);
        if (enemy.type === 'brute') {
          hud.toast('+ JUDGEMENT SERVED', 2200);
          hud.banner('TARGET NEUTRALISED', 'THE JUDGEMENT HAS FALLEN', 2600);
        }
      },
      onHeal: (amount) => {
        player.health = Math.min(100, player.health + amount);
        hud.setHealth(player.health, 100);
        hud.heal();
        audio.pickup();
      },
      onBoss: (hp, max, pct) => {
        hud.setBoss(true, 'THE JUDGEMENT', pct);
      },
    });
  }
  makeEnemies();

  // ---------------- input ----------------
  const canvas = renderer.domElement;

  function requestLock() {
    try {
      const p = canvas.requestPointerLock?.();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (e) {
      /* pointer lock unavailable */
    }
  }

  const onPointerLockChange = () => {
    const locked = document.pointerLockElement === canvas;
    if (locked) {
      paused = false;
      hud.showPause(false);
    } else if (started && running && !over && !paused) {
      paused = true;
      hud.showPause(true);
      hud.stats('pause', {
        score,
        kills,
        wave: waveIndex + 1,
        time: formatTime(elapsed),
      });
    }
  };
  document.addEventListener('pointerlockchange', onPointerLockChange);
  cleanups.push(() => document.removeEventListener('pointerlockchange', onPointerLockChange));

  const onKeyDown = (e) => {
    if (['Space', 'ArrowUp', 'ArrowDown', 'KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(e.code) && running) {
      e.preventDefault();
    }
    keys.add(e.code);

    if (!running || paused || over) {
      if (e.code === 'Escape' && paused) requestLock();
      return;
    }

    if (e.code === 'Space' && player.onGround) {
      player.vel.y = 8.6;
      player.onGround = false;
    }
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
      dash();
    }
    if (e.code === 'KeyR') reload();
    if (e.code === 'KeyF') melee();
    if (e.code === 'Digit1') switchWeapon(0);
    if (e.code === 'Digit2') switchWeapon(1);
    if (e.code === 'Digit3') switchWeapon(2);
    if (e.code === 'KeyM') {
      muted = !muted;
      audio.setMuted(muted);
      hud.setMuted(muted);
    }
  };
  window.addEventListener('keydown', onKeyDown);
  cleanups.push(() => window.removeEventListener('keydown', onKeyDown));

  const onKeyUp = (e) => keys.delete(e.code);
  window.addEventListener('keyup', onKeyUp);
  cleanups.push(() => window.removeEventListener('keyup', onKeyUp));

  const onMouseMove = (e) => {
    if (document.pointerLockElement !== canvas) return;
    player.yaw -= e.movementX * 0.0022;
    player.pitch -= e.movementY * 0.0022;
    player.pitch = clamp(player.pitch, -1.45, 1.45);
  };
  document.addEventListener('mousemove', onMouseMove);
  cleanups.push(() => document.removeEventListener('mousemove', onMouseMove));

  const onMouseDown = (e) => {
    if (!running || paused || over) return;
    if (document.pointerLockElement !== canvas) {
      requestLock();
      return;
    }
    if (e.button === 0) shoot();
    if (e.button === 2) melee();
  };
  canvas.addEventListener('mousedown', onMouseDown);
  cleanups.push(() => canvas.removeEventListener('mousedown', onMouseDown));

  const onContext = (e) => e.preventDefault();
  canvas.addEventListener('contextmenu', onContext);
  cleanups.push(() => canvas.removeEventListener('contextmenu', onContext));

  const onClick = () => {
    if (running && !paused && !over && document.pointerLockElement !== canvas) requestLock();
  };
  canvas.addEventListener('click', onClick);
  cleanups.push(() => canvas.removeEventListener('click', onClick));

  const onWheel = (e) => {
    if (!running || paused || over) return;
    switchWeapon((weaponIndex + (e.deltaY > 0 ? 1 : 2)) % 3);
  };
  canvas.addEventListener('wheel', onWheel, { passive: true });
  cleanups.push(() => canvas.removeEventListener('wheel', onWheel));

  // auto fire for nailgun
  let mouseHeld = false;
  const onMouseUp = () => (mouseHeld = false);
  document.addEventListener('mouseup', onMouseUp);
  cleanups.push(() => document.removeEventListener('mouseup', onMouseUp));

  const onCanvasDown = (e) => {
    if (e.button === 0) mouseHeld = true;
  };
  canvas.addEventListener('mousedown', onCanvasDown);
  cleanups.push(() => canvas.removeEventListener('mousedown', onCanvasDown));

  // ---------------- gameplay ----------------
  function switchWeapon(i) {
    if (i === weaponIndex) return;
    weaponIndex = i;
    reloading = false;
    reloadT = 0;
    viewmodel.rev.visible = i === 0;
    viewmodel.shot.visible = i === 1;
    viewmodel.nail.visible = i === 2;
    hud.setWeapon(WEAPONS[i].name, mags[i], false, 0);
    hud.setSlots(i);
    audio.tone(520, 0.05, 'square', 0.05);
  }

  function reload() {
    const w = WEAPONS[weaponIndex];
    if (reloading || mags[weaponIndex] >= w.ammo) return;
    reloading = true;
    reloadT = 0;
    audio.reload();
  }

  function shoot() {
    const w = WEAPONS[weaponIndex];
    const now = performance.now() / 1000;
    if (reloading || now < nextShot) return;
    if (mags[weaponIndex] <= 0) {
      audio.dryFire();
      reload();
      return;
    }
    mags[weaponIndex]--;
    nextShot = now + w.cooldown;
    recoil = 1;
    muzzleT = 0.055;
    shake = Math.max(shake, w.id === 'shotgun' ? 0.09 : 0.045);
    audio.shoot(w.id);
    hud.setWeapon(w.name, mags[weaponIndex], reloading, 0);

    const forward = new THREE.Vector3();
    camera.getWorldDirection(forward);
    const origin = camera.position.clone();
    const muzzlePos = camera.localToWorld(new THREE.Vector3(0.28, -0.1, -0.9));

    for (let p = 0; p < w.pellets; p++) {
      const dir = forward.clone();
      dir.x += (Math.random() - 0.5) * w.spread * 2;
      dir.y += (Math.random() - 0.5) * w.spread * 2;
      dir.z += (Math.random() - 0.5) * w.spread * 2;
      dir.normalize();

      const raycaster = new THREE.Raycaster(origin, dir, 0.2, 130);
      const hit = enemies.raycast(raycaster);
      let end;
      if (hit) {
        end = hit.point.clone();
        enemies.damage(hit.enemy, w.damage, false);
        enemies.burst(end, 0x8b0000, 3);
      } else {
        end = origin.clone().addScaledVector(dir, 90);
      }
      if (p < 3) addTracer(muzzlePos, end, w.id === 'shotgun' ? 0xff5522 : 0xffb080, 0.06);
    }

    if (mags[weaponIndex] === 0) setTimeout(() => reload(), 180);
    combo = Math.max(1, combo);
  }

  function melee() {
    if (meleeCd > 0 || !running || paused) return;
    meleeCd = 0.52;
    meleeAnim = 1;
    audio.melee();
    const forward = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
    const hits = enemies.melee(player.pos, forward);
    if (hits > 0) {
      const heal = Math.min(26, 14 + hits * 5);
      player.health = Math.min(100, player.health + heal);
      hud.setHealth(player.health, 100);
      hud.heal();
      hud.toast(`+ BLOOD HARVEST  ${heal} HP`, 900);
      score += 45 * hits;
      hud.setScore(score);
      shake = Math.max(shake, 0.12);
      player.stamina = Math.min(100, player.stamina + 12);
    } else {
      hud.toast('WHIFF', 450);
    }
  }

  function dash() {
    if (player.dashCd > 0 || player.stamina < 35) return;
    player.dashT = 0.17;
    player.dashCd = 0.5;
    player.stamina -= 35;
    player.staminaDelay = 0.6;
    hud.setStamina(player.stamina, 100);
    audio.tone(180, 0.12, 'sawtooth', 0.04, 420);
  }

  function addTracer(from, to, color, life) {
    const geo = new THREE.BufferGeometry().setFromPoints([from.clone(), to.clone()]);
    const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.85 });
    const line = new THREE.Line(geo, mat);
    line.frustumCulled = false;
    scene.add(line);
    tracers.push({ line, geo, mat, life, max: life });
  }

  function startWave(index) {
    waveIndex = index;
    const cfg = WAVES[index];
    enemies.spawnWave(cfg, player.pos);
    waveActive = true;
    betweenWaves = false;
    hud.setWave(index + 1, WAVES.length);
    hud.banner(`WAVE ${index + 1}`, cfg.name, 2200);
    audio.wave();
  }

  function checkWave() {
    if (!waveActive) return;
    if (enemies.aliveCount() > 0) return;
    waveActive = false;
    hud.setBoss(false);
    if (waveIndex >= WAVES.length - 1) {
      win();
    } else {
      betweenWaves = true;
      betweenTimer = 3.4;
      hud.banner('AREA CLEARED', `WAVE ${waveIndex + 2} INCOMING`, 2000);
      hud.toast('+ WAVE CLEARED', 1200);
    }
  }

  function updatePlayer(dt) {
    const w = WEAPONS[weaponIndex];
    const forward = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
    const right = new THREE.Vector3(Math.cos(player.yaw), 0, -Math.sin(player.yaw));
    const input = new THREE.Vector3();
    if (keys.has('KeyW')) input.add(forward);
    if (keys.has('KeyS')) input.sub(forward);
    if (keys.has('KeyD')) input.add(right);
    if (keys.has('KeyA')) input.sub(right);
    if (input.lengthSq() > 0) input.normalize();

    let speed = 8.8;
    if (player.dashT > 0) speed = 26;
    if (reloading) speed *= 0.82;

    player.vel.x = lerp(player.vel.x, input.x * speed, clamp(dt * 14, 0, 1));
    player.vel.z = lerp(player.vel.z, input.z * speed, clamp(dt * 14, 0, 1));

    // dash impulse in movement direction
    if (player.dashT > 0) {
      player.dashT -= dt;
      const dir = input.lengthSq() > 0 ? input : forward;
      player.vel.x = dir.x * 26;
      player.vel.z = dir.z * 26;
    }
    player.dashCd = Math.max(0, player.dashCd - dt);

    player.vel.y -= 25 * dt;
    player.pos.x += player.vel.x * dt;
    player.pos.z += player.vel.z * dt;
    player.pos.y += player.vel.y * dt;

    if (player.pos.y <= 0) {
      player.pos.y = 0;
      player.vel.y = 0;
      player.onGround = true;
    } else {
      player.onGround = false;
    }

    // bounds & colliders
    player.pos.x = clamp(player.pos.x, -34, 34);
    player.pos.z = clamp(player.pos.z, -34, 34);
    for (const c of world.colliders) {
      const dx = player.pos.x - c.x;
      const dz = player.pos.z - c.z;
      const d = Math.hypot(dx, dz);
      const min = c.r + 0.55;
      if (d < min) {
        const inv = d || 1;
        player.pos.x = c.x + (dx / inv) * min;
        player.pos.z = c.z + (dz / inv) * min;
      }
    }

    // stamina
    if (player.staminaDelay > 0) player.staminaDelay -= dt;
    else player.stamina = Math.min(100, player.stamina + 26 * dt);
    hud.setStamina(player.stamina, 100);

    player.invuln = Math.max(0, player.invuln - dt);
    meleeCd = Math.max(0, meleeCd - dt);

    // reload
    if (reloading) {
      reloadT += dt;
      hud.setWeapon(w.name, mags[weaponIndex], true, reloadT / w.reload);
      if (reloadT >= w.reload) {
        reloading = false;
        mags[weaponIndex] = w.ammo;
        hud.setWeapon(w.name, mags[weaponIndex], false, 0);
      }
    }

    // auto fire
    if (mouseHeld && w.auto && document.pointerLockElement === canvas) shoot();

    // combo decay
    if (comboTimer > 0) comboTimer -= dt;
    else combo = Math.max(1, combo - dt * 0.85);
    hud.setCombo(combo);
    const style =
      combo >= 4.5 ? 'SUPREME' : combo >= 3 ? 'BLOODTHIRSTY' : combo >= 1.8 ? 'CHAOTIC' : 'DESTRUCTIVE';
    if (style !== lastStyle) {
      lastStyle = style;
      hud.setStyle(style);
    }

    // camera
    const moving = Math.hypot(player.vel.x, player.vel.z) > 0.6 && player.onGround;
    player.bob += dt * (moving ? 11 : 2.5);
    const bobY = moving ? Math.sin(player.bob * 2) * 0.045 : Math.sin(player.bob) * 0.008;
    const bobX = moving ? Math.cos(player.bob) * 0.022 : 0;

    shake = Math.max(0, shake - dt * 1.6);
    const sx = (Math.random() - 0.5) * shake * 0.5;
    const sy = (Math.random() - 0.5) * shake * 0.5;

    camera.position.set(player.pos.x + bobX + sx, player.pos.y + 1.7 + bobY + sy, player.pos.z);
    camera.rotation.y = player.yaw;
    camera.rotation.x = player.pitch;

    // viewmodel sway & recoil
    recoil = Math.max(0, recoil - dt * 6);
    muzzleT = Math.max(0, muzzleT - dt);
    muzzle.visible = muzzleT > 0;
    if (muzzle) muzzle.scale.setScalar(muzzleT > 0 ? 0.8 + Math.random() * 0.7 : 0.001);

    meleeAnim = Math.max(0, meleeAnim - dt * 4.5);
    viewmodel.fistGroup.visible = meleeAnim > 0.12;
    const vm = viewmodel.group;
    vm.position.x = 0.3 + Math.sin(player.bob) * 0.012;
    vm.position.y = -0.26 + Math.abs(Math.cos(player.bob)) * 0.01 - recoil * 0.015;
    vm.position.z = -0.52 + recoil * 0.09;
    vm.rotation.x = recoil * 0.16;
    vm.rotation.z = -recoil * 0.05;
    viewmodel.fistGroup.position.set(-0.16 - meleeAnim * 0.1, -0.18 + meleeAnim * 0.1, -0.35 - meleeAnim * 0.3);
    viewmodel.fistGroup.rotation.x = -meleeAnim * 0.5;
  }

  function updateTracers(dt) {
    for (let i = tracers.length - 1; i >= 0; i--) {
      const t = tracers[i];
      t.life -= dt;
      t.mat.opacity = Math.max(0, t.life / t.max) * 0.85;
      if (t.life <= 0) {
        scene.remove(t.line);
        t.geo.dispose();
        t.mat.dispose();
        tracers.splice(i, 1);
      }
    }
  }

  function update(dt) {
    elapsed += dt;
    hud.setTimer(elapsed);
    updatePlayer(dt);
    enemies.update(dt, player.pos, 1.7);
    updateTracers(dt);
    checkWave();

    if (betweenWaves) {
      betweenTimer -= dt;
      if (betweenTimer <= 0) startWave(waveIndex + 1);
    }

    if (!enemies.boss) hud.setBoss(false);
  }

  // ---------------- flow ----------------
  function resetState() {
    over = false;
    paused = false;
    running = true;
    elapsed = 0;
    score = 0;
    kills = 0;
    combo = 1;
    comboTimer = 0;
    waveIndex = 0;
    waveActive = false;
    betweenWaves = false;
    betweenTimer = 0;
    nextShot = 0;
    reloading = false;
    reloadT = 0;
    weaponIndex = 0;
    mags = WEAPONS.map((w) => w.ammo);
    recoil = 0;
    muzzleT = 0;
    meleeAnim = 0;
    meleeCd = 0;
    shake = 0;
    muted = false;
    audio.setMuted(false);
    hud.setMuted(false);

    player.pos.set(0, 0, 28);
    player.vel.set(0, 0, 0);
    player.yaw = 0;
    player.pitch = 0;
    player.health = 100;
    player.stamina = 100;
    player.onGround = true;
    player.dashT = 0;
    player.dashCd = 0;
    player.invuln = 0;
    player.staminaDelay = 0;

    keys.clear();
    mouseHeld = false;

    enemies.dispose();
    makeEnemies();

    viewmodel.rev.visible = true;
    viewmodel.shot.visible = false;
    viewmodel.nail.visible = false;

    hud.setScore(0);
    hud.setKills(0);
    hud.setCombo(1);
    hud.setHealth(100, 100);
    hud.setStamina(100, 100);
    hud.setWeapon(WEAPONS[0].name, mags[0], false, 0);
    hud.setSlots(0);
    hud.setWave(1, WAVES.length);
    hud.setTimer(0);
    hud.setBoss(false);
    hud.setStyle('DESTRUCTIVE');
    lastStyle = 'DESTRUCTIVE';
  }

  function startGame() {
    started = true;
    audio.init();
    resetState();
    hud.hideOverlays();
    requestLock();
    clock.start();
    setTimeout(() => startWave(0), 300);
  }

  function die() {
    if (over) return;
    over = true;
    running = false;
    audio.death();
    document.exitPointerLock?.();
    hud.stats('dead', { score, kills, time: formatTime(elapsed) });
    hud.showDead(true);
    hud.setHealth(0, 100);
  }

  function win() {
    if (over) return;
    over = true;
    running = false;
    audio.wave();
    document.exitPointerLock?.();
    hud.stats('win', { score, kills, time: formatTime(elapsed) });
    hud.showWin(true);
    hud.setBoss(false);
  }

  // ---------------- resize ----------------
  const resize = () => {
    const rect = container.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(container);
  cleanups.push(() => ro.disconnect());
  window.addEventListener('resize', resize);
  cleanups.push(() => window.removeEventListener('resize', resize));

  // ---------------- loop ----------------
  function loop() {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    if (running && !paused && !over) {
      update(dt);
    } else {
      updateTracers(dt);
    }

    world.update(dt, t);
    if (muzzleT > 0) muzzleT = Math.max(0, muzzleT - dt);
    renderer.render(scene, camera);
  }
  camera.position.set(0, 1.7, 28);
  loop();

  // ---------------- dispose ----------------
  function dispose() {
    cancelAnimationFrame(raf);
    cleanups.forEach((fn) => fn());
    document.exitPointerLock?.();
    if (enemies) enemies.dispose();
    if (world) world.dispose();
    tracers.forEach((t) => {
      t.geo.dispose();
      t.mat.dispose();
    });
    if (hud) hud.dispose();
    renderer.dispose();
    renderer.forceContextLoss?.();
    if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
  }

  return { dispose };
}
