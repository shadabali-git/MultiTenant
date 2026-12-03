"use client";
import { useEffect, useState } from "react";
import type { FeeStatus, Student, Teacher } from "./types";

/** Set to true to preview the "nobody has joined yet" state. */
const SIMULATE_EMPTY = false;
const daysAgo = (d: number) => new Date(Date.now() - d * 86_400_000).toISOString();
const emailOf = (name: string, domain: string) => `${name.toLowerCase().replace(/[^a-z]+/g, ".")}@${domain}`;

const STUDENTS: [string, string, FeeStatus, number, boolean, boolean][] = [
  ["Aarav Sharma", "8-A", "paid", 96, true, true], ["Isha Verma", "8-A", "paid", 91, true, true], ["Rohan Mehta", "8-B", "due", 68, true, true],
  ["Priya Nair", "9-A", "partial", 88, true, true], ["Kabir Singh", "9-A", "paid", 94, true, true], ["Ananya Rao", "9-B", "due", 72, false, true],
  ["Vikram Joshi", "10-A", "paid", 82, true, true], ["Meera Iyer", "10-A", "partial", 79, true, true], ["Arjun Patel", "10-B", "paid", 64, false, false],
  ["Sneha Gupta", "7-A", "paid", 97, true, true], ["Dev Malhotra", "7-B", "due", 85, true, true], ["Tara Bose", "6-A", "paid", 90, true, true],
];
const TEACHERS: [string, string, string[], boolean][] = [
  ["Ms. Kavita Iyer", "Mathematics", ["8-A", "8-B", "9-A"], true], ["Mr. Sandeep Rao", "Science", ["9-A", "9-B", "10-A"], true],
  ["Ms. Farah Khan", "English", ["6-A", "7-A", "7-B"], true], ["Mr. Anil Desai", "Social Studies", ["8-A", "10-B"], true],
  ["Ms. Rhea Das", "Computer Science", ["9-B", "10-A"], false],
];

function dummy(tenantId: string): { students: Student[]; teachers: Teacher[] } {
  return {
    students: STUDENTS.map(([full_name, class_name, fee_status, attendance_pct, email_verified, is_active], i) => ({
      id: `stu-${i + 1}`, tenant_id: tenantId, role: "student", full_name, email: emailOf(full_name, "mail.com"), class_name, roll_no: i + 1,
      fee_status, attendance_pct, email_verified, is_active, created_at: daysAgo(20 + i * 23),
    })),
    teachers: TEACHERS.map(([full_name, subject, classes, is_active], i) => ({
      id: `tch-${i + 1}`, tenant_id: tenantId, role: "teacher", full_name, email: emailOf(full_name.replace(/^(Ms|Mr)\.\s*/, ""), "school.edu"),
      subject, classes, email_verified: true, is_active, created_at: daysAgo(200 + i * 40),
    })),
  };
}

/** Replace the body with requests to your backend (TenantUser rows by role, without password_hash),
 *  e.g. fetch(`${API_BASE}/...`, { headers: { Authorization: `Bearer ${token}` } }), mapping profile and fee data into Student / Teacher. */
export async function loadPeople(tenantId: string): Promise<{ students: Student[]; teachers: Teacher[] }> {
  await new Promise((r) => setTimeout(r, 450));
  return SIMULATE_EMPTY ? { students: [], teachers: [] } : dummy(tenantId);
}

export function useSchoolPeople(tenantId: string) {
  const [data, setData] = useState<{ students: Student[]; teachers: Teacher[] }>({ students: [], teachers: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    loadPeople(tenantId)
      .then((d) => { if (!cancelled) { setData(d); setError(null); } })
      .catch(() => { if (!cancelled) setError("Could not load students and teachers. Try again shortly."); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [tenantId]);
  return { ...data, loading, error };
}
