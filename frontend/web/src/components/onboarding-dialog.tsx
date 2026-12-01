"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Globe, X } from "lucide-react";
import { PLANS, getVertical, type VerticalId } from "@/lib/data";
import { VerticalTabs } from "./vertical-tabs";

interface Props { open: boolean; onClose: () => void; vertical: VerticalId; onVerticalChange: (v: VerticalId) => void; planId?: string }
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 28);

export function OnboardingDialog({ open, onClose, vertical, onVerticalChange, planId }: Props) {
  const [name, setName] = useState("");
  const [done, setDone] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const v = getVertical(vertical);
  const plan = PLANS.find((p) => p.id === planId && p.vertical.id === vertical) ?? PLANS.find((p) => p.vertical.id === vertical && p.tier === "full");
  const slug = slugify(name) || v.tenant.host.split(".")[0];

  useEffect(() => {
    if (!open) { setDone(false); setName(""); return; }
    input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[60] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
          <motion.div role="dialog" aria-modal="true" aria-labelledby="onb-title" style={{ "--accent": v.accent } as CSSProperties}
            initial={{ y: 24, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 12, scale: 0.98 }}
            className="relative w-full max-w-md rounded-2xl border border-white/10 bg-ink-900/90 p-6 shadow-2xl backdrop-blur-xl">
            <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 rounded-full p-1.5 text-mute hover:bg-white/10 hover:text-white"><X size={18} /></button>
            {done ? (
              <div className="py-6 text-center">
                <div className="mx-auto mb-4 grid size-12 place-items-center rounded-full bg-[var(--accent)] text-black"><Check /></div>
                <h2 id="onb-title" className="text-xl font-semibold">Workspace reserved</h2>
                <p className="mt-2 font-mono text-sm text-[var(--accent)]">{slug}.saasplatform.com</p>
                <p className="mx-auto mt-3 max-w-xs text-sm text-mute">This is a front-end demo. Connect your signup API to create the tenant, subscription and owner account.</p>
                <button onClick={onClose} className="mt-6 rounded-full bg-white px-5 py-2 text-sm font-semibold text-black">Close</button>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="space-y-5">
                <div>
                  <h2 id="onb-title" className="text-xl font-semibold">Name your workspace</h2>
                  <p className="mt-1 text-sm text-mute">Your subdomain is created instantly. Change it any time.</p>
                </div>
                <VerticalTabs id="dialog" value={vertical} onChange={(x) => x !== "all" && onVerticalChange(x)} />
                <label className="block text-sm">
                  <span className="text-mute">Business name</span>
                  <input ref={input} value={name} onChange={(e) => setName(e.target.value)} required placeholder={v.tenant.name}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 outline-none placeholder:text-white/25 focus:border-[var(--accent)]" />
                </label>
                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 font-mono text-sm">
                  <Globe size={15} className="text-[var(--accent)]" /><span className="truncate">{slug}<span className="text-mute">.saasplatform.com</span></span>
                </div>
                {plan && <p className="text-sm text-mute">Plan: <span className="text-white">{plan.name}</span> · ${plan.monthly}/mo</p>}
                <button type="submit" className="w-full rounded-full bg-[var(--accent)] py-2.5 text-sm font-semibold text-black transition hover:brightness-110">Launch workspace</button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}