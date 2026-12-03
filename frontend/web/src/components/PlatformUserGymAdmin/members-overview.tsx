"use client";
import { useMemo, useState } from "react";
import { Check, Copy, ExternalLink, Share2 } from "lucide-react";
import { useGymMembers } from "./members-data";
import { Badge, btnGhost, btnPrimary, inputCls } from "./ui";

type Filter = "all" | "active" | "inactive";
const date = (iso: string) => new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
const lastSeen = (iso: string | null) => {
    if (!iso) return "Never";
    const d = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
    return d <= 0 ? "Today" : `${d}d ago`;
};

function EmptyState({ host }: { host: string }) {
    const [copied, setCopied] = useState(false);
    const url = `https://${host}`;
    const copy = async () => {
        try { await navigator.clipboard.writeText(url); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch { /* clipboard blocked */ }
    };
    return (
        <div className="rounded-xl border border-white/10 bg-neutral-900 p-8 text-center sm:p-12">
            <span className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300"><span className="size-1.5 rounded-full bg-emerald-400" />Your gym is live on the internet</span>
            <h2 className="text-xl font-semibold text-neutral-50">No members yet</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-neutral-400">Share your domain with your members. As soon as someone signs up, they will appear here.</p>
            <div className="mx-auto mt-6 flex max-w-md items-center gap-2 rounded-lg border border-white/10 bg-neutral-950 p-1.5 pl-3">
                <span className="min-w-0 flex-1 truncate text-left font-mono text-sm text-neutral-100">{host}</span>
                <button onClick={copy} className={btnPrimary} aria-live="polite">{copied ? <span className="flex items-center gap-1.5"><Check size={14} />Copied</span> : <span className="flex items-center gap-1.5"><Copy size={14} />Copy</span>}</button>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
                <a href={url} target="_blank" rel="noreferrer" className={`${btnGhost} flex items-center gap-1.5`}><ExternalLink size={14} />Open site</a>
                <a href={`https://wa.me/?text=${encodeURIComponent(`Join us online: ${url}`)}`} target="_blank" rel="noreferrer" className={`${btnGhost} flex items-center gap-1.5`}><Share2 size={14} />Share on WhatsApp</a>
            </div>
        </div>
    );
}

export function MembersOverview({ tenantId, host }: { tenantId: string; host: string }) {
    const { members, loading, error } = useGymMembers(tenantId);
    const [query, setQuery] = useState("");
    const [filter, setFilter] = useState<Filter>("all");

    const stats = useMemo(() => ({
        total: members.length, active: members.filter((m) => m.is_active).length,
        verified: members.filter((m) => m.email_verified).length, visited: members.filter((m) => m.visits_30d > 0).length,
    }), [members]);
    const rows = useMemo(() => {
        const q = query.trim().toLowerCase();
        return members.filter((m) => (filter === "all" || (filter === "active") === m.is_active) && (!q || m.full_name.toLowerCase().includes(q) || m.email.toLowerCase().includes(q)));
    }, [members, query, filter]);

    if (loading) return <div className="space-y-4" aria-busy="true" aria-label="Loading members"><div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{[0, 1, 2, 3].map((i) => <div key={i} className="h-24 animate-pulse rounded-xl bg-neutral-900" />)}</div><div className="h-72 animate-pulse rounded-xl bg-neutral-900" /></div>;
    if (error) return <p role="alert" className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">{error}</p>;
    if (members.length === 0) return <EmptyState host={host} />;

    const cards = [{ label: "Total members", value: stats.total }, { label: "Active", value: stats.active }, { label: "Email verified", value: stats.verified }, { label: "Visited (30 days)", value: stats.visited }];
    return (
        <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {cards.map((c) => <div key={c.label} className="rounded-xl border border-white/10 bg-neutral-900 p-4"><p className="text-xs text-neutral-500">{c.label}</p><p className="mt-2 text-3xl font-semibold tabular-nums text-neutral-50">{c.value}</p></div>)}
            </div>
            <section className="rounded-xl border border-white/10 bg-neutral-900">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-4">
                    <h2 className="text-sm font-semibold">Gym members <span className="ml-1 font-normal text-neutral-500">{rows.length} shown</span></h2>
                    <div className="flex flex-wrap gap-2">
                        <input type="search" aria-label="Search members" placeholder="Search name or email" value={query} onChange={(e) => setQuery(e.target.value)} className={`${inputCls} w-56`} />
                        <select aria-label="Filter by status" value={filter} onChange={(e) => setFilter(e.target.value as Filter)} className={`${inputCls} w-32`}>
                            <option value="all">All</option><option value="active">Active</option><option value="inactive">Inactive</option>
                        </select>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[44rem] text-left text-sm">
                        <thead className="text-xs text-neutral-500"><tr>{["Member", "Role", "Status", "Verified", "Joined", "Visits (30d)", "Last check-in"].map((h) => <th key={h} scope="col" className="px-4 py-2.5 font-medium">{h}</th>)}</tr></thead>
                        <tbody className="divide-y divide-white/5">
                            {rows.map((m) => (
                                <tr key={m.id} className="transition-colors hover:bg-white/[0.03]">
                                    <td className="px-4 py-3"><p className="text-neutral-100">{m.full_name}</p><p className="text-xs text-neutral-500">{m.email}</p></td>
                                    <td className="px-4 py-3 capitalize text-neutral-300">{m.role}</td>
                                    <td className="px-4 py-3"><Badge tone={m.is_active ? "good" : "neutral"}>{m.is_active ? "Active" : "Inactive"}</Badge></td>
                                    <td className="px-4 py-3"><Badge tone={m.email_verified ? "info" : "warn"}>{m.email_verified ? "Verified" : "Pending"}</Badge></td>
                                    <td className="px-4 py-3 text-neutral-400">{date(m.created_at)}</td>
                                    <td className="px-4 py-3 tabular-nums text-neutral-200">{m.visits_30d}</td>
                                    <td className="px-4 py-3 text-neutral-400">{lastSeen(m.last_check_in)}</td>
                                </tr>
                            ))}
                            {rows.length === 0 && <tr><td colSpan={7} className="px-4 py-10 text-center text-neutral-500">No members match your search.</td></tr>}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}