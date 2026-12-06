'use client';

import { FormEvent, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getDashboardPath } from '@/lib/auth-routing';
import { authService, type RegisterPayload, type VerticalType } from '@/services/auth.service';
import { useAuthStore } from '@/store/auth.store';

function slugifyBusinessName(name: string): string {
    return name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

export default function RegisterPage() {
    const router = useRouter();
    const setPendingVerifyUserId = useAuthStore((s) => s.setPendingVerifyUserId);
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
    const [businessName, setBusinessName] = useState('');
    const [slug, setSlug] = useState('');
    const [slugTouched, setSlugTouched] = useState(false);
    const [businessType, setBusinessType] = useState<VerticalType>('GYM');

    const [loading, setLoading] = useState(false);
    const [creatingSecondWorkspace, setCreatingSecondWorkspace] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [statusMessage, setStatusMessage] = useState<string | null>(null);
    // Holds the pending registration payload when secondworkspace: true is returned
    const [pendingWorkspacePayload, setPendingWorkspacePayload] =
        useState<RegisterPayload | null>(null);

    if (!_hasHydrated || (accessToken && user) || selectionToken) {
        return null;
    }



    const handleBusinessNameChange = (value: string) => {
        setBusinessName(value);
        if (!slugTouched) {
            setSlug(slugifyBusinessName(value));
        }
    };

    const buildPayload = (): RegisterPayload => ({
        email: email.trim(),
        password,
        business_name: businessName.trim(),
        slug: slug.trim().toLowerCase(),
        business_type: businessType,
    });

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setStatusMessage(null);
        setLoading(true);

        const payload = buildPayload();

        try {
            const res = await authService.register(payload);

            if (res.secondworkspace) {
                setPendingWorkspacePayload(payload);
                setStatusMessage(
                    res.message ||
                    'An account with this email already exists. Confirm to add another workspace.',
                );
                return;
            }

            setPendingVerifyUserId(res.userId);
            router.push(`/verify-email?userId=${encodeURIComponent(res.userId)}`);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    const handleConfirmSecondWorkspace = async () => {
        if (!pendingWorkspacePayload) return;

        setError(null);
        setCreatingSecondWorkspace(true);

        try {
            const res = await authService.createWorkspace(pendingWorkspacePayload);
            setPendingWorkspacePayload(null);
            setStatusMessage(
                res.message || `Workspace "${res.workspace.business_name}" created. You can now sign in.`,
            );
            router.push('/login');
        } catch (err) {
            setError(
                err instanceof Error ? err.message : 'Could not create additional workspace',
            );
        } finally {
            setCreatingSecondWorkspace(false);
        }
    };

    return (
        <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-12">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h1 className="text-2xl font-semibold text-gray-900">Create your workspace</h1>
                <p className="mt-1 text-sm text-gray-600">
                    Set up your owner account and initial vertical workspace.
                </p>

                {error && (
                    <div
                        role="alert"
                        className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                    >
                        {error}
                    </div>
                )}

                {statusMessage && !pendingWorkspacePayload && (
                    <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
                        {statusMessage}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                            Work Email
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
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            required
                            minLength={8}
                            autoComplete="new-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-gray-900 focus:outline-none"
                            placeholder="At least 8 characters"
                        />
                    </div>

                    <div>
                        <label htmlFor="business_name" className="block text-sm font-medium text-gray-700">
                            Business Name
                        </label>
                        <input
                            id="business_name"
                            type="text"
                            required
                            value={businessName}
                            onChange={(e) => handleBusinessNameChange(e.target.value)}
                            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-gray-900 focus:outline-none"
                            placeholder="Ironclad Fitness"
                        />
                    </div>

                    <div>
                        <label htmlFor="slug" className="block text-sm font-medium text-gray-700">
                            Workspace Slug / Subdomain
                        </label>
                        <input
                            id="slug"
                            type="text"
                            required
                            pattern="[a-z0-9-]+"
                            value={slug}
                            onChange={(e) => {
                                setSlugTouched(true);
                                setSlug(e.target.value.toLowerCase());
                            }}
                            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-gray-900 focus:outline-none"
                            placeholder="ironclad-fitness"
                        />
                    </div>

                    <div>
                        <label htmlFor="business_type" className="block text-sm font-medium text-gray-700">
                            Business Vertical
                        </label>
                        <select
                            id="business_type"
                            value={businessType}
                            onChange={(e) => setBusinessType(e.target.value as VerticalType)}
                            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-gray-900 focus:outline-none"
                        >
                            <option value="GYM">Gym &amp; Fitness (GYM)</option>
                            <option value="SCHOOL">School &amp; Institution (SCHOOL)</option>
                            <option value="ECOMMERCE">E-Commerce Store (ECOMMERCE)</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
                    >
                        {loading ? 'Submitting...' : 'Create Account & Workspace'}
                    </button>
                </form>
            </div>

            {/* Second-workspace confirmation modal when email already exists */}
            {pendingWorkspacePayload && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="second-workspace-title"
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
                >
                    <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-lg">
                        <h2 id="second-workspace-title" className="text-lg font-semibold text-gray-900">
                            Add another workspace?
                        </h2>
                        <p className="mt-2 text-sm text-gray-600">
                            {statusMessage ||
                                `An account already exists for ${pendingWorkspacePayload.email}. Do you want to create an additional workspace using your password?`}
                        </p>

                        <div className="mt-4 rounded-lg bg-gray-50 p-3 text-xs text-gray-700 space-y-1">
                            <div>
                                <span className="font-medium">Business:</span>{' '}
                                {pendingWorkspacePayload.business_name}
                            </div>
                            <div>
                                <span className="font-medium">Slug:</span> {pendingWorkspacePayload.slug}
                            </div>
                            <div>
                                <span className="font-medium">Vertical:</span>{' '}
                                {pendingWorkspacePayload.business_type}
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                type="button"
                                disabled={creatingSecondWorkspace}
                                onClick={() => setPendingWorkspacePayload(null)}
                                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                disabled={creatingSecondWorkspace}
                                onClick={handleConfirmSecondWorkspace}
                                className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
                            >
                                {creatingSecondWorkspace ? 'Creating...' : 'Confirm & Create Workspace'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}