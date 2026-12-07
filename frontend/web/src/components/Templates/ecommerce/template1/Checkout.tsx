"use client";
import { useState } from "react";
import { useStore } from "./store";
import { money } from "./data";
import { Field } from "./ui";

export default function Checkout() {
  const { lines, subtotal, discount, shipping, total, placeOrder, go, user } = useStore();
  const [express, setExpress] = useState(false);
  const extra = express ? 10 : 0;

  if (!lines.length)
    return (
      <section className="mx-auto max-w-xl px-5 py-24 text-center">
        <h1 className="text-3xl font-medium">Nothing to check out</h1>
        <button onClick={() => go({ page: "shop", cat: "all" })} className="mt-6 rounded-full bg-black px-8 py-3.5 text-sm font-medium text-white">Go to shop</button>
      </section>
    );

  const card = "rounded-3xl bg-white p-6";
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-10 md:px-14">
      <h1 className="text-4xl font-medium tracking-tight">Checkout</h1>
      <form onSubmit={(e) => { e.preventDefault(); placeOrder(); go({ page: "success" }); }} className="mt-8 grid gap-8 lg:grid-cols-[1fr_400px]">
        <div className="space-y-6">
          <fieldset className={card}>
            <legend className="sr-only">Contact</legend>
            <h2 className="mb-4 text-lg font-medium">Contact</h2>
            <Field label="Email" type="email" required defaultValue={user?.email} autoComplete="email" />
          </fieldset>

          <fieldset className={card}>
            <legend className="sr-only">Shipping address</legend>
            <h2 className="mb-4 text-lg font-medium">Shipping address</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="First name" required defaultValue={user?.name.split(" ")[0]} autoComplete="given-name" />
              <Field label="Last name" required autoComplete="family-name" />
              <div className="sm:col-span-2"><Field label="Address" required autoComplete="street-address" /></div>
              <Field label="City" required autoComplete="address-level2" />
              <Field label="Postal code" required autoComplete="postal-code" />
              <div className="sm:col-span-2"><Field label="Phone" type="tel" required autoComplete="tel" /></div>
            </div>
          </fieldset>

          <fieldset className={card}>
            <legend className="sr-only">Delivery</legend>
            <h2 className="mb-4 text-lg font-medium">Delivery</h2>
            {[[false, "Standard · 3–5 working days", shipping ? money(shipping) : "Free"], [true, "Express · 1–2 working days", money(10)]].map(([v, label, price]) => (
              <label key={String(v)} className={`mb-2 flex cursor-pointer items-center justify-between rounded-xl border p-4 text-sm ${express === v ? "border-black" : "border-neutral-200"}`}>
                <span className="flex items-center gap-3"><input type="radio" name="ship" checked={express === v} onChange={() => setExpress(v as boolean)} className="accent-black" />{label as string}</span>
                <span className="font-medium">{price as string}</span>
              </label>
            ))}
          </fieldset>

          <fieldset className={card}>
            <legend className="sr-only">Payment</legend>
            <h2 className="mb-1 text-lg font-medium">Payment</h2>
            <p className="mb-4 text-sm text-neutral-500">Demo only. Connect your payment provider (Stripe, Razorpay, etc.) here.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2"><Field label="Card number" inputMode="numeric" placeholder="0000 0000 0000 0000" required autoComplete="cc-number" /></div>
              <Field label="Expiry" placeholder="MM/YY" required autoComplete="cc-exp" />
              <Field label="CVC" inputMode="numeric" placeholder="123" required autoComplete="cc-csc" />
            </div>
          </fieldset>
        </div>

        <aside className="h-fit rounded-3xl bg-white p-6">
          <h2 className="text-lg font-medium">Order summary</h2>
          <ul className="mt-4 space-y-4">
            {lines.map((l) => (
              <li key={`${l.id}${l.size}${l.color}`} className="flex items-center gap-3 text-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.product.img} alt="" width={600} height={700} className="h-16 w-14 rounded-lg object-cover" />
                <div className="flex-1"><p className="font-medium">{l.product.name}</p><p className="text-neutral-500">{l.color} · {l.size} · ×{l.qty}</p></div>
                <span>{money(l.product.price * l.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-3 border-t border-neutral-200 pt-5 text-sm">
            <div className="flex justify-between"><dt className="text-neutral-500">Subtotal</dt><dd>{money(subtotal)}</dd></div>
            {discount > 0 && <div className="flex justify-between"><dt className="text-neutral-500">Discount</dt><dd>-{money(discount)}</dd></div>}
            <div className="flex justify-between"><dt className="text-neutral-500">Shipping</dt><dd>{express ? money(10) : shipping ? money(shipping) : "Free"}</dd></div>
            <div className="flex justify-between border-t border-neutral-200 pt-4 text-base font-medium"><dt>Total</dt><dd>{money(total - shipping + (express ? extra : shipping))}</dd></div>
          </dl>
          <button type="submit" className="mt-6 w-full rounded-full bg-black py-3.5 text-sm font-medium text-white hover:bg-neutral-800">Place order</button>
        </aside>
      </form>
    </section>
  );
}
