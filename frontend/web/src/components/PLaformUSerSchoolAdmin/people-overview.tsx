"use client";
import { useMemo, useState } from "react";
import { Check, Copy, ExternalLink, Share2 } from "lucide-react";
import { useSchoolPeople } from "./school-data";
import type { FeeStatus, Student, Teacher } from "./types";
import { Badge, Segmented, btnGhost, btnPrimary, inputCls } from "./ui";

type View = "students" | "teachers";
type Filter = "all" | "active" | "inactive";
const date = (iso: string) => new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
const feeTone: Record<FeeStatus, "good" | "warn" | "bad"> = { paid: "good", partial: "warn", due: "bad" };

function ShareDomain({ host, title, body }: { host: string; title: string; body: string }) {
  const [copied, setCopied] = useState(false);
  const url = `https://${host}`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch { /* clipboard blocked */ }
  };
  return (
    <div className="rounded-xl border border-white/10 bg-neutral-900 p-8 text-center sm:p-12">
      <span className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300"><span className="size-1.5 rounded-full bg-emerald-400" />Your school is live on the internet</span>
      <h2 className="text-xl font-semibold text-neutral-50">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-neutral-400">{body}</p>
      <div className="mx-auto mt-6 flex max-w-md items-center gap-2 rounded-lg border border-white/10 bg-neutral-950 p-1.5 pl-3">
        <span className="min-w-0 flex-1 truncate text-left font-mono text-sm text-neutral-100">{host}</span>
        <button onClick={copy} className={btnPrimary} aria-live="polite">{copied ? <span className="flex items-center gap-1.5"><Check size={14} />Copied</span> : <span className="flex items-center gap-1.5"><Copy size={14} />Copy</span>}</button>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <a href={url} target="_blank" rel="noreferrer" className={`${btnGhost} flex items-center gap-1.5`}><ExternalLink size={14} />Open site</a>
        <a href={`https://wa.me/?text=${encodeURIComponent(`Our school is online: ${url}`)}`} target="_blank" rel="noreferrer" className={`${btnGhost} flex items-center gap-1.5`}><Share2 size={14} />Share on WhatsApp</a>
      </div>
    </div>
  );
}

