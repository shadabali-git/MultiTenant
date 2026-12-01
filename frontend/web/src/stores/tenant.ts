import { createStore } from 'zustand';


type RegisterInput = { slug: string; name: string; ownerEmail: string; ownerName: string };
type LoginInput = { email: string; password: string; tenantId: string };

interface TenantState {
    tenantName: string;
    isLoading: boolean;
    error: string | null;
    theme: { primary: string; secondary: string };
    // Actions
    setTenant: (name: string, slug: string) => void;
    registerTenant: (data: RegisterInput) => Promise<string | undefined>;
    setTheme: (theme: { primary: string; secondary: string }) => void;
    loginTenant: (data: LoginInput) => Promise<boolean>;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
}
export const API_BASE = process.env.NEXT_PUBLIC_BACKEND_URL;

export type TenantStore = ReturnType<typeof createTenantStore>;

export const createTenantStore = (initProps?: Partial<TenantState>) => {
    return createStore<TenantState>((set) => ({
        tenantName: "",
        isLoading: false,
        error: null,
        registerTenant: async (data: RegisterInput) => {
            set({ isLoading: true, error: null });
            try {
                const response = await fetch(`${API_BASE}/tenants`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data),
                });
                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.message || 'Failed to register tenant');
                }
                const result = await response.json();
                console.log("Tenant registered:", result);
                set({ isLoading: false });
                //  redirect to login after successful registration
                return "Tenant registered successfully";
            } catch (error: any) {
                set({ error: error.message, isLoading: false });
            }
        },
        loginTenant: async (data: { email: string, password: string, tenantId: string }) => {
            set({ isLoading: true, error: null });
            try {
                const response = await fetch(`${API_BASE}/tenants/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data),
                });
                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.message || 'Failed to login');
                }
                const result = await response.json();
                console.log("Tenant logged in:", result);
                set({ tenantName: result.name, isLoading: false });
                return true;
            } catch (error: any) {
                set({ error: error.message, isLoading: false });
                return false;
            }
        },
        setTenant: (name: string) => set({ tenantName: name }),
        theme: { primary: '#000000', secondary: '#FFFFFF' },
        setTheme: (theme: { primary: string; secondary: string }) => set({ theme }),
        setLoading: (loading: boolean) => set({ isLoading: loading }),
        setError: (error: string | null) => set({ error }),
    }));
};