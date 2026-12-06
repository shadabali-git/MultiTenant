"use client";
import { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import Dashboard from "./Dashboard";
import Profile from "./Profile";
import Attendance from "./Attendance";
import Results from "./Results";
import Timetable from "./Timetable";
import Homework from "./Homework";
import Fees from "./Fees";
import Notices from "./Notices";

export default function Main() {
  const [view, setView] = useState("dashboard");
  const [menu, setMenu] = useState(false);

  const go = (id: string) => {
    setView(id);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="min-h-screen">
      <Sidebar active={view} onChange={go} open={menu} onClose={() => setMenu(false)} />
      <div className="lg:ml-64">
        <Topbar onMenu={() => setMenu(true)} onBell={() => go("notices")} />
        <main className="mx-auto max-w-6xl px-4 py-8 md:px-8">
          {view === "dashboard" && <Dashboard go={go} />}
          {view === "profile" && <Profile />}
          {view === "attendance" && <Attendance />}
          {view === "results" && <Results />}
          {view === "timetable" && <Timetable />}
          {view === "homework" && <Homework />}
          {view === "fees" && <Fees />}
          {view === "notices" && <Notices />}
        </main>
      </div>
    </div>
  );
}
