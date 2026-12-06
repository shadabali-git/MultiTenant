'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  onBookClick: () => void;
}

export default function Header({ activeSection, onBookClick }: HeaderProps) {
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Performance', href: '#performance' },
    { label: 'Diet Plan', href: '#diet' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'About us', href: '#why-us' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-black/10 backdrop-blur-md">
      <div className="relative">
        <div className="hidden lg:grid lg:grid-cols-12 absolute inset-0 -z-10">
          <div className="col-span-8 bg-[#F5F1EB]/95" />
          <div className="col-span-4 bg-[#222222]/95" />
        </div>
        <div className="lg:hidden absolute inset-0 -z-10 bg-[#F5F1EB]/95" />

        <div className="max-w-[1380px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
          <a
            href="#home"
            className="text-2xl md:text-3xl font-black tracking-tight text-[#DF5A2B] uppercase"
            style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
          >
            GYMFIT
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-neutral-600">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 transition-colors ${
                    isActive ? 'text-[#1E1E1E] font-bold' : 'hover:text-[#DF5A2B]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute left-0 bottom-0 w-full h-[2.5px] bg-[#1E1E1E] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center">
            <button
              onClick={onBookClick}
              className="bg-[#DF5A2B] text-white text-sm font-semibold px-6 py-3 shadow-[0_6px_0_#9E3814] hover:translate-y-[1px] hover:shadow-[0_4px_0_#9E3814] active:translate-y-[3px] active:shadow-none transition-all cursor-pointer"
            >
              Book a consultation
            </button>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg text-[#1E1E1E] hover:bg-black/5"
            aria-label="Toggle Menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-[#F5F1EB] border-b border-neutral-300 px-6 py-5 flex flex-col gap-4">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-sm font-bold text-[#1E1E1E] hover:text-[#DF5A2B]"
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={() => {
              setOpen(false);
              onBookClick();
            }}
            className="mt-2 bg-[#DF5A2B] text-white text-sm font-semibold py-3 px-5 text-center shadow-[0_4px_0_#9E3814]"
          >
            Book a consultation
          </button>
        </div>
      )}
    </header>
  );
}
