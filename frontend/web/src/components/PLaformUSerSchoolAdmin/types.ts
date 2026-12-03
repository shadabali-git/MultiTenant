export type SchoolPlanId = "starter" | "standard" | "pro";
export type BillingCycle = "monthly" | "annual";
export type SubscriptionStatus = "active" | "trialing" | "past_due" | "canceled";

export interface SchoolFeatureFlags {
  has_static_site: boolean;
  has_student_portal: boolean;
  fee_management: boolean;
  timetables: boolean;
  admit_cards: boolean;
  max_students: number;
}
export type BooleanFlag = Exclude<keyof SchoolFeatureFlags, "max_students">;

export interface SchoolPlan { id: SchoolPlanId; name: string; tagline: string; monthly: number; flags: SchoolFeatureFlags; highlights: string[] }
export interface SchoolSubscription { plan_id: SchoolPlanId; plan_name: string; billing: BillingCycle; status: SubscriptionStatus; flags: SchoolFeatureFlags }

/** Minimal shape of the platform session this module relies on. */
export interface PlatformUserSession {
  id: string; email: string; business_name: string; slug: string; vertical: string;
  subscription?: { plan_name?: string; status?: string } | null;
}

export type ModuleKey = "admissions_form" | "notice_board" | "timetable" | "parent_portal" | "fee_portal" | "admit_downloads";
export type FontChoice = "sans" | "serif" | "mono";
export type Density = "compact" | "comfortable" | "spacious";
export type HeroStyle = "split" | "centered" | "banner";
export type CardStyle = "outline" | "filled" | "flat";

export interface SchoolTheme {
  accent: string; surface: string; font: FontChoice; density: Density; heroStyle: HeroStyle; cardStyle: CardStyle;
  logoUrl: string; bannerText: string; tagline: string; customDomain: string; modules: Record<ModuleKey, boolean>;
}

export type TicketCategory = "plan_billing" | "website_design" | "feature_access" | "technical";
export type TicketPriority = "low" | "normal" | "urgent";
export type TicketStatus = "open" | "in_review" | "resolved";
export interface TicketMessage { id: string; role: "school_owner" | "sub_admin"; body: string; at: string }
export interface Ticket {
  id: string; subject: string; category: TicketCategory; priority: TicketPriority;
  status: TicketStatus; messages: TicketMessage[];
}
export type AdminTab = "people" | "admit_cards" | "plans" | "design" | "chat" | "profile";

/** TenantUser row as the admin sees it. password_hash is never sent to the client. */
export interface TenantUserRecord {
  id: string; tenant_id: string; email: string; full_name: string; role: string;
  email_verified: boolean; is_active: boolean; created_at: string;
}
export type FeeStatus = "paid" | "partial" | "due";
export interface Student extends TenantUserRecord { role: "student"; class_name: string; roll_no: number; fee_status: FeeStatus; attendance_pct: number }
export interface Teacher extends TenantUserRecord { role: "teacher"; subject: string; classes: string[] }