export function PeopleOverview({ tenantId, host }: { tenantId: string; host: string }) {
  const { students, teachers, loading, error } = useSchoolPeople(tenantId);
  const [view, setView] = useState<View>("students");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const stats = useMemo(() => ({
    students: students.length, teachers: teachers.length,
    feesDue: students.filter((s) => s.fee_status !== "paid").length,
    attendance: students.length ? Math.round(students.reduce((a, s) => a + s.attendance_pct, 0) / students.length) : 0,
  }), [students, teachers]);

  const match = (p: Student | Teacher) => {
    const q = query.trim().toLowerCase();
    return (filter === "all" || (filter === "active") === p.is_active) && (!q || p.full_name.toLowerCase().includes(q) || p.email.toLowerCase().includes(q));
  };
  const sRows = useMemo(() => students.filter(match), [students, query, filter]); // eslint-disable-line react-hooks/exhaustive-deps
  const tRows = useMemo(() => teachers.filter(match), [teachers, query, filter]); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading) return <div className="space-y-4" aria-busy="true" aria-label="Loading students and teachers"><div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{[0, 1, 2, 3].map((i) => <div key={i} className="h-24 animate-pulse rounded-xl bg-neutral-900" />)}</div><div className="h-72 animate-pulse rounded-xl bg-neutral-900" /></div>;
  if (error) return <p role="alert" className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">{error}</p>;
  if (!students.length && !teachers.length) return <ShareDomain host={host} title="No students or teachers yet" body="Share your domain with students, parents and teachers. As soon as they sign up, they will appear here." />;

  const cards = [{ label: "Total students", value: stats.students }, { label: "Teachers", value: stats.teachers }, { label: "Fees pending", value: stats.feesDue }, { label: "Avg. attendance", value: `${stats.attendance}%` }];
  const th = (h: string) => <th key={h} scope="col" className="px-4 py-2.5 font-medium">{h}</th>;
  const empty = (n: number, label: string) => <tr><td colSpan={n} className="px-4 py-10 text-center text-neutral-500">{label}</td></tr>;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map((c) => <div key={c.label} className="rounded-xl border border-white/10 bg-neutral-900 p-4"><p className="text-xs text-neutral-500">{c.label}</p><p className="mt-2 text-3xl font-semibold tabular-nums text-neutral-50">{c.value}</p></div>)}
      </div>
      <section className="rounded-xl border border-white/10 bg-neutral-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-4">
          <Segmented label="Show" value={view} onChange={setView} options={[{ value: "students", label: `Students (${students.length})` }, { value: "teachers", label: `Teachers (${teachers.length})` }]} />
          <div className="flex flex-wrap gap-2">
            <input type="search" aria-label={`Search ${view}`} placeholder="Search name or email" value={query} onChange={(e) => setQuery(e.target.value)} className={`${inputCls} w-56`} />
            <select aria-label="Filter by status" value={filter} onChange={(e) => setFilter(e.target.value as Filter)} className={`${inputCls} w-32`}><option value="all">All</option><option value="active">Active</option><option value="inactive">Inactive</option></select>
          </div>
        </div>
        <div className="overflow-x-auto">
          {view === "students" ? (
            <table className="w-full min-w-[46rem] text-left text-sm">
              <thead className="text-xs text-neutral-500"><tr>{["Student", "Class", "Roll no.", "Fees", "Attendance", "Status", "Joined"].map(th)}</tr></thead>
              <tbody className="divide-y divide-white/5">
                {sRows.map((s) => (
                  <tr key={s.id} className="transition-colors hover:bg-white/[0.03]">
                    <td className="px-4 py-3"><p className="text-neutral-100">{s.full_name}</p><p className="text-xs text-neutral-500">{s.email}</p></td>
                    <td className="px-4 py-3 text-neutral-300">{s.class_name}</td>
                    <td className="px-4 py-3 tabular-nums text-neutral-400">{s.roll_no}</td>
                    <td className="px-4 py-3"><Badge tone={feeTone[s.fee_status]}>{s.fee_status}</Badge></td>
                    <td className="px-4 py-3 tabular-nums text-neutral-200">{s.attendance_pct}%</td>
                    <td className="px-4 py-3"><Badge tone={s.is_active ? "good" : "neutral"}>{s.is_active ? "Active" : "Inactive"}</Badge></td>
                    <td className="px-4 py-3 text-neutral-400">{date(s.created_at)}</td>
                  </tr>
                ))}
                {sRows.length === 0 && empty(7, students.length ? "No students match your search." : "No students yet. Share your domain so students can sign up.")}
              </tbody>
            </table>
          ) : (
            <table className="w-full min-w-[44rem] text-left text-sm">
              <thead className="text-xs text-neutral-500"><tr>{["Teacher", "Subject", "Classes", "Status", "Verified", "Joined"].map(th)}</tr></thead>
              <tbody className="divide-y divide-white/5">
                {tRows.map((t) => (
                  <tr key={t.id} className="transition-colors hover:bg-white/[0.03]">
                    <td className="px-4 py-3"><p className="text-neutral-100">{t.full_name}</p><p className="text-xs text-neutral-500">{t.email}</p></td>
                    <td className="px-4 py-3 text-neutral-300">{t.subject}</td>
                    <td className="px-4 py-3 text-neutral-400">{t.classes.join(", ")}</td>
                    <td className="px-4 py-3"><Badge tone={t.is_active ? "good" : "neutral"}>{t.is_active ? "Active" : "Inactive"}</Badge></td>
                    <td className="px-4 py-3"><Badge tone={t.email_verified ? "info" : "warn"}>{t.email_verified ? "Verified" : "Pending"}</Badge></td>
                    <td className="px-4 py-3 text-neutral-400">{date(t.created_at)}</td>
                  </tr>
                ))}
                {tRows.length === 0 && empty(6, teachers.length ? "No teachers match your search." : "No teachers yet. Share your domain so teachers can sign up.")}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </div>
  );
}
