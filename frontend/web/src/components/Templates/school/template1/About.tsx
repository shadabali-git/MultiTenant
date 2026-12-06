import { IMAGES } from "./images";

const POINTS = [
  "Experienced, caring teachers",
  "Small class sizes for personal attention",
  "Safe, modern and green campus",
  "Focus on values and life skills",
];

export default function About() {
  return (
    <section id="about" className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={IMAGES.about} alt="Students in class" width={800} height={900} className="aspect-[8/9] w-full rounded-3xl object-cover" />
      <div>
        <h2 className="text-4xl font-extrabold tracking-tight">A school that feels like a second home</h2>
        <p className="mt-5 max-w-xl leading-relaxed text-slate-600">
          For over three decades BlueWave School has helped children discover what they are good at. Our teachers combine strong academics with sports, arts and community service, so every student leaves confident and kind.
        </p>
        <ul className="mt-6 space-y-3">
          {POINTS.map((p) => (
            <li key={p} className="flex items-center gap-3 font-medium">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-blue-700 text-xs text-white">✓</span>
              {p}
            </li>
          ))}
        </ul>
        <a href="#contact" className="mt-8 inline-block rounded-full bg-blue-800 px-7 py-3.5 font-semibold text-white transition hover:bg-blue-900">
          Visit our campus
        </a>
      </div>
    </section>
  );
}
