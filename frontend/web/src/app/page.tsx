import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-zinc-950">
      {/* Simple Nav */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-indigo-600 rounded-lg" />
          <span className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">SaaSFlow</span>
        </div>
        <Link 
          href="/auth" 
          className="text-sm font-medium hover:text-indigo-600 transition-colors"
        >
          Sign In
        </Link>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        {/* Hero Section */}
        <div className="max-w-3xl space-y-6">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
            Launch your business in <span className="text-indigo-600">seconds.</span>
          </h1>
          
          <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed">
            The all-in-one platform for Gyms, Schools, and E-commerce. 
            Get your own <strong>custom subdomain</strong>, pick your theme, and start growing.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/auth"
              className="flex h-14 w-full sm:w-48 items-center justify-center rounded-xl bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-500/25 hover:bg-indigo-700 transition-all active:scale-95"
            >
              Start Free Trial
            </Link>
            <Link
              href="#features"
              className="flex h-14 w-full sm:w-48 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-900 font-semibold hover:bg-zinc-50 transition-all dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-50"
            >
              How it works
            </Link>
          </div>
        </div>

        {/* Feature Grid */}
        <div id="features" className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 max-w-6xl w-full">
          {[
            { title: "Gyms", desc: "Manage memberships & schedules", icon: "💪" },
            { title: "Schools", desc: "Student portals & course tracking", icon: "📚" },
            { title: "E-commerce", desc: "Inventory & storefront management", icon: "🛍️" }
          ].map((item) => (
            <div key={item.title} className="p-8 rounded-2xl bg-white border border-zinc-100 dark:bg-zinc-900 dark:border-zinc-800 text-left space-y-3">
              <span className="text-3xl">{item.icon}</span>
              <h3 className="text-xl font-bold dark:text-white">{item.title}</h3>
              <p className="text-zinc-500 dark:text-zinc-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="py-12 border-t border-zinc-100 dark:border-zinc-900 text-center text-zinc-500 text-sm">
        © 2026 SaaSFlow Inc. All rights reserved.
      </footer>
    </div>
  );
}