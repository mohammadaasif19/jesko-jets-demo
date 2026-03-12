"use client";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { RippleButton } from "@/components/ui/ripple-button";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        e.preventDefault();
        const href = e.currentTarget.getAttribute('href');
        if (!href || !href.startsWith('#')) return;

        // @ts-ignore
        if (window.lenis) {
            // @ts-ignore
            window.lenis.scrollTo(href, {
                offset: 0,
                duration: 1.5,
                easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
            });
        } else {
            const targetId = href.replace('#', '');
            const elem = document.getElementById(targetId);
            elem?.scrollIntoView({ behavior: 'smooth' });
        }
        setIsOpen(false);
    };

    return (
        <>
            <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between p-8 xl:px-16 text-white mix-blend-difference pointer-events-none">

                {/* Left Side: Logo & Nav Links */}
                <div className="flex items-center gap-12 lg:gap-16 pointer-events-auto">
                    <a
                        href="#hero"
                        onClick={handleScroll}
                        className="text-xl font-bold tracking-widest uppercase flex items-center gap-2 pr-4 border-r border-transparent md:border-white/20"
                    >
                        Jesko
                    </a>

                    {/* Desktop Header Links */}
                    <div className="hidden md:flex items-center gap-8">
                        <a href="#hero" onClick={handleScroll} className="text-xs font-medium tracking-widest uppercase hover:text-neutral-400 transition-colors">About</a>
                        <a href="#fleet" onClick={handleScroll} className="text-xs font-medium tracking-widest uppercase hover:text-neutral-400 transition-colors">Our Fleet</a>
                        <a href="#advantages" onClick={handleScroll} className="text-xs font-medium tracking-widest uppercase hover:text-neutral-400 transition-colors">Advantages</a>
                        <a href="#global" onClick={handleScroll} className="text-xs font-medium tracking-widest uppercase hover:text-neutral-400 transition-colors">Global</a>
                    </div>
                </div>

                {/* Right Side: Contact & Mobile Menu */}
                <div className="flex items-center gap-8 pointer-events-auto">
                    {/* Desktop Contact Info */}
                    <div className="hidden lg:flex items-center gap-8 text-xs font-medium tracking-widest uppercase">
                        <a href="tel:+971544325050" className="hover:text-neutral-400 transition-colors">+971 54 432 5050</a>
                        <a href="mailto:info@jeskojets.com" className="hover:text-neutral-400 transition-colors">info@jeskojets.com</a>
                        <RippleButton onClick={() => {
                            // @ts-ignore
                            window.lenis?.scrollTo('#global', { duration: 1.5 });
                        }}>Inquire Now</RippleButton>
                    </div>

                    {/* Mobile Hamburger Button */}
                    <button
                        onClick={() => setIsOpen(true)}
                        className="flex items-center gap-3 hover:opacity-75 transition-opacity lg:hidden"
                    >
                        <Menu size={24} strokeWidth={1} />
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ y: "-100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "-100%" }}
                        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                        className="fixed inset-0 bg-neutral-900 z-[100] text-white flex flex-col justify-between p-8 xl:px-16 overflow-hidden"
                    >
                        <div className="flex justify-between items-center z-10 relative">
                            <span className="text-xl font-bold tracking-widest uppercase flex items-center gap-2">Jesko Jets</span>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="flex items-center gap-3 hover:opacity-75 transition-opacity"
                            >
                                <span className="uppercase tracking-widest text-xs hidden sm:block font-medium">Close</span>
                                <X size={24} strokeWidth={1} />
                            </button>
                        </div>

                        <div className="flex flex-col gap-6 text-[10vw] md:text-[8vw] uppercase font-light tracking-tighter leading-none mt-auto">
                            <a href="#hero" onClick={handleScroll} className="hover:text-muted transition-colors relative origin-left hover:scale-105 duration-500 ease-out inline-block w-fit">About</a>
                            <a href="#fleet" onClick={handleScroll} className="hover:text-muted transition-colors relative origin-left hover:scale-105 duration-500 ease-out inline-block w-fit">Our Fleet</a>
                            <a href="#advantages" onClick={handleScroll} className="hover:text-muted transition-colors relative origin-left hover:scale-105 duration-500 ease-out inline-block w-fit">Advantages</a>
                            <a href="#global" onClick={handleScroll} className="hover:text-muted transition-colors relative origin-left hover:scale-105 duration-500 ease-out inline-block w-fit">Global</a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
