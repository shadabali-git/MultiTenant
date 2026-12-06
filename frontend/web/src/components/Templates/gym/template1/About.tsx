'use client';

import React from 'react';
import { Dumbbell, Flame, ShieldCheck, Users } from 'lucide-react';

const features = [
    {
        icon: Dumbbell,
        title: 'Modern Equipment',
        description: 'Competition-grade power racks, calibrated plates, and conditioning turf built for serious progression.',
    },
    {
        icon: Users,
        title: 'Qualified Coaches',
        description: 'Certified strength, hypertrophy, and athletic performance specialists guiding every session.',
    },
    {
        icon: Flame,
        title: 'High-Energy Zones',
        description: 'Dedicated functional HIIT, Olympic lifting, and recovery spaces designed to keep intensity high.',
    },
    {
        icon: ShieldCheck,
        title: 'Tailored Programming',
        description: 'Custom training splits and body composition tracking tailored to your starting point and goals.',
    },
];

export default function About() {
    return (
        <section id="about" className="py-20 border-t border-neutral-900">
            <div className="max-w-[1380px] mx-auto px-6 md:px-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-[#95EF45]">
                            Why FitZone
                        </span>
                        <h2
                            className="mt-2 text-4xl sm:text-5xl font-bold uppercase tracking-tight text-white"
                            style={{ fontFamily: "'Oswald', 'Impact', sans-serif" }}
                        >
                            BUILT FOR <span className="text-[#95EF45]">REAL RESULTS</span>
                        </h2>
                    </div>

                    <p className="max-w-md text-neutral-400 text-sm sm:text-base leading-relaxed">
                        No overcrowded floors or guesswork. We combine elite training hardware with structured coaching so every hour counts.
                    </p>
                </div>

                {/* Stats Strip */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                    {[
                        { value: '15,000+', label: 'Sq. Ft. Training Floor' },
                        { value: '25+', label: 'Certified Coaches' },
                        { value: '1,200+', label: 'Active Members' },
                        { value: '24/7', label: 'Club Access' },
                    ].map((stat) => (
                        <div
                            key={stat.label}
                            className="rounded-[22px] bg-[#141414] border border-neutral-800/80 p-6"
                        >
                            <div
                                className="text-3xl sm:text-4xl font-bold text-[#95EF45]"
                                style={{ fontFamily: "'Oswald', 'Impact', sans-serif" }}
                            >
                                {stat.value}
                            </div>
                            <div className="mt-1 text-sm text-neutral-400">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Feature Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {features.map(({ icon: Icon, title, description }) => (
                        <div
                            key={title}
                            className="rounded-[24px] bg-[#141414] border border-neutral-800/80 p-7 hover:border-[#95EF45]/50 transition-colors"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#95EF45]/10 text-[#95EF45] mb-6">
                                <Icon className="w-6 h-6" />
                            </div>
                            <h3
                                className="text-xl font-bold uppercase tracking-wide text-white"
                                style={{ fontFamily: "'Oswald', 'Impact', sans-serif" }}
                            >
                                {title}
                            </h3>
                            <p className="mt-3 text-sm text-neutral-400 leading-relaxed">{description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}