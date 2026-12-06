'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';

export default function Contact() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <section id="contact" className="py-20 border-t border-neutral-900">
            <div className="max-w-[1380px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                {/* Left Info */}
                <div className="lg:col-span-5">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#95EF45]">
                        Free Consultation
                    </span>
                    <h2
                        className="mt-2 text-4xl sm:text-5xl font-bold uppercase leading-[1.02] tracking-tight text-white"
                        style={{ fontFamily: "'Oswald', 'Impact', sans-serif" }}
                    >
                        BOOK YOUR FIRST <span className="text-[#95EF45]">COACHING SESSION</span>
                    </h2>
                    <p className="mt-4 text-neutral-400 text-sm sm:text-base leading-relaxed">
                        Meet a certified FitZone coach, tour the facility, and map out a personalized workout plan before committing.
                    </p>

                    <div className="mt-8 space-y-5 text-sm text-neutral-300">
                        <div className="flex items-start gap-3.5">
                            <MapPin className="w-5 h-5 text-[#95EF45] shrink-0 mt-0.5" />
                            <span>742 Ironworks Avenue, Downtown District</span>
                        </div>
                        <div className="flex items-start gap-3.5">
                            <Phone className="w-5 h-5 text-[#95EF45] shrink-0 mt-0.5" />
                            <span>+1 (555) 234-8910</span>
                        </div>
                        <div className="flex items-start gap-3.5">
                            <Clock className="w-5 h-5 text-[#95EF45] shrink-0 mt-0.5" />
                            <span>Mon – Sun: Open 24 Hours (Staffed 6 AM – 10 PM)</span>
                        </div>
                    </div>
                </div>

                {/* Right Form */}
                <div className="lg:col-span-7">
                    <div className="rounded-[26px] bg-[#141414] border border-neutral-800 p-7 sm:p-10">
                        {submitted ? (
                            <div className="py-12 text-center">
                                <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#95EF45] text-[#0B0B0B] font-bold text-xl mb-4">
                                    ✓
                                </div>
                                <h3
                                    className="text-2xl font-bold uppercase text-white"
                                    style={{ fontFamily: "'Oswald', 'Impact', sans-serif" }}
                                >
                                    CONSULTATION REQUESTED
                                </h3>
                                <p className="mt-2 text-sm text-neutral-400">
                                    Our head coach will reach out within 2 hours to confirm your time slot.
                                </p>
                                <button
                                    onClick={() => setSubmitted(false)}
                                    className="mt-6 rounded-full border border-[#95EF45] px-6 py-2 text-xs font-semibold text-[#95EF45] hover:bg-[#95EF45] hover:text-[#0B0B0B] transition-colors"
                                >
                                    Book another session
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="Alex Mercer"
                                            className="w-full rounded-xl bg-[#0B0B0B] border border-neutral-800 px-4 py-3 text-sm text-white placeholder-neutral-600 focus:border-[#95EF45] focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
                                            Phone or Email
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="alex@example.com"
                                            className="w-full rounded-xl bg-[#0B0B0B] border border-neutral-800 px-4 py-3 text-sm text-white placeholder-neutral-600 focus:border-[#95EF45] focus:outline-none"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
                                        Primary Fitness Goal
                                    </label>
                                    <select className="w-full rounded-xl bg-[#0B0B0B] border border-neutral-800 px-4 py-3 text-sm text-white focus:border-[#95EF45] focus:outline-none">
                                        <option>Strength & Muscle Hypertrophy</option>
                                        <option>Fat Loss & Conditioning</option>
                                        <option>Athletic Performance & Mobility</option>
                                        <option>1-on-1 Personal Coaching</option>
                                    </select>
                                </div>

                                <button
                                    type="submit"
                                    className="inline-flex items-center gap-3 rounded-full bg-[#95EF45] pl-6 pr-2.5 py-2.5 text-[#0B0B0B] font-semibold text-sm hover:brightness-105 transition-all group"
                                >
                                    <span>Book a consultation</span>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0B0B0B] text-[#95EF45] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                                        <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                                    </span>
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}