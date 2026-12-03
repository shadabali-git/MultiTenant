"use client";
import { motion, useScroll, useSpring } from "framer-motion";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { VerticalsBento } from "@/components/verticals-bento";
import { TenantArchitectureFlow } from "@/components/tenant-architecture-flow";
import { PricingMatrix } from "@/components/pricing-matrix";
import { Footer } from "@/components/footer";

export function MainLandingPage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.2 });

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
