import { i as __toESM } from "./_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, b as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { n as Route } from "./_ssr/router-Bx0VP6iB.mjs";
import { t as Shell } from "./_ssr/shell-CGoR5rMe.mjs";
import { t as KinPortrait } from "./_ssr/kin-portrait-B93Z7ZiE.mjs";
import { a as powerOf, i as findKin } from "./_ssr/kin-BYFZgxSr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_id-BZs_743U.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Detail() {
	const { id } = Route.useParams();
	const kin = findKin(id);
	const [msg, setMsg] = (0, import_react.useState)(null);
	if (!kin) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-16",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No sample with that id." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/market",
			className: "text-gold",
			children: "Back to the exchange"
		})]
	}) });
	const stats = Object.entries(kin.stats);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-6xl gap-8 px-4 py-8 md:grid-cols-[0.9fr_1.1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KinPortrait, {
			species: kin.species,
			className: "w-full rounded-2xl border border-line"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs uppercase tracking-[0.18em] text-gold",
				children: "Sample record · not minted"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-5xl text-gold-2",
				children: kin.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted",
				children: kin.blurb
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-6 grid grid-cols-2 gap-3 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						k: "Id",
						v: kin.id
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						k: "Species",
						v: kin.species
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						k: "Rarity",
						v: kin.rarity
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						k: "Level",
						v: String(kin.level)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						k: "Owner label",
						v: kin.owner
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						k: "Mint address",
						v: kin.mintAddress ?? "None"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						k: "Combat power",
						v: String(powerOf(kin))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						k: "Display price",
						v: kin.priceSol != null ? `${kin.priceSol} SOL` : "Not listed"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid grid-cols-3 gap-2",
				children: stats.map(([name, n]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-line bg-surface px-3 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] uppercase text-muted",
						children: name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-xl",
						children: n
					})]
				}, name))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm text-muted",
				children: [
					"Look: ",
					kin.appearance.motif,
					", ",
					kin.appearance.eyes,
					", ",
					kin.appearance.accent,
					". Gear: ",
					kin.equipment.join(", ") || "none",
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "rounded-full bg-gold px-5 py-3 text-sm font-semibold text-bg",
					onClick: () => setMsg("Purchase is disabled. No wallet and no transaction was sent."),
					children: "Purchase unavailable"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "rounded-full border border-line px-5 py-3 text-sm",
					onClick: () => setMsg("Listing controls open after Solana ownership is real."),
					children: "List unavailable"
				})]
			}),
			msg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-gold",
				children: msg
			})
		] })]
	}) });
}
function Info({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg border border-line bg-surface px-3 py-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-[11px] uppercase text-muted",
			children: k
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: v })]
	});
}
//#endregion
export { Detail as component };
