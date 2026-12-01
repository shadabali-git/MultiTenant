"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GymAdminNotice } from "./gym-admin-guard";
import { GymOverviewHeader } from "./gym-overview-header";
import { PlansManager } from "./plans-manager";
import { DesignConfigurator } from "./design-configurator";
import { SubAdminChat } from "./sub-admin-chat";
import { useGymSession, useTenantSync } from "./store-bridge";
import { useGymWorkspace } from "./use-gym-workspace";
import type { AdminTab, BillingCycle, GymPlanId, PlatformUserSession } from "./types";

interface Props { signInHref?: string; switchHref?: string }
const TABS: { id: AdminTab; label: string }[] = [{ id: "plans", label: "Plans & Features" }, { id: "design", label: "Website & Design" }, { id: "chat", label: "Sub-Admin Chat" }];

export default function PlatformUserGymAdmin({ signInHref = "/login", switchHref = "/admin" }: Props) {
    const { user, logout } = useGymSession();
    if (!user || user.vertical !== "GYM") return <GymAdminNotice user={user} signInHref={signInHref} switchHref={switchHref} logout={logout} />;
    return <GymWorkspace user={user} logout={logout} />;
}

function GymWorkspace({ user, logout }: { user: PlatformUserSession; logout: () => void }) {
    const ws = useGymWorkspace(user);
    const syncTenant = useTenantSync();
    const [tab, setTab] = useState<AdminTab>("plans");
    const previewHost = ws.draft.customDomain.trim() || `${user.slug}.saasplatform.com`;

    if (!ws.hydrated) return <div className="h-64 animate-pulse rounded-xl bg-neutral-900" aria-busy="true" aria-label="Loading gym admin" />;

    const onSave = () => { ws.save(); syncTenant(ws.draft); };
    const onPlan = (id: GymPlanId, billing: BillingCycle) => ws.changePlan(id, billing);

    return (
        <div className="mx-auto max-w-7xl space-y-5 text-neutral-100">
            <GymOverviewHeader user={user} subscription={ws.subscription} theme={ws.savedTheme} onJump={setTab} onLogout={logout} />
            <div role="tablist" aria-label="Gym admin sections" className="flex gap-1 border-b border-white/10">
                {TABS.map((t) => (
                    <button key={t.id} role="tab" id={`tab-${t.id}`} aria-selected={tab === t.id} aria-controls={`panel-${t.id}`} onClick={() => setTab(t.id)}
                        className={`relative px-4 py-2.5 text-sm transition-colors ${tab === t.id ? "text-white" : "text-neutral-500 hover:text-neutral-200"}`}>
                        {t.label}{tab === t.id && <motion.span layoutId="gym-tab" className="absolute inset-x-2 -bottom-px h-0.5 rounded bg-white" />}
                    </button>
                ))}
            </div>
            <AnimatePresence mode="wait">
                <motion.div key={tab} role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
                    {tab === "plans" && <PlansManager subscription={ws.subscription} onChange={onPlan} />}
                    {tab === "design" && <DesignConfigurator draft={ws.draft} onChange={ws.setDraft} flags={ws.subscription.flags} name={user.business_name} host={previewHost} dirty={ws.dirty} onSave={onSave} onReset={ws.reset} onUpgrade={() => setTab("plans")} />}
                    {tab === "chat" && <SubAdminChat tickets={ws.tickets} setTickets={ws.setTickets} />}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}