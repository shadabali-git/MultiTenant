'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
    AlertTriangle,
    ArrowUpRight,
    Check,
    ExternalLink,
    Eye,
    Lock,
    Sparkles,
    X,
} from 'lucide-react';
import { Navbar } from '@/components/navbar';

interface TemplateItem {
    id: string;
    label: string;
    category: 'Gym' | 'School' | 'Ecommerce';
    title: string;
    subtitle: string;
    previewImage: string;
    accentColor: string;
    highlights: string[];
}

const verticalLinks: { label: string; id: string }[] = [
    { label: 'Gyms', id: 'gym1' },
    { label: 'Gyms 2', id: 'gym2' },
    { label: 'Schools', id: 'school1' },
    { label: 'Schools 2', id: 'school2' },
    { label: 'Ecommerce', id: 'ecommerce' },
];

const TEMPLATES_DATA: Record<string, Omit<TemplateItem, 'id' | 'label'>> = {
    gym1: {
        category: 'Gym',
        title: 'FitZone Dark Neon Club',
        subtitle: 'High-contrast dark athletic storefront with bold condensed typography and class schedules.',
        previewImage:
            'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80',
        accentColor: '#95EF45',
        highlights: ['Membership Tiers', 'Battle-Rope Hero', 'Consultation Booking'],
    },
    gym2: {
        category: 'Gym',
        title: 'GymFit 3D Editorial Studio',
        subtitle: 'Warm cream & charcoal 3D split aesthetic with live BMI calculator and personalized macro planner.',
        previewImage:
            'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1000&q=80',
        accentColor: '#DF5A2B',
        highlights: ['Performance Profile', 'Personalized Diet Engine', '3D Floating Cards'],
    },
    school1: {
        category: 'School',
        title: 'Academix Campus Portal',
        subtitle: 'Clean institutional portal with admissions workflow, faculty directory, and fee schedules.',
        previewImage:
            'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1000&q=80',
        accentColor: '#38BDF8',
        highlights: ['Student Admissions', 'Event Calendar', 'Parent Announcements'],
    },
    school2: {
        category: 'School',
        title: 'Scholars ERP & Digital Hub',
        subtitle: 'Modern K-12 & university workspace showcase with exam portals, results, and campus tours.',
        previewImage:
            'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1000&q=80',
        accentColor: '#818CF8',
        highlights: ['Admit Card Portal', 'Notice Board', 'Department Showcase'],
    },
    ecommerce: {
        category: 'Ecommerce',
        title: 'Veloce Branded Storefront',
        subtitle: 'Conversion-focused dark luxury storefront with lookbook grids, quick-buy drawers, and checkout.',
        previewImage:
            'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80',
        accentColor: '#F58232',
        highlights: ['Product Catalog', 'Cart & Checkout', 'Subdomain Storefront'],
    },
};

