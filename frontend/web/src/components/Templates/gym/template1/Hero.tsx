'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="pt-4 pb-16 md:pt-8 md:pb-24">
      <div className="max-w-[1380px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-10">
          <div className="pt-2 md:pt-6">
            <h1
              className="text-6xl sm:text-7xl xl:text-[88px] font-bold uppercase leading-[0.94] tracking-tight text-white"
              style={{ fontFamily: "'Oswald', 'Impact', sans-serif" }}
            >
              START YOUR <span className="text-[#95EF45]">FITNESS</span>
              <br />
              JOURNEY TODAY
            </h1>

            <p className="mt-6 max-w-lg text-base sm:text-lg text-neutral-300 leading-relaxed">
              Here you will find modern equipment and qualified coaches
              <br className="hidden sm:inline" /> who will help you achieve your sports goals
            </p>

            <div className="mt-8">
              <a
                href="#pricing"
                className="inline-flex items-center gap-3 rounded-full bg-[#95EF45] pl-6 pr-2.5 py-2 text-[#0B0B0B] font-semibold text-sm hover:brightness-105 transition-all group"
              >
                <span>Get started</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0B0B0B] text-[#95EF45] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </span>
              </a>
            </div>
          </div>

          {/* Bottom Two Image Cards */}
          <div className="grid grid-cols-12 gap-5 pt-2">
            <div className="col-span-4 overflow-hidden rounded-[22px] h-[240px] sm:h-[285px] bg-neutral-900">
              <img
                src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80"
                alt="Athlete training with battle ropes under neon lighting"
                className="h-full w-full object-cover object-center hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="col-span-8 overflow-hidden rounded-[22px] h-[240px] sm:h-[285px] bg-neutral-900">
              <img
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80"
                alt="Two athletes doing lunges in modern gym"
                className="h-full w-full object-cover object-center hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="overflow-hidden rounded-[26px] h-[440px] sm:h-[510px] bg-neutral-900">
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80"
              alt="Muscular athlete gripping battle ropes in dark gym"
              className="h-full w-full object-cover object-center hover:scale-105 transition-transform duration-500"
            />
          </div>

          <a
            href="#pricing"
            className="group relative flex flex-col justify-between rounded-[24px] bg-[#95EF45] p-7 sm:p-8 text-[#0B0B0B] min-h-[168px] hover:brightness-105 transition-all"
          >
            <h2
              className="text-2xl sm:text-[28px] font-bold uppercase leading-[1.08] tracking-tight max-w-[290px]"
              style={{ fontFamily: "'Oswald', 'Impact', sans-serif" }}
            >
              JOIN OUR CLUB AND START WORKING ON YOURSELF TODAY!
            </h2>

            <div className="flex justify-end mt-2">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0B0B0B] text-[#95EF45] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1">
                <ArrowUpRight className="w-5 h-5 stroke-[2.2]" />
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}