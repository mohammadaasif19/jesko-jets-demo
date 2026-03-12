"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LoadingRadar from "@/components/ui/loading-radar";

export default function Preloader() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // We can simulate a minimum load time or respond to actual load events
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2500); // 2.5 seconds feels like a good "luxury" intro time

        // Also handle the window load event
        const handleLoad = () => {
             // We might want to clear the timer and hide immediately, 
             // but usually a minimum time is better for branding/vibe
        };

        window.addEventListener('load', handleLoad);

        return () => {
            clearTimeout(timer);
            window.removeEventListener('load', handleLoad);
        };
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ 
                        opacity: 0,
                        scale: 1.5,
                        transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] }
                    }}
                    className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black"
                >
                    <motion.div 
                        exit={{ 
                            scale: 2,
                            opacity: 0,
                            transition: { duration: 1, ease: "easeIn" }
                        }}
                        className="flex flex-col items-center gap-12"
                    >
                        <LoadingRadar />
                        <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="flex flex-col items-center"
                        >
                            <h2 className="text-white text-xs tracking-[0.5em] uppercase font-light">
                                Jesko Jets
                            </h2>
                            <p className="text-neutral-500 text-[10px] tracking-[0.3em] uppercase mt-2">
                                Initializing Systems...
                            </p>
                        </motion.div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
