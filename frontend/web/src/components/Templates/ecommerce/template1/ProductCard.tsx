import { useStore } from "./store";
import { discount, money, type Product } from "./data";
import { Icon } from "./ui";

/** tile = compact grid tile used on the home page; default = shop card with price. */
export default function ProductCard({ p, tile = false }: { p: Product; tile?: boolean }) {
  const { go, wish, toggleWish } = useStore();
  const liked = wish.includes(p.id);
  const off = discount(p);
  const open = () => go({ page: "product", id: p.id });

  return (
    <article className={`group relative rounded-3xl bg-white ${tile ? "flex h-full flex-col p-3" : "p-3"}`}>
      <button onClick={() => toggleWish(p.id)} aria-pressed={liked} aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
        className={`absolute right-4 top-4 z-10 grid h-8 w-8 place-items-center rounded-full bg-white/80 transition hover:scale-110 ${liked ? "text-red-500" : "text-black"}`}>
        <Icon name="heart" fill={liked} />
      </button>
      {off > 0 && <span className="absolute left-4 top-4 z-10 rounded-full bg-black px-2.5 py-1 text-[11px] font-medium text-white">-{off}%</span>}

      <button onClick={open} className={`block w-full overflow-hidden rounded-2xl bg-[#f6f6f4] ${tile ? "min-h-0 flex-1" : "aspect-[4/5]"}`} aria-label={p.name}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.img} alt={p.name} width={600} height={700} className={`h-full w-full object-cover transition duration-500 group-hover:scale-105`} />
      </button>

      <div className={`${tile ? "pt-2 text-center" : "px-1 pb-1 pt-3"}`}>
        <button onClick={open} className="text-sm font-medium hover:underline">{p.name}</button>
        {!tile && (
          <p className="mt-0.5 text-sm">
            <span className="font-medium">{money(p.price)}</span>
            {p.was && <span className="ml-2 text-neutral-400 line-through">{money(p.was)}</span>}
          </p>
        )}
      </div>
    </article>
  );
}
