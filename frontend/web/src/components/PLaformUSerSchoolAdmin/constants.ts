import type { BooleanFlag, Density, CardStyle, FontChoice, SchoolPlan, SchoolTheme, HeroStyle, ModuleKey, TicketCategory, TicketPriority, TicketStatus } from "./types";

export const PLANS: SchoolPlan[] = [
  { id: "starter", name: "Starter · School Site", tagline: "A clean public website with admissions enquiries.", monthly: 29,
    flags: { has_static_site: true, has_student_portal: false, fee_management: false, timetables: false, admit_cards: false, max_students: 150 },
    highlights: ["Branded school website", "Admissions form", "Up to 150 students"] },
  { id: "standard", name: "Standard · School ERP", tagline: "Run daily school operations.", monthly: 79,
    flags: { has_static_site: true, has_student_portal: true, fee_management: true, timetables: true, admit_cards: false, max_students: 1000 },
    highlights: ["Parent & student portal", "Fees & receipts", "Timetables"] },
  { id: "pro", name: "Pro · Full ERP + Admit Cards", tagline: "Everything, including exam admit cards.", monthly: 129,
    flags: { has_static_site: true, has_student_portal: true, fee_management: true, timetables: true, admit_cards: true, max_students: 100000 },
    highlights: ["Everything in Standard", "Admit card generation", "Unlimited students"] },
];
export const planById = (id: string): SchoolPlan => PLANS.find((p) => p.id === id) ?? PLANS[0];
export const annualMonthly = (monthly: number): number => Math.round(monthly * 0.8);
export const formatCount = (n: number): string => (n >= 100000 ? "Unlimited" : n.toLocaleString());

export const FLAG_LABELS: { flag: BooleanFlag; label: string; minPlan: string }[] = [
  { flag: "has_static_site", label: "School website", minPlan: "Starter" },
  { flag: "has_student_portal", label: "Parent & student portal", minPlan: "Standard" },
  { flag: "fee_management", label: "Fees & receipts", minPlan: "Standard" },
  { flag: "timetables", label: "Timetables", minPlan: "Standard" },
  { flag: "admit_cards", label: "Admit cards", minPlan: "Pro" },
];

export const MODULES: { key: ModuleKey; label: string; desc: string; requires: BooleanFlag; minPlan: string }[] = [
  { key: "admissions_form", label: "Admissions enquiry form", desc: "Families apply from your site.", requires: "has_static_site", minPlan: "Starter" },
  { key: "notice_board", label: "Notice board", desc: "Public announcements and events.", requires: "has_static_site", minPlan: "Starter" },
  { key: "timetable", label: "Class timetable", desc: "Published class schedules.", requires: "timetables", minPlan: "Standard" },
  { key: "parent_portal", label: "Parent & student login", desc: "Results, dues and notices per family.", requires: "has_student_portal", minPlan: "Standard" },
  { key: "fee_portal", label: "Online fee payment", desc: "Parents see dues and receipts.", requires: "fee_management", minPlan: "Standard" },
  { key: "admit_downloads", label: "Admit card download", desc: "Students download exam admit cards.", requires: "admit_cards", minPlan: "Pro" },
];

export const DEFAULT_THEME: SchoolTheme = {
  accent: "#4f8cff", surface: "#101216", font: "sans", density: "comfortable", heroStyle: "split", cardStyle: "outline",
  logoUrl: "", bannerText: "Admissions are open for the new academic year.", tagline: "Learning that grows with every child.", customDomain: "",
  modules: { admissions_form: true, notice_board: true, timetable: true, parent_portal: true, fee_portal: true, admit_downloads: true },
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
