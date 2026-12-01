"use client";
import { useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { Lock, Check } from "lucide-react";
import { getVertical, VERTICALS, type Tier } from "@/lib/data";
import { useWorkspace } from "@/lib/workspace-context";
import { VerticalTabs } from "./vertical-tabs";

const Step = ({ n, title, body, children }: { n: number; title: string; body: string; children: React.ReactNode }) => (
  <motion.li initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5, delay: n * 0.08 }}
    className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md">
    <span className="grid size-7 place-items-center rounded-full border border-white/15 font-mono text-xs">{n}</span>
    <h3 className="mt-4 text-lg font-semibold">{title}</h3>
    <p className="mt-1 text-sm text-mute">{body}</p>
    <div className="mt-5 flex-1">{children}</div>
  </motion.li>
);

export function TenantArchitectureFlow() {
  const { vertical, setVertical } = useWorkspace();
  const [tier, setTier] = useState<Tier>("full");
  const v = getVertical(vertical);
  const other = VERTICALS.filter((x) => x.id !== v.id);

  return (
    <section id="architecture" className="mx-auto max-w-6xl px-5 py-24" style={{ "--accent": v.accent } as CSSProperties}>
      <h2 className="max-w-2xl text-balance text-4xl font-semibold tracking-tight">From signup to a running business in three moves.</h2>
      <p className="mt-3 max-w-xl text-mute">Every business gets its own address, its own tools and its own people. Nothing is shared unless you choose to.</p>
      <div className="mt-8"><VerticalTabs id="arch" value={vertical} onChange={(x) => x !== "all" && setVertical(x)} /></div>

      <ol className="relative mt-8 grid gap-4 lg:grid-cols-3">
        <Step n={1} title="Owner signs up" body="The business owner picks a vertical and a plan on the main site.">
          <div className="space-y-2 rounded-xl border border-white/10 bg-black/30 p-3 text-sm">
            <div className="flex justify-between"><span className="text-mute">Owner</span><span>Alex Morgan</span></div>
            <div className="flex justify-between gap-3"><span className="text-mute">Vertical</span><span className="text-right text-[var(--accent)]">{v.plural}</span></div>
            <div className="flex justify-between"><span className="text-mute">Plan</span><span>{tier === "full" ? v.fullName : v.entryName}</span></div>
            <div className="mt-2 truncate rounded-lg bg-[var(--accent)]/10 px-3 py-2 font-mono text-xs">→ {v.tenant.host}</div>
          </div>
        </Step>

        <Step n={2} title="Workspace spins up" body="The plan decides which tools switch on. Upgrade and the rest unlock.">
          <div role="group" aria-label="Plan tier" className="mb-3 inline-flex rounded-full border border-white/10 p-0.5 text-xs">
            {(["entry", "full"] as const).map((t) => (
              <button key={t} aria-pressed={tier === t} onClick={() => setTier(t)} className={`rounded-full px-3 py-1 transition-colors ${tier === t ? "bg-white/10 text-white" : "text-mute"}`}>
                {t === "entry" ? v.entryName : v.fullName}
              </button>
            ))}
          </div>
          <ul className="space-y-1.5 text-sm">
            {v.modules.map((m) => {
              const on = tier === "full" || m.tier === "entry";
              return (
                <li key={m.label} className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 transition-colors ${on ? "bg-[var(--accent)]/10 text-white" : "text-white/35"}`}>
                  {on ? <Check size={14} className="text-[var(--accent)]" /> : <Lock size={14} />}{m.label}
                </li>
              );
            })}
          </ul>
        </Step>

        <Step n={3} title="People stay separate" body="Accounts belong to one workspace. The same email can exist in many without colliding.">
          <div className="space-y-2">
            {[v, other[0]].map((x) => (
              <div key={x.id} className="rounded-xl border border-white/10 bg-black/30 p-3">
                <p className="truncate font-mono text-[11px] text-mute">{x.tenant.host}</p>
                <p className="mt-1 text-sm">sam.rao@mail.com</p>
                <p className="text-xs text-mute">{x.tenant.users[0].role} · own login, own history</p>
              </div>
            ))}
            <p className="text-xs text-mute">Same email, two accounts, zero overlap.</p>
          </div>
        </Step>
      </ol>
    </section>
  );
}