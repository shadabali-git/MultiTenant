'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { PlatformUserSession, WorkspaceSummary } from '@/services/auth.service';

interface AuthState {
    accessToken: string | null;
    refreshToken: string | null;
    user: PlatformUserSession | null;

    selectionToken: string | null;
    availableWorkspaces: WorkspaceSummary[];
    pendingVerifyUserId: string | null;

    _hasHydrated: boolean;
    setHasHydrated: (hydrated: boolean) => void;

    setSession: (payload: {
        accessToken: string;
        refreshToken: string;
        user: PlatformUserSession;
    }) => void;
    setWorkspaceSelection: (
        selectionToken: string,
        workspaces: WorkspaceSummary[],
    ) => void;
    clearWorkspaceSelection: () => void;
    setPendingVerifyUserId: (userId: string | null) => void;
    updateUser: (partial: Partial<PlatformUserSession>) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            accessToken: null,
            refreshToken: null,
            user: null,

            selectionToken: null,
            availableWorkspaces: [],
            pendingVerifyUserId: null,

            _hasHydrated: false,
            setHasHydrated: (hydrated) => set({ _hasHydrated: hydrated }),

            setSession: ({ accessToken, refreshToken, user }) =>
                set({
                    accessToken,
                    refreshToken,
                    user,
                    selectionToken: null,
                    availableWorkspaces: [],
                }),

            // Clear any previous active session when starting a new workspace selection
            setWorkspaceSelection: (selectionToken, workspaces) =>
                set({
                    accessToken: null,
                    refreshToken: null,
                    user: null,
                    selectionToken,
                    availableWorkspaces: workspaces,
                }),

            clearWorkspaceSelection: () =>
                set({
                    selectionToken: null,
                    availableWorkspaces: [],
                }),

            setPendingVerifyUserId: (userId) =>
                set({
                    pendingVerifyUserId: userId,
                }),

            updateUser: (partial) =>
                set((state) => ({
                    user: state.user ? { ...state.user, ...partial } : null,
                })),

            logout: () =>
                set({
                    accessToken: null,
                    refreshToken: null,
                    user: null,
                    selectionToken: null,
                    availableWorkspaces: [],
                    pendingVerifyUserId: null,
                }),
        }),
        {
            name: 'platform-auth-storage',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                accessToken: state.accessToken,
                refreshToken: state.refreshToken,
                user: state.user,
                selectionToken: state.selectionToken,
                availableWorkspaces: state.availableWorkspaces,
            }),
            onRehydrateStorage: () => (state) => {
                state?.setHasHydrated(true);
            },
        },
    ),
);