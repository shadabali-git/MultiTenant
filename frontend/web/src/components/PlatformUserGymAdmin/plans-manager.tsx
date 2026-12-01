"use client";
import { useState } from "react";
import { Check, Lock, Minus } from "lucide-react";
import { FLAG_LABELS, PLANS, annualMonthly, formatMembers } from "./constants";
import type { BillingCycle, GymPlanId, GymSubscription } from "./types";
import { Badge, btnGhost, btnPrimary } from "./ui";

interface Props { subscription: GymSubscription; onChange: (id: GymPlanId, billing: BillingCycle) => void }
const rank: Record<GymPlanId, number> = { starter: 0, standard: 1, pro: 2 };

export function PlansManager({ subscription, onChange }: Props) {
    const [billing, setBilling] = useState<BillingCycle>(subscription.billing);
    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-neutral-400">Features unlock the moment a plan is active. Downgrades turn off anything the new plan does not include.</p>
                <div role="radiogroup" aria-label="Billing cycle" className="inline-flex rounded-lg border border-white/10 bg-neutral-900 p-0.5 text-sm">
                    {(["monthly", "annual"] as const).map((b) => (
                        <button key={b} role="radio" aria-checked={billing === b} onClick={() => setBilling(b)} className={`rounded-md px-3 py-1.5 transition-colors ${billing === b ? "bg-white/10 text-white" : "text-neutral-500"}`}>
                            {b === "monthly" ? "Monthly" : "Annual (−20%)"}
                        </button>
                    ))}
                </div>
            </div>
            <div className="grid gap-4 lg:grid-cols-3">
                {PLANS.map((p) => {
                    const current = p.id === subscription.plan_id;
                    const same = current && billing === subscription.billing;
                    const up = rank[p.id] > rank[subscription.plan_id];
                    const price = billing === "monthly" ? p.monthly : annualMonthly(p.monthly);
                    return (
                        <article key={p.id} className={`flex flex-col rounded-xl border p-5 transition-colors ${current ? "border-white/40 bg-neutral-900" : "border-white/10 bg-neutral-900/60"}`}>
                            <div className="flex items-center justify-between gap-2"><h3 className="text-sm font-semibold">{p.name}</h3>{current && <Badge tone="good">Current</Badge>}</div>
                            <p className="mt-1 text-xs text-neutral-500">{p.tagline}</p>
                            <p className="mt-4 text-3xl font-semibold tabular-nums">${price}<span className="text-sm font-normal text-neutral-500"> /mo</span></p>
                            <ul className="my-5 flex-1 space-y-2 text-sm">
                                {FLAG_LABELS.map((f) => (
                                    <li key={f.flag} className={`flex items-center gap-2 ${p.flags[f.flag] ? "text-neutral-200" : "text-neutral-600"}`}>
                                        {p.flags[f.flag] ? <Check size={14} className="text-emerald-400" /> : <Minus size={14} />}{f.label}
                                    </li>
                                ))}
                                <li className="flex items-center gap-2 text-neutral-200"><Check size={14} className="text-emerald-400" />Up to {formatMembers(p.flags.max_members)} members</li>
                            </ul>
                            <button disabled={same} onClick={() => onChange(p.id, billing)} className={up ? btnPrimary : btnGhost}>
                                {same ? "Active plan" : current ? "Switch billing" : up ? `Upgrade to ${p.id}` : `Switch to ${p.id}`}
                            </button>
                        </article>
                    );
                })}
            </div>
            <p className="flex items-center gap-2 text-xs text-neutral-500"><Lock size={12} />Plan changes apply to this workspace immediately. Billing is confirmed with the platform team.</p>
        </div>
    );
}