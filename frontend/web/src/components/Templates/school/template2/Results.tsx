"use client";
import { useState } from "react";
import { Card, PageTitle } from "./ui";
import { exams, grade, rank } from "./data";

export default function Results() {
  const [idx, setIdx] = useState(exams.length - 1);
  const exam = exams[idx];
  const got = exam.subjects.reduce((a, s) => a + s.m, 0);
  const max = exam.subjects.reduce((a, s) => a + s.max, 0);
  const pct = Math.round((got / max) * 100);

  return (
    <>
      <PageTitle title="Results" sub="Marks compared with the class average." />

      <div role="tablist" className="mb-6 flex flex-wrap gap-2">
        {exams.map((e, i) => (
          <button key={e.name} role="tab" aria-selected={i === idx} onClick={() => setIdx(i)}
            className={`rounded-full border px-5 py-2 text-sm font-semibold transition ${i === idx ? "border-[#14382b] bg-[#14382b] text-[#f6f3ec]" : "border-[#e3ddcf] bg-white hover:border-[#14382b]"}`}>
            {e.name}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card><div className="text-sm text-[#5c6b62]">Total</div><div className="font-display mt-1 text-4xl font-semibold">{got}<span className="text-xl text-[#5c6b62]">/{max}</span></div></Card>
        <Card><div className="text-sm text-[#5c6b62]">Percentage</div><div className="font-display mt-1 text-4xl font-semibold">{pct}%</div><div className="text-sm text-[#5c6b62]">Grade {grade(pct)}</div></Card>
        <Card><div className="text-sm text-[#5c6b62]">Class rank</div><div className="font-display mt-1 text-4xl font-semibold">{rank.class}<span className="text-xl text-[#5c6b62]"> of {rank.of}</span></div></Card>
      </div>

      <Card title={exam.name} className="mt-6">
        <ul className="space-y-5">
          {exam.subjects.map((s) => {
            const p = Math.round((s.m / s.max) * 100), a = (s.avg / s.max) * 100;
            return (
              <li key={s.s}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-semibold">{s.s}</span>
                  <span className="text-sm"><b>{s.m}</b>/{s.max} · <span className="rounded bg-[#eef3ec] px-2 py-0.5 font-semibold text-[#14382b]">{grade(p)}</span></span>
                </div>
                <div className="relative mt-2 h-3 rounded-full bg-[#ece6d8]">
                  <div className="h-3 rounded-full bg-[#14382b]" style={{ width: `${p}%` }} />
                  <div className="absolute -top-1 h-5 w-0.5 bg-[#e4572e]" style={{ left: `${a}%` }} title={`Class average ${s.avg}`} />
                </div>
                <div className="mt-1 text-xs text-[#5c6b62]">Class average {s.avg}/{s.max}</div>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 flex items-center gap-2 text-sm text-[#5c6b62]"><span className="inline-block h-4 w-0.5 bg-[#e4572e]" /> Red mark shows the class average.</p>
      </Card>
    </>
  );
}
