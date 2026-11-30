import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { RANKS } from "@/data/world";

export const Route = createFileRoute("/rankings")({ component: Boards });

const BOARDS = [
  ["Highest levels", RANKS.level],
  ["Combat power", RANKS.power],
  ["Monster hunts", RANKS.hunts],
  ["PvP season", RANKS.pvp],
] as const;

function Boards() {
  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="font-display text-4xl text-gold-2">Boards</h1>
        <p className="mt-2 text-sm text-gold">Demo data. Not live match results.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {BOARDS.map(([title, rows]) => (
            <section key={title} className="rounded-2xl border border-line bg-surface p-4">
              <h2 className="font-display text-2xl">{title}</h2>
              <ol className="mt-3 space-y-2">
                {rows.map((r, i) => (
                  <li key={r.name} className="flex items-center justify-between gap-3 rounded-lg bg-bg px-3 py-2">
                    <span><span className="text-muted">{i + 1}</span> {r.name}</span>
                    <span className="text-right">
                      <span className="block text-gold">{r.value}</span>
                      <span className="text-xs text-muted">{r.note}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </div>
    </Shell>
  );
}
