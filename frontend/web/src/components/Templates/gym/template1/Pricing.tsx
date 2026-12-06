'use client';

import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';

const plans = [
    {
        name: 'STARTER',
        price: '$39',
        period: '/month',
        description: 'Full access to gym floor, free weights, and cardio zone.',
        features: [
            '24/7 Gym Floor Access',
            'Locker Room & Showers',
            '1 Initial Fitness Assessment',
            'Free Mobile Workout Tracker',
        ],
        featured: false,
    },
    {
        name: 'PRO ATHLETE',
        price: '$79',
        period: '/month',
        description: 'Unlimited group classes plus monthly 1-on-1 coaching check-ins.',
        features: [
            'Everything in Starter',
            'Unlimited HIIT & Strength Classes',
            'Monthly Body Composition Scan',
            '2 Personal Coaching Sessions / mo',
            'Sauna & Recovery Zone Access',
        ],
        featured: true,
    },
    {
        name: 'ELITE 1-ON-1',
        price: '$149',
        period: '/month',
        description: 'Dedicated personal coaching and custom nutrition programming.',
        features: [
            'Everything in Pro Athlete',
            'Weekly 1-on-1 Personal Training',
            'Custom Macro & Meal Blueprint',
            'Priority Class & Coach Booking',
        ],
        featured: false,
    },
];

export default function Pricing() {
    return (
        <section id="pricing" className="py-20 border-t border-neutral-900">
            <div className="max-w-[1380px] mx-auto px-6 md:px-12">
                <div className="text-center max-w-2xl mx-auto mb-14">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#95EF45]">
                        Membership Plans
                    </span>
                    <h2
                        className="mt-2 text-4xl sm:text-5xl font-bold uppercase tracking-tight text-white"
                        style={{ fontFamily: "'Oswald', 'Impact', sans-serif" }}
                    >
                        CHOOSE YOUR <span className="text-[#95EF45]">TRAINING TIER</span>
                    </h2>
                    <p className="mt-3 text-neutral-400 text-sm sm:text-base">
                        No hidden initiation fees. Upgrade, pause, or cancel anytime.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                    {plans.map((plan) => (
                        <div
                            key={plan.name}
                            className={`rounded-[26px] p-8 flex flex-col justify-between transition-all ${plan.featured
                                    ? 'bg-[#95EF45] text-[#0B0B0B]'
                                    : 'bg-[#141414] text-white border border-neutral-800'
                                }`}
                        >
                            <div>
                                <div className="flex items-center justify-between">
                                    <span
                                        className="text-xl font-bold uppercase tracking-wide"
                                        style={{ fontFamily: "'Oswald', 'Impact', sans-serif" }}
                                    >
                                        {plan.name}
                                    </span>
                                    {plan.featured && (
                                        <span className="rounded-full bg-[#0B0B0B] px-3 py-1 text-xs font-bold uppercase text-[#95EF45]">
                                            Most Popular
                                        </span>
                                    )}
                                </div>

                                <div className="mt-6 flex items-baseline gap-1">
                                    <span
                                        className="text-5xl font-bold"
                                        style={{ fontFamily: "'Oswald', 'Impact', sans-serif" }}
                                    >
                                        {plan.price}
                                    </span>
                                    <span
                                        className={`text-sm ${plan.featured ? 'text-[#0B0B0B]/80' : 'text-neutral-400'
                                            }`}
                                    >
                                        {plan.period}
                                    </span>
                                </div>

                                <p
                                    className={`mt-4 text-sm leading-relaxed ${plan.featured ? 'text-[#0B0B0B]/85' : 'text-neutral-400'
                                        }`}
                                >
                                    {plan.description}
                                </p>

                                <ul className="mt-8 space-y-3.5">
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-center gap-3 text-sm font-medium">
                                            <span
                                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${plan.featured
                                                        ? 'bg-[#0B0B0B] text-[#95EF45]'
                                                        : 'bg-[#95EF45]/15 text-[#95EF45]'
                                                    }`}
                                            >
                                                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                                            </span>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <a
                                href="#contact"
                                className={`mt-10 inline-flex items-center justify-between rounded-full pl-6 pr-2.5 py-2.5 text-sm font-semibold transition-all group ${plan.featured
                                        ? 'bg-[#0B0B0B] text-[#95EF45] hover:opacity-90'
                                        : 'bg-[#95EF45] text-[#0B0B0B] hover:brightness-105'
                                    }`}
                            >
                                <span>Select {plan.name}</span>
                                <span
                                    className={`flex h-8 w-8 items-center justify-center rounded-full transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${plan.featured
                                            ? 'bg-[#95EF45] text-[#0B0B0B]'
                                            : 'bg-[#0B0B0B] text-[#95EF45]'
                                        }`}
                                >
                                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                                </span>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}