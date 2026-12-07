"use client";
import { useState } from "react";
import { IMAGES } from "./data";
import { useStore } from "./store";
import { SectionHead } from "./ui";

export default function Futuristic() {
  const { go } = useStore();
  const [who, setWho] = useState<"women" | "men">("women");
  const Av = () => (
    <span className="flex">
      {IMAGES.avatars.map((a, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={i} src={a} alt="" width={64} height={64} className="-ml-2 h-8 w-8 rounded-full border-2 border-[#111] first:ml-0" />
      ))}
    </span>
  );

  return (
    <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-14">
      <SectionHead label="Kosis Seasons" title="Futuristic designs inspired by technology" />
      <div className="mt-10 grid overflow-hidden rounded-3xl lg:grid-cols-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMAGES.futuristic} alt="Look of the season" width={700} height={900} className="h-80 w-full object-cover lg:h-[460px]" />

        <div className="flex flex-col justify-between bg-[#111] p-6 text-white lg:h-[460px]">
          <div className="flex gap-1 self-start rounded-full bg-white/10 p-1 text-xs" role="tablist">
            {(["women", "men"] as const).map((w) => (
              <button key={w} role="tab" aria-selected={who === w} onClick={() => setWho(w)} className={`rounded-full px-4 py-1.5 capitalize ${who === w ? "bg-white text-black" : "text-white/70"}`}>{w}</button>
            ))}
          </div>
          <div>
            <div className="flex items-center gap-3"><Av /></div>
            <h3 className="mt-4 text-3xl font-medium leading-tight">Our nostalgic <br />{who} collection</h3>
            <p className="mt-3 max-w-xs text-sm text-white/60">Free size to XL. Retro shapes rebuilt with technical fabrics that move with you.</p>
            <button onClick={() => go({ page: "shop", cat: who })} className="mt-6 rounded-full bg-white px-6 py-3 text-sm font-medium text-black hover:bg-neutral-200">Shop now</button>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 border border-neutral-200 bg-white p-8 text-center lg:h-[460px]">
          <p className="font-script text-3xl">Kosis Seasons</p>
          <p className="text-xs text-neutral-600">March 12 – March 15, 2027<br />Paris Showroom</p>
          <div className="mt-3 flex gap-2">
            <button onClick={() => go({ page: "shop", cat: "all", col: "new" })} className="rounded-full bg-black px-5 py-2.5 text-xs font-medium text-white">Shop now</button>
            <button onClick={() => go({ page: "auth", mode: "signup" })} className="rounded-full border border-neutral-300 px-5 py-2.5 text-xs font-medium hover:border-black">Register</button>
          </div>
        </div>
      </div>
    </section>
  );
}
