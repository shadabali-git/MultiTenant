"use client";
import { useTenantStore } from "@/stores/store-provider";
import { useRouter } from "next/navigation";
// import { useHydratedStore } from "@/hooks/use-hydrated-store";
import Link from "next/link";

export default function LoginForm() {
    const router = useRouter();

    // const loginTenant = useHydratedStore(useTenantStore, (s: any) => s.loginTenant);
    // const isLoading = useHydratedStore(useTenantStore, (s: any) => s.setIsLoading);
    // const error = useHydratedStore(useTenantStore, (s: any) => s.error);

    const loginTenant = useTenantStore((s) => s.loginTenant);
    const isLoading = useTenantStore((s) => s.isLoading);
    const setLoading = useTenantStore((s) => s.setLoading);
    const error = useTenantStore((s) => s.error);

    const onSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        const form = e.target as HTMLFormElement;
        const success = await loginTenant({
            tenantId: (form.elements.namedItem('tenantId') as HTMLInputElement)?.value,
            email: (form.elements.namedItem('email') as HTMLInputElement)?.value,
            password: (form.elements.namedItem('password') as HTMLInputElement)?.value,
        });
        setLoading(false);
        if (success) router.push('/onboard');
    };
    if (isLoading) {
        return <div>Loading...</div>;
    }
    if (error) {
        return <div className="text-red-500">
            <h2>Error {error}</h2>
            <Link href="/auth" className="text-indigo-600 hover:text-indigo-500 transition-colors">Go back to Login</Link>
        </div>;
    }

    return (
        <form className="space-y-4" onSubmit={onSubmit}>
            <div>
                <label className="block text-sm font-medium mb-1">Tenant ID </label>
                <input name="tenantId" type="text" required className="w-full px-4 py-2 rounded-lg border dark:bg-zinc-800 dark:border-zinc-700 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="tenant-id" />
            </div>
            <div>
                <label className="block text-sm font-medium mb-1">Email Address</label>
                <input name="email" type="email" required className="w-full px-4 py-2 rounded-lg border dark:bg-zinc-800 dark:border-zinc-700 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="admin@business.com" />
            </div>
            <div>
                <label className="block text-sm font-medium mb-1">Password</label>
                <input name="password" type="password" required className="w-full px-4 py-2 rounded-lg border dark:bg-zinc-800 dark:border-zinc-700 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="••••••••" />
            </div>
            <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
                Log In
            </button>
        </form>
    );
}