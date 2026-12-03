"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GymAdminNotice } from "./gym-admin-guard";
import { GymNavbar } from "./gym-navbar";
import { MembersOverview } from "./members-overview";
import { PlansManager } from "./plans-manager";
import { DesignConfigurator } from "./design-configurator";
import { SubAdminChat } from "./sub-admin-chat";
import { ProfilePanel } from "./profile-panel";
import { useGymSession, useTenantSync } from "./store-bridge";
import { useGymWorkspace } from "./use-gym-workspace";
import { planById } from "./constants";
import type { AdminTab, BillingCycle, GymPlanId, PlatformUserSession } from "./types";

interface Props { signInHref?: string; switchHref?: string }

export default function PlatformUserGymAdmin({ signInHref = "/login", switchHref = "/admin" }: Props) {
    const { user, logout } = useGymSession();
    if (!user || user.vertical !== "GYM") return <GymAdminNotice user={user} signInHref={signInHref} switchHref={switchHref} logout={logout} />;
    return <GymWorkspace user={user} logout={logout} />;
}

function GymWorkspace({ user, logout }: { user: PlatformUserSession; logout: () => void }) {
    const ws = useGymWorkspace(user);
    const syncTenant = useTenantSync();
    const [tab, setTab] = useState<AdminTab>("members");
    const defaultHost = `${user.slug}.saasplatform.com`;
    const liveHost = ws.savedTheme.customDomain.trim() || defaultHost;
    const previewHost = ws.draft.customDomain.trim() || defaultHost;

    const onSave = () => { ws.save(); syncTenant(ws.draft, { plan_name: ws.subscription.plan_name, flags: ws.subscription.flags }); };
    const onPlan = (id: GymPlanId, billing: BillingCycle) => {
        const plan = planById(id);
        ws.changePlan(id, billing);
        syncTenant(ws.savedTheme, { plan_name: plan.name, flags: plan.flags });
    };

    return (
        <div className="text-neutral-100">
            <GymNavbar businessName={user.business_name} tab={tab} onTab={setTab} onLogout={logout} />
            <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
                {!ws.hydrated ? (
                    <div className="h-64 animate-pulse rounded-xl bg-neutral-900" aria-busy="true" aria-label="Loading gym admin" />
                ) : (
                    <AnimatePresence mode="wait">
                        <motion.div key={tab} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
                            {tab === "members" && <MembersOverview tenantId={user.id} host={liveHost} />}
                            {tab === "plans" && <PlansManager subscription={ws.subscription} onChange={onPlan} />}
                            {tab === "design" && <DesignConfigurator draft={ws.draft} onChange={ws.setDraft} flags={ws.subscription.flags} name={user.business_name} host={previewHost} dirty={ws.dirty} onSave={onSave} onReset={ws.reset} onUpgrade={() => setTab("plans")} />}
                            {tab === "chat" && <SubAdminChat tickets={ws.tickets} setTickets={ws.setTickets} />}
                            {tab === "profile" && <ProfilePanel user={user} subscription={ws.subscription} host={liveHost} />}
                        </motion.div>
                    </AnimatePresence>
                )}
            </main>
        </div>
    );
}