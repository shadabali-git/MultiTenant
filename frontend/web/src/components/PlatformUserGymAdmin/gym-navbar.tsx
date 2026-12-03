"use client";
import { motion } from "framer-motion";
import type { AdminTab } from "./types";

export const ADMIN_TABS: { id: AdminTab; label: string }[] = [
    { id: "members", label: "Members" }, { id: "plans", label: "Plans & Features" },
    { id: "design", label: "Website & Design" }, { id: "chat", label: "Sub-Admin Chat" }, { id: "profile", label: "Profile" },
];

interface Props { businessName: string; tab: AdminTab; onTab: (t: AdminTab) => void; onLogout: () => void }

export function GymNavbar({ businessName, tab, onTab, onLogout }: Props) {
    return (
        <header className="sticky top-0 z-30 border-b border-white/10 bg-neutral-950/90 backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 px-4 sm:px-6 md:flex-nowrap">
                <p className="max-w-[14rem] truncate py-3.5 text-base font-semibold tracking-tight text-neutral-50" title={businessName}>{businessName}</p>
                <button onClick={onLogout} className="order-2 ml-auto rounded-lg border border-white/10 px-3.5 py-1.5 text-sm text-neutral-200 transition-colors hover:bg-white/5 md:order-3">Sign out</button>
                <nav aria-label="Gym admin" className="order-3 -mx-4 flex w-[calc(100%+2rem)] gap-1 overflow-x-auto px-4 md:order-2 md:mx-0 md:w-auto md:flex-1 md:px-0">
                    {ADMIN_TABS.map((t) => {
                        const on = t.id === tab;
                        return (
                            <button key={t.id} onClick={() => onTab(t.id)} aria-current={on ? "page" : undefined}
                                className={`relative shrink-0 whitespace-nowrap px-3 py-3.5 text-sm transition-colors ${on ? "text-white" : "text-neutral-500 hover:text-neutral-200"}`}>
                                {t.label}
                                {on && <motion.span layoutId="gym-nav-underline" className="absolute inset-x-2 bottom-0 h-0.5 rounded bg-white" transition={{ type: "spring", bounce: 0.15, duration: 0.4 }} />}
                            </button>
                        );
                    })}
                </nav>
            </div>
        </header>
    );
}