export type VerticalType = 'SCHOOL' | 'GYM' | 'ECOMMERCE';

export interface SubscriptionInfo {
    id?: string;
    plan_name?: string;
    status?: string;
    trial_ends_at?: string;
    features?: Record<string, boolean>;
}

export interface PlatformUserSession {
    id: string;
    email: string;
    workspace_id: string;
    business_name: string;
    slug: string;
    vertical: VerticalType;
    subscription?: SubscriptionInfo | null;
}

export interface WorkspaceSummary {
    id: string;
    business_name: string;
    slug: string;
    business_type: VerticalType;
}

export interface RegisterPayload {
    email: string;
    password: string;
    business_name: string;
    slug: string;
    business_type: VerticalType;
    plan_name?: string;
    price_paid?: number;
}

export interface RegisterResponse {
    message: string;
    userId: string;
    secondworkspace?: boolean;
}

export interface CreateWorkspaceResponse {
    message: string;
    workspace: WorkspaceSummary;
}

export interface VerifyEmailResponse {
    message: string;
}

export type LoginResponse =
    | {
        message: string;
        requiresWorkspaceSelection?: false;
        access_token: string;
        refresh_token: string;
        user: PlatformUserSession;
    }
    | {
        message: string;
        requiresWorkspaceSelection: true;
        selection_token: string;
        workspaces: WorkspaceSummary[];
    };

export interface SelectWorkspaceResponse {
    message: string;
    access_token: string;
    refresh_token: string;
    user: PlatformUserSession;
}

export interface ForgotPasswordResponse {
    message: string;
}

export interface ResetPasswordResponse {
    message: string;
}

const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:3000';

async function requestAuth<T>(path: string, body: unknown): Promise<T> {
    const response = await fetch(`${API_BASE_URL}/auth/platform${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
        const errorMessage =
            data?.message && Array.isArray(data.message)
                ? data.message.join(', ')
                : data?.message || `Request failed with status ${response.status}`;
        throw new Error(errorMessage);
    }

    return data as T;
}

export const authService = {
    register(payload: RegisterPayload) {
        return requestAuth<RegisterResponse>('/register', payload);
    },

    createWorkspace(payload: RegisterPayload) {
        return requestAuth<CreateWorkspaceResponse>('/create-workspace', payload);
    },

    verifyEmail(userId: string, otp: string) {
        return requestAuth<VerifyEmailResponse>('/verify-email', { userId, otp });
    },

    login(email: string, password: string) {
        return requestAuth<LoginResponse>('/login', { email, password });
    },

    selectWorkspace(selectionToken: string, workspaceId: string) {
        return requestAuth<SelectWorkspaceResponse>('/select-workspace', {
            selectionToken,
            workspaceId,
        });
    },

    forgotPassword(email: string) {
        return requestAuth<ForgotPasswordResponse>('/forgot-password', { email });
    },

    resetPassword(email: string, otp: string, newPassword: string) {
        return requestAuth<ResetPasswordResponse>('/reset-password', {
            email,
            otp,
            newPassword,
        });
    },
};