'use client';

import { FormEvent, useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getDashboardPath } from '@/lib/auth-routing';
import { authService } from '@/services/auth.service';
import { useAuthStore } from '@/store/auth.store';

export default function LoginPage() {
    const router = useRouter();
    const setSession = useAuthStore((s) => s.setSession);
    const setWorkspaceSelection = useAuthStore((s) => s.setWorkspaceSelection);
    const accessToken = useAuthStore((s) => s.accessToken);
    const user = useAuthStore((s) => s.user);
    const selectionToken = useAuthStore((s) => s.selectionToken);
    const _hasHydrated = useAuthStore((s) => s._hasHydrated);

    useEffect(() => {
        if (!_hasHydrated) return;
        if (selectionToken) {
            router.replace('/select-workspace');
        } else if (accessToken && user) {
            router.replace(getDashboardPath(user));
        }
    }, [_hasHydrated, accessToken, user, selectionToken, router]);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    if (!_hasHydrated || (accessToken && user) || selectionToken) {
        return null;
    }

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            const res = await authService.login(email.trim(), password);

            if (res.requiresWorkspaceSelection) {
                setWorkspaceSelection(res.selection_token, res.workspaces);
                router.push('/select-workspace');
                return;
            }

            setSession({
                accessToken: res.access_token,
                refreshToken: res.refresh_token,
                user: res.user,
            });

            router.push(getDashboardPath(res.user));
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Invalid email or password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-12">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h1 className="text-2xl font-semibold text-gray-900">Sign in</h1>
                <p className="mt-1 text-sm text-gray-600">
                    Access your platform owner workspace.
                </p>

                {error && (
                    <div
                        role="alert"
                        className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                    >
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            required
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-gray-900 focus:outline-none"
                            placeholder="owner@example.com"
                        />
                    </div>

                    <div>
                        <div className="flex items-center justify-between">
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                                Password
                            </label>
                            <Link
                                href="/forgot-password"
                                className="text-xs font-medium text-gray-600 hover:text-gray-900"
                            >
                                Forgot password?
                            </Link>
                        </div>
                        <input
                            id="password"
                            type="password"
                            required
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-gray-900 focus:outline-none"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <p className="mt-4 text-center text-sm text-gray-600">
                    Don&apos;t have a workspace yet?{' '}
                    <Link href="/register" className="font-medium text-gray-900 underline">
                        Create one
                    </Link>
                </p>
            </div>
        </main>
    );
}