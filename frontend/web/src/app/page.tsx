"use client";
// import { useEffect, useState } from "react";
// import { usePlatformAuthStore } from "@/stores/platform-auth";
import { MainLandingPage } from "@/components/main-landing-page";
// import GymAdmin from "@/components/PlatformUserGymAdmin/gym-admin";
// import SchoolAdmin from "@/components/PLaformUSerSchoolAdmin/school-admin";

export default function Home() {
  // const user = usePlatformAuthStore((s) => s.user);
  // const user = null; // Placeholder for user state, replace with actual user state from your auth store
  // const [mounted, setMounted] = useState(false);

  // useEffect(() => {
  //   setMounted(true);
  // }, []);

  // if (!mounted) {
  //   return <MainLandingPage />;
  // }

  // if (user) {
  //   switch (user?.vertical) {
  //     case "GYM":
  //       return <GymAdmin signInHref="/auth?login=true" switchHref="/auth" />
  //     case "SCHOOL":
  //       return (
  //         <SchoolAdmin signInHref="/auth?login=true" switchHref="/auth" />
  //       );
  //     case "ECOMMERCE":
  //       return (
  //         <div className="flex min-h-screen items-center justify-center p-8 bg-zinc-50 dark:bg-zinc-950">
  //           <div className="text-center space-y-4">
  //             <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">School Admin Workspace</h1>
  //             <p className="text-zinc-500">Welcome back, {user.business_name} ({user.slug}.saas.com)</p>
  //           </div>
  //         </div>
  //       );
  //     case "ECOMMERCE":
  //       return (
  //         <div className="flex min-h-screen items-center justify-center p-8 bg-zinc-50 dark:bg-zinc-950">
  //           <div className="text-center space-y-4">
  //             <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">E-Commerce Admin Workspace</h1>
  //             <p className="text-zinc-500">Welcome back, {user.business_name} ({user.slug}.saas.com)</p>
  //           </div>
  //         </div>
  //       );
  //     default:
  //       break;
  //   }
  // }

  return <MainLandingPage />;
}
