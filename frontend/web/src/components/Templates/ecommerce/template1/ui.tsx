import type { ReactNode } from "react";

const PATHS: Record<string, string> = {
  bag: "M6 8h12l1 13H5zM9 8V6a3 3 0 016 0v2",
  heart: "M12 20s-7-4.6-9-9.2C1.6 7.3 4 4 7.2 4c1.9 0 3.4 1 4.8 2.8C13.4 5 14.9 4 16.8 4 20 4 22.4 7.3 21 10.8 19 15.4 12 20 12 20z",
  search: "M11 18a7 7 0 100-14 7 7 0 000 14zM21 21l-5-5",
  user: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0",
  arrow: "M7 17 17 7M8 7h9v9",
  menu: "M4 7h16M4 12h16M4 17h16",
  x: "M6 6l12 12M18 6L6 18",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  chevron: "M6 9l6 6 6-6",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
  check: "M5 12l5 5L20 7",
  trash: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",
};

export function Icon({ name, size = 18, fill = false }: { name: string; size?: number; fill?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={PATHS[name]} />
    </svg>
  );
}

export const Logo = ({ light = false, onClick }: { light?: boolean; onClick?: () => void }) => (
  <button onClick={onClick} className={`font-logo text-2xl tracking-wide ${light ? "text-white" : "text-black"}`} aria-label="KOSIS home">KOSIS</button>
);

/** Pill button with a round arrow, like "Start shopping" in the design. */
export function ArrowButton({ children, onClick, dark = false }: { children: ReactNode; onClick?: () => void; dark?: boolean }) {
  return (
    <button onClick={onClick} className="group inline-flex items-center gap-1.5">
      <span className={`rounded-full px-6 py-3.5 text-sm font-medium transition ${dark ? "bg-black text-white group-hover:bg-neutral-800" : "bg-white text-black group-hover:bg-neutral-100"}`}>{children}</span>
      <span className={`grid h-11 w-11 place-items-center rounded-full transition group-hover:rotate-45 ${dark ? "bg-black text-white" : "bg-white text-black"}`}><Icon name="arrow" /></span>
    </button>
  );
}

export const SectionHead = ({ label, title, className = "" }: { label: string; title: string; className?: string }) => (
  <div className={`text-center ${className}`}>
    <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-neutral-500">{label}</p>
    <h2 className="mt-2 text-3xl font-medium tracking-tight md:text-4xl">{title}</h2>
  </div>
);

export const Stars = ({ value }: { value: number }) => (
  <span className="inline-flex text-amber-500" aria-label={`${value.toFixed(1)} out of 5`}>
    {[1, 2, 3, 4, 5].map((i) => <Icon key={i} name="star" size={14} fill={i <= Math.round(value)} />)}
  </span>
);

export const Field = ({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <label className="block">
    <span className="mb-1.5 block text-sm font-medium">{label}</span>
    <input {...rest} className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm outline-none focus:border-black" />
  </label>
);
