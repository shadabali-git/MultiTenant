import { IMAGES } from "./images";

const LEVELS = [
  { title: "Primary School", grades: "Grades 1–5", img: IMAGES.academics.primary, text: "Play-based learning that builds reading, maths and curiosity." },
  { title: "Middle School", grades: "Grades 6–8", img: IMAGES.academics.middle, text: "Science labs, projects and clubs that grow independent thinkers." },
  { title: "Senior School", grades: "Grades 9–12", img: IMAGES.academics.senior, text: "Board exam preparation and career guidance for every stream." },
];

export default function Academics() {
  return (
    <section id="academics" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 className="text-4xl font-extrabold tracking-tight">Academics</h2>
        <p className="mt-3 max-w-xl text-slate-600">A clear path from the first day of school to graduation.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {LEVELS.map((l) => (
            <article key={l.title} className="overflow-hidden rounded-3xl bg-white shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.img} alt={l.title} width={600} height={400} className="aspect-[3/2] w-full object-cover" />
              <div className="p-6">
                <p className="text-sm font-semibold text-blue-700">{l.grades}</p>
                <h3 className="mt-1 text-xl font-bold">{l.title}</h3>
                <p className="mt-2 text-slate-600">{l.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
