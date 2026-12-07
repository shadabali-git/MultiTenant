import { IMAGES } from "./data";
import { useStore } from "./store";

export default function CreativeCta() {
  const { go } = useStore();
  return (
    <section className="relative mx-auto h-[560px] max-w-[1440px] overflow-hidden md:rounded-t-3xl">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={IMAGES.cta} alt="" width={1600} height={1000} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <div className="relative flex h-full flex-col items-center justify-end gap-4 px-5 pb-14 text-center text-white">
        <div className="flex items-center gap-2 text-xs">
          <span className="flex">
            {IMAGES.avatars.map((a, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={a} alt="" width={64} height={64} className="-ml-2 h-8 w-8 rounded-full border-2 border-white first:ml-0" />
            ))}
          </span>
          +97k happy customers
        </div>
        <h2 className="text-4xl font-medium tracking-tight md:text-6xl">The choice of creative people</h2>
        <button onClick={() => go({ page: "shop", cat: "all" })} className="mt-2 rounded-full bg-black px-7 py-3 text-sm font-medium hover:bg-neutral-800">Explore shop</button>
      </div>
    </section>
  );
}
