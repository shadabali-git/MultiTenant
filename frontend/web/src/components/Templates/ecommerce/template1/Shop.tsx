"use client";
import { useState } from "react";
import { COLLECTIONS, products } from "./data";
import { useStore, type Route } from "./store";
import ProductCard from "./ProductCard";

const CATS = [["all", "All"], ["men", "Men"], ["women", "Women"], ["kids", "Kids"], ["gifts", "Gifts"]] as const;
const SIZES = ["S", "M", "L", "XL", "41", "42", "43"];

export default function Shop() {
  const { route, go } = useStore();
  const [sort, setSort] = useState("featured");
  const [max, setMax] = useState(250);
  const [size, setSize] = useState("");

  const cat = route.cat ?? "all", col = route.col ?? "all", q = (route.q ?? "").toLowerCase().trim();
  const set = (patch: Partial<Route>) => go({ ...route, page: "shop", ...patch }, false);

  let list = products.filter((p) =>
    (cat === "all" || p.cat === cat) && (col === "all" || p.collection === col) &&
    (!route.sale || p.was) && p.price <= max && (!size || p.sizes.includes(size)) &&
    (!q || p.name.toLowerCase().includes(q)));
  if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
  if (sort === "new") list = [...list].sort((a, b) => b.id - a.id);

  const title = route.sale ? "50% Sales" : q ? `Results for "${route.q}"` : cat === "all" ? "All products" : CATS.find((c) => c[0] === cat)![1];
  const chip = (on: boolean) => `rounded-full border px-4 py-2 text-sm transition ${on ? "border-black bg-black text-white" : "border-neutral-200 bg-white hover:border-black"}`;

  return (
    <section className="mx-auto max-w-[1440px] px-5 py-10 md:px-14">
      <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-neutral-500">Kosis Seasons</p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-4xl font-medium tracking-tight">{title} <span className="text-lg text-neutral-400">({list.length})</span></h1>
        <label className="text-sm">
          <span className="mr-2 text-neutral-500">Sort by</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border border-neutral-200 bg-white px-4 py-2 outline-none">
            <option value="featured">Featured</option><option value="new">Newest</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
          </select>
        </label>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-7">
          <div>
            <h2 className="mb-3 text-sm font-medium">Category</h2>
            <div className="flex flex-wrap gap-2">{CATS.map(([id, label]) => <button key={id} className={chip(cat === id)} onClick={() => set({ cat: id })}>{label}</button>)}</div>
          </div>
          <div>
            <h2 className="mb-3 text-sm font-medium">Collection</h2>
            <div className="flex flex-wrap gap-2">
              <button className={chip(col === "all")} onClick={() => set({ col: "all" })}>All</button>
              {COLLECTIONS.map((c) => <button key={c.id} className={chip(col === c.id)} onClick={() => set({ col: c.id })}>{c.label}</button>)}
            </div>
          </div>
          <div>
            <h2 className="mb-3 text-sm font-medium">Size</h2>
            <div className="flex flex-wrap gap-2">{SIZES.map((s) => <button key={s} className={chip(size === s)} onClick={() => setSize(size === s ? "" : s)}>{s}</button>)}</div>
          </div>
          <div>
            <label htmlFor="price" className="mb-3 block text-sm font-medium">Max price: ${max}</label>
            <input id="price" type="range" min={20} max={250} step={10} value={max} onChange={(e) => setMax(+e.target.value)} className="w-full accent-black" />
          </div>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!route.sale} onChange={(e) => set({ sale: e.target.checked })} className="h-4 w-4 accent-black" /> On sale only</label>
        </aside>

        {list.length === 0 ? (
          <div className="grid place-items-center rounded-3xl bg-white p-16 text-center">
            <p className="text-lg font-medium">No products match your filters.</p>
            <button onClick={() => { setMax(250); setSize(""); go({ page: "shop", cat: "all" }, false); }} className="mt-4 rounded-full bg-black px-6 py-3 text-sm font-medium text-white">Clear filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        )}
      </div>
    </section>
  );
}
