'use client';

import React from 'react';
import { Check } from 'lucide-react';
import { PRICING_PLANS } from './data';

interface PricingProps {
  onSelectPlan: (planName: string) => void;
}

export default function Pricing({ onSelectPlan }: PricingProps) {
  return (
    <section id="pricing" className="py-20 bg-[#F5F1EB] text-[#1E1E1E]">
      <div className="max-w-[1380px] mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#DF5A2B]">
            Membership Plans
          </span>
          <h2
            className="mt-2 text-4xl sm:text-5xl font-black uppercase tracking-tight"
            style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
          >
            INVEST IN YOUR <span className="text-[#DF5A2B]">STRONGEST SELF</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-600">
            Zero lock-in contracts. Every tier includes full access to our performance dashboard.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-transform hover:-translate-y-1.5 ${
                plan.popular
                  ? 'bg-[#222222] text-white shadow-[12px_14px_0_#DF5A2B] border-2 border-[#1E1E1E]'
                  : 'bg-white text-[#1E1E1E] shadow-[10px_12px_0_#222222] border-2 border-[#1E1E1E]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="text-2xl font-black uppercase tracking-wide"
                    style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
                  >
                    {plan.name}
                  </span>
                  {plan.popular && (
                    <span className="rounded-full bg-[#DF5A2B] px-3.5 py-1 text-xs font-extrabold uppercase text-white">
                      Most Popular
                    </span>
                  )}
                </div>

                <div className="mt-5 flex items-baseline gap-1">
                  <span
                    className="text-5xl font-black text-[#DF5A2B]"
                    style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
                  >
                    ${plan.price}
                  </span>
                  <span
                    className={`text-sm font-semibold ${
                      plan.popular ? 'text-neutral-400' : 'text-neutral-500'
                    }`}
                  >
                    {plan.period}
                  </span>
                </div>

                <p
                  className={`mt-3 text-sm ${
                    plan.popular ? 'text-neutral-300' : 'text-neutral-600'
                  }`}
                >
                  {plan.tagline}
                </p>

                <ul className="mt-7 space-y-3.5">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-3 text-sm font-semibold">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DF5A2B] text-white">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onSelectPlan(plan.name)}
                className={`mt-9 w-full py-3.5 rounded-xl font-extrabold text-sm uppercase tracking-wider transition-all cursor-pointer ${
                  plan.popular
                    ? 'bg-[#DF5A2B] text-white shadow-[0_5px_0_#9E3814] hover:brightness-105'
                    : 'bg-[#222222] text-white shadow-[0_5px_0_#DF5A2B] hover:bg-[#DF5A2B]'
                }`}
              >
                Choose {plan.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
