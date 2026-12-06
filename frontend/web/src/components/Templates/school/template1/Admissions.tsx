const STEPS = [
  { title: "Fill the form", text: "Complete the online enquiry form." },
  { title: "Visit the campus", text: "Meet our teachers and tour the school." },
  { title: "Interaction", text: "A friendly chat with your child. No tough tests." },
  { title: "Confirm admission", text: "Submit documents and pay the fee." },
];

export default function Admissions() {
  return (
    <section id="admissions" className="mx-auto max-w-7xl px-5 py-20 md:px-8">
      <div className="rounded-3xl bg-gradient-to-br from-blue-800 to-blue-600 p-8 text-white md:p-14">
        <h2 className="text-4xl font-extrabold tracking-tight">Admissions 2026-27 are open</h2>
        <p className="mt-3 max-w-xl text-white/85">Four simple steps to join the BlueWave family.</p>
        <ol className="mt-10 grid gap-6 md:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="rounded-2xl bg-white/10 p-5 backdrop-blur">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white font-bold text-blue-800">{i + 1}</span>
              <h3 className="mt-4 font-bold">{s.title}</h3>
              <p className="mt-1 text-sm text-white/80">{s.text}</p>
            </li>
          ))}
        </ol>
        <a href="#contact" className="mt-10 inline-block rounded-full bg-white px-7 py-3.5 font-semibold text-blue-900 transition hover:bg-blue-50">
          Apply now
        </a>
      </div>
    </section>
  );
}
