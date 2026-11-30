import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { KinPortrait } from "@/components/kin-portrait";
import { KIN } from "@/data/kin";
import { BEASTS, NEWS } from "@/data/world";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <Shell>
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#FFE4EC_0%,_#FFF9F5_65%)]" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-24">
          <div>
            <p className="text-sm tracking-[0.22em] text-gold uppercase">Soft little world</p>
            <h1 className="mt-3 font-display text-5xl leading-none text-gold-2 sm:text-7xl">Velora</h1>
            <p className="mt-5 max-w-xl text-lg text-fg/90">
              Meet the Kin — tiny, collectible creatures with soft stats and big personality. Walk the glade, pick your favorites, and keep them close.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/play" className="rounded-full bg-gold px-5 py-3 text-sm font-semibold text-bg shadow-sm hover:brightness-105">
                Play now
              </Link>
              <Link to="/market" className="rounded-full border border-line bg-surface px-5 py-3 text-sm text-fg shadow-sm hover:bg-surface-2">
                Browse the collection
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {KIN.slice(0, 4).map((k) => (
              <Link key={k.id} to="/market/$id" params={{ id: k.id }} className="overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <KinPortrait species={k.species} className="h-36 w-full" />
                <div className="px-3 py-2">
                  <p className="font-medium">{k.name}</p>
                  <p className="text-xs text-muted">{k.species} · sample</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-14 md:grid-cols-3">
        {[
          ["Walk", "A gentle third-person glade. WASD to move, drag to look around."],
          ["Grow", "STR, AGI, VIT, INT, DEX & LUK live on every Kin."],
          ["Keep", "Species stays forever. Colors, cloth and arms can change later."],
        ].map(([t, b]) => (
          <article key={t} className="rounded-2xl border border-line bg-surface p-5 shadow-sm">
            <h2 className="font-display text-2xl text-gold-2">{t}</h2>
            <p className="mt-2 text-sm text-muted">{b}</p>
          </article>
        ))}
      </section>

      <section className="border-y border-line bg-surface-2/60">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl text-gold-2">Friends of the glade</h2>
            <ul className="mt-4 space-y-3">
              {BEASTS.map((b) => (
                <li key={b.name} className="rounded-xl border border-line bg-surface px-4 py-3 shadow-sm">
                  <p className="font-medium">{b.name} <span className="text-gold">{b.role}</span></p>
                  <p className="text-sm text-muted">{b.note}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl text-gold-2">Little notes</h2>
            <ul className="mt-4 space-y-3">
              {NEWS.map((n) => (
                <li key={n.title} className="rounded-xl border border-line bg-surface px-4 py-3 shadow-sm">
                  <p className="text-xs uppercase tracking-wide text-gold">{n.date}</p>
                  <p className="font-medium">{n.title}</p>
                  <p className="text-sm text-muted">{n.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </Shell>
  );
}
