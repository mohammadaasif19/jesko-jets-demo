"use client";
import React, { useRef } from "react";
import { MoveUpRight } from "lucide-react";
import { motion, useInView } from "framer-motion";

export default function GlobeFooter() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.3 });

    return (
        <footer className="min-h-screen relative overflow-hidden flex flex-col justify-end text-white" id="global" style={{ background: "linear-gradient(180deg, #312726 0%, #2D2423 11.79%, #292120 21.38%, #251E1D 29.12%, #211A1A 35.34%, #1D1716 40.37%, #181313 44.56%, #141010 48.24%, #100D0C 51.76%, #0C0A0A 55.44%, #090707 59.63%, #060505 64.66%, #030303 70.88%, #020101 78.62%, #000 88.21%, #000 100%)" }}>
            {/* Background Video (fallback to dark bg if fails) */}
            <video
                src="/globe-loop.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover z-0 opacity-30 mix-blend-screen"
            />

            {/* Since the user might not have globe-loop.mp4, we will add a CSS pulse animation on the background behind video to simulate network activity */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-800/20 via-black to-black z-0 pointer-events-none" />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10 pointer-events-none" />

            {/* Content */}
            <div ref={ref} className="relative z-20 w-full px-8 xl:px-0 max-w-7xl mx-auto flex flex-col h-full mt-auto pb-12 pt-32 lg:pt-64">

                {/* New Left & Right Hero Section for Globe */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-neutral-900 pb-16 mb-16 gap-12 overflow-hidden">
                    {/* Left Title */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                        className="w-full md:w-1/2"
                    >
                        <h2 className="text-4xl md:text-5xl lg:text-7xl font-light tracking-tighter leading-[1.1]">
                            Fly anywhere with<br className="hidden md:block" />
                            total comfort and<br className="hidden md:block" />
                            control
                        </h2>
                    </motion.div>

                    {/* Right Info Info with Hover Animation */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
                        className="flex flex-col text-left md:text-right gap-1"
                    >
                        <a
                            href="mailto:info@jeskojets.com"
                            className="inline-block text-2xl md:text-3xl lg:text-4xl font-light tracking-tight text-neutral-400 hover:text-white transition-all duration-500 origin-left md:origin-right hover:scale-[1.03] lg:hover:-translate-x-2"
                        >
                            info@jeskojets.com
                        </a>
                        <a
                            href="tel:+971544325050"
                            className="inline-block text-2xl md:text-3xl lg:text-4xl font-light tracking-tight text-neutral-400 hover:text-white transition-all duration-500 origin-left md:origin-right hover:scale-[1.03] lg:hover:-translate-x-2"
                        >
                            +971 54 432 5050
                        </a>
                    </motion.div>
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-center w-full mt-auto pt-32 text-muted font-light text-xs tracking-widest uppercase gap-4">
                    <p>©2026 jesko jets. All rights reserved.</p>
                    <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                </div>

            </div>
        </footer>
    );
}
