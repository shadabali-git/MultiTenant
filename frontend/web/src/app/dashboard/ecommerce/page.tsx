'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';

export default function DashboardEcommercePage() {
    const router = useRouter();
    const accessToken = useAuthStore((s) => s.accessToken);
    const user = useAuthStore((s) => s.user);
    const _hasHydrated = useAuthStore((s) => s._hasHydrated);

    useEffect(() => {
        if (!_hasHydrated) return;
        if (!accessToken || !user) {
            router.replace('/login');
        }
    }, [_hasHydrated, accessToken, user, router]);

    if (!_hasHydrated || !accessToken || !user) {
        return null;
    }

    return (
        <div className="flex min-h-screen items-center justify-center p-8 bg-zinc-50 dark:bg-zinc-950">
            <div className="text-center space-y-4">
                <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">E-Commerce Dashboard</h1>
                <p className="text-zinc-500">Welcome back, {user.business_name || user.email}</p>
            </div>
        </div>
    );
}
