import { IMAGES } from "./images";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={IMAGES.hero} alt="BlueWave School campus" width={1600} height={900} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-br from-blue-700/80 via-blue-600/60 to-blue-400/30" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-5 py-16 md:px-8 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-blue-700" /> 25K+ Students Trust Us
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight text-white md:text-6xl">
            Building <br />
            <span className="italic text-blue-700">Tomorrow&apos;s</span> <br />
            Leaders Today
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/85">
            Every day brings with it a fresh set of learning possibilities. We provide a nurturing environment where your child can grow academically, socially, and emotionally.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#admissions" className="rounded-full bg-blue-800 px-7 py-3.5 font-semibold text-white shadow-lg transition hover:bg-blue-900">
              Admissions 2026-27 →
            </a>
            <a href="#school-life" className="inline-flex items-center gap-2 rounded-full border-2 border-blue-800 bg-white px-7 py-3.5 font-semibold text-blue-900 transition hover:bg-blue-50">
              ▷ Explore Campus
            </a>
          </div>
        </div>

        <div className="lg:justify-self-end">
          <figure className="max-w-sm rounded-3xl border border-white/40 bg-white/70 p-5 shadow-xl backdrop-blur-md">
            <div className="flex items-center">
              {IMAGES.avatars.map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={i} src={src} alt="" width={40} height={40} className="-ml-2 h-10 w-10 rounded-full border-2 border-white first:ml-0" />
              ))}
              <span className="-ml-2 grid h-10 w-10 place-items-center rounded-full border-2 border-white bg-blue-700 text-xs font-bold text-white">+1k</span>
            </div>
            <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">
              &quot;BlueWave has transformed the way my daughter learns and interacts with her peers. Highly recommended!&quot;
            </blockquote>
            <figcaption className="mt-4 border-t border-slate-300/60 pt-3 text-xs font-bold uppercase tracking-wide text-blue-900">
              Parent Testimonial
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
