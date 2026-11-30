import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { KinPortrait } from "@/components/kin-portrait";
import { KIN } from "@/data/kin";

export const Route = createFileRoute("/collection")({ component: Collection });

function Collection() {
  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="font-display text-4xl text-gold-2">Kin ledger</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Every row is a sample. Species is fixed. Level, colors, and equipment are fields that can change later without changing who they are.
        </p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-surface text-xs uppercase text-muted">
              <tr>
                <th className="px-3 py-3">Kin</th>
                <th className="px-3 py-3">Species</th>
                <th className="px-3 py-3">Rarity</th>
                <th className="px-3 py-3">Lv</th>
                <th className="px-3 py-3">STR</th>
                <th className="px-3 py-3">AGI</th>
                <th className="px-3 py-3">VIT</th>
                <th className="px-3 py-3">INT</th>
                <th className="px-3 py-3">DEX</th>
                <th className="px-3 py-3">LUK</th>
                <th className="px-3 py-3">Mint</th>
              </tr>
            </thead>
            <tbody>
              {KIN.map((k) => (
                <tr key={k.id} className="border-t border-line">
                  <td className="px-3 py-2">
                    <Link to="/market/$id" params={{ id: k.id }} className="flex items-center gap-2">
                      <KinPortrait species={k.species} className="h-10 w-10 rounded-md" />
                      <span>
                        <span className="block">{k.name}</span>
                        <span className="text-xs text-muted">{k.id}</span>
                      </span>
                    </Link>
                  </td>
                  <td className="px-3 py-2">{k.species}</td>
                  <td className="px-3 py-2">{k.rarity}</td>
                  <td className="px-3 py-2">{k.level}</td>
                  <td className="px-3 py-2">{k.stats.str}</td>
                  <td className="px-3 py-2">{k.stats.agi}</td>
                  <td className="px-3 py-2">{k.stats.vit}</td>
                  <td className="px-3 py-2">{k.stats.int}</td>
                  <td className="px-3 py-2">{k.stats.dex}</td>
                  <td className="px-3 py-2">{k.stats.luk}</td>
                  <td className="px-3 py-2 text-muted">None · sample</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Shell>
  );
}
