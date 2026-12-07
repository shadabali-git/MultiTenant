"use client";
import { useEffect, useState } from "react";
import { IMAGES } from "./data";
import { useStore } from "./store";
import { ArrowButton } from "./ui";

const SLIDES = [
  { a: "Discover exclusive", b: "fashion", c: "collections", cat: "all" as const },
  { a: "Wear the", b: "future", c: "of everyday style", cat: "men" as const },
  { a: "Soft, simple,", b: "sustainable", c: "pieces for her", cat: "women" as const },
];

export default function Hero() {
  const { go } = useStore();
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setI((x) => (x + 1) % SLIDES.length), 6000);
    return () => clearTimeout(t);
  }, [i]);
  const s = SLIDES[i];

  return (
    <section className="relative mx-auto h-[620px] max-w-[1440px] overflow-hidden md:h-[640px] md:rounded-b-none">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img key={i} src={IMAGES.hero[i]} alt="" width={1920} height={1080} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/35 to-transparent" />

      <div className="relative flex h-full flex-col justify-end px-5 pb-10 md:px-14">
        <h1 className="max-w-xl text-5xl font-medium leading-[1.02] tracking-tight text-white md:text-7xl">
          {s.a} <span className="font-serif-i text-[1.1em] font-normal">{s.b}</span> {s.c}
        </h1>
        <div className="mt-10"><ArrowButton onClick={() => go({ page: "shop", cat: s.cat })}>Start shopping</ArrowButton></div>

        <div className="mt-8 flex gap-2" role="tablist" aria-label="Slides">
          {SLIDES.map((_, n) => (
            <button key={n} role="tab" aria-selected={n === i} aria-label={`Slide ${n + 1}`} onClick={() => setI(n)} className="relative h-0.5 flex-1 bg-white/30">
              {n === i && <span key={i} className="progress-fill absolute inset-y-0 left-0 bg-white" />}
              {n < i && <span className="absolute inset-0 bg-white" />}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
