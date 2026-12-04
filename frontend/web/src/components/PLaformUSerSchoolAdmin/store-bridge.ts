'use client';

import { useAuthStore } from '@/store/auth.store';
import type { PlatformUserSession } from './types';

export const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export function useSchoolSession() {
  const user = useAuthStore((s) => s.user) as unknown as PlatformUserSession | null;
  const accessToken = useAuthStore((s) => s.accessToken);
  const logout = useAuthStore((s) => s.logout);
  return { user, accessToken, logout };
}

export function useTenantSync() {
  return (...args: any[]) => {};
}
