import { S as require_jsx_runtime, b as Link, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shell-CGoR5rMe.js
var import_jsx_runtime = require_jsx_runtime();
var LINKS = [
	{
		to: "/",
		label: "Home"
	},
	{
		to: "/play",
		label: "Play"
	},
	{
		to: "/market",
		label: "Exchange"
	},
	{
		to: "/collection",
		label: "Kin"
	},
	{
		to: "/rankings",
		label: "Boards"
	},
	{
		to: "/profile",
		label: "Profile"
	}
];
function Shell({ children }) {
	const path = useRouterState({ select: (s) => s.location.pathname });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl items-center gap-4 px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "font-display text-xl tracking-tight text-gold-2",
						children: "Velora"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "ml-auto flex gap-1 overflow-x-auto text-sm",
						children: LINKS.map((l) => {
							const on = l.to === "/" ? path === "/" : path.startsWith(l.to);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: l.to,
								className: "shrink-0 rounded-full px-3 py-2 " + (on ? "bg-surface-2 text-gold-2" : "text-muted hover:text-fg"),
								children: l.label
							}, l.to);
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { children }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Velora · Hollow March. Original world. Sample Kin are not on-chain." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Journal" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Field notes" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "No wallet yet" })
						]
					})]
				})
			})
		]
	});
}
//#endregion
export { Shell as t };
