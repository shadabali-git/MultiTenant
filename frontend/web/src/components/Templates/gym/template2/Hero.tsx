'use client';

import React, { useState } from 'react';
import { ArrowDown, Dumbbell, Play, Star, X } from 'lucide-react';

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="hidden lg:grid lg:grid-cols-12 absolute inset-0 -z-10">
        <div className="col-span-8 bg-[#F5F1EB]" />
        <div className="col-span-4 bg-[#222222]" />
      </div>
      <div className="lg:hidden absolute inset-0 -z-10 bg-[#F5F1EB]" />

      <div
        aria-hidden="true"
        className="hidden xl:block pointer-events-none select-none absolute -left-14 top-1/2 -translate-y-1/2 -rotate-90 text-[125px] font-black uppercase tracking-widest text-transparent"
        style={{
          fontFamily: "'Anton', 'Oswald', sans-serif",
          WebkitTextStroke: '1.5px rgba(30, 30, 30, 0.14)',
        }}
      >
        FITNESS
      </div>

      <div className="max-w-[1380px] mx-auto px-6 md:px-12 pt-10 pb-16 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative">
        <div className="lg:col-span-7 z-10">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold tracking-widest text-[#DF5A2B] uppercase">
            <span>SINCE - 1998</span>
          </div>

          <h1
            className="mt-3 text-5xl sm:text-6xl xl:text-[76px] font-black uppercase leading-[0.98] tracking-tight text-[#1E1E1E]"
            style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
          >
            START YOUR{' '}
            <span className="relative inline-block text-[#DF5A2B]">
              FITNESS
              <span className="block h-1.5 w-full bg-[#DF5A2B] mt-1 rounded-full shadow-[0_3px_0_#9E3814]" />
            </span>
            <br />
            JOURNEY TODAY
          </h1>

          <p className="mt-6 max-w-md text-neutral-600 text-sm sm:text-base leading-relaxed">
            Transform your physique with science-backed training, live performance analytics, and personalized daily nutrition plans built for your body.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#performance"
              className="bg-white text-[#1E1E1E] font-bold text-sm px-7 py-3.5 rounded-md border border-neutral-200 shadow-[0_8px_0_#D6D1C9,0_14px_24px_rgba(0,0,0,0.08)] hover:translate-y-[2px] hover:shadow-[0_5px_0_#D6D1C9] active:translate-y-[5px] active:shadow-none transition-all"
            >
              Get Started
            </a>

            <button
              onClick={() => setVideoOpen(true)}
              className="inline-flex items-center gap-3 text-sm font-bold text-[#1E1E1E] group cursor-pointer"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1E1E1E] text-white shadow-[0_6px_0_#DF5A2B] group-hover:scale-105 transition-transform">
                <Play className="w-4 h-4 fill-white ml-0.5" />
              </span>
              <span className="group-hover:text-[#DF5A2B] transition-colors">Watch Video</span>
            </button>
          </div>

          <div className="mt-11 flex flex-wrap items-center gap-4">
            <div className="-skew-x-12 bg-[#222222] text-white px-6 py-4 rounded-lg shadow-[6px_8px_0_#DF5A2B] hover:-translate-y-1 transition-transform">
              <div className="skew-x-12 text-center">
                <div
                  className="text-2xl sm:text-3xl font-black"
                  style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
                >
                  20+
                </div>
                <div className="text-[11px] font-medium text-neutral-300 mt-0.5">Trainer</div>
              </div>
            </div>

            <div className="-skew-x-12 bg-[#DF5A2B] text-white px-6 py-4 rounded-lg shadow-[6px_8px_0_#1E1E1E] hover:-translate-y-1 transition-transform">
              <div className="skew-x-12 text-center">
                <div
                  className="text-2xl sm:text-3xl font-black"
                  style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
                >
                  200+
                </div>
                <div className="text-[11px] font-medium text-white/90 mt-0.5">Training Session</div>
              </div>
            </div>

            <div className="-skew-x-12 bg-[#222222] text-white px-6 py-4 rounded-lg shadow-[6px_8px_0_#DF5A2B] hover:-translate-y-1 transition-transform">
              <div className="skew-x-12 text-center">
                <div
                  className="text-2xl sm:text-3xl font-black"
                  style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
                >
                  2K+
                </div>
                <div className="text-[11px] font-medium text-neutral-300 mt-0.5">Customer</div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-5">
            <div>
              <div className="flex items-center -space-x-2.5">
                {[
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
                  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80',
                  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
                ].map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt="Member"
                    className="h-10 w-10 rounded-full object-cover border-2 border-[#F5F1EB] shadow-sm"
                  />
                ))}
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DF5A2B] text-white text-xs font-bold border-2 border-[#F5F1EB]">
                  1K+
                </span>
              </div>

              <div className="mt-2.5">
                <p className="text-sm font-extrabold text-[#1E1E1E]">Happy Customer</p>
                <div className="flex items-center gap-1 mt-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-xs font-medium text-neutral-500 ml-1">1250+ Review</span>
                </div>
              </div>
            </div>

            <svg
              className="w-12 h-12 text-[#DF5A2B] hidden sm:block"
              viewBox="0 0 64 64"
              fill="none"
            >
              <path
                d="M44 10C48 22 36 30 28 24C22 19 30 12 35 20C41 30 26 46 12 46M12 46L18 40M12 46L18 52"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <div className="lg:col-span-5 relative flex items-center justify-center">
          <div className="absolute -top-4 left-12 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-[#DF5A2B] text-white shadow-[0_6px_0_#9E3814] animate-bounce">
            <Dumbbell className="w-5 h-5" />
          </div>

          <div className="hidden lg:block absolute top-10 right-8 text-white text-2xl select-none">
            ✦ <span className="text-sm align-bottom">✦</span>
          </div>
          <div className="hidden lg:block absolute bottom-20 right-12 text-white text-2xl select-none">
            ✦ <span className="text-sm align-bottom">✦</span>
          </div>

          <div className="relative w-full max-w-[440px]">
            <div
              className="relative rounded-[28px] bg-[#DF5A2B] p-4 shadow-[14px_16px_0_#141414] border-2 border-[#1E1E1E]"
              style={{
                transform: 'perspective(1000px) rotateY(-5deg) rotateX(2deg)',
              }}
            >
              <div className="overflow-hidden rounded-[20px] bg-[#1A1A1A] h-[430px] sm:h-[470px]">
                <img
                  src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80"
                  alt="Athlete lifting heavy dumbbell"
                  className="h-full w-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            <div className="absolute -bottom-6 -left-4 sm:-left-10 z-20 rounded-2xl bg-[#262626] text-white p-4 w-44 shadow-[8px_10px_0_#DF5A2B] border border-neutral-700">
              <div className="flex items-center gap-2 text-xs text-neutral-300 font-semibold">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#1E1E1E]">
                  <Dumbbell className="w-3 h-3" />
                </span>
                <span>Dumble</span>
              </div>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span
                  className="text-3xl font-black text-white"
                  style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
                >
                  20
                </span>
                <span className="text-[11px] text-neutral-400">Set-3/4</span>
              </div>
              <svg className="mt-2 w-full h-5 text-neutral-400" viewBox="0 0 120 24" fill="none">
                <path
                  d="M2 16C14 4 24 22 38 12C52 2 64 22 78 11C92 1 104 18 118 8"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          <div className="hidden xl:flex flex-col gap-3 absolute -right-4 top-1/2 -translate-y-1/2">
            {['f', 'in', 'ig', 'x'].map((icon) => (
              <a
                key={icon}
                href="#contact"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1E1E1E] text-xs font-extrabold hover:bg-[#DF5A2B] hover:text-white transition-colors shadow-md"
              >
                {icon}
              </a>
            ))}
          </div>

          <a
            href="#why-us"
            className="hidden lg:flex flex-col items-center justify-center h-20 w-20 rounded-full border border-neutral-600 text-[9px] font-bold tracking-widest text-neutral-300 uppercase absolute -bottom-8 right-0 hover:border-[#DF5A2B] hover:text-[#DF5A2B] transition-colors"
          >
            <span>SCROLL</span>
            <span>DOWN</span>
            <ArrowDown className="w-3.5 h-3.5 mt-1" />
          </a>
        </div>
      </div>

      <div id="why-us" className="bg-[#DF5A2B] text-white py-10 relative overflow-hidden">
        <div className="max-w-[1380px] mx-auto px-6 md:px-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <h2
              className="text-3xl sm:text-5xl font-black uppercase tracking-tight"
              style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
            >
              WHY CHOOSE US
            </h2>
            <span
              aria-hidden="true"
              className="hidden lg:inline-block text-5xl font-black uppercase tracking-tight text-transparent select-none"
              style={{
                fontFamily: "'Anton', 'Oswald', sans-serif",
                WebkitTextStroke: '1.2px rgba(255,255,255,0.45)',
              }}
            >
              WHY CHOOSE US
            </span>
          </div>

          <p className="max-w-md text-xs sm:text-sm text-white/90 leading-relaxed border-l-2 border-white pl-4">
            3D biomechanics tracking, personalized daily macro splits, and certified strength coaches under one roof.
          </p>
        </div>
      </div>

      {videoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl rounded-2xl bg-[#1E1E1E] border border-neutral-700 p-6 text-white shadow-2xl">
            <button
              onClick={() => setVideoOpen(false)}
              className="absolute right-4 top-4 rounded-full bg-neutral-800 p-2 text-neutral-300 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h3
              className="text-2xl font-bold uppercase text-[#DF5A2B]"
              style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
            >
              INSIDE GYMFIT PERFORMANCE LAB
            </h3>
            <p className="mt-1 text-xs text-neutral-400">
              Tour our strength turf, metabolic conditioning zones, and coach-led assessments.
            </p>
            <div className="mt-4 aspect-video w-full overflow-hidden rounded-xl bg-black flex flex-col items-center justify-center border border-neutral-800 relative">
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80"
                alt="Gym Tour Preview"
                className="absolute inset-0 h-full w-full object-cover opacity-50"
              />
              <div className="relative z-10 text-center px-6">
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#DF5A2B] text-white shadow-lg">
                  <Play className="w-7 h-7 fill-white ml-1" />
                </span>
                <p className="mt-3 text-sm font-bold">Full Facility Tour & Coach Breakdown (02:15)</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
