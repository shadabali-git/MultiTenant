"use client";
import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { products, type Product } from "./data";

export type Route = {
  page: "home" | "shop" | "product" | "cart" | "checkout" | "auth" | "wishlist" | "success";
  id?: number; cat?: "all" | "men" | "women" | "kids" | "gifts"; col?: string; sale?: boolean; q?: string; mode?: "signin" | "signup";
};
export type CartItem = { id: number; size: string; color: string; qty: number };
export type Line = CartItem & { product: Product };
type User = { name: string; email: string };

type Store = {
  route: Route; go: (r: Route, scroll?: boolean) => void;
  lines: Line[]; count: number; subtotal: number; discount: number; shipping: number; total: number;
  add: (i: CartItem) => void; setQty: (i: CartItem, qty: number) => void; remove: (i: CartItem) => void;
  promo: string; applyPromo: (c: string) => boolean;
  wish: number[]; toggleWish: (id: number) => void;
  drawer: boolean; setDrawer: (v: boolean) => void;
  user: User | null; signIn: (u: User) => void; signOut: () => void;
  order: string; placeOrder: () => void;
};

const Ctx = createContext<Store | null>(null);
export const useStore = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useStore must be used inside StoreProvider");
  return c;
};

const same = (a: CartItem, b: CartItem) => a.id === b.id && a.size === b.size && a.color === b.color;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>({ page: "home" });
  const [cart, setCart] = useState<CartItem[]>([
    { id: 1, size: "M", color: "Moss", qty: 1 },
    { id: 5, size: "42", color: "Cobalt", qty: 1 },
  ]);
  const [wish, setWish] = useState<number[]>([4, 7]);
  const [drawer, setDrawer] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [promo, setPromo] = useState("");
  const [order, setOrder] = useState("");

  const go = (r: Route, scroll = true) => {
    setRoute(r);
    setDrawer(false);
    if (scroll) window.scrollTo({ top: 0 });
  };

  const v = useMemo<Store>(() => {
    const lines = cart.map((i) => ({ ...i, product: products.find((p) => p.id === i.id)! }));
    const subtotal = lines.reduce((a, l) => a + l.product.price * l.qty, 0);
    const discount = promo ? subtotal * 0.1 : 0;
    const shipping = subtotal === 0 || subtotal - discount >= 150 ? 0 : 9;
    return {
      route, go, lines, subtotal, discount, shipping, total: subtotal - discount + shipping,
      count: cart.reduce((a, i) => a + i.qty, 0),
      add: (i) => setCart((c) => (c.some((x) => same(x, i)) ? c.map((x) => (same(x, i) ? { ...x, qty: x.qty + i.qty } : x)) : [...c, i])),
      setQty: (i, qty) => setCart((c) => c.map((x) => (same(x, i) ? { ...x, qty: Math.max(1, qty) } : x))),
      remove: (i) => setCart((c) => c.filter((x) => !same(x, i))),
      promo, applyPromo: (code) => { const ok = code.trim().toUpperCase() === "KOSIS10"; setPromo(ok ? "KOSIS10" : ""); return ok; },
      wish, toggleWish: (id) => setWish((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id])),
      drawer, setDrawer, user, signIn: setUser, signOut: () => setUser(null),
      order, placeOrder: () => { setOrder("KS-" + Math.floor(100000 + Math.random() * 900000)); setCart([]); setPromo(""); },
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route, cart, wish, drawer, user, promo, order]);

  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}
