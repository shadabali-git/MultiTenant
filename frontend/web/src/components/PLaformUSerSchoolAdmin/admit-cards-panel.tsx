"use client";
import { useState } from "react";
import { Lock } from "lucide-react";
import { useSchoolPeople } from "./school-data";
import type { Student } from "./types";
import { Badge, Card, Field, btnPrimary, btnGhost, inputCls } from "./ui";

interface Props { tenantId: string; unlocked: boolean; onUpgrade: () => void }
/** Rule used here: active student, fees not overdue, attendance of 75% or more. Adjust to your school's policy. */
const blocker = (s: Student): string | null => !s.is_active ? "Inactive" : s.fee_status === "due" ? "Fees due" : s.attendance_pct < 75 ? "Low attendance" : null;

export function AdmitCardsPanel({ tenantId, unlocked, onUpgrade }: Props) {
  const { students, loading } = useSchoolPeople(tenantId);
  const [exam, setExam] = useState("Term 1 Examination");
  const [issued, setIssued] = useState<ReadonlySet<string>>(new Set());

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-lg rounded-xl border border-white/10 bg-neutral-900 p-8 text-center">
        <span className="mx-auto mb-4 grid size-11 place-items-center rounded-full bg-amber-500/10 text-amber-300"><Lock size={18} /></span>
        <h2 className="text-lg font-semibold text-neutral-50">Admit cards are part of Full ERP + Admit Cards</h2>
        <p className="mt-2 text-sm text-neutral-400">Generate exam admit cards in bulk and let cleared students download them from the portal.</p>
        <button onClick={onUpgrade} className={`${btnPrimary} mt-5`}>See plans</button>
      </div>
    );
  }
  const eligible = students.filter((s) => !blocker(s));
  const issue = (ids: string[]) => setIssued((prev) => new Set([...prev, ...ids]));

  return (
    <Card title="Exam admit cards" hint="Only students with cleared fees and enough attendance can be issued a card."
      action={<button className={btnPrimary} disabled={loading || eligible.every((s) => issued.has(s.id))} onClick={() => issue(eligible.map((s) => s.id))}>Issue to all eligible ({eligible.length})</button>}>
      <div className="mb-4 max-w-sm"><Field label="Exam name"><input className={inputCls} value={exam} onChange={(e) => setExam(e.target.value)} maxLength={60} /></Field></div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] text-left text-sm">
          <thead className="text-xs text-neutral-500"><tr>{["Student", "Class", "Eligibility", "Card"].map((h) => <th key={h} scope="col" className="px-3 py-2 font-medium">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-white/5">
            {students.map((s) => {
              const why = blocker(s);
              return (
                <tr key={s.id}>
                  <td className="px-3 py-3 text-neutral-100">{s.full_name}</td>
                  <td className="px-3 py-3 text-neutral-400">{s.class_name}</td>
                  <td className="px-3 py-3">{why ? <Badge tone="bad">{why}</Badge> : <Badge tone="good">Eligible</Badge>}</td>
                  <td className="px-3 py-3">{issued.has(s.id) ? <Badge tone="info">Issued · {exam}</Badge> : <button disabled={!!why} onClick={() => issue([s.id])} className={`${btnGhost} px-3 py-1 text-xs`}>Issue card</button>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
