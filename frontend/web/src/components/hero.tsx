"use client";
import { useEffect, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Lock, ShieldCheck } from "lucide-react";
import { getVertical, type TabSelection, type VerticalId } from "@/lib/data";
import { useWorkspace } from "@/lib/workspace-context";
import { VerticalTabs } from "./vertical-tabs";

const PREVIEW_CYCLE: Exclude<VerticalId, "all">[] = [
  "gym",
  "school",
  "ecommerce",
];
const AUTO_CYCLE_MS = 2000;
const PAUSE_DURATION_MS = 5 * 60 * 1000;
const HEADING_CYCLE: VerticalId[] = ["gym", "school", "ecommerce"];
const HEADING_WORDS: Record<VerticalId, string> = {
  gym: "Fitness Gym",
  school:"School & College",
  ecommerce: "Ecommerce Store",
};
// 5 minutes

export function Hero() {
  const { vertical, setVertical, openOnboarding } = useWorkspace();
  const [previewVertical, setPreviewVertical] =
    useState<Exclude<VerticalId, "all">>(vertical);
  const [pauseUntil, setPauseUntil] = useState<number>(0);
  const isVerticalId = (value: TabSelection): value is VerticalId =>
    PREVIEW_CYCLE.includes(value as VerticalId);

  const [headingVertical, setHeadingVertical] = useState<VerticalId>(vertical);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeadingVertical((prev) => {
        const nextIdx = (HEADING_CYCLE.indexOf(prev) + 1) % HEADING_CYCLE.length;
        return HEADING_CYCLE[nextIdx];
      });
    }, 3000);

    return () => window.clearInterval(timer);
  }, []);

  const pauseForFiveMinutes = () => {
    setPauseUntil(Date.now() + PAUSE_DURATION_MS);
  };

  useEffect(() => {
    const advancePreview = () => {
      setPreviewVertical((current) => {
        const index = PREVIEW_CYCLE.indexOf(current);
        return PREVIEW_CYCLE[(index + 1) % PREVIEW_CYCLE.length];
      });
    };

    const remainingPauseMs = pauseUntil - Date.now();

    // Still inside the 5-minute user-interaction cooldown: wait until it ends.
    if (remainingPauseMs > 0) {
      const resumeTimer = window.setTimeout(() => {
        advancePreview();
      }, remainingPauseMs);

      return () => window.clearTimeout(resumeTimer);
    }

    // Idle mode: auto-cycle the right-hand preview every 2 seconds.
    const intervalId = window.setInterval(advancePreview, AUTO_CYCLE_MS);
    return () => window.clearInterval(intervalId);
  }, [pauseUntil]);

  const leftVertical = getVertical(vertical);
  const rightVertical = getVertical(previewVertical);
  const t = rightVertical.tenant;

  const handleSelectVertical = (next: TabSelection) => {
    if (!isVerticalId(next)) return;
    setVertical(next);
    setPreviewVertical(next);
    pauseForFiveMinutes();

  };

  return (
    <section
      id="top"
      onPointerDown={pauseForFiveMinutes}
      className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-24 pt-36 lg:grid-cols-[1.05fr_1fr]"
      style={{ "--accent": leftVertical.accent } as CSSProperties}
    >
      <div>
        <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-mute backdrop-blur-md">
          <ShieldCheck size={14} className="text-[var(--accent)]" />
          Your own subdomain in minutes. Every business fully separate.
        </p>
        <h1 className="mt-6 text-balance text-5xl font-instrument font-semibold leading-[1.08] tracking-tight sm:text-6xl">
          A Branded Workspace For Every{" "}
          <span className="relative inline-grid overflow-hidden align-baseline text-[var(--accent)]">
            {/* Invisible spacer sized to the longest word so line wrapping stays steady */}
            <span className="col-start-1 row-start-1 invisible whitespace-nowrap" aria-hidden="true">
              Educational Institution
            </span>

            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={headingVertical}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="col-start-1 row-start-1 whitespace-nowrap"
              >
                {HEADING_WORDS[headingVertical]}
              </motion.span>
            </AnimatePresence>
          </span>
        </h1>
        <p className="mt-5 max-w-lg text-lg text-mute font-instrument">
          Choose a vertical and a plan. Atlas sets up your own address, your own
          members, students or customers, and only the tools your plan includes.
        </p>
        <div className="mt-8">
          <VerticalTabs
            id="hero"
            value={vertical}
            onChange={handleSelectVertical}
          />
        </div>
        <AnimatePresence mode="wait">
          <motion.p
            key={leftVertical.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="mt-4 min-h-6 text-sm text-white/70"
          >
            {leftVertical.pitch}
          </motion.p>
        </AnimatePresence>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={() => openOnboarding()}
            className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-black transition hover:brightness-110"
          >
            Launch my {leftVertical.label.toLowerCase()} workspace
          </button>
          <a
            href="#architecture"
            className="rounded-full border border-white/10 px-6 py-3 text-sm hover:bg-white/5"
          >
            See how it works
          </a>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
        style={{ "--preview-accent": rightVertical.accent } as CSSProperties}
        className="relative rounded-2xl border border-white/10 bg-ink-900/70 shadow-[0_40px_120px_-30px_var(--preview-accent)] backdrop-blur-md"
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <div className="flex gap-1.5" aria-hidden>
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-2.5 rounded-full bg-white/15" />
            ))}
          </div>
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md bg-black/30 px-3 py-1 font-mono text-xs">
            <Lock
              size={11}
              className="shrink-0 text-[var(--preview-accent)]"
            />
            <AnimatePresence mode="wait">
              <motion.span
                key={t.host}
                initial={{ opacity: 0, x: 6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="truncate"
              >
                {t.host}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={rightVertical.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="space-y-5 p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-[var(--preview-accent)]/15 text-[var(--preview-accent)]">
                  <rightVertical.icon size={20} />
                </span>
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-xs text-mute">Tenant workspace</p>
                </div>
              </div>
              <span className="rounded-full border border-[var(--preview-accent)]/40 bg-[var(--preview-accent)]/10 px-2.5 py-1 text-xs font-medium text-[var(--preview-accent)]">
                {t.fullTier} · Active
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {t.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                >
                  <p className="text-2xl font-semibold tabular-nums">
                    {s.value}
                  </p>
                  <p className="text-xs text-mute">{s.label}</p>
                </div>
              ))}
            </div>
            <div>
              <p className="mb-2 text-xs text-mute">
                Accounts in this workspace
              </p>
              <ul className="divide-y divide-white/10 rounded-xl border border-white/10">
                {t.users.map((u) => (
                  <li
                    key={u.email}
                    className="flex items-center justify-between gap-3 px-3 py-2.5 text-sm"
                  >
                    <span className="min-w-0">
                      <span className="block truncate">{u.name}</span>
                      <span className="block truncate font-mono text-xs text-mute">
                        {u.email}
                      </span>
                    </span>
                    <span className="shrink-0 rounded-md bg-white/5 px-2 py-0.5 text-xs text-mute">
                      {u.role}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="rounded-xl bg-[var(--preview-accent)]/10 p-3 text-xs leading-relaxed text-white/80">
              <span className="font-mono text-[var(--preview-accent)]">
                sam.rao@mail.com
              </span>{" "}
              also has accounts in the other workspaces. Each one is separate, so
              the same email can join any number of businesses without clashing.
            </p>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}