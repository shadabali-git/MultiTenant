// All demo data + dummy image URLs live here. Image URLs carry their size
// (WIDTHxHEIGHT) so you can replace them later with real images of the same size.
const ph = (w: number, h: number, text: string) =>
  `https://placehold.co/${w}x${h}/14382b/f6f3ec/png?text=${encodeURIComponent(text)}`;

export const IMAGES = {
  avatar: ph(200, 200, "Student 200x200"),
  cover: ph(1200, 300, "Cover 1200x300"),
  logo: ph(80, 80, "Logo"),
  teacher: ph(64, 64, "T"),
};

export const student = {
  name: "Aarav Sharma",
  class: "10-B",
  roll: "14",
  admissionNo: "GA-2019-0412",
  dob: "14 Aug 2010",
  blood: "B+",
  house: "Cedar House",
  classTeacher: "Mrs. Meera Kapoor",
  guardian: "Rajesh Sharma",
  phone: "+91 00000 00000",
  email: "parent@example.com",
  address: "123 School Road, Your City, State 000000",
  interests: ["Cricket", "Robotics club", "Chess", "Debate"],
};

export type Day = { day: number; status: "present" | "absent" | "late" | "leave" | "holiday" };

// November 2026 starts on a Sunday.
const absent = [4, 17], late = [10, 23], leave = [26, 27];
export const attendanceMonth = "November 2026";
export const attendanceDays: Day[] = Array.from({ length: 30 }, (_, i) => {
  const day = i + 1, wd = i % 7;
  const status: Day["status"] =
    wd === 0 || wd === 6 ? "holiday" :
    absent.includes(day) ? "absent" :
    late.includes(day) ? "late" :
    leave.includes(day) ? "leave" : "present";
  return { day, status };
});

export const attendanceTrend = [
  { m: "Jul", v: 96 }, { m: "Aug", v: 93 }, { m: "Sep", v: 95 },
  { m: "Oct", v: 90 }, { m: "Nov", v: 86 },
];

export const exams = [
  { name: "Unit Test 1", subjects: [
    { s: "English", m: 41, max: 50, avg: 36 }, { s: "Mathematics", m: 44, max: 50, avg: 33 },
    { s: "Science", m: 39, max: 50, avg: 34 }, { s: "Social Science", m: 37, max: 50, avg: 35 },
    { s: "Hindi", m: 42, max: 50, avg: 38 } ] },
  { name: "Half-Yearly", subjects: [
    { s: "English", m: 78, max: 100, avg: 70 }, { s: "Mathematics", m: 91, max: 100, avg: 66 },
    { s: "Science", m: 84, max: 100, avg: 69 }, { s: "Social Science", m: 76, max: 100, avg: 71 },
    { s: "Hindi", m: 82, max: 100, avg: 74 } ] },
  { name: "Pre-Board 1", subjects: [
    { s: "English", m: 81, max: 100, avg: 72 }, { s: "Mathematics", m: 94, max: 100, avg: 68 },
    { s: "Science", m: 88, max: 100, avg: 70 }, { s: "Social Science", m: 79, max: 100, avg: 72 },
    { s: "Hindi", m: 85, max: 100, avg: 75 } ] },
];
export const rank = { class: 3, of: 42 };

export const grade = (p: number) =>
  p >= 90 ? "A1" : p >= 80 ? "A2" : p >= 70 ? "B1" : p >= 60 ? "B2" : p >= 50 ? "C1" : "C2";