export default function TemplatesPage() {
    const router = useRouter();
    const [selectedCategory, setSelectedCategory] = useState<'All' | 'Gym' | 'School' | 'Ecommerce'>('All');
    const [confirmTemplate, setConfirmTemplate] = useState<TemplateItem | null>(null);
    const [previewModalTemplate, setPreviewModalTemplate] = useState<TemplateItem | null>(null);

    const templates: TemplateItem[] = verticalLinks.map((item) => ({
        id: item.id,
        label: item.label,
        ...TEMPLATES_DATA[item.id],
    }));

    const filteredTemplates =
        selectedCategory === 'All'
            ? templates
            : templates.filter((t) => t.category === selectedCategory);

    const handleProceedToRegister = () => {
        if (!confirmTemplate) return;
        router.push(`/register?template=${encodeURIComponent(confirmTemplate.id)}`);
    };

    return (
        <div className="min-h-screen bg-[#090B0E] text-white relative overflow-hidden selection:bg-[#F58232] selection:text-black">
            {/* Subtle Ambient Glow matching Main Landing Page */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[480px] w-[920px] rounded-full bg-[#162736]/40 blur-[140px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-48 right-10 h-[380px] w-[380px] rounded-full bg-[#0EA5E9]/10 blur-[130px]"
            />

            {/* Top Navigation */}
            <Navbar/>
            {/* <header className="relative z-10 border-b border-white/[0.06] bg-[#090B0E]/80 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F58232]/15 border border-[#F58232]/40 text-[#F58232] font-bold text-sm">
                            A
                        </span>
                        <span className="font-semibold tracking-tight text-white text-base">
                            Atlas<span className="text-neutral-500 font-normal">Workspace</span>
                        </span>
                    </Link>

                    <div className="flex items-center gap-4">
                        <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-xs text-neutral-400">
                            <Sparkles className="w-3.5 h-3.5 text-[#F58232]" />
                            Your own subdomain in minutes
                        </span>
                        <Link
                            href="/register"
                            className="rounded-full bg-[#F58232] px-4 py-1.5 text-xs font-semibold text-black hover:brightness-110 transition-all"
                        >
                            Skip to Register
                        </Link>
                    </div>
                </div>
            </header> */}

            {/* Main Content */}
            <main className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 mt-10 pt-14 pb-24">
                {/* Hero Header */}
                <div className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-neutral-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F58232]" />
                        <span>Step 1 of 2 • Choose your storefront design</span>
                    </div>

                    <h1
                        className="mt-5 text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight leading-[1.08] text-white"
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                        Select A Branded{' '}
                        <span className="text-[#F58232]">Website Template</span>
                    </h1>

                    <p className="mt-4 text-neutral-400 text-sm sm:text-base leading-relaxed max-w-2xl">
                        Preview live designs tailored for your vertical. Once you lock in a template, Atlas provisions your isolated workspace and subdomain automatically.
                    </p>

                    {/* Category Filter Pill Bar matching Screenshot ("Gym | School | Ecommerce") */}
                    <div className="mt-8 inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/10 bg-[#11141A] p-1.5">
                        {(['All', 'Gym', 'School', 'Ecommerce'] as const).map((cat) => {
                            const active = selectedCategory === cat;
                            return (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${active
                                            ? 'bg-white/15 text-white shadow-xs'
                                            : 'text-neutral-400 hover:text-white'
                                        }`}
                                >
                                    {cat}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Templates Grid */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                    {filteredTemplates.map((template) => (
                        <div
                            key={template.id}
                            className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#10141B]/90 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.55)] hover:border-white/20 transition-all duration-300"
                        >
                            {/* Browser Window Top Chrome matching right card in screenshot */}
                            <div>
                                <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06] bg-[#0C0F14]">
                                    <div className="flex items-center gap-1.5">
                                        <span className="h-2.5 w-2.5 rounded-full bg-neutral-700" />
                                        <span className="h-2.5 w-2.5 rounded-full bg-neutral-700" />
                                        <span className="h-2.5 w-2.5 rounded-full bg-neutral-700" />
                                    </div>

                                    {/* Small Category Label Badge (Gym / School / Ecommerce) */}
                                    <div className="flex items-center gap-2">
                                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-neutral-300">
                                            {template.category}
                                        </span>
                                        <span className="rounded-full border border-[#F58232]/30 bg-[#F58232]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#F58232]">
                                            {template.label}
                                        </span>
                                    </div>
                                </div>

                                {/* Single Preview Image with Quick Image Lightbox Button */}
                                <div className="relative h-52 w-full overflow-hidden bg-neutral-950">
                                    <img
                                        src={template.previewImage}
                                        alt={`${template.label} website preview`}
                                        className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#10141B] via-transparent to-black/20" />

                                    {/* View Full Image Button */}
                                    <button
                                        onClick={() => setPreviewModalTemplate(template)}
                                        className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 border border-white/15 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-md hover:bg-black transition-colors cursor-pointer"
                                        title="Inspect preview image"
                                    >
                                        <Eye className="w-3.5 h-3.5 text-[#F58232]" />
                                        <span>Preview Image</span>
                                    </button>

                                    {/* Subdomain Pill Overlay */}
                                    <div className="absolute bottom-3 left-4 flex items-center gap-1.5 rounded-md bg-black/75 border border-white/10 px-2.5 py-1 text-[11px] font-mono text-neutral-300 backdrop-blur-sm">
                                        <Lock className="w-3 h-3 text-emerald-400" />
                                        <span>yourbrand.saasplatform.com</span>
                                    </div>
                                </div>

                                {/* Card Details */}
                                <div className="p-5">
                                    <div className="flex items-center justify-between gap-2">
                                        <h2 className="text-lg font-semibold text-white tracking-tight">
                                            {template.title}
                                        </h2>
                                    </div>

                                    <p className="mt-2 text-xs text-neutral-400 leading-relaxed">
                                        {template.subtitle}
                                    </p>

                                    {/* Feature Tags */}
                                    <div className="mt-4 flex flex-wrap gap-1.5">
                                        {template.highlights.map((feat) => (
                                            <span
                                                key={feat}
                                                className="rounded-md border border-white/[0.06] bg-white/[0.02] px-2.5 py-1 text-[11px] text-neutral-400"
                                            >
                                                {feat}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons: "View Live" (/template/{id}) & "Use This" */}
                            <div className="px-5 pb-5 pt-2 flex items-center gap-3">
                                <Link
                                    href={`/template/${template.id}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
                                >
                                    <span>View Live</span>
                                    <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
                                </Link>

                                <button
                                    onClick={() => setConfirmTemplate(template)}
                                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F58232] px-4 py-2.5 text-xs font-semibold text-black hover:brightness-110 transition-all cursor-pointer shadow-[0_0_24px_rgba(245,130,50,0.28)]"
                                >
                                    <span>Use This</span>
                                    <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            {/* Full Image Preview Lightbox Modal */}
            {previewModalTemplate && (
                <div
                    onClick={() => setPreviewModalTemplate(null)}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-4xl rounded-2xl border border-white/15 bg-[#10141B] overflow-hidden shadow-2xl"
                    >
                        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#0B0E13]">
                            <div className="flex items-center gap-2.5">
                                <span className="rounded-full bg-[#F58232]/15 border border-[#F58232]/30 px-2.5 py-0.5 text-xs font-semibold text-[#F58232]">
                                    {previewModalTemplate.category}
                                </span>
                                <span className="text-sm font-semibold text-white">
                                    {previewModalTemplate.title} ({previewModalTemplate.label})
                                </span>
                            </div>

                            <button
                                onClick={() => setPreviewModalTemplate(null)}
                                className="rounded-lg p-1.5 text-neutral-400 hover:bg-white/10 hover:text-white cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="max-h-[75vh] overflow-hidden bg-black">
                            <img
                                src={previewModalTemplate.previewImage}
                                alt={previewModalTemplate.title}
                                className="w-full h-full object-contain max-h-[75vh]"
                            />
                        </div>

                        <div className="flex items-center justify-between px-5 py-4 border-t border-white/10 bg-[#0B0E13]">
                            <Link
                                href={`/template/${previewModalTemplate.id}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
                            >
                                <span>Open Live Demo (/template/{previewModalTemplate.id})</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                            </Link>

                            <button
                                onClick={() => {
                                    const chosen = previewModalTemplate;
                                    setPreviewModalTemplate(null);
                                    setConfirmTemplate(chosen);
                                }}
                                className="inline-flex items-center gap-1.5 rounded-full bg-[#F58232] px-5 py-2 text-xs font-semibold text-black hover:brightness-110 cursor-pointer"
                            >
                                <span>Use This Template</span>
                                <ArrowUpRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* One-Time Lock Confirmation Modal */}
            {confirmTemplate && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
                    <div className="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#11151C] p-6 sm:p-7 shadow-[0_25px_70px_rgba(0,0,0,0.85)]">
                        <button
                            onClick={() => setConfirmTemplate(null)}
                            className="absolute right-4 top-4 rounded-lg p-1.5 text-neutral-400 hover:bg-white/10 hover:text-white cursor-pointer"
                            aria-label="Close confirmation"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#F58232]/30 bg-[#F58232]/15 text-[#F58232]">
                            <AlertTriangle className="w-6 h-6" />
                        </div>

                        <div className="mt-4">
                            <span className="inline-block rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-neutral-300">
                                Selected: {confirmTemplate.label} • {confirmTemplate.category}
                            </span>

                            <h3 className="mt-2.5 text-xl font-bold text-white leading-snug">
                                Are you sure you want your website to look like this?
                            </h3>

                            <p className="mt-2.5 text-sm text-neutral-300 leading-relaxed">
                                This is a <span className="font-semibold text-[#F58232]">one-time lock</span> and{' '}
                                <span className="font-semibold text-white">cannot be changed in the future</span> once your workspace is created.
                            </p>
                        </div>

                        <div className="mt-6 flex items-center gap-3">
                            <button
                                onClick={() => setConfirmTemplate(null)}
                                className="flex-1 rounded-full border border-white/15 bg-white/[0.03] py-2.5 text-xs sm:text-sm font-semibold text-neutral-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleProceedToRegister}
                                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F58232] py-2.5 text-xs sm:text-sm font-semibold text-black hover:brightness-110 transition-all cursor-pointer shadow-[0_0_24px_rgba(245,130,50,0.3)]"
                            >
                                <Check className="w-4 h-4 stroke-[2.5]" />
                                <span>Yes, Proceed</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}