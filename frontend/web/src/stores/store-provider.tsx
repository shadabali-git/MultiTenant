"use client";
import { createContext, useContext, useRef, type ReactNode } from "react";
import { useStore } from "zustand";
import { createTenantStore, type TenantStore } from "./tenant";

export const TenantStoreContext = createContext<TenantStore | null>(null);

export const TenantStoreProvider = ({ children }: { children: ReactNode }) => {
  const storeRef = useRef<TenantStore>(null);
  if (!storeRef.current) {
    storeRef.current = createTenantStore();
  }

  return (
    <TenantStoreContext.Provider value={storeRef.current}>
      {children}
    </TenantStoreContext.Provider>
  );
};

// Custom hook to use the store safely
export const useTenantStore = <T,>(selector: (store: any) => T): T => {
  const context = useContext(TenantStoreContext);
  if (!context) throw new Error("useTenantStore must be used within TenantStoreProvider");
  return useStore(context, selector);
};