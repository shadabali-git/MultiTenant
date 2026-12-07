"use client";
import { useState } from "react";
import { COLLECTIONS, IMAGES, products, type Cat } from "./data";
import { useStore } from "./store";
import ProductCard from "./ProductCard";
import { Icon, SectionHead } from "./ui";

const TABS: { id: Cat; label: string }[] = [{ id: "men", label: "For Men" }, { id: "women", label: "Women" }, { id: "kids", label: "Kids" }];

export default function Seasons() {
  const { go } = useStore();
  const [tab, setTab] = useState<Cat>("men");
  const [col, setCol] = useState("all");
  const list = products.filter((p) => p.cat === tab && (col === "all" || p.collection === col)).slice(0, 8);
  const model = (k: number) => IMAGES.model[(TABS.findIndex((t) => t.id === tab) + k) % IMAGES.model.length];
  const at = (k: number) => Math.min(k, list.length);

  const cells: ({ kind: "p"; i: number } | { kind: "m"; k: number })[] = [];
  list.forEach((_, i) => {
    if (i === at(2)) cells.push({ kind: "m", k: 0 });
    if (i === at(6) && list.length > 6) cells.push({ kind: "m", k: 1 });
    cells.push({ kind: "p", i });
  });
  if (list.length <= 2) cells.push({ kind: "m", k: 0 });

  return (
    <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-14">
      <div className="relative">
        <SectionHead label="Kosis Seasons" title="Details with eco-friendly materials" />
        <div className="mt-6 flex items-center justify-between gap-3 md:mt-0 md:absolute md:inset-x-0 md:bottom-0">
          <div role="tablist" className="flex gap-4 text-sm">
            {TABS.map((t) => (
              <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={tab === t.id ? "border-b border-black font-medium" : "text-neutral-400 hover:text-black"}>{t.label}</button>
            ))}
          </div>
          <label className="relative">
            <span className="sr-only">Collection</span>
            <select value={col} onChange={(e) => setCol(e.target.value)} className="appearance-none rounded-full border border-neutral-200 bg-white py-2 pl-4 pr-9 text-xs outline-none">
              <option value="all">2026 Collections</option>
              {COLLECTIONS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"><Icon name="chevron" size={12} /></span>
          </label>
        </div>
      </div>

      {list.length === 0 ? (
        <p className="mt-12 text-center text-neutral-500">No products in this collection yet.</p>
      ) : (
        <div className="mt-8 grid auto-rows-[230px] grid-flow-dense grid-cols-2 gap-3 md:auto-rows-[270px] md:grid-cols-4 lg:grid-cols-5">
          {cells.map((c, n) =>
            c.kind === "p" ? (
              <ProductCard key={`p${list[c.i].id}`} p={list[c.i]} tile />
            ) : (
              <button key={`m${n}`} onClick={() => go({ page: "shop", cat: tab })} className="relative row-span-2 overflow-hidden rounded-3xl" aria-label={`Shop ${tab}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={model(c.k)} alt="" width={800} height={1100} className="h-full w-full object-cover transition duration-500 hover:scale-105" />
              </button>
            )
          )}
        </div>
      )}
      <div className="mt-8 text-center">
        <button onClick={() => go({ page: "shop", cat: tab })} className="rounded-full border border-black px-7 py-3 text-sm font-medium hover:bg-black hover:text-white">View all</button>
      </div>
    </section>
  );
}
