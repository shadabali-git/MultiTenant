"use client";
import { motion } from "framer-motion";
import { VERTICALS, type VerticalId } from "@/lib/data";

export type Filter = VerticalId | "all";
interface Props { value: Filter; onChange: (v: Filter) => void; id: string; showAll?: boolean }

export function VerticalTabs({ value, onChange, id, showAll = false }: Props) {
  const items: { id: Filter; label: string }[] = [
    ...(showAll ? [{ id: "all" as const, label: "All" }] : []),
    ...VERTICALS.map((v) => ({ id: v.id as Filter, label: v.label })),
  ];
  return (
    <div role="tablist" aria-label="Choose a vertical" className="inline-flex rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur-md">
      {items.map((i) => {
        const on = i.id === value;
        return (
          <button key={i.id} role="tab" aria-selected={on} onClick={() => onChange(i.id)}
            className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${on ? "text-white" : "text-mute hover:text-white"}`}>
            {on && <motion.span layoutId={`pill-${id}`} className="absolute inset-0 rounded-full bg-white/10 ring-1 ring-white/20" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
            <span className="relative">{i.label}</span>
          </button>
        );
      })}
    </div>
  );
}