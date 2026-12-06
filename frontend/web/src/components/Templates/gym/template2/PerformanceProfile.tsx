'use client';

import React, { useState } from 'react';
import {
  Activity,
  Award,
  CheckCircle2,
  Circle,
  Edit3,
  Flame,
  Plus,
  TrendingUp,
  User,
} from 'lucide-react';
import { UserProfile, WorkoutLog } from './data';

interface PerformanceProfileProps {
  user: UserProfile;
  onUpdateUser: (updated: UserProfile) => void;
  workouts: WorkoutLog[];
  onToggleWorkout: (id: string) => void;
  onAddWorkout: (exercise: string, sets: string, weight: string) => void;
}

export default function PerformanceProfile({
  user,
  onUpdateUser,
  workouts,
  onToggleWorkout,
  onAddWorkout,
}: PerformanceProfileProps) {
  const [editing, setEditing] = useState(false);
  const [formState, setFormState] = useState<UserProfile>(user);

  const [newExercise, setNewExercise] = useState('');
  const [newSets, setNewSets] = useState('4 Sets × 10 Reps');
  const [newWeight, setNewWeight] = useState('40 kg');

  const heightM = user.heightCm / 100;
  const bmi = (user.weightKg / (heightM * heightM)).toFixed(1);
  const bmr = Math.round(10 * user.weightKg + 6.25 * user.heightCm - 5 * user.age + 5);
  const multiplier = user.activityLevel === 'Athlete' ? 1.75 : user.activityLevel === 'High' ? 1.55 : 1.375;
  const maintenanceCalories = Math.round(bmr * multiplier);

  const completedCount = workouts.filter((w) => w.completed).length;
  const totalCaloriesBurned = workouts
    .filter((w) => w.completed)
    .reduce((sum, w) => sum + w.calories, 0);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser(formState);
    setEditing(false);
  };

  const handleCreateWorkout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExercise.trim()) return;
    onAddWorkout(newExercise.trim(), newSets, newWeight);
    setNewExercise('');
  };

  return (
    <section id="performance" className="py-20 bg-[#F5F1EB] text-[#1E1E1E]">
      <div className="max-w-[1380px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#DF5A2B]">
              Athlete Dashboard
            </span>
            <h2
              className="mt-2 text-4xl sm:text-5xl font-black uppercase tracking-tight"
              style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
            >
              USER <span className="text-[#DF5A2B]">PERFORMANCE</span> PROFILE
            </h2>
          </div>
          <p className="max-w-md text-sm text-neutral-600">
            Edit your body stats or switch your fitness goal — your calorie targets and personalized diet plan update automatically.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 rounded-3xl bg-[#222222] text-white p-7 sm:p-8 shadow-[10px_12px_0_#DF5A2B] border-2 border-[#1E1E1E]">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DF5A2B] text-white font-black text-xl shadow-[0_4px_0_#9E3814]">
                  <User className="w-7 h-7" />
                </div>
                <div>
                  <span className="inline-block rounded-full bg-[#DF5A2B]/20 px-3 py-0.5 text-[11px] font-bold uppercase text-[#DF5A2B]">
                    {user.membershipTier}
                  </span>
                  <h3
                    className="mt-1 text-2xl font-bold uppercase tracking-wide"
                    style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
                  >
                    {user.name}
                  </h3>
                </div>
              </div>

              <button
                onClick={() => {
                  setFormState(user);
                  setEditing(!editing);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-800 px-3 py-2 text-xs font-semibold text-neutral-200 hover:bg-[#DF5A2B] hover:text-white transition-colors cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{editing ? 'Cancel' : 'Edit Stats'}</span>
              </button>
            </div>

            {editing ? (
              <form onSubmit={handleSaveProfile} className="mt-6 space-y-4 border-t border-neutral-800 pt-5">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] uppercase text-neutral-400 font-bold">Name</label>
                    <input
                      type="text"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="mt-1 w-full rounded-lg bg-[#161616] border border-neutral-700 px-3 py-2 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] uppercase text-neutral-400 font-bold">Age</label>
                    <input
                      type="number"
                      value={formState.age}
                      onChange={(e) => setFormState({ ...formState, age: Number(e.target.value) })}
                      className="mt-1 w-full rounded-lg bg-[#161616] border border-neutral-700 px-3 py-2 text-sm text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] uppercase text-neutral-400 font-bold">Weight (kg)</label>
                    <input
                      type="number"
                      value={formState.weightKg}
                      onChange={(e) =>
                        setFormState({ ...formState, weightKg: Number(e.target.value) })
                      }
                      className="mt-1 w-full rounded-lg bg-[#161616] border border-neutral-700 px-3 py-2 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] uppercase text-neutral-400 font-bold">Height (cm)</label>
                    <input
                      type="number"
                      value={formState.heightCm}
                      onChange={(e) =>
                        setFormState({ ...formState, heightCm: Number(e.target.value) })
                      }
                      className="mt-1 w-full rounded-lg bg-[#161616] border border-neutral-700 px-3 py-2 text-sm text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] uppercase text-neutral-400 font-bold">Primary Goal</label>
                  <select
                    value={formState.goal}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        goal: e.target.value as UserProfile['goal'],
                      })
                    }
                    className="mt-1 w-full rounded-lg bg-[#161616] border border-neutral-700 px-3 py-2 text-sm text-white"
                  >
                    <option value="Muscle Gain">Muscle Gain</option>
                    <option value="Fat Loss">Fat Loss</option>
                    <option value="Athletic Endurance">Athletic Endurance</option>
                    <option value="Strength & Power">Strength & Power</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#DF5A2B] py-2.5 text-sm font-bold text-white shadow-[0_4px_0_#9E3814] hover:brightness-105 cursor-pointer"
                >
                  Save & Recalculate Plan
                </button>
              </form>
            ) : (
              <>
                <div className="mt-6">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                    Active Training Goal (Click to Switch)
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(
                      ['Muscle Gain', 'Fat Loss', 'Athletic Endurance', 'Strength & Power'] as UserProfile['goal'][]
                    ).map((g) => (
                      <button
                        key={g}
                        onClick={() => onUpdateUser({ ...user, goal: g })}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                          user.goal === g
                            ? 'bg-[#DF5A2B] text-white shadow-[0_3px_0_#9E3814]'
                            : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="rounded-2xl bg-[#181818] p-3.5 border border-neutral-800">
                    <div className="text-[11px] text-neutral-400">Weight</div>
                    <div className="mt-1 text-xl font-black text-white">{user.weightKg} kg</div>
                  </div>
                  <div className="rounded-2xl bg-[#181818] p-3.5 border border-neutral-800">
                    <div className="text-[11px] text-neutral-400">Height</div>
                    <div className="mt-1 text-xl font-black text-white">{user.heightCm} cm</div>
                  </div>
                  <div className="rounded-2xl bg-[#181818] p-3.5 border border-neutral-800">
                    <div className="text-[11px] text-neutral-400">BMI Score</div>
                    <div className="mt-1 text-xl font-black text-[#DF5A2B]">{bmi}</div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-[#181818] p-4 border border-neutral-800 flex items-center gap-3">
                    <Flame className="w-6 h-6 text-[#DF5A2B] shrink-0" />
                    <div>
                      <div className="text-xs text-neutral-400">Daily TDEE</div>
                      <div className="text-lg font-black">{maintenanceCalories} kcal</div>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#181818] p-4 border border-neutral-800 flex items-center gap-3">
                    <Award className="w-6 h-6 text-amber-400 shrink-0" />
                    <div>
                      <div className="text-xs text-neutral-400">Streak</div>
                      <div className="text-lg font-black">{user.streakDays} Days</div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-white p-5 border border-neutral-200 shadow-[0_6px_0_#D6D1C9]">
                <div className="flex items-center justify-between text-xs font-bold uppercase text-neutral-500">
                  <span>Weekly Completion</span>
                  <TrendingUp className="w-4 h-4 text-[#DF5A2B]" />
                </div>
                <div
                  className="mt-2 text-3xl font-black text-[#1E1E1E]"
                  style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
                >
                  {completedCount} / {workouts.length}
                </div>
                <div className="mt-2 h-2 w-full rounded-full bg-neutral-200 overflow-hidden">
                  <div
                    className="h-full bg-[#DF5A2B] transition-all duration-300"
                    style={{
                      width: `${workouts.length ? (completedCount / workouts.length) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>

              <div className="rounded-2xl bg-white p-5 border border-neutral-200 shadow-[0_6px_0_#D6D1C9]">
                <div className="flex items-center justify-between text-xs font-bold uppercase text-neutral-500">
                  <span>Active Burn</span>
                  <Flame className="w-4 h-4 text-[#DF5A2B]" />
                </div>
                <div
                  className="mt-2 text-3xl font-black text-[#1E1E1E]"
                  style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
                >
                  {totalCaloriesBurned} kcal
                </div>
                <p className="mt-1 text-xs text-neutral-500">Logged from completed sets</p>
              </div>

              <div className="rounded-2xl bg-white p-5 border border-neutral-200 shadow-[0_6px_0_#D6D1C9]">
                <div className="flex items-center justify-between text-xs font-bold uppercase text-neutral-500">
                  <span>Strength Index</span>
                  <Activity className="w-4 h-4 text-[#DF5A2B]" />
                </div>
                <div
                  className="mt-2 text-3xl font-black text-[#DF5A2B]"
                  style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
                >
                  +14.2%
                </div>
                <p className="mt-1 text-xs text-neutral-500">30-day progressive overload</p>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-6 sm:p-7 border border-neutral-200 shadow-[0_8px_0_#D6D1C9]">
              <div className="flex items-center justify-between mb-4">
                <h3
                  className="text-xl font-black uppercase text-[#1E1E1E]"
                  style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
                >
                  WEEKLY TRAINING LOG (CLICK TO CHECK OFF)
                </h3>
              </div>

              <div className="space-y-3">
                {workouts.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => onToggleWorkout(item.id)}
                    className={`flex items-center justify-between rounded-2xl p-4 border transition-all cursor-pointer ${
                      item.completed
                        ? 'bg-[#F5F1EB] border-[#DF5A2B]/40'
                        : 'bg-white border-neutral-200 hover:border-[#DF5A2B]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      {item.completed ? (
                        <CheckCircle2 className="w-6 h-6 text-[#DF5A2B] shrink-0" />
                      ) : (
                        <Circle className="w-6 h-6 text-neutral-400 shrink-0" />
                      )}
                      <div>
                        <div className="text-xs font-bold uppercase text-[#DF5A2B]">{item.day}</div>
                        <div
                          className={`font-bold text-sm sm:text-base ${
                            item.completed ? 'line-through text-neutral-500' : 'text-[#1E1E1E]'
                          }`}
                        >
                          {item.exercise}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-xs sm:text-sm font-extrabold text-[#1E1E1E]">
                        {item.weight}
                      </div>
                      <div className="text-xs text-neutral-500">{item.sets}</div>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleCreateWorkout} className="mt-5 pt-4 border-t border-neutral-200 flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="Add exercise (e.g., Bench Press)"
                  value={newExercise}
                  onChange={(e) => setNewExercise(e.target.value)}
                  className="flex-1 rounded-xl bg-[#F5F1EB] border border-neutral-300 px-4 py-2.5 text-sm focus:border-[#DF5A2B] focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Sets"
                  value={newSets}
                  onChange={(e) => setNewSets(e.target.value)}
                  className="sm:w-36 rounded-xl bg-[#F5F1EB] border border-neutral-300 px-3 py-2.5 text-sm focus:border-[#DF5A2B] focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Load"
                  value={newWeight}
                  onChange={(e) => setNewWeight(e.target.value)}
                  className="sm:w-24 rounded-xl bg-[#F5F1EB] border border-neutral-300 px-3 py-2.5 text-sm focus:border-[#DF5A2B] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#222222] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#DF5A2B] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
