import { Card, Ring, PageTitle } from "./ui";
import { attendanceDays, exams, rank, timetable, homework, notices, fees, student } from "./data";

export default function Dashboard({ go }: { go: (id: string) => void }) {
  const school = attendanceDays.filter((d) => d.status !== "holiday");
  const attended = school.filter((d) => d.status === "present" || d.status === "late").length;
  const attPct = Math.round((attended / school.length) * 100);

  const last = exams[exams.length - 1];
  const got = last.subjects.reduce((a, s) => a + s.m, 0);
  const max = last.subjects.reduce((a, s) => a + s.max, 0);
  const resPct = Math.round((got / max) * 100);

  const pending = homework.filter((h) => !h.done).length;
  const due = fees.find((f) => f.status === "Due");
  const today = timetable.Mon.slice(0, 4);

  const stats = [
    { label: "Attendance", value: `${attPct}%`, note: "This month", to: "attendance" },
    { label: "Latest result", value: `${resPct}%`, note: last.name, to: "results" },
    { label: "Class rank", value: `${rank.class}/${rank.of}`, note: "Pre-Board 1", to: "results" },
    { label: "Homework due", value: String(pending), note: "Pending tasks", to: "homework" },
  ];

  return (
    <>
      <PageTitle title={`Good morning, ${student.name.split(" ")[0]}`} sub={`Class ${student.class} · ${student.house}. Here is where things stand today.`} />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map((s) => (
          <button key={s.label} onClick={() => go(s.to)} className="rounded-2xl border border-[#e3ddcf] bg-white p-5 text-left transition hover:border-[#14382b]">
            <div className="text-sm text-[#5c6b62]">{s.label}</div>
            <div className="font-display mt-2 text-4xl font-semibold">{s.value}</div>
            <div className="mt-1 text-xs text-[#5c6b62]">{s.note}</div>
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card title="Today's classes" className="xl:col-span-2" action={<button onClick={() => go("timetable")} className="text-sm font-semibold text-[#14382b] underline">Full timetable</button>}>
          <ul className="divide-y divide-[#efe9db]">
            {today.map((p) => (
              <li key={p.time} className="flex items-center gap-4 py-3">
                <span className="w-14 text-sm font-semibold text-[#5c6b62]">{p.time}</span>
                <div className="flex-1"><div className="font-semibold">{p.subject}</div><div className="text-sm text-[#5c6b62]">{p.teacher}</div></div>
                <span className="rounded-full bg-[#eef3ec] px-3 py-1 text-xs font-medium text-[#14382b]">{p.room}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Attendance">
          <div className="flex flex-col items-center gap-3">
            <Ring value={attPct} label="present" />
            <p className="text-center text-sm text-[#5c6b62]">{attended} of {school.length} school days attended in November.</p>
          </div>
        </Card>

        <Card title="Latest notices" className="xl:col-span-2" action={<button onClick={() => go("notices")} className="text-sm font-semibold text-[#14382b] underline">All notices</button>}>
          <ul className="space-y-4">
            {notices.slice(0, 3).map((n) => (
              <li key={n.id} className="flex gap-4">
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#e8a317]" />
                <div><div className="font-semibold">{n.title}</div><div className="text-sm text-[#5c6b62]">{n.date} · {n.tag}</div></div>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Fees">
          {due && (
            <div>
              <div className="text-sm text-[#5c6b62]">{due.term}</div>
              <div className="font-display mt-1 text-3xl font-semibold">₹{due.amount.toLocaleString("en-IN")}</div>
              <div className="mt-1 text-sm text-[#e4572e]">{due.date}</div>
              <button onClick={() => go("fees")} className="mt-4 w-full rounded-xl bg-[#14382b] py-2.5 font-semibold text-[#f6f3ec] hover:bg-[#0f2c22]">View fee details</button>
            </div>
          )}
        </Card>
      </div>
    </>
  );
}
