'use client';

import React, { useEffect, useState } from 'react';
import Header from './Header';
import Hero from './Hero';
import PerformanceProfile from './PerformanceProfile';
import DietPlanner from './DietPlanner';
import Pricing from './Pricing';
import ConsultationModal from './ConsultationModal';
import Footer from './Footer';
import {
  INITIAL_USER,
  INITIAL_WORKOUTS,
  UserProfile,
  WorkoutLog,
} from './data';

export default function Main() {
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [workouts, setWorkouts] = useState<WorkoutLog[]>(INITIAL_WORKOUTS);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>(undefined);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = ['home', 'performance', 'diet', 'pricing', 'why-us'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos && el.offsetTop + el.offsetHeight > scrollPos) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleWorkout = (id: string) => {
    setWorkouts((prev) =>
      prev.map((w) => (w.id === id ? { ...w, completed: !w.completed } : w))
    );
  };

  const handleAddWorkout = (exercise: string, sets: string, weight: string) => {
    const newItem: WorkoutLog = {
      id: `w-${Date.now()}`,
      day: 'Today',
      exercise,
      sets,
      weight,
      calories: 250,
      completed: false,
    };
    setWorkouts((prev) => [...prev, newItem]);
  };

  const openConsultation = (planName?: string) => {
    setSelectedPlan(planName);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F5F1EB] text-[#1E1E1E] selection:bg-[#DF5A2B] selection:text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        html {
          scroll-behavior: smooth;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
      `}</style>

      <Header
        activeSection={activeSection}
        onBookClick={() => openConsultation()}
      />

      <main>
        <Hero onBookClick={() => openConsultation()} />

        <PerformanceProfile
          user={user}
          onUpdateUser={setUser}
          workouts={workouts}
          onToggleWorkout={handleToggleWorkout}
          onAddWorkout={handleAddWorkout}
        />

        <DietPlanner user={user} />

        <Pricing onSelectPlan={(planName) => openConsultation(planName)} />
      </main>

      <Footer onBookClick={() => openConsultation()} />

      <ConsultationModal
        isOpen={modalOpen}
        selectedPlan={selectedPlan}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
