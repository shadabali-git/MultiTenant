"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { usePlatformAuthStore, VerticalType } from "@/stores/platform-auth";

export default function RegisterPlatformForm() {
    const router = useRouter();
    const [businessName, setBusinessName] = useState("");
    const [slug, setSlug] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [businessType, setBusinessType] = useState<VerticalType>("SCHOOL");
    const [planName, setPlanName] = useState("");
    const [pricePaid, setPricePaid] = useState<number>(0);

    const [otp, setOtp] = useState("");
    const [step, setStep] = useState<"register" | "verify">("register");

    const isLoading = usePlatformAuthStore((s) => s.isLoading);
    const error = usePlatformAuthStore((s) => s.error);
    const pendingUserId = usePlatformAuthStore((s) => s.pendingUserId);
    const otpSuccessMessage = usePlatformAuthStore((s) => s.otpSuccessMessage);
    const registerPlatform = usePlatformAuthStore((s) => s.registerPlatform);
    const verifyEmail = usePlatformAuthStore((s) => s.verifyEmail);

    useEffect(() => {
        const generated = businessName
            .toLowerCase()
            .trim()
            .replace(/[^\w\s-]/g, "")
            .replace(/[\s_-]+/g, "-");
        setSlug(generated);
    }, [businessName]);

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        const success = await registerPlatform({
            email,
            business_name: businessName,
            slug,
            business_type: businessType,
            password,
            plan_name: planName || undefined,
            price_paid: Number(pricePaid) || 0,
        });
        if (success) {
            setStep("verify");
        }
    };

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!pendingUserId) return;
        const success = await verifyEmail(pendingUserId, otp);
        if (success) {
            router.push("/auth?login=true");
        }
    };

    if (step === "verify") {
        return (
            <form onSubmit={handleVerify} className="space-y-4">
                <div className="rounded-lg bg-indigo-50 dark:bg-indigo-950/50 p-4 text-sm text-indigo-700 dark:text-indigo-300">
                    {otpSuccessMessage || "Please enter the 6-digit OTP sent to your email."}
                </div>
                {error && <div className="text-sm text-red-500 font-medium">{error}</div>}
                <div>
                    <label className="block text-sm font-medium mb-1">Enter OTP Code</label>
                    <input
                        type="text"
                        required
                        maxLength={6}
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg border dark:bg-zinc-800 dark:border-zinc-700 text-center tracking-widest text-lg font-bold outline-none"
                        placeholder="123456"
                    />
                </div>
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50"
                >
                    {isLoading ? "Verifying..." : "Verify Email & Complete"}
                </button>
            </form>
        );
    }

    return (
        <form onSubmit={handleRegister} className="space-y-4">
            {error && <div className="text-sm text-red-500 font-medium">{error}</div>}

            <div>
                <label className="block text-sm font-medium mb-1">Business Vertical</label>
                <div className="grid grid-cols-3 gap-2">
                    {(["SCHOOL", "GYM", "ECOMMERCE"] as VerticalType[]).map((v) => (
                        <button
                            type="button"
                            key={v}
                            onClick={() => setBusinessType(v)}
                            className={`py-2 text-sm font-semibold rounded-lg border transition-all ${
                                businessType === v
                                    ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                                    : "bg-transparent text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                            }`}
                        >
                            {v}
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Business Name</label>
                <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border dark:bg-zinc-800 dark:border-zinc-700 focus:ring-2 focus:ring-indigo-500 outline-none"
                    placeholder="e.g. St. Xavier Academy"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Subdomain Slug</label>
                <div className="flex items-center">
                    <input
                        type="text"
                        required
                        value={slug}
                        onChange={(e) => setSlug(e.target.value)}
                        className="w-full px-4 py-2 rounded-l-lg border-y border-l dark:bg-zinc-800 dark:border-zinc-700 focus:ring-2 focus:ring-indigo-500 outline-none font-mono text-sm"
                        placeholder="st-xavier"
                    />
                    <span className="px-3 py-2 bg-zinc-100 dark:bg-zinc-700 border rounded-r-lg text-sm text-zinc-500 font-mono">.saas.com</span>
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Owner Email</label>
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
                <label className="block text-sm font-medium mb-1">Password (min 6 chars)</label>
                <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border dark:bg-zinc-800 dark:border-zinc-700 focus:ring-2 focus:ring-indigo-500 outline-none"
                    placeholder="••••••••"
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium mb-1">Plan Name (Optional)</label>
                    <input
                        type="text"
                        value={planName}
                        onChange={(e) => setPlanName(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg border dark:bg-zinc-800 dark:border-zinc-700 focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                        placeholder="e.g. ERP_PRO"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Price Paid ($)</label>
                    <input
                        type="number"
                        value={pricePaid}
                        onChange={(e) => setPricePaid(Number(e.target.value))}
                        className="w-full px-4 py-2 rounded-lg border dark:bg-zinc-800 dark:border-zinc-700 focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                        placeholder="0"
                    />
                </div>
            </div>

            <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50"
            >
                {isLoading ? "Creating Business..." : "Register Business"}
            </button>
        </form>
    );
}
