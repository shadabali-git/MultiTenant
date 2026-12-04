'use client';

import { FormEvent, Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { authService } from '@/services/auth.service';
import { useAuthStore } from '@/store/auth.store';

function VerifyEmailForm() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const pendingVerifyUserId = useAuthStore((s) => s.pendingVerifyUserId);
    const setPendingVerifyUserId = useAuthStore((s) => s.setPendingVerifyUserId);

    const userId = pendingVerifyUserId || searchParams.get('userId') || '';

    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);

        if (!userId) {
            setError('Missing user verification ID. Please register again or check your email link.');
            return;
        }

        setLoading(true);
        try {
            const res = await authService.verifyEmail(userId, otp.trim());
            setPendingVerifyUserId(null);
            setSuccess(res.message || 'Email verified successfully. Redirecting to login...');
            setTimeout(() => router.push('/login'), 1000);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Verification failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h1 className="text-2xl font-semibold text-gray-900">Verify your email</h1>
            <p className="mt-1 text-sm text-gray-600">
                Enter the 6-digit verification code sent to your email. The code expires in 5 minutes.
            </p>

            {error && (
                <div
                    role="alert"
                    className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                >
                    {error}
                </div>
            )}

            {success && (
                <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
                    {success}
                </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                    <label htmlFor="otp" className="block text-sm font-medium text-gray-700">
                        6-Digit OTP
                    </label>
                    <input
                        id="otp"
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        required
                        maxLength={6}
                        pattern="\d{6}"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-center font-mono text-lg tracking-widest text-gray-900 focus:border-gray-900 focus:outline-none"
                        placeholder="123456"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading || otp.length !== 6}
                    className="w-full rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
                >
                    {loading ? 'Verifying...' : 'Verify Email'}
                </button>
            </form>

            <p className="mt-4 text-center text-sm text-gray-600">
                Already verified?{' '}
                <Link href="/login" className="font-medium text-gray-900 underline">
                    Sign in
                </Link>
            </p>
        </div>
    );
}

export default function VerifyEmailPage() {
    return (
        <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-12">
            <Suspense fallback={<div className="text-center text-sm text-gray-500">Loading...</div>}>
                <VerifyEmailForm />
            </Suspense>
        </main>
    );
}