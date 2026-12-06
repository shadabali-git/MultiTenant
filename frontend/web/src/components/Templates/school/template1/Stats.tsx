const STATS = [
  { value: "25K+", label: "Students" },
  { value: "1,200+", label: "Teachers & staff" },
  { value: "30+", label: "Years of excellence" },
  { value: "98%", label: "Board exam pass rate" },
];

export default function Stats() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 md:px-8">
      <dl className="grid grid-cols-2 gap-6 rounded-3xl bg-blue-50 p-8 md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="text-center">
            <dt className="text-3xl font-extrabold text-blue-800 md:text-4xl">{s.value}</dt>
            <dd className="mt-1 text-sm text-slate-600">{s.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
