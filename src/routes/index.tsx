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
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#24382c_0%,_#0c1210_62%)]" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-24">
          <div>
            <p className="text-sm tracking-[0.22em] text-gold uppercase">Hollow March</p>
            <h1 className="mt-3 font-display text-5xl leading-none text-gold-2 sm:text-7xl">Velora</h1>
            <p className="mt-5 max-w-xl text-lg text-fg/90">
              A shared wild for small Kin. Walk the glade, read their stats, and browse a market that does not pretend to be a chain.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/play" className="rounded-full bg-gold px-5 py-3 text-sm font-semibold text-bg">
                Play now
              </Link>
              <Link to="/market" className="rounded-full border border-line px-5 py-3 text-sm text-fg">
                Explore the exchange
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {KIN.slice(0, 4).map((k) => (
              <Link key={k.id} to="/market/$id" params={{ id: k.id }} className="overflow-hidden rounded-2xl border border-line bg-surface">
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
          ["Walk", "Third-person glade. WASD moves. Drag looks. No combat claims."],
          ["Grow", "STR, AGI, VIT, INT, DEX, LUK live on each Kin record."],
          ["Keep", "Species is permanent. Cloth, color, and arms can change later."],
        ].map(([t, b]) => (
          <article key={t} className="rounded-2xl border border-line bg-surface p-5">
            <h2 className="font-display text-2xl text-gold-2">{t}</h2>
            <p className="mt-2 text-sm text-muted">{b}</p>
          </article>
        ))}
      </section>

      <section className="border-y border-line bg-surface/40">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl">Beasts of the cut</h2>
            <ul className="mt-4 space-y-3">
              {BEASTS.map((b) => (
                <li key={b.name} className="rounded-xl border border-line bg-bg px-4 py-3">
                  <p className="font-medium">{b.name} <span className="text-gold">{b.role}</span></p>
                  <p className="text-sm text-muted">{b.note}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl">From the journal</h2>
            <ul className="mt-4 space-y-3">
              {NEWS.map((n) => (
                <li key={n.title} className="rounded-xl border border-line bg-bg px-4 py-3">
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
