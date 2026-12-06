import { Card, PageTitle } from "./ui";
import { fees } from "./data";

const TONE: Record<string, string> = {
  Paid: "bg-[#eef3ec] text-[#14382b]",
  Due: "bg-[#fde3dc] text-[#a52e10]",
  Upcoming: "bg-[#f1ede2] text-[#5c6b62]",
};

export default function Fees() {
  const total = fees.reduce((a, f) => a + f.amount, 0);
  const paid = fees.filter((f) => f.status === "Paid").reduce((a, f) => a + f.amount, 0);
  const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
  return (
    <>
      <PageTitle title="Fees" sub="Session 2026-27." />
      <Card>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><div className="text-sm text-[#5c6b62]">Paid so far</div><div className="font-display text-4xl font-semibold">{inr(paid)}</div></div>
          <div className="text-sm text-[#5c6b62]">of {inr(total)} for the year</div>
        </div>
        <div className="mt-4 h-3 rounded-full bg-[#ece6d8]"><div className="h-3 rounded-full bg-[#14382b]" style={{ width: `${(paid / total) * 100}%` }} /></div>
      </Card>

      <Card title="Instalments" className="mt-6">
        <ul className="divide-y divide-[#efe9db]">
          {fees.map((f) => (
            <li key={f.term} className="flex flex-wrap items-center gap-4 py-4">
              <div className="min-w-44 flex-1"><div className="font-semibold">{f.term}</div><div className="text-sm text-[#5c6b62]">{f.date}</div></div>
              <div className="font-semibold">{inr(f.amount)}</div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${TONE[f.status]}`}>{f.status}</span>
              {f.status === "Due" && <button className="rounded-xl bg-[#14382b] px-5 py-2 text-sm font-semibold text-[#f6f3ec] hover:bg-[#0f2c22]">Pay now</button>}
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
