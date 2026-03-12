"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function IntroText() {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "center center"]
    });

    const opacity = useTransform(scrollYProgress, [0.3, 1], [0, 1]);
    const y = useTransform(scrollYProgress, [0.3, 1], [100, 0]);

    return (
        <section ref={ref} className="py-32 px-8 xl:px-0 max-w-7xl mx-auto flex items-center min-h-[60vh] text-white">
            <motion.div style={{ opacity, y }} className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-y-32 md:gap-x-32 w-full">
                <div>
                    <h3 className="text-xl text-neutral-500 uppercase tracking-widest mb-4 font-medium text-xs">Access</h3>
                    <h2 className="text-4xl md:text-5xl tracking-tight mb-6 font-light">
                        Direct Access to Private Travel
                    </h2>
                    <p className="text-muted text-lg md:text-xl font-light tracking-wide leading-relaxed">
                        Fly beyond boundaries with Jesko Jets. Our global operations ensure seamless, personalized travel experiences — from the first call to landing. Every journey is tailored to your comfort, privacy, and schedule.
                    </p>
                </div>
                <div>
                    <h3 className="text-xl text-neutral-500 uppercase tracking-widest mb-4 font-medium text-xs">Freedom</h3>
                    <h2 className="text-4xl md:text-5xl tracking-tight mb-6 font-light">
                        Your Freedom to Enjoy Life
                    </h2>
                    <p className="text-muted text-lg md:text-xl font-light tracking-wide leading-relaxed">
                        We value your time above all. Jesko Jets gives you the freedom to live, work, and relax wherever life takes you — without compromise.
                    </p>
                </div>
                <div>
                    <h3 className="text-xl text-neutral-500 uppercase tracking-widest mb-4 font-medium text-xs">The Standard</h3>
                    <h2 className="text-4xl md:text-5xl tracking-tight mb-6 font-light">
                        Precision and Excellence
                    </h2>
                    <p className="text-muted text-lg md:text-xl font-light tracking-wide leading-relaxed">
                        Each detail of your flight — from route planning to in-flight service — reflects our dedication to perfection. Our crew and fleet meet the highest global standards, ensuring reliability in every mission.
                    </p>
                </div>
                <div>
                    <h3 className="text-xl text-neutral-500 uppercase tracking-widest mb-4 font-medium text-xs">The Network</h3>
                    <h2 className="text-4xl md:text-5xl tracking-tight mb-6 font-light">
                        Global Reach,<br />Personal Touch
                    </h2>
                    <p className="text-muted text-lg md:text-xl font-light tracking-wide leading-relaxed">
                        With access to destinations in over 150 countries, Jesko Jets brings the world closer to you. Our experts manage every aspect of your flight, guaranteeing a smooth and effortless journey.
                    </p>
                </div>
            </motion.div>
        </section>
    );
}
