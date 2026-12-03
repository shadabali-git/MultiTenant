export type GymPlanId = "starter" | "standard" | "pro";
export type BillingCycle = "monthly" | "annual";
export type SubscriptionStatus = "active" | "trialing" | "past_due" | "canceled";

export interface GymFeatureFlags {
    has_static_site: boolean;
    has_gym_portal: boolean;
    membership_automation: boolean;
    qr_check_in: boolean;
    trainer_schedules: boolean;
    max_members: number;
}
export type BooleanFlag = Exclude<keyof GymFeatureFlags, "max_members">;

export interface GymPlan {
    id: GymPlanId;
    name: string;
    tagline: string;
    monthly: number;
    flags: GymFeatureFlags;
    highlights: string[];
}
export interface GymSubscription {
    plan_id: GymPlanId;
    plan_name: string;
    billing: BillingCycle;
    status: SubscriptionStatus;
    flags: GymFeatureFlags;
}

/** Minimal shape of the platform session this module relies on. */
export interface PlatformUserSession {
    id: string;
    email: string;
    business_name: string;
    slug: string;
    vertical: string;
    subscription?: { plan_name?: string; status?: string } | null;
}

export type ModuleKey = "membership_showcase" | "timetable" | "qr_check_in" | "trial_form";
export type FontChoice = "sans" | "serif" | "mono";
export type Density = "compact" | "comfortable" | "spacious";
export type HeroStyle = "split" | "centered" | "banner";
export type CardStyle = "outline" | "filled" | "flat";

export interface GymTheme {
    accent: string;
    surface: string;
    font: FontChoice;
    density: Density;
    heroStyle: HeroStyle;
    cardStyle: CardStyle;
    logoUrl: string;
    bannerText: string;
    tagline: string;
    customDomain: string;
    modules: Record<ModuleKey, boolean>;
}

export type TicketCategory = "plan_billing" | "website_design" | "feature_access" | "technical";
export type TicketPriority = "low" | "normal" | "urgent";
export type TicketStatus = "open" | "in_review" | "resolved";
export interface TicketMessage { id: string; role: "gym_owner" | "sub_admin"; body: string; at: string }
export interface Ticket {
    id: string; subject: string; category: TicketCategory; priority: TicketPriority;
    status: TicketStatus; messages: TicketMessage[];
}
export type AdminTab = "members" | "plans" | "design" | "chat" | "profile";

/** TenantUser row as the admin sees it. password_hash is never sent to the client. */
export interface TenantUserRecord {
    id: string; tenant_id: string; email: string; full_name: string; role: string;
    email_verified: boolean; is_active: boolean; created_at: string;
}
/** TenantUser plus values derived from GymAttendance. */
export interface GymMember extends TenantUserRecord { visits_30d: number; last_check_in: string | null }