import { Card, PageTitle, Ring } from "./ui";
import { attendanceDays, attendanceMonth, attendanceTrend, type Day } from "./data";

const STYLE: Record<Day["status"], string> = {
  present: "bg-[#14382b] text-[#f6f3ec]",
  absent: "bg-[#e4572e] text-white",
  late: "bg-[#e8a317] text-[#14201a]",
  leave: "bg-[#8fb996] text-[#14201a]",
  holiday: "bg-[#f1ede2] text-[#a29d8d]",
};
const LABEL: Record<Day["status"], string> = { present: "Present", absent: "Absent", late: "Late", leave: "On leave", holiday: "Weekend" };

export default function Attendance() {
  const count = (s: Day["status"]) => attendanceDays.filter((d) => d.status === s).length;
  const school = attendanceDays.length - count("holiday");
  const pct = Math.round(((count("present") + count("late")) / school) * 100);
  const offset = 0; // November 2026 starts on Sunday

  return (
    <>
      <PageTitle title="Attendance" sub={`${attendanceMonth}. Late arrivals count as present.`} />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card title="Summary">
          <div className="flex flex-col items-center gap-5">
            <Ring value={pct} size={140} label="attendance" />
            <dl className="grid w-full grid-cols-2 gap-3 text-sm">
              {(["present", "absent", "late", "leave"] as const).map((s) => (
                <div key={s} className="rounded-xl bg-[#f6f3ec] p-3">
                  <dt className="flex items-center gap-2 text-[#5c6b62]"><span className={`h-2.5 w-2.5 rounded-full ${STYLE[s].split(" ")[0]}`} />{LABEL[s]}</dt>
                  <dd className="font-display mt-1 text-2xl font-semibold">{count(s)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Card>

        <Card title="Calendar" className="lg:col-span-2">
          <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-[#5c6b62]">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => <div key={d}>{d}</div>)}
          </div>
          <div className="mt-2 grid grid-cols-7 gap-2">
            {Array.from({ length: offset }).map((_, i) => <div key={`o${i}`} />)}
            {attendanceDays.map((d) => (
              <div key={d.day} title={`${d.day} Nov · ${LABEL[d.status]}`} className={`grid aspect-square place-items-center rounded-xl text-sm font-semibold ${STYLE[d.status]}`}>{d.day}</div>
            ))}
          </div>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#5c6b62]">
            {(Object.keys(LABEL) as Day["status"][]).map((s) => (
              <li key={s} className="flex items-center gap-2"><span className={`h-3 w-3 rounded ${STYLE[s].split(" ")[0]}`} />{LABEL[s]}</li>
            ))}
          </ul>
        </Card>

        <Card title="Month by month" className="lg:col-span-3">
          <div className="flex h-48 items-end gap-4 md:gap-8">
            {attendanceTrend.map((t) => (
              <div key={t.m} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-sm font-semibold">{t.v}%</span>
                <div className="w-full max-w-16 rounded-t-xl bg-[#14382b]" style={{ height: `${t.v * 1.4}px` }} />
                <span className="text-sm text-[#5c6b62]">{t.m}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-[#5c6b62]">The school requires at least 75% attendance to sit board exams.</p>
        </Card>
      </div>
    </>
  );
}
