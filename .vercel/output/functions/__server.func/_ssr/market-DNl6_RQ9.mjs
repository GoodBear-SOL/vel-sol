import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Shell } from "./shell-CGoR5rMe.mjs";
import { t as KinPortrait } from "./kin-portrait-B93Z7ZiE.mjs";
import { n as RARITIES, r as SPECIES, t as KIN } from "./kin-BYFZgxSr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/market-DNl6_RQ9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Market() {
	const [q, setQ] = (0, import_react.useState)("");
	const [species, setSpecies] = (0, import_react.useState)("All");
	const [rarity, setRarity] = (0, import_react.useState)("All");
	const [attr, setAttr] = (0, import_react.useState)("any");
	const [sort, setSort] = (0, import_react.useState)("recent");
	const [onlyListed, setOnlyListed] = (0, import_react.useState)(true);
	const rows = (0, import_react.useMemo)(() => {
		let list = KIN.filter((k) => onlyListed ? k.listed : true);
		const query = q.trim().toLowerCase();
		if (query) list = list.filter((k) => (k.name + k.id + k.species).toLowerCase().includes(query));
		if (species !== "All") list = list.filter((k) => k.species === species);
		if (rarity !== "All") list = list.filter((k) => k.rarity === rarity);
		if (attr === "str") list = list.filter((k) => k.stats.str >= 16);
		if (attr === "agi") list = list.filter((k) => k.stats.agi >= 16);
		if (attr === "int") list = list.filter((k) => k.stats.int >= 16);
		const ranked = [...list];
		if (sort === "low") ranked.sort((a, b) => (a.priceSol ?? 99) - (b.priceSol ?? 99));
		if (sort === "high") ranked.sort((a, b) => (b.priceSol ?? 0) - (a.priceSol ?? 0));
		if (sort === "recent") ranked.sort((a, b) => b.id.localeCompare(a.id));
		return ranked;
	}, [
		q,
		species,
		rarity,
		attr,
		sort,
		onlyListed
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs uppercase tracking-[0.18em] text-gold",
				children: "Sample exchange"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl text-gold-2",
				children: "The Exchange"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-sm text-muted",
				children: "Display prices are labels, not offers. Buying, listing, and delisting stay off until a real Solana program exists. Every card is a sample."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-3 md:grid-cols-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: q,
						onChange: (e) => setQ(e.target.value),
						placeholder: "Search name or id",
						className: "rounded-xl border border-line bg-surface px-3 py-3 md:col-span-2",
						"aria-label": "Search"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: "rounded-xl border border-line bg-surface px-3 py-3",
						value: species,
						onChange: (e) => setSpecies(e.target.value),
						"aria-label": "Species",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "All" }), SPECIES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: s }, s))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: "rounded-xl border border-line bg-surface px-3 py-3",
						value: rarity,
						onChange: (e) => setRarity(e.target.value),
						"aria-label": "Rarity",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "All" }), RARITIES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: s }, s))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: "rounded-xl border border-line bg-surface px-3 py-3",
						value: attr,
						onChange: (e) => setAttr(e.target.value),
						"aria-label": "Attribute",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "any",
								children: "Any attribute"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "str",
								children: "STR 16+"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "agi",
								children: "AGI 16+"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "int",
								children: "INT 16+"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: "rounded-xl border border-line bg-surface px-3 py-3",
						value: sort,
						onChange: (e) => setSort(e.target.value),
						"aria-label": "Sort",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "recent",
								children: "Recently listed"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "low",
								children: "Lowest display price"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "high",
								children: "Highest display price"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-3 flex items-center gap-2 text-sm text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					checked: onlyListed,
					onChange: (e) => setOnlyListed(e.target.checked)
				}), "Listed samples only"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: [rows.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/market/$id",
					params: { id: k.id },
					className: "overflow-hidden rounded-2xl border border-line bg-surface",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KinPortrait, {
						species: k.species,
						className: "h-44 w-full"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl",
									children: k.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gold",
									children: k.priceSol != null ? `${k.priceSol} SOL label` : "Unlisted"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted",
								children: [
									k.species,
									" · ",
									k.rarity,
									" · ",
									k.id
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-gold",
								children: "Sample · not a blockchain asset"
							})
						]
					})]
				}, k.id)), rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted",
					children: "No sample Kin match those filters."
				})]
			})
		]
	}) });
}
//#endregion
export { Market as component };
