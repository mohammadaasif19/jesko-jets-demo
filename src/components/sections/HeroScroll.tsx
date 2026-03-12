"use client";
import { useRef, useState } from "react";
import { useScroll, useTransform, motion, useMotionValueEvent } from "framer-motion";
import { useImagePreloader } from "@/hooks/useImagePreloader";
import CanvasSequence from "../ui/CanvasSequence";

export default function HeroScroll() {
    const containerRef = useRef<HTMLDivElement>(null);
    const frameCount = 120;
    const { images, progress, isLoaded } = useImagePreloader("/ezgif-3aec81d956d042c0-png-split/", frameCount, 3, "ezgif-frame-", ".png");

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const rawFrameIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

    const titleOpacity = useTransform(scrollYProgress, [0, 0.05, 0.1, 0.15], [0, 1, 1, 0]);
    const titleScale = useTransform(scrollYProgress, [0, 0.15], [0.9, 1.1]);

    const block1Opacity = useTransform(scrollYProgress, [0.15, 0.2, 0.3, 0.35], [0, 1, 1, 0]);
    const block1Y = useTransform(scrollYProgress, [0.15, 0.2, 0.3, 0.35], [50, 0, 0, -50]);

    const block2Opacity = useTransform(scrollYProgress, [0.35, 0.4, 0.5, 0.55], [0, 1, 1, 0]);
    const block2Y = useTransform(scrollYProgress, [0.35, 0.4, 0.5, 0.55], [50, 0, 0, -50]);

    const block3Opacity = useTransform(scrollYProgress, [0.55, 0.6, 0.7, 0.75], [0, 1, 1, 0]);
    const block3Y = useTransform(scrollYProgress, [0.55, 0.6, 0.7, 0.75], [50, 0, 0, -50]);

    const block4Opacity = useTransform(scrollYProgress, [0.75, 0.8, 0.9, 0.95], [0, 1, 1, 0]);
    const block4Y = useTransform(scrollYProgress, [0.75, 0.8, 0.9, 0.95], [50, 0, 0, -50]);

    // Blur effect at the end of the scroll to seamlessly transition into PlaneMorph
    const endBlur = useTransform(scrollYProgress, [0.9, 1], ["blur(0px)", "blur(60px)"]);

    return (
        <section ref={containerRef} className="h-[700vh] relative w-full bg-background">
            <div id="hero" className="absolute top-[50vh] left-0 pointer-events-none" />
            <div className="h-screen sticky top-0 overflow-hidden w-full flex items-center justify-center">
                {!isLoaded ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center z-50 bg-background text-foreground">
                        <div className="w-64 h-1 bg-neutral-900 rounded-full overflow-hidden">
                            <div className="h-full bg-white transition-all duration-300" style={{ width: `${progress}%` }} />
                        </div>
                        <p className="mt-4 text-xs tracking-widest uppercase text-muted">Initializing Flight {Math.round(progress)}%</p>
                    </div>
                ) : (
                    <motion.div style={{ filter: endBlur }} className="absolute inset-0 z-0 after:content-[''] after:absolute after:inset-0 after:bg-black/40">
                        <CanvasSequence images={images} frameIndex={rawFrameIndex} />
                    </motion.div>
                )}

                {/* Initial Title */}
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none p-4">
                    <motion.h1
                        style={{ opacity: titleOpacity, scale: titleScale }}
                        className="text-6xl md:text-[10rem] font-bold tracking-tighter text-white uppercase text-center drop-shadow-2xl"
                    >
                        Jesko Jets
                    </motion.h1>
                </div>

                {/* Sequential Text Blocks */}
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none px-8 md:px-16 w-full max-w-5xl mx-auto text-center">

                    {/* Block 1 */}
                    <motion.div style={{ opacity: block1Opacity, y: block1Y }} className="absolute w-full px-4">
                        <h3 className="text-xl text-neutral-300 uppercase tracking-widest mb-4 font-medium text-xs">Direct Access</h3>
                        <h2 className="text-4xl md:text-6xl tracking-tight mb-6 font-light text-white">
                            Direct Access to Private Travel
                        </h2>
                        <p className="text-neutral-200 text-lg md:text-2xl font-light tracking-wide leading-relaxed max-w-3xl mx-auto drop-shadow-md">
                            Fly beyond boundaries with Jesko Jets. Our global operations ensure seamless, personalized travel experiences — from the first call to landing. Every journey is tailored to your comfort, privacy, and schedule.
                        </p>
                    </motion.div>

                    {/* Block 2 */}
                    <motion.div style={{ opacity: block2Opacity, y: block2Y }} className="absolute w-full px-4">
                        <h3 className="text-xl text-neutral-300 uppercase tracking-widest mb-4 font-medium text-xs">Freedom</h3>
                        <h2 className="text-4xl md:text-6xl tracking-tight mb-6 font-light text-white">
                            Your Freedom to Enjoy Life
                        </h2>
                        <p className="text-neutral-200 text-lg md:text-2xl font-light tracking-wide leading-relaxed max-w-3xl mx-auto drop-shadow-md">
                            We value your time above all. Jesko Jets gives you the freedom to live, work, and relax wherever life takes you — without compromise.
                        </p>
                    </motion.div>

                    {/* Block 3 */}
                    <motion.div style={{ opacity: block3Opacity, y: block3Y }} className="absolute w-full px-4">
                        <h3 className="text-xl text-neutral-300 uppercase tracking-widest mb-4 font-medium text-xs">The Standard</h3>
                        <h2 className="text-4xl md:text-6xl tracking-tight mb-6 font-light text-white">
                            Precision and Excellence
                        </h2>
                        <p className="text-neutral-200 text-lg md:text-2xl font-light tracking-wide leading-relaxed max-w-3xl mx-auto drop-shadow-md">
                            Each detail of your flight — from route planning to in-flight service — reflects our dedication to perfection. Our crew and fleet meet the highest global standards, ensuring reliability in every mission.
                        </p>
                    </motion.div>

                    {/* Block 4 */}
                    <motion.div style={{ opacity: block4Opacity, y: block4Y }} className="absolute w-full px-4">
                        <h3 className="text-xl text-neutral-300 uppercase tracking-widest mb-4 font-medium text-xs">The Network</h3>
                        <h2 className="text-4xl md:text-6xl tracking-tight mb-6 font-light text-white">
                            Global Reach, Personal Touch
                        </h2>
                        <p className="text-neutral-200 text-lg md:text-2xl font-light tracking-wide leading-relaxed max-w-3xl mx-auto drop-shadow-md">
                            With access to destinations in over 150 countries, Jesko Jets brings the world closer to you. Our experts manage every aspect of your flight, guaranteeing a smooth and effortless journey.
                        </p>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