export const timetable: Record<string, { time: string; subject: string; teacher: string; room: string }[]> = {
  Mon: [
    { time: "08:00", subject: "Mathematics", teacher: "Mr. A. Verma", room: "R-204" },
    { time: "08:45", subject: "English", teacher: "Mrs. M. Kapoor", room: "R-204" },
    { time: "09:30", subject: "Science", teacher: "Dr. S. Iyer", room: "Lab 2" },
    { time: "10:30", subject: "Hindi", teacher: "Mrs. N. Joshi", room: "R-204" },
    { time: "11:15", subject: "Social Science", teacher: "Mr. P. Singh", room: "R-204" },
    { time: "12:00", subject: "Sports", teacher: "Mr. D. Khan", room: "Ground" },
  ],
  Tue: [
    { time: "08:00", subject: "English", teacher: "Mrs. M. Kapoor", room: "R-204" },
    { time: "08:45", subject: "Science", teacher: "Dr. S. Iyer", room: "Lab 2" },
    { time: "09:30", subject: "Mathematics", teacher: "Mr. A. Verma", room: "R-204" },
    { time: "10:30", subject: "Computer", teacher: "Ms. R. Das", room: "IT Lab" },
    { time: "11:15", subject: "Hindi", teacher: "Mrs. N. Joshi", room: "R-204" },
    { time: "12:00", subject: "Library", teacher: "Mr. T. Paul", room: "Library" },
  ],
  Wed: [
    { time: "08:00", subject: "Science", teacher: "Dr. S. Iyer", room: "Lab 2" },
    { time: "08:45", subject: "Mathematics", teacher: "Mr. A. Verma", room: "R-204" },
    { time: "09:30", subject: "Social Science", teacher: "Mr. P. Singh", room: "R-204" },
    { time: "10:30", subject: "English", teacher: "Mrs. M. Kapoor", room: "R-204" },
    { time: "11:15", subject: "Art", teacher: "Ms. L. Bose", room: "Art Room" },
    { time: "12:00", subject: "Hindi", teacher: "Mrs. N. Joshi", room: "R-204" },
  ],
  Thu: [
    { time: "08:00", subject: "Mathematics", teacher: "Mr. A. Verma", room: "R-204" },
    { time: "08:45", subject: "Hindi", teacher: "Mrs. N. Joshi", room: "R-204" },
    { time: "09:30", subject: "English", teacher: "Mrs. M. Kapoor", room: "R-204" },
    { time: "10:30", subject: "Science Practical", teacher: "Dr. S. Iyer", room: "Lab 2" },
    { time: "11:15", subject: "Science Practical", teacher: "Dr. S. Iyer", room: "Lab 2" },
    { time: "12:00", subject: "Music", teacher: "Mr. K. Rao", room: "Music Room" },
  ],
  Fri: [
    { time: "08:00", subject: "Social Science", teacher: "Mr. P. Singh", room: "R-204" },
    { time: "08:45", subject: "Mathematics", teacher: "Mr. A. Verma", room: "R-204" },
    { time: "09:30", subject: "Computer", teacher: "Ms. R. Das", room: "IT Lab" },
    { time: "10:30", subject: "English", teacher: "Mrs. M. Kapoor", room: "R-204" },
    { time: "11:15", subject: "Science", teacher: "Dr. S. Iyer", room: "Lab 2" },
    { time: "12:00", subject: "Assembly & Mentoring", teacher: "Class teacher", room: "Hall" },
  ],
};

export type Hw = { id: number; subject: string; title: string; due: string; done: boolean };
export const homework: Hw[] = [
  { id: 1, subject: "Mathematics", title: "Trigonometry exercise 8.3, Q1–12", due: "08 Dec", done: false },
  { id: 2, subject: "Science", title: "Draw and label the human eye", due: "09 Dec", done: false },
  { id: 3, subject: "English", title: "Letter writing: complaint to the editor", due: "09 Dec", done: true },
  { id: 4, subject: "Hindi", title: "Chapter 10 summary (10 lines)", due: "10 Dec", done: false },
  { id: 5, subject: "Social Science", title: "Map work: major rivers of India", due: "11 Dec", done: true },
];

export const fees = [
  { term: "Term 1 (Apr–Jun)", amount: 14500, status: "Paid", date: "02 Apr 2026" },
  { term: "Term 2 (Jul–Sep)", amount: 14500, status: "Paid", date: "05 Jul 2026" },
  { term: "Term 3 (Oct–Dec)", amount: 14500, status: "Due", date: "Due 15 Dec 2026" },
  { term: "Term 4 (Jan–Mar)", amount: 14500, status: "Upcoming", date: "Due 15 Mar 2027" },
];

export const notices = [
  { id: 1, title: "Pre-Board 2 timetable released", date: "05 Dec", tag: "Exams", text: "Pre-Board 2 begins on 12 January. Datesheet is available at the front office." },
  { id: 2, title: "Annual Day rehearsals", date: "04 Dec", tag: "Events", text: "Students in the dance and drama groups report to the hall at 2:30 pm daily." },
  { id: 3, title: "Winter uniform from 10 December", date: "02 Dec", tag: "General", text: "Navy blazer and grey trousers are mandatory from Thursday." },
  { id: 4, title: "Parent–teacher meeting", date: "28 Nov", tag: "Meeting", text: "Saturday 13 December, 9:00 am to 1:00 pm. Please bring the diary." },
];
