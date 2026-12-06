'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="w-full py-7">
            <div className="max-w-[1380px] mx-auto px-6 md:px-12 flex items-center justify-between">
                {/* Brand */}
                <a
                    href="#home"
                    className="text-3xl md:text-4xl font-extrabold tracking-tighter text-[#95EF45] uppercase"
                    style={{ fontFamily: "'Oswald', 'Impact', sans-serif" }}
                >
                    FITZONE
                </a>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-10 text-[15px] font-medium text-neutral-300">
                    <a
                        href="#home"
                        className="text-white relative pb-1.5 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-[#95EF45]"
                    >
                        Home
                    </a>
                    <a href="#pricing" className="hover:text-white transition-colors">
                        Pricing
                    </a>
                    <a href="#about" className="hover:text-white transition-colors">
                        About us
                    </a>
                    <a href="#contact" className="hover:text-white transition-colors">
                        Contact
                    </a>
                </nav>

                {/* CTA Button */}
                <div className="hidden md:block">
                    <a
                        href="#contact"
                        className="rounded-full border border-[#95EF45]/80 px-6 py-2.5 text-sm font-medium text-[#95EF45] hover:bg-[#95EF45] hover:text-[#0B0B0B] transition-all duration-200"
                    >
                        Book a consultation
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="md:hidden text-white p-2 rounded-lg hover:bg-neutral-900"
                    aria-label="Toggle Menu"
                >
                    {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Dropdown */}
            {mobileMenuOpen && (
                <div className="md:hidden mt-4 px-6 pb-6 border-b border-neutral-800 flex flex-col gap-4 text-sm text-neutral-300">
                    <a href="#home" onClick={() => setMobileMenuOpen(false)} className="text-white font-semibold">
                        Home
                    </a>
                    <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">
                        Pricing
                    </a>
                    <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">
                        About us
                    </a>
                    <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">
                        Contact
                    </a>
                    <a
                        href="#contact"
                        onClick={() => setMobileMenuOpen(false)}
                        className="mt-2 inline-block text-center rounded-full border border-[#95EF45] px-6 py-2.5 text-[#95EF45] font-medium"
                    >
                        Book a consultation
                    </a>
                </div>
            )}
        </header>
    );
}