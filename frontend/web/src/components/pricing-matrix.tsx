"use client";
import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Minus } from "lucide-react";
import { PLANS, type Billing } from "@/lib/data";
import { useWorkspace } from "@/lib/workspace-context";
import { VerticalTabs, type Filter } from "./vertical-tabs";

export function PricingMatrix() {
  const { openOnboarding } = useWorkspace();
  const [filter, setFilter] = useState<Filter>("all");
  const [billing, setBilling] = useState<Billing>("monthly");
  const plans = PLANS.filter((p) => filter === "all" || p.vertical.id === filter);

  return (
    <section id="pricing" className="mx-auto max-w-6xl px-5 py-24">
      <h2 className="max-w-2xl text-balance text-4xl font-semibold tracking-tight">Start with a website. Grow into the full suite.</h2>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <VerticalTabs id="pricing" showAll value={filter} onChange={setFilter} />
        <div role="group" aria-label="Billing period" className="inline-flex rounded-full border border-white/10 bg-white/5 p-1 text-sm">
          {(["monthly", "annual"] as const).map((b) => (
            <button key={b} aria-pressed={billing === b} onClick={() => setBilling(b)} className={`rounded-full px-4 py-1.5 transition-colors ${billing === b ? "bg-white/10 text-white" : "text-mute"}`}>
              {b === "monthly" ? "Monthly" : "Annual"}{b === "annual" && <span className="ml-1.5 text-xs text-emerald-300">−20%</span>}
            </button>
          ))}
        </div>
      </div>
      <motion.div layout className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {plans.map((p) => (
            <motion.article layout key={p.id} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.25 }}
              style={{ "--accent": p.vertical.accent } as CSSProperties}
              className={`flex flex-col rounded-2xl border p-6 backdrop-blur-md ${p.tier === "full" ? "border-[var(--accent)]/50 bg-white/[0.06]" : "border-white/10 bg-white/[0.02]"}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-mute"><p.vertical.icon size={16} className="text-[var(--accent)]" />{p.vertical.label}</div>
                {p.tier === "full" && <span className="rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-xs font-semibold text-black">Full suite</span>}
              </div>
              <h3 className="mt-4 text-xl font-semibold">{p.name}</h3>
              <p className="mt-1 text-sm text-mute">{p.blurb}</p>
              <p className="mt-5 text-4xl font-semibold tabular-nums">${billing === "monthly" ? p.monthly : p.annualMonthly}<span className="text-sm font-normal text-mute"> /mo{billing === "annual" && ", billed yearly"}</span></p>
              <ul className="my-6 flex-1 space-y-2 text-sm">
                {p.features.map((f) => (
                  <li key={f.label} className={`flex items-center gap-2 ${f.included ? "" : "text-white/30"}`}>
                    {f.included ? <Check size={15} className="text-[var(--accent)]" /> : <Minus size={15} />}{f.label}
                  </li>
                ))}
              </ul>
              <button onClick={() => openOnboarding({ vertical: p.vertical.id, planId: p.id })}
                className={`rounded-full py-2.5 text-sm font-semibold transition ${p.tier === "full" ? "bg-[var(--accent)] text-black hover:brightness-110" : "border border-white/15 hover:bg-white/5"}`}>
                Choose {p.name}
              </button>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}