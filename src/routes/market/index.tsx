import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Shell } from "@/components/shell";
import { KinPortrait } from "@/components/kin-portrait";
import { KIN, RARITIES, SPECIES, type Rarity, type Species } from "@/data/kin";

export const Route = createFileRoute("/market/")({ component: Market });

type Sort = "recent" | "low" | "high";

function Market() {
  const [q, setQ] = useState("");
  const [species, setSpecies] = useState<Species | "All">("All");
  const [rarity, setRarity] = useState<Rarity | "All">("All");
  const [attr, setAttr] = useState<"any" | "str" | "agi" | "int">("any");
  const [sort, setSort] = useState<Sort>("recent");
  const [onlyListed, setOnlyListed] = useState(true);

  const rows = useMemo(() => {
    let list = KIN.filter((k) => (onlyListed ? k.listed : true));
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
  }, [q, species, rarity, attr, sort, onlyListed]);

  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-4 py-8">
        <p className="text-xs uppercase tracking-[0.18em] text-gold">Sample exchange</p>
        <h1 className="font-display text-4xl text-gold-2">The Exchange</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Display prices are labels, not offers. Buying, listing, and delisting stay off until a real Solana program exists. Every card is a sample.
        </p>
        <div className="mt-6 grid gap-3 md:grid-cols-6">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search name or id"
            className="rounded-xl border border-line bg-surface px-3 py-3 md:col-span-2"
            aria-label="Search"
          />
          <select className="rounded-xl border border-line bg-surface px-3 py-3" value={species} onChange={(e) => setSpecies(e.target.value as Species | "All")} aria-label="Species">
            <option>All</option>
            {SPECIES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <select className="rounded-xl border border-line bg-surface px-3 py-3" value={rarity} onChange={(e) => setRarity(e.target.value as Rarity | "All")} aria-label="Rarity">
            <option>All</option>
            {RARITIES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <select className="rounded-xl border border-line bg-surface px-3 py-3" value={attr} onChange={(e) => setAttr(e.target.value as typeof attr)} aria-label="Attribute">
            <option value="any">Any attribute</option>
            <option value="str">STR 16+</option>
            <option value="agi">AGI 16+</option>
            <option value="int">INT 16+</option>
          </select>
          <select className="rounded-xl border border-line bg-surface px-3 py-3" value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort">
            <option value="recent">Recently listed</option>
            <option value="low">Lowest display price</option>
            <option value="high">Highest display price</option>
          </select>
        </div>
        <label className="mt-3 flex items-center gap-2 text-sm text-muted">
          <input type="checkbox" checked={onlyListed} onChange={(e) => setOnlyListed(e.target.checked)} />
          Listed samples only
        </label>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((k) => (
            <Link key={k.id} to="/market/$id" params={{ id: k.id }} className="overflow-hidden rounded-2xl border border-line bg-surface">
              <KinPortrait species={k.species} className="h-44 w-full" />
              <div className="space-y-1 p-4">
                <div className="flex items-baseline justify-between">
                  <h2 className="font-display text-2xl">{k.name}</h2>
                  <span className="text-gold">{k.priceSol != null ? `${k.priceSol} SOL label` : "Unlisted"}</span>
                </div>
                <p className="text-sm text-muted">{k.species} · {k.rarity} · {k.id}</p>
                <p className="text-xs text-gold">Sample · not a blockchain asset</p>
              </div>
            </Link>
          ))}
          {rows.length === 0 && <p className="text-muted">No sample Kin match those filters.</p>}
        </div>
      </div>
    </Shell>
  );
}
