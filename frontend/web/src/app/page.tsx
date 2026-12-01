"use client";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { VerticalsBento } from "@/components/verticals-bento";
import { TenantArchitectureFlow } from "@/components/tenant-architecture-flow";
import { PricingMatrix } from "@/components/pricing-matrix";
import { Footer } from "@/components/footer";
import GymAdmin from "@/components/PlatformUserGymAdmin/gym-admin";
import { usePlatformAuthStore } from "@/stores/platform-auth";

export default function Home() {
  const user = usePlatformAuthStore((s) => s.user);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.2 });

  if (mounted && user && user.vertical === "GYM") {
    return <GymAdmin signInHref="/login" switchHref="/admin" />;
  }

  return (
    <>
      <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-white/70" />
      <Navbar />
      <main>
        <Hero />
        <VerticalsBento />
        <TenantArchitectureFlow />
        <PricingMatrix />
      </main>
      <Footer />
    </>
  );
}