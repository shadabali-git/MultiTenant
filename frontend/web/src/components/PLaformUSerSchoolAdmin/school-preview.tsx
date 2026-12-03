"use client";
import type { CSSProperties } from "react";
import type { Density, FontChoice, SchoolFeatureFlags, SchoolTheme } from "./types";

const lum = (hex: string): number => {
  const n = parseInt(hex.replace("#", "").padEnd(6, "0").slice(0, 6), 16);
  return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
};
export const isLight = (hex: string): boolean => lum(hex) > 0.6;
const fontCls: Record<FontChoice, string> = { sans: "font-sans", serif: "font-serif", mono: "font-mono" };
const pad: Record<Density, string> = { compact: "p-4 gap-3", comfortable: "p-6 gap-5", spacious: "p-8 gap-7" };

interface Props { theme: SchoolTheme; flags: SchoolFeatureFlags; name: string; host: string }

export function SchoolPreview({ theme, flags, name, host }: Props) {
  const fg = isLight(theme.surface) ? "#111111" : "#f5f5f5";
  const onAccent = isLight(theme.accent) ? "#111111" : "#ffffff";
  const card: CSSProperties = theme.cardStyle === "outline" ? { border: `1px solid ${fg}26` } : theme.cardStyle === "filled" ? { background: `${fg}0d` } : { borderBottom: `1px solid ${fg}26`, borderRadius: 0 };
  const m = theme.modules;
  const Btn = ({ children }: { children: string }) => <span className="inline-block rounded-md px-3 py-1.5 text-xs font-semibold" style={{ background: theme.accent, color: onAccent }}>{children}</span>;
  const Tile = ({ label, title, sub }: { label: string; title: string; sub?: string }) => (
    <div className="rounded-lg p-3" style={card}><p className="text-xs opacity-60">{label}</p><p className="mt-1 text-sm font-medium">{title}</p>{sub && <p className="mt-0.5 text-xs" style={{ color: theme.accent }}>{sub}</p>}</div>
  );

  return (
    <div className="overflow-hidden rounded-xl border border-white/10" aria-label="Live school website preview">
      <div className="flex items-center gap-2 border-b border-white/10 bg-neutral-950 px-3 py-2">
        <span className="size-2 rounded-full bg-white/15" /><span className="size-2 rounded-full bg-white/15" /><span className="size-2 rounded-full bg-white/15" />
        <span className="ml-2 truncate rounded bg-white/5 px-2 py-0.5 font-mono text-[11px] text-neutral-400">{host}</span>
      </div>
      <div className={`flex flex-col transition-all duration-300 ${fontCls[theme.font]} ${pad[theme.density]}`} style={{ background: theme.surface, color: fg }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {theme.logoUrl ? <img src={theme.logoUrl} alt="" className="size-6 rounded object-cover" /> : <span className="grid size-6 place-items-center rounded text-xs font-bold" style={{ background: theme.accent, color: onAccent }}>{name.slice(0, 1).toUpperCase()}</span>}
            <span className="text-sm font-semibold">{name}</span>
          </div>
          <span className="hidden gap-3 text-xs opacity-60 sm:flex"><span>About</span><span>Admissions</span><span>Contact</span></span>
        </div>
        {theme.bannerText && theme.heroStyle === "banner" && <p className="rounded-md px-3 py-1.5 text-center text-xs font-medium" style={{ background: theme.accent, color: onAccent }}>{theme.bannerText}</p>}
        <div className={`flex gap-4 ${theme.heroStyle === "centered" ? "flex-col items-center text-center" : "items-center justify-between"}`}>
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold leading-tight">{theme.tagline || name}</h2>
            <p className="max-w-xs text-xs opacity-60">A caring community of teachers, students and families.</p>
            <Btn>{m.admissions_form ? "Apply for admission" : "Contact us"}</Btn>
          </div>
          {theme.heroStyle === "split" && <div className="hidden h-24 w-28 shrink-0 rounded-lg sm:block" style={{ background: `${theme.accent}33`, border: `1px solid ${theme.accent}66` }} />}
        </div>
        {theme.bannerText && theme.heroStyle !== "banner" && <p className="text-xs opacity-70">{theme.bannerText}</p>}
        <div className="grid gap-3 sm:grid-cols-2">
          {m.notice_board && <Tile label="Notice board" title="Parent-teacher meeting" sub="Saturday, 10:00" />}
          {m.timetable && flags.timetables && <Tile label="Today · Class 8-A" title="9:00 Mathematics" sub="10:00 Science" />}
          {m.parent_portal && flags.has_student_portal && <Tile label="Portal" title="Parent & student login" sub="Results, dues, notices" />}
          {m.fee_portal && flags.fee_management && <Tile label="Fees" title="Pay fees online" sub="Receipts saved automatically" />}
          {m.admit_downloads && flags.admit_cards && <Tile label="Exams" title="Download admit card" sub="Term examination" />}
        </div>
      </div>
    </div>
  );
}
