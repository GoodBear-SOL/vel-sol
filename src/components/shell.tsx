import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/play", label: "Play" },
  { to: "/market", label: "Collection" },
  { to: "/collection", label: "My Kin" },
  { to: "/rankings", label: "Boards" },
  { to: "/profile", label: "Profile" },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
          <Link to="/" className="font-display text-xl tracking-tight text-gold-2">
            Velora
          </Link>
          <nav className="ml-auto flex gap-1 overflow-x-auto text-sm">
            {LINKS.map((l) => {
              const on = l.to === "/" ? path === "/" : path.startsWith(l.to);
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className={
                    "shrink-0 rounded-full px-3 py-2 " +
                    (on ? "bg-surface-2 text-gold-2" : "text-muted hover:text-fg")
                  }
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>Velora · a soft little world of Kin. Sample creatures are not on-chain.</p>
          <div className="flex gap-4">
            <span>Journal</span>
            <span>Field notes</span>
            <span>No wallet yet</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
