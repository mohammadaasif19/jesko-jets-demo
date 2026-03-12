"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function VideoBanner() {
    const containerRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    // Slight parallax effect on the video
    const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

    return (
        <section ref={containerRef} className="w-full relative px-8 xl:px-0 max-w-7xl mx-auto py-16 md:py-32 xl:py-48 overflow-hidden text-white">
            <div className="mb-16">
                <div className="w-12 h-[1px] bg-white mb-6" />
                <h2 className="text-4xl md:text-6xl tracking-tight font-light">A Better Way to Fly</h2>
            </div>
            <motion.div
                style={{ scale }}
                className="w-full aspect-[4/3] md:aspect-[21/9] relative overflow-hidden bg-neutral-900 border border-neutral-800 shadow-2xl"
            >
                <div className="absolute inset-0 z-10 box-border border border-white/10 pointer-events-none" />
                <motion.video
                    style={{ y }}
                    src="/Whisk_mzyyigmyqmmxymyk1syzumytm2m5qtl3yzym1sy.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-[120%] object-cover pointer-events-none"
                />
            </motion.div>
        </section>
    );
}
