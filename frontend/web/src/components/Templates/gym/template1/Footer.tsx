'use client';

import React from 'react';

export default function Footer() {
    return (
        <footer className="border-t border-neutral-900 py-12 bg-[#0B0B0B]">
            <div className="max-w-[1380px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
                <a
                    href="#home"
                    className="text-3xl font-extrabold tracking-tighter text-[#95EF45] uppercase"
                    style={{ fontFamily: "'Oswald', 'Impact', sans-serif" }}
                >
                    FITZONE
                </a>

                <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-neutral-400">
                    <a href="#home" className="hover:text-white transition-colors">
                        Home
                    </a>
                    <a href="#about" className="hover:text-white transition-colors">
                        About us
                    </a>
                    <a href="#programs" className="hover:text-white transition-colors">
                        Programs
                    </a>
                    <a href="#pricing" className="hover:text-white transition-colors">
                        Pricing
                    </a>
                    <a href="#contact" className="hover:text-white transition-colors">
                        Contact
                    </a>
                </div>

                <p className="text-xs text-neutral-500">
                    © {new Date().getFullYear()} FITZONE Club. All rights reserved.
                </p>
            </div>
        </footer>
    );
}