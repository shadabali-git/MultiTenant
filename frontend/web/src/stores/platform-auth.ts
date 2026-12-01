import { create } from 'zustand';

export type VerticalType = 'SCHOOL' | 'GYM' | 'ECOMMERCE';

export type PlatformRegisterInput = {
    email: string;
    business_name: string;
    slug: string;
    business_type: VerticalType;
    password: string;
    plan_name?: string;
    price_paid?: number;
};

export type PlatformLoginInput = {
    email: string;
    password: string;
};

export interface PlatformUserSession {
    id: string;
    email: string;
    business_name: string;
    slug: string;
    vertical: VerticalType;
    subscription?: any;
}

interface PlatformAuthState {
    user: PlatformUserSession | null;
    accessToken: string | null;
    pendingUserId: string | null;
    pendingEmail: string | null;
    isLoading: boolean;
    error: string | null;
    otpSuccessMessage: string | null;

    // Actions
    registerPlatform: (data: PlatformRegisterInput) => Promise<boolean>;
    verifyEmail: (userId: string, otp: string) => Promise<boolean>;
    loginPlatform: (data: PlatformLoginInput) => Promise<boolean>;
    logout: () => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    clearOtpMessage: () => void;
}

export const API_BASE = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3000';

export const usePlatformAuthStore = create<PlatformAuthState>((set) => ({
    user: typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('platform_user') || 'null') : null,
    accessToken: typeof window !== 'undefined' ? localStorage.getItem('platform_token') : null,
    pendingUserId: null,
    pendingEmail: null,
    isLoading: false,
    error: null,
    otpSuccessMessage: null,

    registerPlatform: async (data: PlatformRegisterInput) => {
        set({ isLoading: true, error: null, otpSuccessMessage: null });
        try {
            const response = await fetch(`${API_BASE}/auth/platform/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.message || 'Failed to register platform business owner');
            }
            set({
                isLoading: false,
                pendingUserId: result.userId,
                pendingEmail: data.email,
                otpSuccessMessage: result.message || 'Registration successful. OTP sent to email.',
            });
            return true;
        } catch (error: any) {
            set({ error: error.message || 'Registration failed', isLoading: false });
            return false;
        }
    },

    verifyEmail: async (userId: string, otp: string) => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetch(`${API_BASE}/auth/platform/verify-email`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId, otp }),
            });
            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.message || 'Invalid or expired OTP');
            }
            set({ isLoading: false, pendingUserId: null, pendingEmail: null, otpSuccessMessage: 'Email verified successfully! You can now log in.' });
            return true;
        } catch (error: any) {
            set({ error: error.message || 'Verification failed', isLoading: false });
            return false;
        }
    },

    loginPlatform: async (data: PlatformLoginInput) => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetch(`${API_BASE}/auth/platform/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.message || 'Login failed');
            }
            
            if (typeof window !== 'undefined') {
                localStorage.setItem('platform_token', result.access_token);
                localStorage.setItem('platform_user', JSON.stringify(result.user));
            }

            set({
                isLoading: false,
                accessToken: result.access_token,
                user: result.user,
            });
            return true;
        } catch (error: any) {
            set({ error: error.message || 'Login failed', isLoading: false });
            return false;
        }
    },

    logout: () => {
        if (typeof window !== 'undefined') {
            localStorage.removeItem('platform_token');
            localStorage.removeItem('platform_user');
        }
        set({ user: null, accessToken: null });
    },

    setLoading: (loading: boolean) => set({ isLoading: loading }),
    setError: (error: string | null) => set({ error }),
    clearOtpMessage: () => set({ otpSuccessMessage: `OTP successfully sent` }),
}));
