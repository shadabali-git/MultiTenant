'use client';

import React from 'react';
import { Clock, MapPin, Phone } from 'lucide-react';

interface FooterProps {
  onBookClick: () => void;
}

export default function Footer({ onBookClick }: FooterProps) {
  return (
    <footer id="contact" className="bg-[#181818] text-white border-t border-neutral-800 pt-16 pb-10">
      <div className="max-w-[1380px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-neutral-800">
        <div className="md:col-span-5">
          <a
            href="#home"
            className="text-4xl font-black tracking-tight text-[#DF5A2B] uppercase"
            style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
          >
            GYMFIT
          </a>
          <p className="mt-4 max-w-sm text-sm text-neutral-400 leading-relaxed">
            Forging strength since 1998. Modern iron, science-backed nutrition, and dedicated coaches to push your limits every single day.
          </p>
          <button
            onClick={onBookClick}
            className="mt-6 bg-[#DF5A2B] text-white text-sm font-bold px-6 py-3 rounded-lg shadow-[0_5px_0_#9E3814] hover:translate-y-[1px] transition-all cursor-pointer"
          >
            Book a consultation
          </button>
        </div>

        <div className="md:col-span-3 space-y-3 text-sm">
          <h4 className="font-extrabold uppercase tracking-wider text-neutral-300">Quick Links</h4>
          <ul className="space-y-2.5 text-neutral-400">
            <li><a href="#home" className="hover:text-[#DF5A2B]">Home</a></li>
            <li><a href="#performance" className="hover:text-[#DF5A2B]">Performance Profile</a></li>
            <li><a href="#diet" className="hover:text-[#DF5A2B]">Personalized Diet</a></li>
            <li><a href="#pricing" className="hover:text-[#DF5A2B]">Membership Pricing</a></li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-3 text-sm">
          <h4 className="font-extrabold uppercase tracking-wider text-neutral-300">Club Info</h4>
          <div className="space-y-3 text-neutral-400">
            <p className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#DF5A2B] shrink-0 mt-1" />
              <span>Sector 18 Athletic Complex, Main Arena Road</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#DF5A2B] shrink-0" />
              <span>+91 (120) 455-8900</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#DF5A2B] shrink-0" />
              <span>Open Daily: 5:00 AM – 11:00 PM</span>
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-[1380px] mx-auto px-6 md:px-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
        <p>© {new Date().getFullYear()} GYMFIT Performance Club. All rights reserved.</p>
        <p>Built with Performance Analytics & Personalized Nutrition</p>
      </div>
    </footer>
  );
}
