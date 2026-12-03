"use client";
import { useEffect, useState } from "react";
import type { GymMember } from "./types";

/** Set to true to preview the "no members yet" state. */
const SIMULATE_EMPTY = false;

const NAMES: [string, string, boolean, boolean, number][] = [
    ["Aarav Sharma", "member", true, true, 14], ["Isha Verma", "member", true, true, 9], ["Rohan Mehta", "member", true, false, 0],
    ["Priya Nair", "member", true, true, 18], ["Kabir Singh", "trainer", true, true, 22], ["Ananya Rao", "member", false, true, 3],
    ["Vikram Joshi", "member", true, true, 11], ["Meera Iyer", "member", true, true, 6], ["Arjun Patel", "member", false, false, 0],
    ["Sneha Gupta", "member", true, true, 16], ["Dev Malhotra", "member", true, true, 2], ["Tara Bose", "trainer", true, true, 20],
];
const daysAgo = (d: number) => new Date(Date.now() - d * 86_400_000).toISOString();

function dummyMembers(tenantId: string): GymMember[] {
    return NAMES.map(([full_name, role, email_verified, is_active, visits], i) => ({
        id: `dummy-${i + 1}`, tenant_id: tenantId, full_name, role, email_verified, is_active,
        email: `${full_name.toLowerCase().replace(/[^a-z]+/g, ".")}@mail.com`,
        created_at: daysAgo(12 + i * 17), visits_30d: visits, last_check_in: visits ? daysAgo(i % 6) : null,
    }));
}

/** Replace the body with a request to your backend, e.g. fetch(`${API_BASE}/...`, { headers: { Authorization: `Bearer ${token}` } }),
 *  and map the TenantUser rows (without password_hash) plus GymAttendance counts into GymMember. */
export async function loadMembers(tenantId: string): Promise<GymMember[]> {
    await new Promise((r) => setTimeout(r, 450));
    return SIMULATE_EMPTY ? [] : dummyMembers(tenantId);
}

export function useGymMembers(tenantId: string) {
    const [members, setMembers] = useState<GymMember[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        let cancelled = false;
        setLoading(true);
        loadMembers(tenantId)
            .then((m) => { if (!cancelled) { setMembers(m); setError(null); } })
            .catch(() => { if (!cancelled) setError("Could not load members. Try again shortly."); })
            .finally(() => { if (!cancelled) setLoading(false); });
        return () => { cancelled = true; };
    }, [tenantId]);
    return { members, loading, error };
}