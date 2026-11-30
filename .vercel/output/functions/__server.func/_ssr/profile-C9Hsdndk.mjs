import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Shell } from "./shell-CGoR5rMe.mjs";
import { t as KIN } from "./kin-BYFZgxSr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile-C9Hsdndk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var KEY = "velora-name";
function Profile() {
	const [name, setName] = (0, import_react.useState)("Wayfarer");
	const [draft, setDraft] = (0, import_react.useState)("Wayfarer");
	(0, import_react.useEffect)(() => {
		const saved = localStorage.getItem(KEY);
		if (saved) {
			setName(saved);
			setDraft(saved);
		}
	}, []);
	const owned = KIN.filter((k) => k.owner === "Sample steward").slice(0, 3);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs uppercase tracking-[0.18em] text-gold",
				children: "Local profile · no account server"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl text-gold-2",
				children: name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "Level 6 · 80 / 240 EXP on the glade Kin. Saved only in this browser."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-4 flex flex-wrap gap-2",
				onSubmit: (e) => {
					e.preventDefault();
					const next = draft.trim().slice(0, 24) || "Wayfarer";
					localStorage.setItem(KEY, next);
					setName(next);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: draft,
					onChange: (e) => setDraft(e.target.value),
					"aria-label": "Display name",
					className: "rounded-xl border border-line bg-surface px-3 py-3"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "rounded-xl bg-gold px-4 py-3 text-sm font-semibold text-bg",
					children: "Save name"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-4 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border border-line bg-surface p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl",
						children: "Sample Kin on this ledger"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 space-y-2 text-sm",
						children: owned.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/market/$id",
							params: { id: k.id },
							className: "text-gold-2",
							children: k.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted",
							children: [
								" · ",
								k.species,
								" · Lv ",
								k.level
							]
						})] }, k.id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border border-line bg-surface p-4 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl",
							children: "Record"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-3 space-y-2 text-muted",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Bag: Practice Stake, trail rations." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Equipped: shown on Thistle in the glade." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Achievements: First step into the hollow." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Battles: none. Combat is not live." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Exchange activity: none. Purchases are disabled." })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-xs",
							children: "Sign-in arrives when you connect Supabase or the built-in database. Nothing here asks for a password."
						})
					]
				})]
			})
		]
	}) });
}
//#endregion
export { Profile as component };
