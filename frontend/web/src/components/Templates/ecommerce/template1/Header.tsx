"use client";
import { useState } from "react";
import { useStore, type Route } from "./store";
import { COLLECTIONS } from "./data";
import { Icon, Logo } from "./ui";

export default function Header() {
  const { go, count, setDrawer, user, signOut, wish } = useStore();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [searching, setSearching] = useState(false);

  const nav: { label: string; r: Route }[] = [
    { label: "Men", r: { page: "shop", cat: "men" } },
    { label: "Women", r: { page: "shop", cat: "women" } },
    { label: "Kids", r: { page: "shop", cat: "kids" } },
  ];
  const after: { label: string; r: Route }[] = [
    { label: "50% Sales", r: { page: "shop", cat: "all", sale: true } },
    { label: "Gifts", r: { page: "shop", cat: "gifts" } },
  ];
  const link = "text-sm text-neutral-800 hover:text-black hover:underline underline-offset-8";
  const nav2 = (r: Route) => { go(r); setOpen(false); };

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/60 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 md:px-14">
        <Logo onClick={() => go({ page: "home" })} />

        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => <button key={n.label} className={link} onClick={() => go(n.r)}>{n.label}</button>)}
          <div className="group relative">
            <button className={`${link} inline-flex items-center gap-1`} aria-haspopup="menu">Collections <Icon name="chevron" size={14} /></button>
            <div className="invisible absolute left-1/2 top-full w-52 -translate-x-1/2 pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="rounded-2xl border border-neutral-200 bg-white p-2 shadow-xl">
                <li><button onClick={() => go({ page: "shop", cat: "all" })} className="w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-neutral-100">All products</button></li>
                {COLLECTIONS.map((c) => (
                  <li key={c.id}><button onClick={() => go({ page: "shop", cat: "all", col: c.id })} className="w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-neutral-100">{c.label}</button></li>
                ))}
              </ul>
            </div>
          </div>
          {after.map((n) => <button key={n.label} className={link} onClick={() => go(n.r)}>{n.label}</button>)}
        </nav>

        <div className="flex items-center gap-2">
          {searching ? (
            <form onSubmit={(e) => { e.preventDefault(); go({ page: "shop", cat: "all", q }); setSearching(false); }} className="flex items-center">
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} onBlur={() => !q && setSearching(false)} placeholder="Search products" aria-label="Search products" className="w-36 rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm outline-none focus:border-black md:w-52" />
            </form>
          ) : (
            <button onClick={() => setSearching(true)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-neutral-100" aria-label="Search"><Icon name="search" /></button>
          )}
          <button onClick={() => go({ page: "wishlist" })} className="relative hidden h-10 w-10 place-items-center rounded-full hover:bg-neutral-100 sm:grid" aria-label="Wishlist">
            <Icon name="heart" />
            {wish.length > 0 && <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />}
          </button>
          <button onClick={() => setDrawer(true)} className="inline-flex items-center gap-2 rounded-full border border-black px-4 py-2.5 text-sm font-medium hover:bg-neutral-100">
            <Icon name="bag" size={16} /> Bag ({count})
          </button>
          {user ? (
            <button onClick={signOut} title="Sign out" className="hidden rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white sm:block">Hi, {user.name.split(" ")[0]}</button>
          ) : (
            <button onClick={() => go({ page: "auth", mode: "signup" })} className="hidden rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 sm:block">Sign up</button>
          )}
          <button className="grid h-10 w-10 place-items-center rounded-full border border-neutral-200 lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            <Icon name={open ? "x" : "menu"} />
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-neutral-200 bg-white px-5 pb-5 pt-3 lg:hidden">
          {[...nav, ...COLLECTIONS.map((c) => ({ label: c.label, r: { page: "shop", cat: "all", col: c.id } as Route })), ...after, { label: "Wishlist", r: { page: "wishlist" } as Route }, { label: user ? "Sign out" : "Sign up / Sign in", r: { page: "auth", mode: "signup" } as Route }].map((n) => (
            <button key={n.label} onClick={() => (n.label === "Sign out" ? signOut() : nav2(n.r))} className="rounded-xl px-3 py-3 text-left font-medium hover:bg-neutral-100">{n.label}</button>
          ))}
        </nav>
      )}
    </header>
  );
}
