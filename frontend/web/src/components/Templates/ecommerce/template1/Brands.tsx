import { IMAGES } from "./data";
import { useStore } from "./store";

const ROWS = [{ since: "Since 2024", name: "Brand one" }, { since: "Since 2025", name: "Brand two" }];

export default function Brands() {
  const { go } = useStore();
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-14">
      <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-neutral-500">Next gen fashion</p>
      <h2 className="mt-2 text-3xl font-medium tracking-tight">We work with known brands</h2>
      <div className="mt-10 grid border-t border-neutral-200 sm:grid-cols-2">
        {ROWS.map((r, i) => (
          <div key={r.name} className={`flex h-64 flex-col justify-between p-6 ${i === 0 ? "sm:border-r sm:border-neutral-200" : ""}`}>
            <p className="text-sm text-neutral-700">{r.since}</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMAGES.brands[i]} alt={r.name} width={240} height={80} className="mx-auto h-16 w-auto" />
            <button onClick={() => go({ page: "shop", cat: "all" })} className="self-end text-xs underline underline-offset-4">View details ↗</button>
          </div>
        ))}
      </div>
    </section>
  );
}
