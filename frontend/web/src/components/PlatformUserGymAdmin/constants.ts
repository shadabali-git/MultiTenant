import type { BooleanFlag, Density, CardStyle, FontChoice, GymPlan, GymTheme, HeroStyle, ModuleKey, TicketCategory, TicketPriority, TicketStatus } from "./types";

export const PLANS: GymPlan[] = [
  { id: "starter", name: "Starter · Static Gym Site", tagline: "A clean public website for your gym.", monthly: 19,
    flags: { has_static_site: true, has_gym_portal: false, membership_automation: false, qr_check_in: false, trainer_schedules: false, max_members: 50 },
    highlights: ["Branded gym website", "Trial booking form", "Up to 50 members"] },
  { id: "standard", name: "Standard · Growth Gym Ops", tagline: "Run memberships and daily operations.", monthly: 59,
    flags: { has_static_site: true, has_gym_portal: true, membership_automation: true, qr_check_in: true, trainer_schedules: true, max_members: 500 },
    highlights: ["Member portal", "Renewal automation", "QR check-in", "Trainer schedules"] },
  { id: "pro", name: "Pro · Multi-Branch ERP", tagline: "Every branch, one dashboard.", monthly: 129,
    flags: { has_static_site: true, has_gym_portal: true, membership_automation: true, qr_check_in: true, trainer_schedules: true, max_members: 100000 },
    highlights: ["Everything in Standard", "Multi-branch management", "Unlimited members"] },
];
export const planById = (id: string): GymPlan => PLANS.find((p) => p.id === id) ?? PLANS[0];
export const annualMonthly = (monthly: number): number => Math.round(monthly * 0.8);
export const formatMembers = (n: number): string => (n >= 100000 ? "Unlimited" : n.toLocaleString());

export const FLAG_LABELS: { flag: BooleanFlag; label: string; minPlan: string }[] = [
  { flag: "has_static_site", label: "Static gym website", minPlan: "Starter" },
  { flag: "has_gym_portal", label: "Member portal", minPlan: "Standard" },
  { flag: "membership_automation", label: "Membership automation", minPlan: "Standard" },
  { flag: "qr_check_in", label: "QR check-in", minPlan: "Standard" },
  { flag: "trainer_schedules", label: "Trainer schedules", minPlan: "Standard" },
];

export const MODULES: { key: ModuleKey; label: string; desc: string; requires: BooleanFlag; minPlan: string }[] = [
  { key: "trial_form", label: "Trial booking form", desc: "Visitors book a free session.", requires: "has_static_site", minPlan: "Starter" },
  { key: "membership_showcase", label: "Membership plans showcase", desc: "Show plans and sign-up on your site.", requires: "has_gym_portal", minPlan: "Standard" },
  { key: "timetable", label: "Class & trainer timetable", desc: "Public schedule with trainers.", requires: "trainer_schedules", minPlan: "Standard" },
  { key: "qr_check_in", label: "QR check-in & attendance logs", desc: "Members scan in at the door.", requires: "qr_check_in", minPlan: "Standard" },
];

export const DEFAULT_THEME: GymTheme = {
  accent: "#ff7a45", surface: "#101216", font: "sans", density: "comfortable", heroStyle: "split", cardStyle: "outline",
  logoUrl: "", bannerText: "Join this month and skip the joining fee.", tagline: "Train hard. Recover well.", customDomain: "",
  modules: { membership_showcase: true, timetable: true, qr_check_in: true, trial_form: true },
};

export const ACCENTS = ["#ff7a45", "#4f8cff", "#34c38f", "#e5484d", "#a78bfa", "#f5b942"];
export const SURFACES = [{ name: "Midnight", hex: "#101216" }, { name: "Graphite", hex: "#1b1d22" }, { name: "Espresso", hex: "#17130f" }, { name: "Paper", hex: "#f6f5f2" }];
export const FONTS: { value: FontChoice; label: string }[] = [{ value: "sans", label: "Sans" }, { value: "serif", label: "Serif" }, { value: "mono", label: "Mono" }];
export const DENSITIES: { value: Density; label: string }[] = [{ value: "compact", label: "Compact" }, { value: "comfortable", label: "Comfortable" }, { value: "spacious", label: "Spacious" }];
export const HEROES: { value: HeroStyle; label: string }[] = [{ value: "split", label: "Split" }, { value: "centered", label: "Centered" }, { value: "banner", label: "Banner" }];
export const CARDS: { value: CardStyle; label: string }[] = [{ value: "outline", label: "Outline" }, { value: "filled", label: "Filled" }, { value: "flat", label: "Flat" }];

export const CATEGORIES: { value: TicketCategory; label: string }[] = [
  { value: "plan_billing", label: "Plan & Billing" }, { value: "website_design", label: "Website & Design" },
  { value: "feature_access", label: "Feature Access" }, { value: "technical", label: "Technical / Subdomain" },
];
export const PRIORITIES: { value: TicketPriority; label: string }[] = [{ value: "low", label: "Low" }, { value: "normal", label: "Normal" }, { value: "urgent", label: "Urgent" }];
export const STATUS_LABEL: Record<TicketStatus, string> = { open: "Open", in_review: "In Review", resolved: "Resolved" };
export const categoryLabel = (c: TicketCategory): string => CATEGORIES.find((x) => x.value === c)?.label ?? c;
export const SUB_ADMIN_REPLY: Record<TicketCategory, string> = {
  plan_billing: "Thanks for flagging this. I'm checking your subscription record and will confirm the activation shortly.",
  website_design: "Got it. I'm reviewing your site settings and will reply with what to adjust.",
  feature_access: "Thanks. I'm verifying which features your current plan unlocks and will update you here.",
  technical: "Understood. I'm checking your subdomain and DNS records now and will share the result in this thread.",
};