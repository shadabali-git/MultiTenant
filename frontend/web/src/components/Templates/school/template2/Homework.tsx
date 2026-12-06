"use client";
import { useState } from "react";
import { Card, PageTitle } from "./ui";
import { homework } from "./data";

export default function Homework() {
  const [list, setList] = useState(homework);
  const toggle = (id: number) => setList((l) => l.map((h) => (h.id === id ? { ...h, done: !h.done } : h)));
  const left = list.filter((h) => !h.done).length;
  return (
    <>
      <PageTitle title="Homework" sub={left ? `${left} task${left > 1 ? "s" : ""} still to finish.` : "All caught up."} />
      <Card>
        <ul className="divide-y divide-[#efe9db]">
          {list.map((h) => (
            <li key={h.id} className="flex items-start gap-4 py-4">
              <input type="checkbox" checked={h.done} onChange={() => toggle(h.id)} id={`hw${h.id}`} className="mt-1 h-5 w-5 accent-[#14382b]" />
              <label htmlFor={`hw${h.id}`} className="flex-1 cursor-pointer">
                <div className={`font-semibold ${h.done ? "text-[#a29d8d] line-through" : ""}`}>{h.title}</div>
                <div className="text-sm text-[#5c6b62]">{h.subject}</div>
              </label>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${h.done ? "bg-[#eef3ec] text-[#14382b]" : "bg-[#fdf0d3] text-[#7a5300]"}`}>
                {h.done ? "Done" : `Due ${h.due}`}
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
