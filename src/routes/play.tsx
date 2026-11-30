import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Shell } from "@/components/shell";
import { mountGame, type HudSnap } from "@/game/engine";

export const Route = createFileRoute("/play")({ component: Play });

const EMPTY: HudSnap = {
  hp: 86, hpMax: 100, mana: 40, manaMax: 60, level: 6, exp: 80, expNext: 240, bossHp: null, moving: false,
};

function Bar({ label, value, max }: { label: string; value: number; max: number }) {
  return (
    <div className="min-w-28">
      <div className="flex justify-between text-[11px] uppercase tracking-wide text-muted">
        <span>{label}</span>
        <span>{value}/{max}</span>
      </div>
      <div className="mt-1 h-2 overflow-hidden rounded-full bg-bg">
        <div className="h-full bg-gold" style={{ width: `${Math.round((value / max) * 100)}%` }} />
      </div>
    </div>
  );
}

function Play() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const api = useRef<ReturnType<typeof mountGame> | null>(null);
  const [hud, setHud] = useState<HudSnap>(EMPTY);
  const [panel, setPanel] = useState<"none" | "bag" | "status">("none");
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const mounted = mountGame(canvas, setHud);
    api.current = mounted;
    return () => mounted.stop();
  }, []);

  const skills = ["Ward", "Dash", "Mark", "Rest"];

  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-4 py-6">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h1 className="font-display text-3xl text-gold-2">The first glade</h1>
            <p className="text-sm text-muted">Single player. Drag to look. WASD or the pad to walk. Combat is not live.</p>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-line bg-bg">
          <canvas ref={canvasRef} className="h-[68vh] min-h-80 w-full touch-none" />
          <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-wrap gap-3 p-3">
            <div className="pointer-events-auto flex gap-3 rounded-xl border border-line bg-bg/80 p-3 backdrop-blur">
              <Bar label="HP" value={hud.hp} max={hud.hpMax} />
              <Bar label="Mana" value={hud.mana} max={hud.manaMax} />
              <Bar label="EXP" value={hud.exp} max={hud.expNext} />
              <div className="text-sm">
                <p className="text-[11px] uppercase text-muted">Level</p>
                <p className="font-display text-xl text-gold-2">{hud.level}</p>
              </div>
            </div>
            {hud.bossHp != null && (
              <div className="pointer-events-auto rounded-xl border border-line bg-bg/80 p-3">
                <Bar label="Kiln Warden (preview)" value={hud.bossHp} max={100} />
              </div>
            )}
          </div>
          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
            <Joy onChange={(x, y) => api.current?.setJoy(x, y)} />
            <div className="flex flex-col items-end gap-2">
              <div className="flex gap-2">
                {skills.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="h-11 min-w-11 rounded-lg border border-line bg-bg/80 px-2 text-xs"
                    onClick={() => setNotice(`${s} is a slot, not a working skill.`)}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button type="button" className="rounded-lg border border-line bg-bg/80 px-3 py-2 text-sm" onClick={() => setPanel(panel === "bag" ? "none" : "bag")}>Bag</button>
                <button type="button" className="rounded-lg border border-line bg-bg/80 px-3 py-2 text-sm" onClick={() => setPanel(panel === "status" ? "none" : "status")}>Status</button>
              </div>
            </div>
          </div>
          {panel !== "none" && (
            <aside className="absolute top-24 right-3 w-64 rounded-xl border border-line bg-bg/95 p-4 text-sm">
              <p className="font-display text-lg text-gold-2">{panel === "bag" ? "Bag" : "Status"}</p>
              {panel === "bag" ? (
                <ul className="mt-2 space-y-1 text-muted">
                  <li>Practice Stake ×1</li>
                  <li>Trail ration ×3</li>
                  <li className="pt-2 text-xs">Nothing here is an NFT.</li>
                </ul>
              ) : (
                <ul className="mt-2 space-y-1 text-muted">
                  <li>Kin: Thistle · Bramble</li>
                  <li>STR 10 · AGI 9 · VIT 12</li>
                  <li>INT 7 · DEX 8 · LUK 6</li>
                </ul>
              )}
            </aside>
          )}
        </div>
        {notice && <p className="mt-3 text-sm text-gold">{notice}</p>}
      </div>
    </Shell>
  );
}

function Joy({ onChange }: { onChange: (x: number, y: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (clientX: number, clientY: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (clientX - (r.left + r.width / 2)) / (r.width / 2);
    const y = (clientY - (r.top + r.height / 2)) / (r.height / 2);
    onChange(Math.max(-1, Math.min(1, x)), Math.max(-1, Math.min(1, y)));
  };
  return (
    <div
      ref={ref}
      className="h-28 w-28 touch-none rounded-full border border-line bg-bg/70 md:hidden"
      onPointerDown={(e) => {
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
        move(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        if (e.buttons) move(e.clientX, e.clientY);
      }}
      onPointerUp={() => onChange(0, 0)}
      aria-label="Move pad"
    />
  );
}
