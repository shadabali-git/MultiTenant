'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authService } from '@/services/auth.service';

export default function ForgotPasswordPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        const normalizedEmail = email.trim();

        try {
            await authService.forgotPassword(normalizedEmail);
            router.push(`/reset-password?email=${encodeURIComponent(normalizedEmail)}`);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Could not send reset code');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-12">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h1 className="text-2xl font-semibold text-gray-900">Reset your password</h1>
                <p className="mt-1 text-sm text-gray-600">
                    Enter your account email and we&apos;ll send a 6-digit password reset code.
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

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
                    >
                        {loading ? 'Sending code...' : 'Send Reset OTP'}
                    </button>
                </form>

                <p className="mt-4 text-center text-sm text-gray-600">
                    Remembered your password?{' '}
                    <Link href="/login" className="font-medium text-gray-900 underline">
                        Back to sign in
                    </Link>
                </p>
            </div>
        </main>
    );
}