"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("businessName"),
      slug: formData.get("slug"), // e.g., "my-gym"
      ownerEmail: formData.get("email"),
      ownerName: formData.get("fullName"),
    };

    // Logic to call your backend createTenant(data)
    console.log("Creating Tenant:", data);
    
    // After success, move to onboarding
    router.push("/login");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Business Name</label>
        <input name="businessName" required className="w-full px-4 py-2 rounded-lg border dark:bg-zinc-800 dark:border-zinc-700 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="e.g. Peak Fitness" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Desired Subdomain</label>
        <div className="flex items-center">
          <input name="slug" required className="w-full px-4 py-2 rounded-l-lg border-y border-l dark:bg-zinc-800 dark:border-zinc-700 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="peak-fitness" />
          <span className="px-3 py-2 bg-zinc-100 dark:bg-zinc-700 border rounded-r-lg text-sm text-zinc-500">.saas.com</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Owner Name</label>
          <input name="fullName" required className="w-full px-4 py-2 rounded-lg border dark:bg-zinc-800 dark:border-zinc-700 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="John Doe" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input name="email" type="email" required className="w-full px-4 py-2 rounded-lg border dark:bg-zinc-800 dark:border-zinc-700 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="john@example.com" />
        </div>
      </div>
      <button disabled={loading} className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50">
        {loading ? "Creating..." : "Create Account"}
      </button>
    </form>
  );
}