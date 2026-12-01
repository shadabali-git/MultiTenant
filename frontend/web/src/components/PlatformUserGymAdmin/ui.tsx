"use client";
import type { ReactNode } from "react";

export const inputCls = "w-full rounded-lg border border-white/10 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 outline-none transition-colors placeholder:text-neutral-600 focus:border-white/30";
export const btnPrimary = "rounded-lg bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-950 transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40";
export const btnGhost = "rounded-lg border border-white/10 px-4 py-2 text-sm text-neutral-200 transition-colors hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40";

export function Card({ title, hint, children, action }: { title?: string; hint?: string; children: ReactNode; action?: ReactNode }) {
    return (
        <section className="rounded-xl border border-white/10 bg-neutral-900 p-5">
            {(title || action) && (
                <div className="mb-4 flex items-start justify-between gap-3">
                    <div><h3 className="text-sm font-semibold text-neutral-100">{title}</h3>{hint && <p className="mt-0.5 text-xs text-neutral-500">{hint}</p>}</div>
                    {action}
                </div>
            )}
            {children}
        </section>
    );
}

const tones = { neutral: "bg-white/5 text-neutral-300", good: "bg-emerald-500/10 text-emerald-300", warn: "bg-amber-500/10 text-amber-300", bad: "bg-red-500/10 text-red-300", info: "bg-sky-500/10 text-sky-300" } as const;
export function Badge({ tone = "neutral", children }: { tone?: keyof typeof tones; children: ReactNode }) {
    return <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${tones[tone]}`}>{children}</span>;
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
    return <label className="block text-xs text-neutral-400"><span className="mb-1.5 block">{label}</span>{children}</label>;
}

export function Segmented<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void }) {
    return (
        <div>
            <p className="mb-1.5 text-xs text-neutral-400">{label}</p>
            <div role="radiogroup" aria-label={label} className="grid auto-cols-fr grid-flow-col rounded-lg border border-white/10 bg-neutral-950 p-0.5">
                {options.map((o) => (
                    <button key={o.value} type="button" role="radio" aria-checked={o.value === value} onClick={() => onChange(o.value)}
                        className={`rounded-md px-2 py-1.5 text-xs transition-colors ${o.value === value ? "bg-white/10 text-white" : "text-neutral-500 hover:text-neutral-200"}`}>{o.label}</button>
                ))}
            </div>
        </div>
    );
}

export function Toggle({ checked, onChange, label, disabled }: { checked: boolean; onChange: (v: boolean) => void; label: string; disabled?: boolean }) {
    return (
        <button type="button" role="switch" aria-checked={checked} aria-label={label} disabled={disabled} onClick={() => onChange(!checked)}
            className={`relative h-5 w-9 shrink-0 rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${checked ? "bg-emerald-400" : "bg-white/15"}`}>
            <span className={`absolute top-0.5 size-4 rounded-full bg-white transition-all ${checked ? "left-[1.1rem]" : "left-0.5"}`} />
        </button>
    );
}