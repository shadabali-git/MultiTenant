"use client";
import { useCallback, useContext } from "react";
// Adjust these two paths to where your files live. This is the only file that imports your stores.
import { usePlatformAuthStore, API_BASE } from "@/stores/platform-auth";
import { TenantStoreContext } from "@/stores/store-provider";
import type { SchoolTheme, PlatformUserSession } from "./types";

export { API_BASE };

export function useSchoolSession() {
  const user = usePlatformAuthStore((s) => s.user) as PlatformUserSession | null;
  const accessToken = usePlatformAuthStore((s) => s.accessToken);
  const logout = usePlatformAuthStore((s) => s.logout);
  return { user, accessToken, logout };
}

/**
 * Copies the saved colors into the tenant store when a TenantStoreProvider is mounted.
 * Reads the context directly, so it does nothing (and never throws) when there is no provider.
 */
export function useTenantSync() {
  const store = useContext(TenantStoreContext);
  return useCallback((theme: SchoolTheme) => {
    store?.getState().setTheme({ primary: theme.accent, secondary: theme.surface });
  }, [store]);
}
