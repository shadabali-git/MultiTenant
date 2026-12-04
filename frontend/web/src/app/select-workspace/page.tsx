'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { getDashboardPath } from '@/lib/auth-routing';
import { authService, type VerticalType } from '@/services/auth.service';
import { useAuthStore } from '@/store/auth.store';

const VERTICAL_BADGE: Record<VerticalType, string> = {
    GYM: 'Gym & Fitness',
    SCHOOL: 'School',
    ECOMMERCE: 'E-Commerce',
};

export default function SelectWorkspacePage() {
    const router = useRouter();
    const selectionToken = useAuthStore((s) => s.selectionToken);
    const availableWorkspaces = useAuthStore((s) => s.availableWorkspaces);
    const setSession = useAuthStore((s) => s.setSession);
    const clearWorkspaceSelection = useAuthStore((s) => s.clearWorkspaceSelection);
    const _hasHydrated = useAuthStore((s) => s._hasHydrated);

    const [selectingId, setSelectingId] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const isNavigatingRef = useRef(false);

    useEffect(() => {
        if (!_hasHydrated) return;
        if (isNavigatingRef.current) return;
        if (!selectionToken || availableWorkspaces.length === 0) {
            router.replace('/login');
        }
    }, [_hasHydrated, selectionToken, availableWorkspaces.length, router]);

    const handleSelect = async (workspaceId: string) => {
        if (!selectionToken) return;

        setError(null);
        setSelectingId(workspaceId);

        try {
            const res = await authService.selectWorkspace(selectionToken, workspaceId);
            isNavigatingRef.current = true;
            setSession({
                accessToken: res.access_token,
                refreshToken: res.refresh_token,
                user: res.user,
            });
            router.push(getDashboardPath(res.user));
        } catch (err) {
            const message =
                err instanceof Error ? err.message : 'Workspace selection failed or expired';
            setError(message);
            setSelectingId(null);
        }
    };

    if (!_hasHydrated || (!isNavigatingRef.current && (!selectionToken || availableWorkspaces.length === 0))) {
        return null;
    }

    return (
        <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center px-4 py-12">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h1 className="text-2xl font-semibold text-gray-900">Choose a workspace</h1>
                <p className="mt-1 text-sm text-gray-600">
                    Your account manages multiple businesses. Select one to continue.
                </p>

                {error && (
                    <div
                        role="alert"
                        className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                    >
                        {error}{' '}
                        <button
                            type="button"
                            onClick={() => {
                                clearWorkspaceSelection();
                                router.push('/login');
                            }}
                            className="font-medium underline"
                        >
                            Back to login
                        </button>
                    </div>
                )}

                <div className="mt-6 space-y-3">
                    {availableWorkspaces.map((ws) => {
                        const isSelecting = selectingId === ws.id;
                        return (
                            <button
                                key={ws.id}
                                type="button"
                                disabled={Boolean(selectingId)}
                                onClick={() => handleSelect(ws.id)}
                                className="flex w-full items-center justify-between rounded-lg border border-gray-200 p-4 text-left transition hover:border-gray-900 hover:bg-gray-50 disabled:opacity-50"
                            >
                                <div>
                                    <div className="font-medium text-gray-900">{ws.business_name}</div>
                                    <div className="mt-0.5 text-xs text-gray-500">/{ws.slug}</div>
                                </div>
                                <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700">
                                    {isSelecting ? 'Opening...' : VERTICAL_BADGE[ws.business_type]}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </main>
    );
}