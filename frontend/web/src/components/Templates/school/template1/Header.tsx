"use client";
import { useState } from "react";
import Logo from "./Logo";

export const NAV = [
  { label: "About", href: "#about" },
  { label: "Admissions", href: "#admissions" },
  { label: "Academics", href: "#academics" },
  { label: "School Life", href: "#school-life" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm md:bg-transparent md:shadow-none md:backdrop-blur-0">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
        <div className="md:[&_a]:text-white"><Logo /></div>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium text-white/90 hover:text-white">
              {n.label}
            </a>
          ))}
          <a href="#admissions" className="rounded-full bg-blue-800 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-900">
            Apply Now
          </a>
        </nav>

        <button
          className="grid h-10 w-10 place-items-center rounded-lg md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-slate-100 bg-white px-5 pb-5 pt-2 md:hidden">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 font-medium text-slate-700 hover:bg-blue-50">
              {n.label}
            </a>
          ))}
          <a href="#admissions" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-blue-800 px-6 py-3 text-center font-semibold text-white">
            Apply Now
          </a>
        </nav>
      )}
    </header>
  );
}
