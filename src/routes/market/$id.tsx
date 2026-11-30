import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Shell } from "@/components/shell";
import { KinPortrait } from "@/components/kin-portrait";
import { findKin, powerOf } from "@/data/kin";

export const Route = createFileRoute("/market/$id")({ component: Detail });

function Detail() {
  const { id } = Route.useParams();
  const kin = findKin(id);
  const [msg, setMsg] = useState<string | null>(null);
  if (!kin) {
    return (
      <Shell>
        <div className="mx-auto max-w-3xl px-4 py-16">
          <p>No sample with that id.</p>
          <Link to="/market" className="text-gold">Back to the exchange</Link>
        </div>
      </Shell>
    );
  }
  const stats = Object.entries(kin.stats);
  return (
    <Shell>
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 md:grid-cols-[0.9fr_1.1fr]">
        <KinPortrait species={kin.species} className="w-full rounded-2xl border border-line" />
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Sample record · not minted</p>
          <h1 className="font-display text-5xl text-gold-2">{kin.name}</h1>
          <p className="mt-2 text-muted">{kin.blurb}</p>
          <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <Info k="Id" v={kin.id} />
            <Info k="Species" v={kin.species} />
            <Info k="Rarity" v={kin.rarity} />
            <Info k="Level" v={String(kin.level)} />
            <Info k="Owner label" v={kin.owner} />
            <Info k="Mint address" v={kin.mintAddress ?? "None"} />
            <Info k="Combat power" v={String(powerOf(kin))} />
            <Info k="Display price" v={kin.priceSol != null ? `${kin.priceSol} SOL` : "Not listed"} />
          </dl>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {stats.map(([name, n]) => (
              <div key={name} className="rounded-lg border border-line bg-surface px-3 py-2">
                <p className="text-[11px] uppercase text-muted">{name}</p>
                <p className="font-display text-xl">{n}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted">Look: {kin.appearance.motif}, {kin.appearance.eyes}, {kin.appearance.accent}. Gear: {kin.equipment.join(", ") || "none"}.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" className="rounded-full bg-gold px-5 py-3 text-sm font-semibold text-bg" onClick={() => setMsg("Purchase is disabled. No wallet and no transaction was sent.")}>
              Purchase unavailable
            </button>
            <button type="button" className="rounded-full border border-line px-5 py-3 text-sm" onClick={() => setMsg("Listing controls open after Solana ownership is real.")}>
              List unavailable
            </button>
          </div>
          {msg && <p className="mt-3 text-sm text-gold">{msg}</p>}
        </div>
      </div>
    </Shell>
  );
}

function Info({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-lg border border-line bg-surface px-3 py-2">
      <dt className="text-[11px] uppercase text-muted">{k}</dt>
      <dd>{v}</dd>
    </div>
  );
}
