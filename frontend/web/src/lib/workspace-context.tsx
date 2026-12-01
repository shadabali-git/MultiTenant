"use client";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { MotionConfig } from "framer-motion";
import { OnboardingDialog } from "@/components/onboarding-dialog";
import type { VerticalId } from "@/lib/data";

interface OpenOptions { vertical?: VerticalId; planId?: string }
interface WorkspaceCtx {
  vertical: VerticalId;
  setVertical: (v: VerticalId) => void;
  openOnboarding: (o?: OpenOptions) => void;
}
const Ctx = createContext<WorkspaceCtx | null>(null);

export function useWorkspace(): WorkspaceCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error("useWorkspace must be used inside WorkspaceProvider");
  return c;
}

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [vertical, setVertical] = useState<VerticalId>("gym");
  const [open, setOpen] = useState(false);
  const [planId, setPlanId] = useState<string | undefined>();

  const openOnboarding = useCallback((o?: OpenOptions) => {
    if (o?.vertical) setVertical(o.vertical);
    setPlanId(o?.planId);
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ vertical, setVertical, openOnboarding }), [vertical, openOnboarding]);

  return (
    <MotionConfig reducedMotion="user">
      <Ctx.Provider value={value}>
        {children}
        <OnboardingDialog open={open} onClose={close} vertical={vertical} onVerticalChange={setVertical} planId={planId} />
      </Ctx.Provider>
    </MotionConfig>
  );
}