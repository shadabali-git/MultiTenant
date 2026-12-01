import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { WorkspaceProvider } from "@/lib/workspace-context";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const jbmono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jbmono", display: "swap" });

export const metadata: Metadata = {
  title: "Atlas — a branded workspace for every business you run",
  description: "Pick a vertical and a plan. Get your own subdomain with isolated members, students or customers in minutes.",
};
export const viewport: Viewport = { themeColor: "#07080d", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jbmono.variable}`}>
      <body className="min-h-screen overflow-x-hidden antialiased">
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute -top-40 left-1/2 h-[42rem] w-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(110,120,255,0.20),transparent)]" />
          <div className="absolute top-[40%] -right-40 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgba(255,138,76,0.10),transparent)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:96px_100%] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
        </div>
        <WorkspaceProvider>{children}</WorkspaceProvider>
      </body>
    </html>
  );
}