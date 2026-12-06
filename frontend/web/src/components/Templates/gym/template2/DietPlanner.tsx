'use client';

import React, { useState } from 'react';
import { Apple, Droplets, Flame, Utensils } from 'lucide-react';
import { DIET_PLANS_BY_GOAL, UserProfile } from './data';

interface DietPlannerProps {
  user: UserProfile;
}

export default function DietPlanner({ user }: DietPlannerProps) {
  const [waterGlasses, setWaterGlasses] = useState(6);
  const meals = DIET_PLANS_BY_GOAL[user.goal];

  const totals = meals.reduce(
    (acc, meal) => ({
      calories: acc.calories + meal.calories,
      protein: acc.protein + meal.protein,
      carbs: acc.carbs + meal.carbs,
      fats: acc.fats + meal.fats,
    }),
    { calories: 0, protein: 0, carbs: 0, fats: 0 }
  );

  return (
    <section id="diet" className="py-20 bg-[#222222] text-white">
      <div className="max-w-[1380px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#DF5A2B]">
              Personalized Nutrition Engine
            </span>
            <h2
              className="mt-2 text-4xl sm:text-5xl font-black uppercase tracking-tight"
              style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
            >
              DAILY DIET FOR <span className="text-[#DF5A2B]">{user.goal}</span>
            </h2>
          </div>

          <div className="rounded-2xl bg-[#181818] border border-neutral-800 px-5 py-4 flex items-center gap-4 shadow-[6px_6px_0_#DF5A2B]">
            <Droplets className="w-7 h-7 text-sky-400 shrink-0" />
            <div>
              <div className="text-xs font-bold uppercase text-neutral-400">Daily Hydration</div>
              <div className="text-lg font-black">
                {(waterGlasses * 0.25).toFixed(2)}L / 3.00L
              </div>
            </div>
            <div className="flex items-center gap-1.5 ml-2">
              <button
                onClick={() => setWaterGlasses(Math.max(0, waterGlasses - 1))}
                className="h-8 w-8 rounded-lg bg-neutral-800 font-bold hover:bg-neutral-700 cursor-pointer"
              >
                -
              </button>
              <button
                onClick={() => setWaterGlasses(Math.min(16, waterGlasses + 1))}
                className="h-8 w-8 rounded-lg bg-[#DF5A2B] font-bold hover:brightness-110 cursor-pointer"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {[
            { label: 'Target Calories', value: `${totals.calories} kcal`, accent: 'bg-[#DF5A2B]' },
            { label: 'Daily Protein', value: `${totals.protein}g`, accent: 'bg-emerald-500' },
            { label: 'Clean Carbs', value: `${totals.carbs}g`, accent: 'bg-amber-400' },
            { label: 'Healthy Fats', value: `${totals.fats}g`, accent: 'bg-sky-400' },
          ].map((macro) => (
            <div
              key={macro.label}
              className="rounded-2xl bg-[#181818] border border-neutral-800 p-6 shadow-[0_8px_0_#111111]"
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase text-neutral-400">
                <span className={`h-2.5 w-2.5 rounded-full ${macro.accent}`} />
                <span>{macro.label}</span>
              </div>
              <div
                className="mt-2 text-3xl sm:text-4xl font-black text-white"
                style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
              >
                {macro.value}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {meals.map((meal) => (
            <div
              key={meal.id}
              className="rounded-3xl bg-[#F5F1EB] text-[#1E1E1E] p-7 shadow-[8px_10px_0_#DF5A2B] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#222222] px-3.5 py-1 text-xs font-bold text-white">
                    <Utensils className="w-3.5 h-3.5 text-[#DF5A2B]" />
                    {meal.mealTime}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-black text-[#DF5A2B]">
                    <Flame className="w-4 h-4" />
                    {meal.calories} kcal
                  </span>
                </div>

                <h3
                  className="mt-4 text-2xl font-black uppercase tracking-tight"
                  style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
                >
                  {meal.title}
                </h3>

                <ul className="mt-4 space-y-2 text-sm text-neutral-700 font-medium">
                  {meal.items.map((food) => (
                    <li key={food} className="flex items-center gap-2">
                      <Apple className="w-4 h-4 text-[#DF5A2B] shrink-0" />
                      <span>{food}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-300 grid grid-cols-3 gap-2 text-center text-xs font-extrabold">
                <div className="rounded-xl bg-white py-2 shadow-xs">
                  Protein: <span className="text-[#DF5A2B]">{meal.protein}g</span>
                </div>
                <div className="rounded-xl bg-white py-2 shadow-xs">
                  Carbs: <span className="text-[#1E1E1E]">{meal.carbs}g</span>
                </div>
                <div className="rounded-xl bg-white py-2 shadow-xs">
                  Fats: <span className="text-[#1E1E1E]">{meal.fats}g</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
