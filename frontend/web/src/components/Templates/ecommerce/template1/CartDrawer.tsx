"use client";
import { useStore } from "./store";
import { money } from "./data";
import { Icon } from "./ui";

export default function CartDrawer() {
  const { drawer, setDrawer, lines, setQty, remove, subtotal, go, count } = useStore();
  return (
    <>
      <div onClick={() => setDrawer(false)} className={`fixed inset-0 z-50 bg-black/40 transition ${drawer ? "visible opacity-100" : "invisible opacity-0"}`} />
      <aside role="dialog" aria-label="Shopping bag" aria-hidden={!drawer}
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white transition-transform duration-300 ${drawer ? "translate-x-0" : "translate-x-full"}`}>
        <header className="flex items-center justify-between border-b border-neutral-200 p-5">
          <h2 className="text-lg font-medium">Your bag ({count})</h2>
          <button onClick={() => setDrawer(false)} aria-label="Close bag"><Icon name="x" /></button>
        </header>

        <div className="flex-1 overflow-y-auto p-5">
          {lines.length === 0 ? (
            <p className="mt-16 text-center text-neutral-500">Your bag is empty.</p>
          ) : (
            <ul className="space-y-5">
              {lines.map((l) => (
                <li key={`${l.id}${l.size}${l.color}`} className="flex gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={l.product.img} alt={l.product.name} width={600} height={700} className="h-24 w-20 rounded-xl object-cover" />
                  <div className="flex-1 text-sm">
                    <div className="flex justify-between gap-2"><span className="font-medium">{l.product.name}</span><button onClick={() => remove(l)} aria-label="Remove"><Icon name="trash" size={16} /></button></div>
                    <p className="text-neutral-500">{l.color} · {l.size}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-neutral-200">
                        <button className="grid h-8 w-8 place-items-center" onClick={() => setQty(l, l.qty - 1)} aria-label="Decrease"><Icon name="minus" size={14} /></button>
                        <span className="w-6 text-center">{l.qty}</span>
                        <button className="grid h-8 w-8 place-items-center" onClick={() => setQty(l, l.qty + 1)} aria-label="Increase"><Icon name="plus" size={14} /></button>
                      </div>
                      <span className="font-medium">{money(l.product.price * l.qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <footer className="space-y-3 border-t border-neutral-200 p-5">
          <p className="flex justify-between font-medium"><span>Subtotal</span><span>{money(subtotal)}</span></p>
          <button disabled={!lines.length} onClick={() => go({ page: "checkout" })} className="w-full rounded-full bg-black py-3.5 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-40">Checkout</button>
          <button onClick={() => go({ page: "cart" })} className="w-full rounded-full border border-black py-3.5 text-sm font-medium hover:bg-neutral-100">View bag</button>
        </footer>
      </aside>
    </>
  );
}
