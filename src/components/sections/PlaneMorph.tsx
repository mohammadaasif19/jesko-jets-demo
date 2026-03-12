"use client";
import { useRef, useState } from "react";
import { useScroll, useTransform, motion, useMotionValueEvent } from "framer-motion";
import { useImagePreloader } from "@/hooks/useImagePreloader";
import CanvasSequence from "../ui/CanvasSequence";
import { MoveRight } from "lucide-react";

export default function PlaneMorph() {
    const containerRef = useRef<HTMLDivElement>(null);
    const frameCount = 120;
    const { images, isLoaded, progress } = useImagePreloader("/plane/", frameCount, 3, "ezgif-frame-", ".png");

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const rawFrameIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

    // Crossfade transition
    const bgOpacity = useTransform(scrollYProgress, [0, 0.14], [0, 1]);
    const canvasOpacity = useTransform(scrollYProgress, [0, 0.14], [0, 0.8]);

    // Left Sticky Text and Right Title
    const titleOpacity = useTransform(scrollYProgress, [0.15, 0.25, 0.8, 0.9], [0, 1, 1, 0]);

    // Right Sticky Specs - sequential reveals
    const specOpacity1 = useTransform(scrollYProgress, [0.3, 0.4], [0, 1]);
    const specOpacity2 = useTransform(scrollYProgress, [0.45, 0.55], [0, 1]);
    const specOpacity3 = useTransform(scrollYProgress, [0.6, 0.7], [0, 1]);
    const specOpacity4 = useTransform(scrollYProgress, [0.75, 0.85], [0, 1]);

    return (
        <section ref={containerRef} className="h-[700vh] relative w-full -mt-[100vh] z-10">
            <div id="fleet" className="absolute top-[200vh] left-0 pointer-events-none" />
            {!isLoaded ? (
                <div className="h-screen sticky top-0 flex flex-col items-center justify-center bg-transparent text-foreground z-50">
                    <div className="w-64 h-1 bg-neutral-900 rounded-full overflow-hidden">
                        <div className="h-full bg-white transition-all duration-300" style={{ width: `${progress}%` }} />
                    </div>
                </div>
            ) : (
                <div className="h-screen sticky top-0 overflow-hidden w-full flex items-center">

                    {/* Fading Background to cover the previous section */}
                    <motion.div style={{ opacity: bgOpacity }} className="absolute inset-0 bg-background z-[-1]" />

                    {/* Fading Canvas Sequence */}
                    <motion.div style={{ opacity: canvasOpacity }} className="absolute inset-0 z-0 mix-blend-screen pointer-events-none">
                        <CanvasSequence images={images} frameIndex={rawFrameIndex} />
                    </motion.div>

                    {/* Content Overlay */}
                    <div className="relative z-10 w-full max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 xl:px-20 flex justify-between h-full py-32 pointer-events-none">

                        <motion.div style={{ opacity: titleOpacity }} className="w-1/2 md:w-1/3 flex flex-col justify-center">
                            <h2 className="text-4xl md:text-6xl lg:text-8xl tracking-tighter font-light mb-4 drop-shadow-lg">
                                Fly in<br />Luxury
                            </h2>
                            <div className="w-8 md:w-12 h-[1px] bg-white mb-6" />
                            <p className="text-muted tracking-widest uppercase text-[10px] md:text-xs max-w-[200px] md:max-w-none">
                                Gulfstream 650ER Architecture
                            </p>
                        </motion.div>

                        <div className="w-1/2 md:w-1/3 flex flex-col justify-center gap-12 items-end text-right">
                            <motion.div style={{ opacity: titleOpacity }} className="mb-8">
                                <h3 className="text-xl md:text-3xl font-light tracking-tight">Gulfstream 650ER</h3>
                                <p className="text-muted uppercase tracking-widest text-[10px] md:text-xs mt-2">Ultra long range Aircraft</p>
                            </motion.div>

                            <motion.div style={{ opacity: specOpacity1 }} className="flex flex-col items-end">
                                <span className="text-muted text-xs uppercase tracking-widest mb-1 flex items-center gap-2">
                                    Maximum Range <MoveRight size={14} />
                                </span>
                                <span className="text-2xl font-medium tracking-tight">11,263 KM</span>
                            </motion.div>

                            <motion.div style={{ opacity: specOpacity2 }} className="flex flex-col items-end">
                                <span className="text-muted text-xs uppercase tracking-widest mb-1 flex items-center gap-2">
                                    Speed <MoveRight size={14} />
                                </span>
                                <span className="text-2xl font-medium tracking-tight">480 KNOTS</span>
                            </motion.div>

                            <motion.div style={{ opacity: specOpacity3 }} className="flex flex-col items-end">
                                <span className="text-muted text-xs uppercase tracking-widest mb-1 flex items-center gap-2">
                                    Capacity <MoveRight size={14} />
                                </span>
                                <span className="text-2xl font-medium tracking-tight whitespace-nowrap">Up to 12 seats (+1 cabin server)</span>
                            </motion.div>

                            <motion.div style={{ opacity: specOpacity4 }} className="flex flex-col items-end text-right">
                                <span className="text-muted text-xs uppercase tracking-widest mb-1 flex items-center gap-2">
                                    Endurance / Altitude <MoveRight size={14} />
                                </span>
                                <span className="text-2xl font-medium tracking-tight">14 HRS / 15,544 M</span>
                            </motion.div>
                        </div>

                    </div>
                </div>
            )}
        </section>
    );
}
