"use client";

import { useState } from "react";
import { TenantStoreProvider, useTenantStore } from "@/stores/store-provider";
import { useRouter } from "next/navigation";

function DashboardContent() {
    const router = useRouter();

    // 1. Get state and actions from Zustand
    const tenantName = useTenantStore((s) => s.tenantName);
    const slug = useTenantStore((s) => s.slug);
    const currentTheme = useTenantStore((s) => s.theme);

    // 2. Local state for the configuration form
    const [theme, setTheme] = useState(currentTheme.primary || "#4f46e5");
    const [selectedFeatures, setSelectedFeatures] = useState<string[]>(["catalog"]);
    const [limits, setLimits] = useState({ maxUsers: 5, maxProducts: 50 });

    if (!tenantName) {
        router.push("/auth");
        return null;
    }

    const featuresList = [
        { id: "catalog", label: "Product Catalog", icon: "📦" },
        { id: "reviews", label: "Customer Reviews", icon: "⭐" },
        { id: "inventory", label: "Inventory Management", icon: "📊" },
        { id: "appointments", label: "Appointment Booking", icon: "📅" },
    ];

    const handleSaveConfig = async () => {
        console.log("Saving Config:", { theme, selectedFeatures, limits });
        alert("Configuration Saved!");
    };

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 p-8">
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Header */}
                <header className="flex justify-between items-end">
                    <div>
                        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">Dashboard</h1>
                        <p className="text-zinc-500">Configure <span className="font-semibold text-indigo-600">{tenantName}</span> ({slug}.saas.com)</p>
                    </div>
                    <button
                        onClick={handleSaveConfig}
                        className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/20"
                    >
                        Save Changes
                    </button>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Section 1: Appearance */}
                    <section className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
                        <h3 className="text-lg font-semibold flex items-center gap-2">🎨 Theme & Branding</h3>
                        <div>
                            <label className="block text-sm text-zinc-500 mb-2">Primary Brand Color</label>
                            <div className="flex items-center gap-4">
                                <input
                                    type="color"
                                    value={theme}
                                    onChange={(e) => setTheme(e.target.value)}
                                    className="h-12 w-12 rounded cursor-pointer bg-transparent border-none"
                                />
                                <code className="bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded text-sm uppercase">{theme}</code>
                            </div>
                        </div>
                        <div className="p-4 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700">
                            <p className="text-xs text-zinc-500 mb-2">Button Preview</p>
                            <button style={{ backgroundColor: theme }} className="px-4 py-2 text-white rounded text-sm">Action Button</button>
                        </div>
                    </section>

                    {/* Section 2: Limits */}
                    <section className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
                        <h3 className="text-lg font-semibold flex items-center gap-2">🚀 Usage Limits</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm text-zinc-500 mb-1">Max Users: {limits.maxUsers}</label>
                                <input
                                    type="range" min="1" max="50"
                                    value={limits.maxUsers}
                                    onChange={(e) => setLimits({ ...limits, maxUsers: parseInt(e.target.value) })}
                                    className="w-full accent-indigo-600"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-zinc-500 mb-1">Max Products: {limits.maxProducts}</label>
                                <input
                                    type="range" min="10" max="500" step="10"
                                    value={limits.maxProducts}
                                    onChange={(e) => setLimits({ ...limits, maxProducts: parseInt(e.target.value) })}
                                    className="w-full accent-indigo-600"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Section 3: Features Selection */}
                    <section className="md:col-span-2 bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                        <h3 className="text-lg font-semibold mb-4">🧩 Enable Features</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                            {featuresList.map((f) => (
                                <div
                                    key={f.id}
                                    onClick={() => {
                                        setSelectedFeatures(prev =>
                                            prev.includes(f.id) ? prev.filter(i => i !== f.id) : [...prev, f.id]
                                        )
                                    }}
                                    className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${selectedFeatures.includes(f.id)
                                            ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-950/30"
                                            : "border-zinc-100 dark:border-zinc-800 hover:border-zinc-300"
                                        }`}
                                >
                                    <span className="text-2xl mb-2 block">{f.icon}</span>
                                    <p className="font-medium text-sm">{f.label}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}

export default function DashboardPage() {
    return (
        <TenantStoreProvider>
            <DashboardContent />
        </TenantStoreProvider>
    );
}
