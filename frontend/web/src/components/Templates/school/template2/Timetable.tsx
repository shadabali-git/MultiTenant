"use client";
import { useState } from "react";
import { Card, PageTitle } from "./ui";
import { timetable } from "./data";

export default function Timetable() {
  const days = Object.keys(timetable);
  const [day, setDay] = useState(days[0]);
  return (
    <>
      <PageTitle title="Timetable" sub="Class 10-B weekly schedule." />
      <div role="tablist" className="mb-6 flex gap-2 overflow-x-auto">
        {days.map((d) => (
          <button key={d} role="tab" aria-selected={d === day} onClick={() => setDay(d)}
            className={`rounded-full border px-6 py-2 text-sm font-semibold transition ${d === day ? "border-[#14382b] bg-[#14382b] text-[#f6f3ec]" : "border-[#e3ddcf] bg-white hover:border-[#14382b]"}`}>
            {d}
          </button>
        ))}
      </div>
      <Card>
        <ul className="divide-y divide-[#efe9db]">
          {timetable[day].map((p, i) => (
            <li key={i} className="flex flex-wrap items-center gap-4 py-4">
              <span className="w-16 font-semibold text-[#5c6b62]">{p.time}</span>
              <div className="min-w-40 flex-1"><div className="font-display text-lg font-semibold">{p.subject}</div><div className="text-sm text-[#5c6b62]">{p.teacher}</div></div>
              <span className="rounded-full bg-[#eef3ec] px-3 py-1 text-sm font-medium text-[#14382b]">{p.room}</span>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
