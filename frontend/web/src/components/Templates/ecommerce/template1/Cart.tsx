"use client";
import { useState } from "react";
import { useStore } from "./store";
import { money } from "./data";
import { Icon } from "./ui";

export default function Cart() {
  const { lines, setQty, remove, subtotal, discount, shipping, total, promo, applyPromo, go } = useStore();
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");

  if (!lines.length)
    return (
      <section className="mx-auto max-w-xl px-5 py-24 text-center">
        <h1 className="text-4xl font-medium tracking-tight">Your bag is empty</h1>
        <p className="mt-3 text-neutral-500">Find something you love in our new collections.</p>
        <button onClick={() => go({ page: "shop", cat: "all" })} className="mt-8 rounded-full bg-black px-8 py-3.5 text-sm font-medium text-white">Start shopping</button>
      </section>
    );

  return (
    <section className="mx-auto max-w-[1440px] px-5 py-10 md:px-14">
      <h1 className="text-4xl font-medium tracking-tight">Your bag</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <ul className="divide-y divide-neutral-200 rounded-3xl bg-white p-2 md:p-4">
          {lines.map((l) => (
            <li key={`${l.id}${l.size}${l.color}`} className="flex gap-4 p-3 md:gap-6">
              <button onClick={() => go({ page: "product", id: l.id })}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.product.img} alt={l.product.name} width={600} height={700} className="h-32 w-28 rounded-2xl object-cover" />
              </button>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between gap-3">
                  <div><p className="font-medium">{l.product.name}</p><p className="text-sm text-neutral-500">{l.color} · Size {l.size}</p></div>
                  <p className="font-medium">{money(l.product.price * l.qty)}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center rounded-full border border-neutral-200">
                    <button className="grid h-9 w-9 place-items-center" onClick={() => setQty(l, l.qty - 1)} aria-label="Decrease"><Icon name="minus" size={14} /></button>
                    <span className="w-6 text-center text-sm">{l.qty}</span>
                    <button className="grid h-9 w-9 place-items-center" onClick={() => setQty(l, l.qty + 1)} aria-label="Increase"><Icon name="plus" size={14} /></button>
                  </div>
                  <button onClick={() => remove(l)} className="inline-flex items-center gap-1 text-sm text-neutral-500 hover:text-black"><Icon name="trash" size={15} /> Remove</button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-3xl bg-white p-6">
          <h2 className="text-lg font-medium">Order summary</h2>
          <form onSubmit={(e) => { e.preventDefault(); setMsg(applyPromo(code) ? "Code applied: 10% off." : "That code is not valid."); }} className="mt-4 flex gap-2">
            <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Promo code (KOSIS10)" aria-label="Promo code" className="min-w-0 flex-1 rounded-full border border-neutral-200 px-4 py-2.5 text-sm outline-none focus:border-black" />
            <button className="rounded-full border border-black px-5 text-sm font-medium hover:bg-neutral-100">Apply</button>
          </form>
          {msg && <p className={`mt-2 text-sm ${promo ? "text-green-700" : "text-red-600"}`}>{msg}</p>}

          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between"><dt className="text-neutral-500">Subtotal</dt><dd>{money(subtotal)}</dd></div>
            {discount > 0 && <div className="flex justify-between"><dt className="text-neutral-500">Discount</dt><dd>-{money(discount)}</dd></div>}
            <div className="flex justify-between"><dt className="text-neutral-500">Shipping</dt><dd>{shipping ? money(shipping) : "Free"}</dd></div>
            <div className="flex justify-between border-t border-neutral-200 pt-4 text-base font-medium"><dt>Total</dt><dd>{money(total)}</dd></div>
          </dl>
          <button onClick={() => go({ page: "checkout" })} className="mt-6 w-full rounded-full bg-black py-3.5 text-sm font-medium text-white hover:bg-neutral-800">Checkout</button>
          <button onClick={() => go({ page: "shop", cat: "all" })} className="mt-3 w-full text-sm underline underline-offset-4">Continue shopping</button>
        </aside>
      </div>
    </section>
  );
}
