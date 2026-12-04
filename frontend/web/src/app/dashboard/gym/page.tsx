'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';
import PlatformUserGymAdmin from '@/components/PlatformUserGymAdmin/gym-admin';

export default function DashboardGymPage() {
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

    return <PlatformUserGymAdmin signInHref="/login" switchHref="/select-workspace" />;
}
