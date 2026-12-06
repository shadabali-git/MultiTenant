'use client';

import React, { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  selectedPlan?: string;
  onClose: () => void;
}

export default function ConsultationModal({
  isOpen,
  selectedPlan,
  onClose,
}: ConsultationModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-3xl bg-[#F5F1EB] text-[#1E1E1E] p-7 sm:p-8 shadow-[12px_14px_0_#DF5A2B] border-2 border-[#1E1E1E]">
        <button
          onClick={resetAndClose}
          className="absolute right-4 top-4 rounded-full bg-black/10 p-2 hover:bg-black/20 cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="w-14 h-14 text-[#DF5A2B] mx-auto mb-3" />
            <h3
              className="text-3xl font-black uppercase"
              style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
            >
              SESSION BOOKED!
            </h3>
            <p className="mt-2 text-sm text-neutral-600">
              Thanks <span className="font-bold text-[#1E1E1E]">{name}</span>! Our head coach will contact you at{' '}
              <span className="font-bold text-[#1E1E1E]">{phone}</span> shortly.
            </p>
            <button
              onClick={resetAndClose}
              className="mt-6 rounded-xl bg-[#222222] px-6 py-3 text-sm font-bold text-white shadow-[0_4px_0_#DF5A2B] cursor-pointer"
            >
              Back to GymFit
            </button>
          </div>
        ) : (
          <>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#DF5A2B]">
              {selectedPlan ? `Selected Tier: ${selectedPlan}` : 'Free 1-on-1 Assessment'}
            </span>
            <h3
              className="mt-1 text-3xl font-black uppercase"
              style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
            >
              BOOK A CONSULTATION
            </h3>
            <p className="mt-1 text-xs text-neutral-600">
              Get a free 3D body scan and custom workout & nutrition roadmap.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-extrabold uppercase text-neutral-700 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Rohan Verma"
                  className="w-full rounded-xl bg-white border border-neutral-300 px-4 py-3 text-sm focus:border-[#DF5A2B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-neutral-700 mb-1">
                  Phone or Email
                </label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full rounded-xl bg-white border border-neutral-300 px-4 py-3 text-sm focus:border-[#DF5A2B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-neutral-700 mb-1">
                  Preferred Time Slot
                </label>
                <select className="w-full rounded-xl bg-white border border-neutral-300 px-4 py-3 text-sm focus:border-[#DF5A2B] focus:outline-none">
                  <option>Morning (6:00 AM – 10:00 AM)</option>
                  <option>Afternoon (12:00 PM – 4:00 PM)</option>
                  <option>Evening (5:00 PM – 9:30 PM)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#DF5A2B] py-3.5 text-sm font-extrabold uppercase tracking-wider text-white shadow-[0_5px_0_#9E3814] hover:brightness-105 cursor-pointer"
              >
                Confirm Free Consultation
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
