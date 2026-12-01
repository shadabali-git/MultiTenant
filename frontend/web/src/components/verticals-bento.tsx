"use client";
import type { CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { VERTICALS, getVertical, type Vertical } from "@/lib/data";
import { useWorkspace } from "@/lib/workspace-context";

const spans = ["lg:col-span-2 lg:row-span-2", "lg:col-span-1", "lg:col-span-1"];

const VERTICAL_IMAGES: Record<Vertical["id"], string> = {
    gym: "https://files.edgestore.dev/s9z7ph3133ekjd7k/naziya/_public/cfbdc810-3e52-45b8-af7d-08747cdd5530.png",
    school: "https://files.edgestore.dev/s9z7ph3133ekjd7k/naziya/_public/07be503a-e273-4f42-a4ed-4573bc8542ab.png",
    ecommerce: "https://files.edgestore.dev/s9z7ph3133ekjd7k/naziya/_public/8a67e294-9451-4dae-9e2f-1ed8a2993970.png",
};
function Card({ v, active, i, onPick }: { v: Vertical; active: boolean; i: number; onPick: () => void }) {
    return (
        <button
            onClick={onPick}
            aria-pressed={active}
            style={{ "--accent": v.accent } as CSSProperties}
            className={`group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-2xl border p-6 text-left transition-all duration-300 ${spans[i]} ${active
                ? "border-[var(--accent)]/60 bg-white/[0.06]"
                : "border-white/10 bg-white/[0.02] hover:border-white/25"
                }`}
        >
            {/* Clearer background image */}
            <img
                src={VERTICAL_IMAGES[v.id]}
                alt=""
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 size-full object-cover transition-all duration-700 ease-out group-hover:scale-105 ${active
                    ? "opacity-60 scale-[1.02]"
                    : "opacity-45 group-hover:opacity-55"
                    }`}
            />

            {/* Gradient only darkens the bottom behind text; top stays clear */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/95 via-ink-950/45 to-transparent"
            />

            <div className="relative flex items-center justify-between gap-2">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-black/50 text-[var(--accent)] backdrop-blur-md">
                    <v.icon size={i === 0 ? 22 : 18} />
                </span>
                <span className="truncate rounded-full border border-white/10 bg-black/50 px-2.5 py-1 font-mono text-[11px] text-white/80 backdrop-blur-md">
                    {v.tenant.host}
                </span>
            </div>

            <div className={`relative ${i === 0 ? "mt-10" : "mt-8 lg:mt-4"}`}>
                <h3 className={`font-semibold tracking-tight ${i === 0 ? "text-3xl " : "text-2xl"} text-white`}>
                    {v.plural}
                </h3>
                <p className={`mt-1.5 max-w-sm text-sm text-white/80 ${i == 0 ? "block" : "block md:hidden"}`}>{v.pitch}</p>
                <p className="mt-3 text-xs font-medium text-[var(--accent)]">
                    From ${v.prices.entry}/mo →
                </p>
            </div>
        </button>
    );
}

export function VerticalsBento() {
    const { vertical, setVertical, openOnboarding } = useWorkspace();
    const v = getVertical(vertical);
    return (
        <section id="verticals" className="mx-auto max-w-6xl px-5 py-24">
            <h2 className="max-w-2xl text-balance text-4xl font-semibold tracking-tight">Built for the way each business actually runs.</h2>
            <p className="mt-3 max-w-xl text-mute">Each vertical ships with its own tools, vocabulary and portal. Pick one to see what is inside.</p>
            <div className="mt-10 grid gap-4 lg:auto-rows-[11rem] lg:grid-cols-3">
                {VERTICALS.map((x, i) => <Card key={x.id} v={x} i={i} active={x.id === vertical} onPick={() => setVertical(x.id)} />)}
            </div>
            <AnimatePresence mode="wait">
                <motion.div key={v.id} style={{ "--accent": v.accent } as CSSProperties} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
                    className="mt-4 rounded-2xl border border-white/10 bg-ink-900/60 p-6 backdrop-blur-md md:p-8">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                        <h3 className="text-2xl font-semibold tracking-tight">What {v.tenant.name} gets</h3>
                        <button onClick={() => openOnboarding({ vertical: v.id })} className="rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-black hover:brightness-110">Start with {v.label.toLowerCase()}</button>
                    </div>
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {v.features.map((f) => (
                            <li key={f.title} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                                <f.icon size={20} className="text-[var(--accent)]" />
                                <p className="mt-3 font-medium">{f.title}</p>
                                <p className="mt-1 text-sm text-mute">{f.body}</p>
                            </li>
                        ))}
                        <li className="flex items-center gap-2 rounded-xl border border-dashed border-white/15 p-4 text-sm text-mute"><Check size={16} className="text-[var(--accent)]" />Your own subdomain and branding included</li>
                    </ul>
                </motion.div>
            </AnimatePresence>
        </section>
    );
}