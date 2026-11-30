import * as THREE from "three";

export type HudSnap = {
  hp: number;
  hpMax: number;
  mana: number;
  manaMax: number;
  level: number;
  exp: number;
  expNext: number;
  bossHp: number | null;
  moving: boolean;
};

type Probe = {
  getYaw: () => number;
  getSpeed: () => number;
  getPos: () => { x: number; z: number };
  setKeys: (codes: string[]) => void;
};

declare global {
  interface Window {
    __controlsTest?: Probe;
  }
}

const tmp = new THREE.Vector3();

export function mountGame(canvas: HTMLCanvasElement, onHud: (h: HudSnap) => void) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x0c1210);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0c1210, 12, 42);

  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 80);
  const hemi = new THREE.HemisphereLight(0xc9d7c2, 0x1a2420, 1.1);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xf0d7a2, 1.4);
  sun.position.set(8, 14, 6);
  scene.add(sun);

  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(28, 48),
    new THREE.MeshStandardMaterial({ color: 0x1c3328, roughness: 1 }),
  );
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(6, 6.15, 48),
    new THREE.MeshBasicMaterial({ color: 0xd4a24c, side: THREE.DoubleSide }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.02;
  scene.add(ring);

  for (let i = 0; i < 18; i++) {
    const h = 0.8 + (i % 5) * 0.35;
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.18, h, 6),
      new THREE.MeshStandardMaterial({ color: i % 2 ? 0x3d6b45 : 0x2f5640 }),
    );
    const ang = (i / 18) * Math.PI * 2;
    const rad = 8 + (i % 4) * 2.2;
    trunk.position.set(Math.cos(ang) * rad, h / 2, Math.sin(ang) * rad);
    scene.add(trunk);
  }

  const kin = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 20, 16),
    new THREE.MeshStandardMaterial({ color: 0x3d6b45, roughness: 0.7 }),
  );
  body.scale.set(1, 0.9, 1);
  body.position.y = 0.48;
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 18, 14),
    new THREE.MeshStandardMaterial({ color: 0x4e8056 }),
  );
  head.position.y = 0.95;
  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), new THREE.MeshBasicMaterial({ color: 0xf0d7a2 }));
  const eyeR = eyeL.clone();
  eyeL.position.set(-0.1, 0.98, -0.2);
  eyeR.position.set(0.1, 0.98, -0.2);
  kin.add(body, head, eyeL, eyeR);
  scene.add(kin);

  const boss = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 1.4, 0.8),
    new THREE.MeshStandardMaterial({ color: 0x6a3a28 }),
  );
  boss.position.set(0, 0.7, -10);
  scene.add(boss);

  const keys = new Set<string>();
  let yaw = 0;
  let lookPitch = 0.35;
  const pos = new THREE.Vector3(0, 0, 4);
  let speed = 0;
  const drag = { on: false, x: 0, y: 0 };

  const onKeyDown = (e: KeyboardEvent) => {
    keys.add(e.code);
  };
  const onKeyUp = (e: KeyboardEvent) => {
    keys.delete(e.code);
  };
  const onBlur = () => keys.clear();

  const onPointerDown = (e: PointerEvent) => {
    drag.on = true;
    drag.x = e.clientX;
    drag.y = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: PointerEvent) => {
    if (!drag.on) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    drag.x = e.clientX;
    drag.y = e.clientY;
    yaw -= dx * 0.005;
    lookPitch = Math.max(0.15, Math.min(1.1, lookPitch + dy * 0.003));
  };
  const onPointerUp = () => {
    drag.on = false;
  };

  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  window.addEventListener("blur", onBlur);
  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointercancel", onPointerUp);

  const joy = { x: 0, y: 0 };
  const setJoy = (x: number, y: number) => {
    joy.x = x;
    joy.y = y;
  };

  window.__controlsTest = {
    getYaw: () => yaw,
    getSpeed: () => speed,
    getPos: () => ({ x: pos.x, z: pos.z }),
    setKeys: (codes) => {
      keys.clear();
      for (const c of codes) keys.add(c);
    },
  };

  const timer = new THREE.Timer();
  timer.connect(document);
  let raf = 0;

  const resize = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  const hud: HudSnap = {
    hp: 86,
    hpMax: 100,
    mana: 40,
    manaMax: 60,
    level: 6,
    exp: 80,
    expNext: 240,
    bossHp: null,
    moving: false,
  };

  const tick = () => {
    raf = requestAnimationFrame(tick);
    timer.update();
    const dt = Math.min(timer.getDelta(), 0.1);

    let ix = 0;
    let iz = 0;
    if (keys.has("KeyW") || keys.has("ArrowUp")) iz += 1;
    if (keys.has("KeyS") || keys.has("ArrowDown")) iz -= 1;
    if (keys.has("KeyD") || keys.has("ArrowRight")) ix += 1;
    if (keys.has("KeyA") || keys.has("ArrowLeft")) ix -= 1;
    ix += joy.x;
    iz += -joy.y;

    const len = Math.hypot(ix, iz) || 1;
    const nx = ix / (Math.hypot(ix, iz) || 1);
    const nz = iz / (Math.hypot(ix, iz) || 1);
    const forwardX = -Math.sin(yaw);
    const forwardZ = -Math.cos(yaw);
    const rightX = Math.cos(yaw);
    const rightZ = -Math.sin(yaw);
    const moving = Math.hypot(ix, iz) > 0.05;
    const walk = 4.2;
    if (moving) {
      pos.x += (forwardX * nz + rightX * nx) * walk * dt;
      pos.z += (forwardZ * nz + rightZ * nx) * walk * dt;
      pos.x = Math.max(-18, Math.min(18, pos.x));
      pos.z = Math.max(-18, Math.min(18, pos.z));
    }
    speed = moving ? walk * Math.min(1, Math.hypot(ix, iz) / len) : 0;

    kin.position.copy(pos);
    kin.rotation.y = yaw;
    const bob = moving ? Math.sin(timer.getElapsed() * 8) * 0.04 : 0;
    kin.position.y = bob;

    const dist = 5.2;
    const height = 1.7 + lookPitch;
    tmp.set(pos.x - forwardX * dist, height, pos.z - forwardZ * dist);
    camera.position.lerp(tmp, 1 - Math.exp(-8 * dt));
    camera.lookAt(pos.x, 0.8, pos.z);

    const nearBoss = pos.distanceTo(boss.position) < 6;
    hud.bossHp = nearBoss ? 70 : null;
    hud.moving = moving;
    onHud(hud);
    renderer.render(scene, camera);
  };
  tick();

  return {
    setJoy,
    stop() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      if (window.__controlsTest) delete window.__controlsTest;
      renderer.dispose();
      scene.traverse((obj: unknown) => {
        const mesh = obj as {
          geometry?: { dispose: () => void };
          material?: { dispose: () => void } | Array<{ dispose: () => void }>;
        };
        mesh.geometry?.dispose?.();
        const mat = mesh.material;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else mat?.dispose?.();
      });
    },
  };
}
