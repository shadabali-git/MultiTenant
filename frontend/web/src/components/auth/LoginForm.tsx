"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { usePlatformAuthStore } from "@/stores/platform-auth";

export default function LoginForm() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const isLoading = usePlatformAuthStore((s) => s.isLoading);
    const error = usePlatformAuthStore((s) => s.error);
    const loginPlatform = usePlatformAuthStore((s) => s.loginPlatform);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const success = await loginPlatform({ email, password });
        if (success) {
            router.push("/");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="text-sm text-red-500 font-medium">{error}</div>}

            <div>
                <label className="block text-sm font-medium mb-1">Email Address</label>
                <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border dark:bg-zinc-800 dark:border-zinc-700 focus:ring-2 focus:ring-indigo-500 outline-none"
                    placeholder="admin@business.com"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Password</label>
                <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border dark:bg-zinc-800 dark:border-zinc-700 focus:ring-2 focus:ring-indigo-500 outline-none"
                    placeholder="••••••••"
                />
            </div>

            <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50"
            >
                {isLoading ? "Logging in..." : "Log In"}
            </button>
        </form>
    );
}
