"use client";
import type { AdminTab, GymSubscription, GymTheme, PlatformUserSession } from "./types";
import { Badge, btnGhost } from "./ui";

interface Props { user: PlatformUserSession; subscription: GymSubscription; theme: GymTheme; onJump: (t: AdminTab) => void; onLogout: () => void }
const statusTone = { active: "good", trialing: "info", past_due: "warn", canceled: "bad" } as const;

export function GymOverviewHeader({ user, subscription, theme, onJump, onLogout }: Props) {
    const host = theme.customDomain.trim() || `${user.slug}.saasplatform.com`;
    const jumps: { tab: AdminTab; label: string }[] = [{ tab: "plans", label: "Plans & Features" }, { tab: "design", label: "Website & Design" }, { tab: "chat", label: "Sub-Admin Chat" }];
    return (
        <header className="rounded-xl border border-white/10 bg-neutral-900 p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                        <h1 className="truncate text-xl font-semibold text-neutral-50">{user.business_name}</h1>
                        <Badge tone="neutral">GYM</Badge>
                        <Badge tone={statusTone[subscription.status]}>{subscription.status.replace("_", " ")}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-neutral-400">{user.email}</p>
                </div>
                <button onClick={onLogout} className={btnGhost}>Sign out</button>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                <a href={`https://${host}`} target="_blank" rel="noreferrer" className="font-mono text-neutral-200 underline-offset-4 hover:underline">{host}</a>
                <span className="text-neutral-500">Plan: <span className="text-neutral-200">{subscription.plan_name}</span> · {subscription.billing}</span>
            </div>
            <nav aria-label="Quick actions" className="mt-4 flex flex-wrap gap-2">
                {jumps.map((j) => <button key={j.tab} onClick={() => onJump(j.tab)} className={btnGhost}>{j.label}</button>)}
            </nav>
        </header>
    );
}