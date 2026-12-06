import { IMAGES } from "./images";

const LABELS = ["Sports", "Library", "Science Lab", "Art Room", "Music", "Canteen"];

export default function SchoolLife() {
  return (
    <section id="school-life" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 className="text-4xl font-extrabold tracking-tight">Life at BlueWave</h2>
        <p className="mt-3 max-w-xl text-slate-600">Learning happens everywhere on our campus.</p>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {IMAGES.gallery.map((src, i) => (
            <figure key={i} className="group relative overflow-hidden rounded-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={LABELS[i]} width={600} height={450} className="aspect-[4/3] w-full object-cover transition group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-blue-900/80 to-transparent p-4 font-semibold text-white">
                {LABELS[i]}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
