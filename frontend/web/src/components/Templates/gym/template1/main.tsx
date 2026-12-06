'use client';

import React from 'react';
import Header from './Header';
import Hero from './Hero';
import About from './About';
import Programs from './Programs';
import Pricing from './Pricing';
import Contact from './Contact';
import Footer from './Footer';

export default function Main() {
    return (
        <div className="min-h-screen bg-[#0B0B0B] text-white selection:bg-[#95EF45] selection:text-[#0B0B0B]">
            {/* Load Oswald Condensed Display Font */}
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@600;700&display=swap');
        html {
          scroll-behavior: smooth;
        }
      `}</style>

            <Header />
            <main>
                <Hero />
                <About />
                <Programs />
                <Pricing />
                <Contact />
            </main>
            <Footer />
        </div>
    );
}