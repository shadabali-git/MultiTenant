import { Icon } from "./ui";
import { IMAGES, student } from "./data";

export const NAV = [
  { id: "dashboard", label: "Overview", icon: "home" },
  { id: "profile", label: "My profile", icon: "user" },
  { id: "attendance", label: "Attendance", icon: "calendar" },
  { id: "results", label: "Results", icon: "chart" },
  { id: "timetable", label: "Timetable", icon: "clock" },
  { id: "homework", label: "Homework", icon: "book" },
  { id: "fees", label: "Fees", icon: "wallet" },
  { id: "notices", label: "Notices", icon: "bell" },
];

type Props = { active: string; onChange: (id: string) => void; open: boolean; onClose: () => void };

export default function Sidebar({ active, onChange, open, onClose }: Props) {
  return (
    <>
      {open && <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={onClose} />}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#14382b] p-5 text-[#f6f3ec] transition-transform lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMAGES.logo} alt="" width={40} height={40} className="h-10 w-10 rounded-lg" />
            <div className="leading-tight">
              <div className="font-display text-lg font-semibold">Greenfield</div>
              <div className="text-xs text-[#b9cdbf]">Academy portal</div>
            </div>
          </div>
          <button className="lg:hidden" onClick={onClose} aria-label="Close menu"><Icon name="x" /></button>
        </div>

        <nav className="mt-8 flex flex-1 flex-col gap-1">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => { onChange(n.id); onClose(); }}
              aria-current={active === n.id ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[15px] transition ${active === n.id ? "bg-[#f6f3ec] font-semibold text-[#14382b]" : "text-[#d6e2d9] hover:bg-white/10"}`}
            >
              <Icon name={n.icon} /> {n.label}
            </button>
          ))}
        </nav>

        <div className="rounded-xl bg-white/10 p-3 text-sm">
          <div className="font-semibold">{student.name}</div>
          <div className="text-[#b9cdbf]">Class {student.class} · Roll {student.roll}</div>
        </div>
      </aside>
    </>
  );
}
