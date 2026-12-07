import type { Metadata } from "next";
import { Hanken_Grotesk, Instrument_Serif, Syne, Kaushan_Script } from "next/font/google";
import "./globals.css";

const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-serif" });
const logo = Syne({ subsets: ["latin"], weight: "800", variable: "--font-logo" });
const script = Kaushan_Script({ subsets: ["latin"], weight: "400", variable: "--font-script" });

export const metadata: Metadata = {
  title: "KOSIS · Exclusive fashion collections",
  description: "Discover exclusive fashion collections.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${body.variable} ${serif.variable} ${logo.variable} ${script.variable}`}>{children}</body>
    </html>
  );
}
