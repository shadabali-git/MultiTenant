"use client";
import { useEffect, useRef, useState } from "react";
import { CATEGORIES, PRIORITIES, STATUS_LABEL, SUB_ADMIN_REPLY, categoryLabel } from "./constants";
import type { Ticket, TicketCategory, TicketMessage, TicketPriority, TicketStatus } from "./types";
import { Badge, Card, Field, btnGhost, btnPrimary, inputCls } from "./ui";

interface Props { tickets: Ticket[]; setTickets: (u: (t: Ticket[]) => Ticket[]) => void }
const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
const fmt = (iso: string) => new Date(iso).toLocaleString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const statusTone: Record<TicketStatus, "info" | "warn" | "good"> = { open: "info", in_review: "warn", resolved: "good" };
const prioTone: Record<TicketPriority, "neutral" | "info" | "bad"> = { low: "neutral", normal: "info", urgent: "bad" };

export function SubAdminChat({ tickets, setTickets }: Props) {
    const [selected, setSelected] = useState<string | null>(null);
    const [category, setCategory] = useState<TicketCategory>("technical");
    const [priority, setPriority] = useState<TicketPriority>("normal");
    const [subject, setSubject] = useState("");
    const [body, setBody] = useState("");
    const timers = useRef<number[]>([]);
    const endRef = useRef<HTMLDivElement>(null);
    const active = tickets.find((t) => t.id === selected) ?? null;

    useEffect(() => () => timers.current.forEach(window.clearTimeout), []);
    useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [active?.messages.length]);

    const msg = (role: TicketMessage["role"], text: string): TicketMessage => ({ id: uid(), role, body: text, at: new Date().toISOString() });

    /** Swap the simulated reply below for a POST to your support API when it is ready. */
    const scheduleReply = (ticketId: string, cat: TicketCategory) => {
        const id = window.setTimeout(() => {
            setTickets((all) => all.map((t) => t.id === ticketId ? { ...t, status: t.status === "resolved" ? t.status : "in_review", messages: [...t.messages, msg("sub_admin", SUB_ADMIN_REPLY[cat])] } : t));
        }, 1400);
        timers.current.push(id);
    };

    const send = () => {
        const text = body.trim();
        if (!text) return;
        if (active) {
            setTickets((all) => all.map((t) => t.id === active.id ? { ...t, status: t.status === "resolved" ? "open" : t.status, messages: [...t.messages, msg("gym_owner", text)] } : t));
            scheduleReply(active.id, active.category);
        } else {
            const t: Ticket = { id: uid(), subject: subject.trim() || text.slice(0, 48), category, priority, status: "open", messages: [msg("gym_owner", text)] };
            setTickets((all) => [t, ...all]);
            setSelected(t.id);
            scheduleReply(t.id, category);
        }
        setBody(""); setSubject("");
    };
    const resolve = () => active && setTickets((all) => all.map((t) => t.id === active.id ? { ...t, status: "resolved" } : t));

    return (
        <div className="grid gap-4 lg:grid-cols-[18rem_minmax(0,1fr)]">
            <Card title="Your tickets" action={<button onClick={() => setSelected(null)} className="text-xs text-neutral-300 underline underline-offset-4 hover:text-white">New ticket</button>}>
                {tickets.length === 0 ? <p className="text-sm text-neutral-500">No tickets yet. Describe an issue and the Sub-Admin will pick it up.</p> : (
                    <ul className="-mx-2 space-y-1">
                        {tickets.map((t) => (
                            <li key={t.id}>
                                <button onClick={() => setSelected(t.id)} aria-current={t.id === selected} className={`w-full rounded-lg px-2 py-2 text-left transition-colors ${t.id === selected ? "bg-white/10" : "hover:bg-white/5"}`}>
                                    <p className="truncate text-sm text-neutral-100">{t.subject}</p>
                                    <div className="mt-1.5 flex flex-wrap gap-1.5"><Badge tone={statusTone[t.status]}>{STATUS_LABEL[t.status]}</Badge><Badge tone={prioTone[t.priority]}>{t.priority}</Badge></div>
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </Card>

            <Card title={active ? active.subject : "Report an issue"} hint={active ? categoryLabel(active.category) : "Choose a category and priority so it reaches the right person."}
                action={active && <div className="flex items-center gap-2"><Badge tone={statusTone[active.status]}>{STATUS_LABEL[active.status]}</Badge>{active.status !== "resolved" && <button onClick={resolve} className={btnGhost}>Mark resolved</button>}</div>}>
                {active ? (
                    <div className="mb-4 max-h-96 space-y-3 overflow-y-auto pr-1" role="log" aria-live="polite">
                        {active.messages.map((m) => (
                            <div key={m.id} className={`flex flex-col ${m.role === "gym_owner" ? "items-end" : "items-start"}`}>
                                <div className={`max-w-[85%] rounded-xl px-3.5 py-2 text-sm ${m.role === "gym_owner" ? "bg-neutral-100 text-neutral-950" : "bg-white/5 text-neutral-100"}`}>{m.body}</div>
                                <p className="mt-1 text-[11px] text-neutral-500">{m.role === "gym_owner" ? "Gym Owner" : "Sub-Admin"} · {fmt(m.at)}</p>
                            </div>
                        ))}
                        <div ref={endRef} />
                    </div>
                ) : (
                    <div className="mb-4 grid gap-3 sm:grid-cols-3">
                        <Field label="Subject"><input className={inputCls} value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Short summary" maxLength={80} /></Field>
                        <Field label="Category"><select className={inputCls} value={category} onChange={(e) => setCategory(e.target.value as TicketCategory)}>{CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}</select></Field>
                        <Field label="Priority"><select className={inputCls} value={priority} onChange={(e) => setPriority(e.target.value as TicketPriority)}>{PRIORITIES.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}</select></Field>
                    </div>
                )}
                <div className="flex gap-2">
                    <textarea aria-label="Message" rows={2} value={body} onChange={(e) => setBody(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
                        placeholder={active ? "Write a reply" : "Describe what is happening"} className={`${inputCls} resize-none`} />
                    <button onClick={send} disabled={!body.trim()} className={`${btnPrimary} self-end`}>Send</button>
                </div>
            </Card>
        </div>
    );
}