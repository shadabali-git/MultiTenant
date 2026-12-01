import {
  Dumbbell, GraduationCap, ShoppingBag, BadgeCheck, ScanLine, CalendarClock, RefreshCw, Palette,
  Users, CalendarDays, Receipt, FileCheck2, UserRound, Boxes, PackageCheck, Tags, Store,
  type LucideIcon,
} from "lucide-react";

export type VerticalId = "gym" | "school" | "ecommerce";
export type TabSelection = VerticalId | "all";
export type Tier = "entry" | "full";
export type Billing = "monthly" | "annual";

export interface TenantUser { name: string; email: string; role: string }
export interface Module { label: string; tier: Tier }
export interface Feature { icon: LucideIcon; title: string; body: string }
export interface TenantPreview {
  name: string; host: string; entryTier: string; fullTier: string;
  users: TenantUser[]; stats: { label: string; value: string }[];
}
export interface Vertical {
  id: VerticalId; label: string; plural: string; accent: string; icon: LucideIcon;
  pitch: string; tenant: TenantPreview; modules: Module[]; features: Feature[];
  prices: Record<Tier, number>; fullName: string; entryName: string;
}
export interface Plan {
  id: string; vertical: Vertical; tier: Tier; name: string; monthly: number; annualMonthly: number;
  blurb: string; features: { label: string; included: boolean }[];
}

export const VERTICALS: Vertical[] = [
  {
    id: "gym", label: "Gym", plural: "Gyms & fitness studios", accent: "#ff8a4c", icon: Dumbbell,
    pitch: "Sell memberships, scan people in, and keep renewals on autopilot.",
    entryName: "Studio Site", fullName: "Studio Ops", prices: { entry: 19, full: 59 },
    tenant: {
      name: "Apex Fitness", host: "apex-fitness.saasplatform.com", entryTier: "Studio Site", fullTier: "Studio Ops",
      users: [
        { name: "Sam Rao", email: "sam.rao@mail.com", role: "Member" },
        { name: "Dana Ortiz", email: "dana@apexfit.co", role: "Trainer" },
        { name: "Lee Park", email: "lee.park@mail.com", role: "Member" },
      ],
      stats: [{ label: "Active members", value: "1,284" }, { label: "Check-ins today", value: "212" }],
    },
    modules: [
      { label: "Branded website", tier: "entry" }, { label: "Class timetable", tier: "entry" },
      { label: "Membership plans & billing", tier: "full" }, { label: "QR check-ins & attendance", tier: "full" },
      { label: "Trainer schedules", tier: "full" }, { label: "Auto-renewals", tier: "full" },
    ],
    features: [
      { icon: BadgeCheck, title: "Memberships", body: "Monthly, annual and class-pack plans with freezes and family add-ons." },
      { icon: ScanLine, title: "Check-ins", body: "QR or front-desk check-in with live attendance by class and hour." },
      { icon: CalendarClock, title: "Trainer schedules", body: "Rosters, substitutions and bookings that trainers manage on their phones." },
      { icon: RefreshCw, title: "Renewals", body: "Automatic reminders and retries so lapsed members come back." },
      { icon: Palette, title: "Member portal", body: "Your logo, your colors, your subdomain. Members never see ours." },
    ],
  },
  {
    id: "school", label: "School", plural: "Schools & institutes", accent: "#5cc8ff", icon: GraduationCap,
    pitch: "Run admissions, timetables, fees and admit cards from one place.",
    entryName: "School Site", fullName: "Full School ERP", prices: { entry: 29, full: 129 },
    tenant: {
      name: "Delhi Public School", host: "delhi-public-school.saasplatform.com", entryTier: "School Site", fullTier: "Full ERP + Admit Cards",
      users: [
        { name: "Sam Rao", email: "sam.rao@mail.com", role: "Parent" },
        { name: "Ms. Iyer", email: "iyer@greenwood.edu", role: "Teacher" },
        { name: "Noor Khan", email: "noor.k@mail.com", role: "Student" },
      ],
      stats: [{ label: "Students enrolled", value: "2,046" }, { label: "Fees collected", value: "92%" }],
    },
    modules: [
      { label: "Public website", tier: "entry" }, { label: "Notice board", tier: "entry" },
      { label: "Admissions & student directory", tier: "full" }, { label: "Timetables", tier: "full" },
      { label: "Fees & receipts", tier: "full" }, { label: "Admit cards", tier: "full" }, { label: "Parent & student portal", tier: "full" },
    ],
    features: [
      { icon: Users, title: "Admissions & directory", body: "Applications, documents and a searchable record for every student." },
      { icon: CalendarDays, title: "Timetables", body: "Build class and teacher schedules without double-booking a room." },
      { icon: Receipt, title: "Fees", body: "Fee schedules, receipts and reminders that reach parents on time." },
      { icon: FileCheck2, title: "Admit cards", body: "Generate exam admit cards in bulk, only for students who are cleared." },
      { icon: UserRound, title: "Parent & student portal", body: "Results, dues and notices in one login per family." },
    ],
  },
  {
    id: "ecommerce", label: "Ecommerce", plural: "Ecommerce & retail", accent: "#5ee0a0", icon: ShoppingBag,
    pitch: "Launch a storefront with live stock, clear orders and real customer accounts.",
    entryName: "Storefront Lite", fullName: "Commerce Ops", prices: { entry: 25, full: 79 },
    tenant: {
      name: "Keshav Fashion", host: "keshav-fashion.saasplatform.com", entryTier: "Storefront Lite", fullTier: "Commerce Ops",
      users: [
        { name: "Sam Rao", email: "sam.rao@mail.com", role: "Customer" },
        { name: "Jo Alvarez", email: "jo@korasupply.com", role: "Staff" },
        { name: "Priya N.", email: "priya@mail.com", role: "Customer" },
      ],
      stats: [{ label: "Orders this week", value: "638" }, { label: "Low-stock items", value: "7" }],
    },
    modules: [
      { label: "Storefront", tier: "entry" }, { label: "Product catalog", tier: "entry" },
      { label: "Inventory tracking", tier: "full" }, { label: "Order workflows", tier: "full" },
      { label: "Customer accounts", tier: "full" }, { label: "Discount codes", tier: "full" },
    ],
    features: [
      { icon: Store, title: "Storefront", body: "A fast, branded shop on your own subdomain, ready to take orders." },
      { icon: Tags, title: "Catalog", body: "Variants, collections and bulk edits for products of any size." },
      { icon: Boxes, title: "Inventory", body: "Stock counts that update with every sale, with low-stock alerts." },
      { icon: PackageCheck, title: "Orders", body: "Pick, pack, ship and refund from a single queue." },
      { icon: UserRound, title: "Customer accounts", body: "Order history and saved details for returning shoppers." },
    ],
  },
];

export const getVertical = (id: VerticalId): Vertical => VERTICALS.find((v) => v.id === id) ?? VERTICALS[0];

export const PLANS: Plan[] = VERTICALS.flatMap((v) =>
  (["entry", "full"] as const).map((tier): Plan => {
    const monthly = v.prices[tier];
    return {
      id: `${v.id}-${tier}`, vertical: v, tier,
      name: tier === "entry" ? v.entryName : v.fullName, monthly, annualMonthly: Math.round(monthly * 0.8),
      blurb: tier === "entry" ? "A polished website on your own subdomain." : "The whole operation, run from one dashboard.",
      features: v.modules.map((m) => ({ label: m.label, included: tier === "full" || m.tier === "entry" })),
    };
  }),
);