const cols: { title: string; links: string[] }[] = [
  { title: "Verticals", links: ["Gyms & fitness", "Schools & institutes", "Ecommerce & retail"] },
  { title: "Platform", links: ["How it works", "Pricing", "Changelog"] },
  { title: "Legal", links: ["Terms", "Privacy", "Data processing"] },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div>
          <p className="flex items-center gap-2 font-semibold"><span className="grid size-6 place-items-center rounded-md bg-white text-[13px] font-bold text-black">A</span>Atlas</p>
          <p className="mt-3 max-w-xs text-sm text-mute">One platform, a separate branded workspace for every business.</p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs text-mute">
            <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" /><span className="relative inline-flex size-2 rounded-full bg-emerald-400" /></span>All systems operational
          </p>
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <p className="text-sm font-medium">{c.title}</p>
            <ul className="mt-3 space-y-2 text-sm text-mute">{c.links.map((l) => <li key={l}><a href="#" className="hover:text-white">{l}</a></li>)}</ul>
          </nav>
        ))}
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs text-mute">© {new Date().getFullYear()} Atlas. All rights reserved.</p>
    </footer>
  );
}