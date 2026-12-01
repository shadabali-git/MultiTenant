"use client";
import { Lock } from "lucide-react";
import { ACCENTS, CARDS, DENSITIES, FONTS, HEROES, MODULES, SURFACES } from "./constants";
import { GymPreview } from "./gym-preview";
import type { GymFeatureFlags, GymTheme } from "./types";
import { Badge, Card, Field, Segmented, Toggle, btnGhost, btnPrimary, inputCls } from "./ui";

interface Props {
    draft: GymTheme; onChange: (t: GymTheme) => void; flags: GymFeatureFlags; name: string; host: string;
    dirty: boolean; onSave: () => void; onReset: () => void; onUpgrade: () => void;
}
const HEX = /^#[0-9a-fA-F]{6}$/;

export function DesignConfigurator({ draft, onChange, flags, name, host, dirty, onSave, onReset, onUpgrade }: Props) {
    const set = <K extends keyof GymTheme>(k: K, v: GymTheme[K]) => onChange({ ...draft, [k]: v });
    const swatch = (hex: string, active: boolean, label: string, onPick: () => void) => (
        <button key={hex} type="button" aria-label={label} aria-pressed={active} onClick={onPick}
            className={`size-7 rounded-full border transition-transform hover:scale-105 ${active ? "ring-2 ring-white ring-offset-2 ring-offset-neutral-900" : "border-white/15"}`} style={{ background: hex }} />
    );
    return (
        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <div className="space-y-4">
                <Card title="Colors" hint="Presets or any hex value.">
                    <p className="mb-2 text-xs text-neutral-400">Accent</p>
                    <div className="flex flex-wrap items-center gap-2">
                        {ACCENTS.map((a) => swatch(a, draft.accent.toLowerCase() === a, `Accent ${a}`, () => set("accent", a)))}
                        <input type="color" aria-label="Custom accent color" value={HEX.test(draft.accent) ? draft.accent : "#ff7a45"} onChange={(e) => set("accent", e.target.value)} className="size-7 cursor-pointer rounded-full border border-white/15 bg-transparent p-0" />
                        <input aria-label="Accent hex" value={draft.accent} onChange={(e) => set("accent", e.target.value)} className={`${inputCls} w-28 font-mono`} maxLength={7} />
                    </div>
                    <p className="mb-2 mt-4 text-xs text-neutral-400">Surface</p>
                    <div className="flex flex-wrap gap-2">
                        {SURFACES.map((s) => (
                            <button key={s.hex} type="button" aria-pressed={draft.surface === s.hex} onClick={() => set("surface", s.hex)}
                                className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs transition-colors ${draft.surface === s.hex ? "border-white/40 text-white" : "border-white/10 text-neutral-400"}`}>
                                <span className="size-3.5 rounded-full border border-white/20" style={{ background: s.hex }} />{s.name}
                            </button>
                        ))}
                    </div>
                </Card>

                <Card title="Style">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Segmented label="Typography" value={draft.font} options={FONTS} onChange={(v) => set("font", v)} />
                        <Segmented label="Layout density" value={draft.density} options={DENSITIES} onChange={(v) => set("density", v)} />
                        <Segmented label="Hero style" value={draft.heroStyle} options={HEROES} onChange={(v) => set("heroStyle", v)} />
                        <Segmented label="Card style" value={draft.cardStyle} options={CARDS} onChange={(v) => set("cardStyle", v)} />
                    </div>
                </Card>

                <Card title="Brand & domain">
                    <div className="grid gap-3 sm:grid-cols-2">
                        <Field label="Tagline"><input className={inputCls} value={draft.tagline} onChange={(e) => set("tagline", e.target.value)} maxLength={60} /></Field>
                        <Field label="Banner text"><input className={inputCls} value={draft.bannerText} onChange={(e) => set("bannerText", e.target.value)} maxLength={80} /></Field>
                        <Field label="Logo URL"><input className={inputCls} value={draft.logoUrl} onChange={(e) => set("logoUrl", e.target.value)} placeholder="https://" inputMode="url" /></Field>
                        <Field label="Custom domain"><input className={inputCls} value={draft.customDomain} onChange={(e) => set("customDomain", e.target.value.trim())} placeholder="www.yourgym.com" /></Field>
                    </div>
                    <p className="mt-2 text-xs text-neutral-500">Subdomain: <span className="font-mono">{host}</span>. Custom domains are verified by the Sub-Admin.</p>
                </Card>

                <Card title="Website features" hint={`Your plan allows up to ${flags.max_members >= 100000 ? "unlimited" : flags.max_members} members.`}>
                    <ul className="divide-y divide-white/10">
                        {MODULES.map((m) => {
                            const locked = !flags[m.requires];
                            return (
                                <li key={m.key} className="flex items-center justify-between gap-3 py-3">
                                    <div className="min-w-0">
                                        <p className={`text-sm ${locked ? "text-neutral-500" : "text-neutral-100"}`}>{m.label}</p>
                                        <p className="text-xs text-neutral-500">{m.desc}</p>
                                    </div>
                                    {locked ? (
                                        <div className="flex shrink-0 items-center gap-2"><Badge tone="warn"><Lock size={11} className="mr-1" />{m.minPlan}+</Badge><button onClick={onUpgrade} className="text-xs text-neutral-300 underline underline-offset-4 hover:text-white">Upgrade</button></div>
                                    ) : (
                                        <Toggle label={m.label} checked={draft.modules[m.key]} onChange={(v) => set("modules", { ...draft.modules, [m.key]: v })} />
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </Card>

                <div className="flex items-center gap-2">
                    <button onClick={onSave} disabled={!dirty} className={btnPrimary}>Save changes</button>
                    <button onClick={onReset} className={btnGhost}>Reset to default</button>
                    {dirty && <span className="text-xs text-amber-300">Unsaved changes</span>}
                </div>
            </div>

            <div className="xl:sticky xl:top-4 xl:self-start">
                <p className="mb-2 text-xs text-neutral-400">Live preview</p>
                <GymPreview theme={draft} flags={flags} name={name} host={host} />
            </div>
        </div>
    );
}