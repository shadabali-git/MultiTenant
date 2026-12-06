'use client'
import Logo from "./Logo";
import { NAV } from "./Header";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-10 md:flex-row md:px-8">
        <Logo />
        <nav className="flex flex-wrap justify-center gap-6 text-sm text-slate-600">
          {NAV.map((n) => (<a key={n.href} href={n.href} className="hover:text-blue-700">{n.label}</a>))}
        </nav>
        <p className="text-sm text-slate-500">© 2026 BlueWave School. All rights reserved.</p>
      </div>
    </footer>
  );
}
