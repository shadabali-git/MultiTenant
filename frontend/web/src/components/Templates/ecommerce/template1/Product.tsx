"use client";
import { useState } from "react";
import { discount, gallery, money, products } from "./data";
import { useStore } from "./store";
import ProductCard from "./ProductCard";
import { Icon, Stars } from "./ui";

const INFO = [
  ["Details & care", "Cold wash with similar colours. Do not tumble dry. Iron on low heat. Made from responsibly sourced materials."],
  ["Shipping", "Free standard shipping on orders over $150. Express delivery in 1–2 working days for $10."],
  ["Returns", "Free returns within 30 days. Items must be unworn with the original tags attached."],
];

export default function Product() {
  const { route, go, add, setDrawer, wish, toggleWish } = useStore();
  const p = products.find((x) => x.id === route.id);
  const [size, setSize] = useState("");
  const [color, setColor] = useState(p?.colors[0].name ?? "");
  const [qty, setQty] = useState(1);
  const [img, setImg] = useState(0);
  const [open, setOpen] = useState(0);
  const [warn, setWarn] = useState(false);

  if (!p) return <p className="p-20 text-center">Product not found.</p>;
  const imgs = gallery(p), liked = wish.includes(p.id), off = discount(p);
  const related = products.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4);

  const addToBag = () => {
    if (!size) { setWarn(true); return; }
    add({ id: p.id, size, color, qty });
    setDrawer(true);
  };

  return (
    <section className="mx-auto max-w-[1440px] px-5 py-8 md:px-14">
      <nav className="mb-6 text-sm text-neutral-500" aria-label="Breadcrumb">
        <button onClick={() => go({ page: "home" })} className="hover:text-black">Home</button> / <button onClick={() => go({ page: "shop", cat: p.cat })} className="capitalize hover:text-black">{p.cat}</button> / <span className="text-black">{p.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
        <div className="grid gap-3 md:grid-cols-[88px_1fr]">
          <div className="order-2 flex gap-3 md:order-1 md:flex-col">
            {imgs.map((s, i) => (
              <button key={i} onClick={() => setImg(i)} aria-label={`Image ${i + 1}`} className={`overflow-hidden rounded-xl border-2 ${img === i ? "border-black" : "border-transparent"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s} alt="" width={600} height={700} className="aspect-[6/7] w-20 object-cover md:w-full" />
              </button>
            ))}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgs[img]} alt={p.name} width={600} height={700} className="order-1 aspect-[6/7] w-full rounded-3xl bg-white object-cover md:order-2" />
        </div>

        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-neutral-500">Kosis Seasons</p>
          <h1 className="mt-2 text-4xl font-medium tracking-tight">{p.name}</h1>
          <div className="mt-3 flex items-center gap-2 text-sm"><Stars value={p.rating} /><span className="text-neutral-500">{p.rating.toFixed(1)} · {p.reviews} reviews</span></div>
          <p className="mt-4 text-2xl font-medium">
            {money(p.price)}
            {p.was && <><span className="ml-3 text-base font-normal text-neutral-400 line-through">{money(p.was)}</span><span className="ml-3 rounded-full bg-black px-2.5 py-1 text-xs font-medium text-white">-{off}%</span></>}
          </p>
          <p className="mt-4 leading-relaxed text-neutral-600">{p.desc}</p>

          <div className="mt-6">
            <p className="mb-2 text-sm font-medium">Colour: <span className="font-normal text-neutral-500">{color}</span></p>
            <div className="flex gap-2">
              {p.colors.map((c) => (
                <button key={c.name} onClick={() => setColor(c.name)} aria-label={c.name} aria-pressed={color === c.name}
                  className={`h-9 w-9 rounded-full border-2 border-white outline outline-1 ${color === c.name ? "outline-black" : "outline-neutral-200"}`} style={{ background: c.hex }} />
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="mb-2 text-sm font-medium">Size {warn && !size && <span className="ml-2 font-normal text-red-600">Please choose a size</span>}</p>
            <div className="flex flex-wrap gap-2">
              {p.sizes.map((s) => (
                <button key={s} onClick={() => { setSize(s); setWarn(false); }} aria-pressed={size === s}
                  className={`min-w-12 rounded-full border px-4 py-2.5 text-sm ${size === s ? "border-black bg-black text-white" : "border-neutral-200 bg-white hover:border-black"}`}>{s}</button>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-neutral-300 bg-white">
              <button className="grid h-12 w-12 place-items-center" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease"><Icon name="minus" /></button>
              <span className="w-8 text-center font-medium">{qty}</span>
              <button className="grid h-12 w-12 place-items-center" onClick={() => setQty(qty + 1)} aria-label="Increase"><Icon name="plus" /></button>
            </div>
            <button onClick={addToBag} className="h-12 flex-1 rounded-full bg-black px-8 text-sm font-medium text-white hover:bg-neutral-800">Add to bag</button>
            <button onClick={() => toggleWish(p.id)} aria-pressed={liked} aria-label="Wishlist" className={`grid h-12 w-12 place-items-center rounded-full border border-neutral-300 bg-white ${liked ? "text-red-500" : ""}`}><Icon name="heart" fill={liked} /></button>
          </div>

          <div className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
            {INFO.map(([t, body], i) => (
              <div key={t}>
                <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-center justify-between py-4 text-left font-medium">{t}<Icon name={open === i ? "minus" : "plus"} size={16} /></button>
                {open === i && <p className="pb-4 text-sm leading-relaxed text-neutral-600">{body}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-20">
        <h2 className="mb-6 text-2xl font-medium tracking-tight">You may also like</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{related.map((r) => <ProductCard key={r.id} p={r} />)}</div>
      </div>
    </section>
  );
}
