"use client";
import { useState } from "react";
import { useStore, type Route } from "./store";
import { Logo } from "./ui";

export default function Footer() {
  const { go } = useStore();
  const [done, setDone] = useState(false);
  const cols: { title: string; items: { label: string; r: Route }[] }[] = [
    { title: "Shop", items: [
      { label: "Men", r: { page: "shop", cat: "men" } }, { label: "Women", r: { page: "shop", cat: "women" } },
      { label: "Kids", r: { page: "shop", cat: "kids" } }, { label: "Gifts", r: { page: "shop", cat: "gifts" } },
      { label: "50% Sales", r: { page: "shop", cat: "all", sale: true } } ] },
    { title: "Account", items: [
      { label: "Sign in", r: { page: "auth", mode: "signin" } }, { label: "Create account", r: { page: "auth", mode: "signup" } },
      { label: "Wishlist", r: { page: "wishlist" } }, { label: "Bag", r: { page: "cart" } } ] },
  ];
  const info = ["Shipping & delivery", "Returns & exchanges", "Size guide", "Contact us"];

  return (
    <footer className="bg-black text-white">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-14 md:px-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo light onClick={() => go({ page: "home" })} />
          <p className="mt-4 max-w-xs text-sm text-white/60">Exclusive fashion collections made with care for people and planet.</p>
          <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="mt-6 flex max-w-sm gap-2">
            <input type="email" required placeholder="Your email" aria-label="Email" className="min-w-0 flex-1 rounded-full bg-white/10 px-4 py-3 text-sm outline-none placeholder:text-white/40 focus:bg-white/15" />
            <button className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black">{done ? "Subscribed" : "Join"}</button>
          </form>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="text-sm font-medium">{c.title}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              {c.items.map((i) => <li key={i.label}><button onClick={() => go(i.r)} className="hover:text-white">{i.label}</button></li>)}
            </ul>
          </div>
        ))}
        <div>
          <h3 className="text-sm font-medium">Help</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/60">{info.map((i) => <li key={i}>{i}</li>)}</ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-white/40">© 2026 KOSIS. All rights reserved.</div>
    </footer>
  );
}
