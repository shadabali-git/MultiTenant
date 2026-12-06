'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const programs = [
    {
        tag: 'Strength & Hypertrophy',
        title: 'POWER & MUSCLE BUILDING',
        schedule: 'Mon / Wed / Fri • 60 Min',
        image:
            'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=80',
    },
    {
        tag: 'Metabolic Conditioning',
        title: 'BATTLE ROPES & HIIT',
        schedule: 'Tue / Thu / Sat • 45 Min',
        image:
            'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
    },
    {
        tag: 'Functional Mobility',
        title: 'ATHLETIC PERFORMANCE',
        schedule: 'Daily Sessions • 50 Min',
        image:
            'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80',
    },
];

export default function Programs() {
    return (
        <section id="programs" className="py-20 border-t border-neutral-900">
            <div className="max-w-[1380px] mx-auto px-6 md:px-12">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-[#95EF45]">
                            Training Disciplines
                        </span>
                        <h2
                            className="mt-2 text-4xl sm:text-5xl font-bold uppercase tracking-tight text-white"
                            style={{ fontFamily: "'Oswald', 'Impact', sans-serif" }}
                        >
                            SIGNATURE <span className="text-[#95EF45]">PROGRAMS</span>
                        </h2>
                    </div>

                    <a
                        href="#contact"
                        className="inline-flex items-center gap-2 text-sm font-medium text-[#95EF45] hover:underline"
                    >
                        <span>Request full class timetable</span>
                        <ArrowUpRight className="w-4 h-4" />
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {programs.map((program) => (
                        <div
                            key={program.title}
                            className="group relative overflow-hidden rounded-[26px] bg-[#141414] border border-neutral-800/80"
                        >
                            <div className="h-[320px] overflow-hidden">
                                <img
                                    src={program.image}
                                    alt={program.title}
                                    className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            <div className="p-7">
                                <span className="inline-block rounded-full bg-[#95EF45]/15 px-3.5 py-1 text-xs font-semibold text-[#95EF45]">
                                    {program.tag}
                                </span>
                                <h3
                                    className="mt-4 text-2xl font-bold uppercase tracking-tight text-white"
                                    style={{ fontFamily: "'Oswald', 'Impact', sans-serif" }}
                                >
                                    {program.title}
                                </h3>
                                <p className="mt-2 text-sm text-neutral-400">{program.schedule}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}