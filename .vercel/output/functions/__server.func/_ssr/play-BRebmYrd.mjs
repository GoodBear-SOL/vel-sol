import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Shell } from "./shell-CGoR5rMe.mjs";
import { _ as Vector3, a as DirectionalLight, c as HemisphereLight, d as MeshStandardMaterial, f as PerspectiveCamera, g as Timer, h as SphereGeometry, i as CylinderGeometry, l as Mesh, m as Scene, n as BoxGeometry, o as Fog, p as RingGeometry, r as CircleGeometry, s as Group, t as WebGLRenderer, u as MeshBasicMaterial } from "../_libs/three.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/play-BRebmYrd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var tmp = new Vector3();
function mountGame(canvas, onHud) {
	const renderer = new WebGLRenderer({
		canvas,
		antialias: true,
		alpha: false
	});
	renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
	renderer.setClearColor(791056);
	const scene = new Scene();
	scene.fog = new Fog(791056, 12, 42);
	const camera = new PerspectiveCamera(55, 1, .1, 80);
	const hemi = new HemisphereLight(13227970, 1713184, 1.1);
	scene.add(hemi);
	const sun = new DirectionalLight(15783842, 1.4);
	sun.position.set(8, 14, 6);
	scene.add(sun);
	const ground = new Mesh(new CircleGeometry(28, 48), new MeshStandardMaterial({
		color: 1848104,
		roughness: 1
	}));
	ground.rotation.x = -Math.PI / 2;
	scene.add(ground);
	const ring = new Mesh(new RingGeometry(6, 6.15, 48), new MeshBasicMaterial({
		color: 13935180,
		side: 2
	}));
	ring.rotation.x = -Math.PI / 2;
	ring.position.y = .02;
	scene.add(ring);
	for (let i = 0; i < 18; i++) {
		const h = .8 + i % 5 * .35;
		const trunk = new Mesh(new CylinderGeometry(.12, .18, h, 6), new MeshStandardMaterial({ color: i % 2 ? 4025157 : 3102272 }));
		const ang = i / 18 * Math.PI * 2;
		const rad = 8 + i % 4 * 2.2;
		trunk.position.set(Math.cos(ang) * rad, h / 2, Math.sin(ang) * rad);
		scene.add(trunk);
	}
	const kin = new Group();
	const body = new Mesh(new SphereGeometry(.42, 20, 16), new MeshStandardMaterial({
		color: 4025157,
		roughness: .7
	}));
	body.scale.set(1, .9, 1);
	body.position.y = .48;
	const head = new Mesh(new SphereGeometry(.28, 18, 14), new MeshStandardMaterial({ color: 5144662 }));
	head.position.y = .95;
	const eyeL = new Mesh(new SphereGeometry(.05, 8, 8), new MeshBasicMaterial({ color: 15783842 }));
	const eyeR = eyeL.clone();
	eyeL.position.set(-.1, .98, -.2);
	eyeR.position.set(.1, .98, -.2);
	kin.add(body, head, eyeL, eyeR);
	scene.add(kin);
	const boss = new Mesh(new BoxGeometry(1.1, 1.4, .8), new MeshStandardMaterial({ color: 6961704 }));
	boss.position.set(0, .7, -10);
	scene.add(boss);
	const keys = /* @__PURE__ */ new Set();
	let yaw = 0;
	let lookPitch = .35;
	const pos = new Vector3(0, 0, 4);
	let speed = 0;
	const drag = {
		on: false,
		x: 0,
		y: 0
	};
	const onKeyDown = (e) => {
		keys.add(e.code);
	};
	const onKeyUp = (e) => {
		keys.delete(e.code);
	};
	const onBlur = () => keys.clear();
	const onPointerDown = (e) => {
		drag.on = true;
		drag.x = e.clientX;
		drag.y = e.clientY;
		canvas.setPointerCapture(e.pointerId);
	};
	const onPointerMove = (e) => {
		if (!drag.on) return;
		const dx = e.clientX - drag.x;
		const dy = e.clientY - drag.y;
		drag.x = e.clientX;
		drag.y = e.clientY;
		yaw -= dx * .005;
		lookPitch = Math.max(.15, Math.min(1.1, lookPitch + dy * .003));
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
	const joy = {
		x: 0,
		y: 0
	};
	const setJoy = (x, y) => {
		joy.x = x;
		joy.y = y;
	};
	window.__controlsTest = {
		getYaw: () => yaw,
		getSpeed: () => speed,
		getPos: () => ({
			x: pos.x,
			z: pos.z
		}),
		setKeys: (codes) => {
			keys.clear();
			for (const c of codes) keys.add(c);
		}
	};
	const timer = new Timer();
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
	const hud = {
		hp: 86,
		hpMax: 100,
		mana: 40,
		manaMax: 60,
		level: 6,
		exp: 80,
		expNext: 240,
		bossHp: null,
		moving: false
	};
	const tick = () => {
		raf = requestAnimationFrame(tick);
		timer.update();
		const dt = Math.min(timer.getDelta(), .1);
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
		const moving = Math.hypot(ix, iz) > .05;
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
		const bob = moving ? Math.sin(timer.getElapsed() * 8) * .04 : 0;
		kin.position.y = bob;
		const dist = 5.2;
		const height = 1.7 + lookPitch;
		tmp.set(pos.x - forwardX * dist, height, pos.z - forwardZ * dist);
		camera.position.lerp(tmp, 1 - Math.exp(-8 * dt));
		camera.lookAt(pos.x, .8, pos.z);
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
			scene.traverse((obj) => {
				const mesh = obj;
				mesh.geometry?.dispose?.();
				const mat = mesh.material;
				if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
				else mat?.dispose?.();
			});
		}
	};
}
var EMPTY = {
	hp: 86,
	hpMax: 100,
	mana: 40,
	manaMax: 60,
	level: 6,
	exp: 80,
	expNext: 240,
	bossHp: null,
	moving: false
};
function Bar({ label, value, max }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-28",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex justify-between text-[11px] uppercase tracking-wide text-muted",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
				value,
				"/",
				max
			] })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-1 h-2 overflow-hidden rounded-full bg-bg",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-full bg-gold",
				style: { width: `${Math.round(value / max * 100)}%` }
			})
		})]
	});
}
function Play() {
	const canvasRef = (0, import_react.useRef)(null);
	const api = (0, import_react.useRef)(null);
	const [hud, setHud] = (0, import_react.useState)(EMPTY);
	const [panel, setPanel] = (0, import_react.useState)("none");
	const [notice, setNotice] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const mounted = mountGame(canvas, setHud);
		api.current = mounted;
		return () => mounted.stop();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-3 flex flex-wrap items-end justify-between gap-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-3xl text-gold-2",
					children: "The first glade"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Single player. Drag to look. WASD or the pad to walk. Combat is not live."
				})] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative overflow-hidden rounded-2xl border border-line bg-bg",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
						ref: canvasRef,
						className: "h-[68vh] min-h-80 w-full touch-none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pointer-events-none absolute inset-x-0 top-0 flex flex-wrap gap-3 p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pointer-events-auto flex gap-3 rounded-xl border border-line bg-bg/80 p-3 backdrop-blur",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									label: "HP",
									value: hud.hp,
									max: hud.hpMax
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									label: "Mana",
									value: hud.mana,
									max: hud.manaMax
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									label: "EXP",
									value: hud.exp,
									max: hud.expNext
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] uppercase text-muted",
										children: "Level"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-xl text-gold-2",
										children: hud.level
									})]
								})
							]
						}), hud.bossHp != null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pointer-events-auto rounded-xl border border-line bg-bg/80 p-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
								label: "Kiln Warden (preview)",
								value: hud.bossHp,
								max: 100
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Joy, { onChange: (x, y) => api.current?.setJoy(x, y) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex gap-2",
								children: [
									"Ward",
									"Dash",
									"Mark",
									"Rest"
								].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "h-11 min-w-11 rounded-lg border border-line bg-bg/80 px-2 text-xs",
									onClick: () => setNotice(`${s} is a slot, not a working skill.`),
									children: s
								}, s))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "rounded-lg border border-line bg-bg/80 px-3 py-2 text-sm",
									onClick: () => setPanel(panel === "bag" ? "none" : "bag"),
									children: "Bag"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "rounded-lg border border-line bg-bg/80 px-3 py-2 text-sm",
									onClick: () => setPanel(panel === "status" ? "none" : "status"),
									children: "Status"
								})]
							})]
						})]
					}),
					panel !== "none" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: "absolute top-24 right-3 w-64 rounded-xl border border-line bg-bg/95 p-4 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-lg text-gold-2",
							children: panel === "bag" ? "Bag" : "Status"
						}), panel === "bag" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-2 space-y-1 text-muted",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Practice Stake ×1" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Trail ration ×3" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "pt-2 text-xs",
									children: "Nothing here is an NFT."
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-2 space-y-1 text-muted",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Kin: Thistle · Bramble" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "STR 10 · AGI 9 · VIT 12" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "INT 7 · DEX 8 · LUK 6" })
							]
						})]
					})
				]
			}),
			notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-gold",
				children: notice
			})
		]
	}) });
}
function Joy({ onChange }) {
	const ref = (0, import_react.useRef)(null);
	const move = (clientX, clientY) => {
		const el = ref.current;
		if (!el) return;
		const r = el.getBoundingClientRect();
		const x = (clientX - (r.left + r.width / 2)) / (r.width / 2);
		const y = (clientY - (r.top + r.height / 2)) / (r.height / 2);
		onChange(Math.max(-1, Math.min(1, x)), Math.max(-1, Math.min(1, y)));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		className: "h-28 w-28 touch-none rounded-full border border-line bg-bg/70 md:hidden",
		onPointerDown: (e) => {
			e.target.setPointerCapture(e.pointerId);
			move(e.clientX, e.clientY);
		},
		onPointerMove: (e) => {
			if (e.buttons) move(e.clientX, e.clientY);
		},
		onPointerUp: () => onChange(0, 0),
		"aria-label": "Move pad"
	});
}
//#endregion
export { Play as component };
