"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Globe, Menu, X, LogIn, UserPlus, LogOut, User } from "lucide-react";
import { useWorkspace } from "@/lib/workspace-context";
import type { VerticalId } from "@/lib/data";
// import { usePlatformAuthStore } from "@/stores/platform-auth";
import Link from "next/link";

const verticalLinks: { label: string; id: VerticalId }[] = [
  { label: "Gyms", id: "gym" },
  { label: "Schools", id: "school" },
  { label: "Ecommerce", id: "ecommerce" },
];

export function Navbar() {
  const { setVertical, openOnboarding } = useWorkspace();
  const [menu, setMenu] = useState(false);

  // const user = usePlatformAuthStore((s) => s.user);
  // const logout = usePlatformAuthStore((s) => s.logout);

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, []);

  const link = "rounded-full px-3 py-1.5 text-sm text-mute transition-colors hover:text-white";

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3">
      <nav aria-label="Main" className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-white/10 bg-ink-900/60 py-2 pl-5 pr-2 backdrop-blur-md">
        <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight text-white">
          <span className="grid size-6 place-items-center rounded-md bg-white text-[13px] font-bold text-black">A</span>Atlas
        </a>
        <div className="hidden items-center md:flex">
          {verticalLinks.map((l) => (
            <a key={l.id} href="#verticals" onClick={() => setVertical(l.id)} className={link}>
              {l.label}
            </a>
          ))}
          <span className="mx-2 h-4 w-px bg-white/10" />
          <a href="#architecture" className={link}>Architecture</a>
          <a href="#pricing" className={link}>Pricing</a>
        </div>

        <Link href="/register" onClick={() => setMenu(false)} className="flex items-center justify-center gap-1.5 rounded-full bg-white py-2.5 text-sm font-semibold text-black">
          <UserPlus size={15} />Register
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          <button onClick={() => openOnboarding()} className="flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-1.5 text-sm text-white/80 hover:bg-white/5">
            <Globe size={14} />Preview subdomain
          </button>

          {/* {user ? (
            <div className="flex items-center gap-3 pl-2">
              <div className="flex items-center gap-1.5 text-xs text-zinc-300 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
                <User size={13} className="text-indigo-400" />
                <span className="font-medium text-white">{user.business_name}</span>
                <span className="text-zinc-500 font-mono">({user.slug})</span>
              </div>
              <button
                onClick={() => logout()}
                title="Log Out"
                className="grid size-8 place-items-center rounded-full border border-white/10 text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
              >
                <LogOut size={15} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/auth?login=true" className="flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-1.5 text-sm text-white/80 hover:bg-white/5">
                <LogIn size={14} />Log In
              </Link>
              <Link href="/auth" className="flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-black hover:bg-white/90">
                <UserPlus size={14} />Register
              </Link>
            </div>
          )} */}
        </div>

        <button className="grid size-9 place-items-center rounded-full border border-white/10 md:hidden text-white" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
          {menu ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {menu && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="mx-auto mt-2 max-w-5xl rounded-3xl border border-white/10 bg-ink-900/90 p-4 backdrop-blur-xl md:hidden text-white">
            <div className="flex flex-col">
              {verticalLinks.map((l) => (
                <a key={l.id} href="#verticals" className="rounded-xl px-3 py-3 hover:bg-white/5" onClick={() => { setVertical(l.id); setMenu(false); }}>
                  {l.label}
                </a>
              ))}
              <a href="#architecture" className="rounded-xl px-3 py-3 hover:bg-white/5" onClick={() => setMenu(false)}>Architecture</a>
              <a href="#pricing" className="rounded-xl px-3 py-3 hover:bg-white/5" onClick={() => setMenu(false)}>Pricing</a>
            </div>
            <div className="mt-3 grid gap-2 border-t border-white/10 pt-3">
              <button onClick={() => { setMenu(false); openOnboarding(); }} className="rounded-full border border-white/10 py-2.5 text-sm">Preview subdomain</button>
              {/* {user ? (
                <div className="space-y-2">
                  <div className="text-center text-xs text-zinc-400 py-1">Logged in as <span className="text-white font-medium">{user.business_name}</span></div>
                  <button onClick={() => { logout(); setMenu(false); }} className="w-full flex items-center justify-center gap-2 rounded-full bg-red-500/10 border border-red-500/20 py-2.5 text-sm font-semibold text-red-400">
                    <LogOut size={16} />Log Out
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link href="/auth?login=true" onClick={() => setMenu(false)} className="flex items-center justify-center gap-1.5 rounded-full border border-white/10 py-2.5 text-sm">
                    <LogIn size={15} />Log In
                  </Link>
                  <Link href="/auth" onClick={() => setMenu(false)} className="flex items-center justify-center gap-1.5 rounded-full bg-white py-2.5 text-sm font-semibold text-black">
                    <UserPlus size={15} />Register
                  </Link>
                </div>
              )} */}


            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
