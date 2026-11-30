import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Shell } from "@/components/shell";
import { KIN } from "@/data/kin";

export const Route = createFileRoute("/profile")({ component: Profile });

const KEY = "velora-name";

function Profile() {
  const [name, setName] = useState("Wayfarer");
  const [draft, setDraft] = useState("Wayfarer");
  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved) {
      setName(saved);
      setDraft(saved);
    }
  }, []);
  const owned = KIN.filter((k) => k.owner === "Sample steward").slice(0, 3);
  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-4 py-8">
        <p className="text-xs uppercase tracking-[0.18em] text-gold">Local profile · no account server</p>
        <h1 className="font-display text-4xl text-gold-2">{name}</h1>
        <p className="mt-1 text-sm text-muted">Level 6 · 80 / 240 EXP on the glade Kin. Saved only in this browser.</p>
        <form
          className="mt-4 flex flex-wrap gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            const next = draft.trim().slice(0, 24) || "Wayfarer";
            localStorage.setItem(KEY, next);
            setName(next);
          }}
        >
          <input value={draft} onChange={(e) => setDraft(e.target.value)} aria-label="Display name" className="rounded-xl border border-line bg-surface px-3 py-3" />
          <button type="submit" className="rounded-xl bg-gold px-4 py-3 text-sm font-semibold text-bg">Save name</button>
        </form>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <section className="rounded-2xl border border-line bg-surface p-4">
            <h2 className="font-display text-2xl">Sample Kin on this ledger</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {owned.map((k) => (
                <li key={k.id}>
                  <Link to="/market/$id" params={{ id: k.id }} className="text-gold-2">{k.name}</Link>
                  <span className="text-muted"> · {k.species} · Lv {k.level}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-2xl border border-line bg-surface p-4 text-sm">
            <h2 className="font-display text-2xl">Record</h2>
            <ul className="mt-3 space-y-2 text-muted">
              <li>Bag: Practice Stake, trail rations.</li>
              <li>Equipped: shown on Thistle in the glade.</li>
              <li>Achievements: First step into the hollow.</li>
              <li>Battles: none. Combat is not live.</li>
              <li>Exchange activity: none. Purchases are disabled.</li>
            </ul>
            <p className="mt-4 text-xs">Sign-in arrives when you connect Supabase or the built-in database. Nothing here asks for a password.</p>
          </section>
        </div>
      </div>
    </Shell>
  );
}
