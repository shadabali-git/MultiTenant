"use client";
import type { GymSubscription, PlatformUserSession } from "./types";
import { formatMembers } from "./constants";
import { Badge, Card } from "./ui";

interface Props { user: PlatformUserSession; subscription: GymSubscription; host: string }
const statusTone = { active: "good", trialing: "info", past_due: "warn", canceled: "bad" } as const;

export function ProfilePanel({ user, subscription, host }: Props) {
    const rows: [string, React.ReactNode][] = [
        ["Business name", user.business_name], ["Owner email", user.email], ["Vertical", <Badge key="v">GYM</Badge>],
        ["Subdomain slug", <span key="s" className="font-mono">{user.slug}</span>],
        ["Live address", <a key="h" href={`https://${host}`} target="_blank" rel="noreferrer" className="font-mono underline-offset-4 hover:underline">{host}</a>],
        ["Plan", `${subscription.plan_name} · ${subscription.billing}`],
        ["Subscription", <Badge key="st" tone={statusTone[subscription.status]}>{subscription.status.replace("_", " ")}</Badge>],
        ["Member limit", formatMembers(subscription.flags.max_members)], ["Account ID", <span key="id" className="font-mono text-xs">{user.id}</span>],
    ];
    return (
        <div className="max-w-2xl">
            <Card title="Profile" hint="Your gym account and workspace details.">
                <dl className="divide-y divide-white/10">
                    {rows.map(([k, v]) => (
                        <div key={k} className="flex items-center justify-between gap-4 py-3 text-sm"><dt className="text-neutral-500">{k}</dt><dd className="min-w-0 truncate text-right text-neutral-100">{v}</dd></div>
                    ))}
                </dl>
            </Card>
        </div>
    );
}