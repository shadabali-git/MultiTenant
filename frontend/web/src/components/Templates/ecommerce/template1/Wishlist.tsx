import { products } from "./data";
import { useStore } from "./store";
import ProductCard from "./ProductCard";

export default function Wishlist() {
  const { wish, go } = useStore();
  const list = products.filter((p) => wish.includes(p.id));
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-10 md:px-14">
      <h1 className="text-4xl font-medium tracking-tight">Wishlist <span className="text-lg text-neutral-400">({list.length})</span></h1>
      {list.length === 0 ? (
        <div className="mt-10 rounded-3xl bg-white p-16 text-center">
          <p className="text-lg font-medium">Nothing saved yet.</p>
          <p className="mt-1 text-neutral-500">Tap the heart on any product to save it here.</p>
          <button onClick={() => go({ page: "shop", cat: "all" })} className="mt-6 rounded-full bg-black px-7 py-3 text-sm font-medium text-white">Browse products</button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      )}
    </section>
  );
}
