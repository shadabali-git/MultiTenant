"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { DEFAULT_THEME, MODULES, PLANS, planById } from "./constants";
import type { BillingCycle, GymFeatureFlags, GymPlanId, GymSubscription, GymTheme, PlatformUserSession, SubscriptionStatus, Ticket } from "./types";

interface Persisted { subscription: GymSubscription; theme: GymTheme; tickets: Ticket[] }
const storageKey = (slug: string) => `gym-admin:${slug}`;
const STATUSES: SubscriptionStatus[] = ["active", "trialing", "past_due", "canceled"];

export const sanitizeModules = (theme: GymTheme, flags: GymFeatureFlags): GymTheme => ({
    ...theme,
    modules: Object.fromEntries(MODULES.map((m) => [m.key, flags[m.requires] ? theme.modules[m.key] : false])) as GymTheme["modules"],
});

function initial(user: PlatformUserSession): Persisted {
    const plan = PLANS.find((p) => p.name === user.subscription?.plan_name || p.id === user.subscription?.plan_name?.toLowerCase()) ?? PLANS[0];
    const status = STATUSES.find((s) => s === user.subscription?.status) ?? "active";
    return {
        subscription: { plan_id: plan.id, plan_name: plan.name, billing: "monthly", status, flags: plan.flags },
        theme: sanitizeModules(DEFAULT_THEME, plan.flags),
        tickets: [],
    };
}

export function useGymWorkspace(user: PlatformUserSession) {
    const [state, setState] = useState<Persisted>(() => initial(user));
    const [draft, setDraft] = useState<GymTheme>(state.theme);
    const [hydrated, setHydrated] = useState(false);
    const key = storageKey(user.slug || user.id);

    useEffect(() => {
        try {
            const raw = localStorage.getItem(key);
            if (raw) {
                const saved = JSON.parse(raw) as Persisted;
                setState(saved);
                setDraft(saved.theme);
            }
        } catch { /* corrupted storage: keep defaults */ }
        setHydrated(true);
    }, [key]);

    useEffect(() => {
        if (!hydrated) return;
        try { localStorage.setItem(key, JSON.stringify(state)); } catch { /* storage full or blocked */ }
    }, [state, hydrated, key]);

    const dirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(state.theme), [draft, state.theme]);
    const save = useCallback(() => setState((s) => ({ ...s, theme: draft })), [draft]);
    const reset = useCallback(() => setDraft(sanitizeModules(DEFAULT_THEME, state.subscription.flags)), [state.subscription.flags]);

    const changePlan = useCallback((id: GymPlanId, billing: BillingCycle) => {
        const plan = planById(id);
        setState((s) => ({
            ...s,
            subscription: { ...s.subscription, plan_id: plan.id, plan_name: plan.name, billing, status: "active", flags: plan.flags },
            theme: sanitizeModules(s.theme, plan.flags),
        }));
        setDraft((d) => sanitizeModules(d, plan.flags));
    }, []);

    const setTickets = useCallback((updater: (t: Ticket[]) => Ticket[]) => setState((s) => ({ ...s, tickets: updater(s.tickets) })), []);

    return { hydrated, subscription: state.subscription, savedTheme: state.theme, draft, setDraft, dirty, save, reset, changePlan, tickets: state.tickets, setTickets };
}