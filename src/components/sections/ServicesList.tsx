"use client";
import React, { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const services = [
    {
        title: "Pets",
        desc: "Traveling with pets on a private jet means comfort and peace of mind for both owners and their companions. Our dedicated team ensures seamless arrangements, from documentation and safety to onboard care, so that your pet enjoys the same level of attention and luxury as you do. Every detail is managed to create a stress-free and enjoyable journey for everyone on board.",
        img: "https://cdn.prod.website-files.com/68b5ebb0b83342b0b2bbd5ee/68d9a3daa04c725a21d89d3f_img_benefits-2.webp"
    },
    {
        title: "24/7 availability",
        desc: "Our team is available around the clock to handle any request, no matter the time zone or urgency. From last-minute flight arrangements to personalized services, we provide seamless support whenever you need it. With us, assistance is never more than a call away.",
        img: "https://cdn.prod.website-files.com/68b5ebb0b83342b0b2bbd5ee/68d9a43945c6f790cee01dd3_img_benefits-3.webp"
    },
    {
        title: "Onboard services",
        desc: "Every flight is tailored with a range of personalized onboard services designed to elevate your journey. From fine dining and curated entertainment to attentive crew and seamless connectivity, every detail is arranged to ensure maximum comfort and enjoyment in the air.",
        img: "https://cdn.prod.website-files.com/68b5ebb0b83342b0b2bbd5ee/68e923fd81c2d3933a1661f7_img_benefit-3.webp"
    },
    {
        title: "Efficient",
        desc: "Efficiency is at the core of every flight we operate. From optimized routes and streamlined procedures to quick boarding and smooth ground handling, we make sure your time is always used wisely. The result is a seamless journey that gets you where you need to be, faster and without compromise.",
        img: "https://cdn.prod.website-files.com/68b5ebb0b83342b0b2bbd5ee/68e9240bc0c8bd03a98e8c97_img_benefit-4.webp"
    }
];

export default function ServicesList() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.2 });
    const [openIndex, setOpenIndex] = useState<number | null>(0); // First one open by default

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="advantages" className="w-full text-white" style={{ background: "linear-gradient(180deg, #312726 0%, #2D2423 11.79%, #292120 21.38%, #251E1D 29.12%, #211A1A 35.34%, #1D1716 40.37%, #181313 44.56%, #141010 48.24%, #100D0C 51.76%, #0C0A0A 55.44%, #090707 59.63%, #060505 64.66%, #030303 70.88%, #020101 78.62%, #000 88.21%, #000 100%)" }}>
            <div ref={ref} className="py-32 px-8 xl:px-0 max-w-7xl mx-auto min-h-[50vh]">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 relative">

                {/* Left Side: Accordion */}
                <div className="flex flex-col">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                        className="mb-16"
                    >
                        <div className="w-12 h-[1px] bg-white mb-6" />
                        <h2 className="text-4xl md:text-6xl tracking-tight font-light">A Better Way to Fly</h2>
                    </motion.div>

                    <div className="flex flex-col border-t border-neutral-800">
                        {services.map((svc, i) => {
                            const isOpen = openIndex === i;

                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.8, delay: i * 0.1, ease: [0.25, 1, 0.5, 1] }}
                                    className="border-b border-neutral-800"
                                >
                                    <button
                                        onClick={() => toggleAccordion(i)}
                                        className="w-full py-8 md:py-10 flex justify-between items-center group"
                                    >
                                        <h3 className={`text-2xl md:text-4xl tracking-tight font-light text-left transition-colors ${isOpen ? "text-white" : "text-neutral-500 group-hover:text-neutral-300"}`}>
                                            {svc.title}
                                        </h3>
                                        <div className="text-muted ml-4 transition-transform duration-500" style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            {isOpen ? <Minus size={28} strokeWidth={1} /> : <Plus size={28} strokeWidth={1} />}
                                        </div>
                                    </button>

                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                                                className="overflow-hidden"
                                            >
                                                <div className="pb-10">
                                                    <p className="text-neutral-400 tracking-wide leading-relaxed font-light text-lg lg:pr-12">
                                                        {svc.desc}
                                                    </p>
                                                    {/* Mobile Image Fallback */}
                                                    <div className="mt-8 block lg:hidden relative w-full aspect-video overflow-hidden bg-neutral-900 border border-neutral-800">
                                                        <img
                                                            src={svc.img}
                                                            alt={svc.title}
                                                            className="w-full h-full object-cover opacity-90 transition-opacity hover:opacity-100"
                                                        />
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Right Side: Sticky Image Display */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 1, 0.5, 1] }}
                    className="hidden lg:flex flex-col relative"
                >
                    <div className="sticky top-1/2 -translate-y-1/2 w-full aspect-[4/5] max-h-[70vh]">
                        <AnimatePresence mode="wait">
                            {openIndex !== null && (
                                <motion.div
                                    key={openIndex}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
                                    className="absolute inset-0 w-full h-full overflow-hidden bg-neutral-900 border border-neutral-800 shadow-2xl"
                                >
                                    <img
                                        src={services[openIndex].img}
                                        alt={services[openIndex].title}
                                        className="w-full h-full object-cover"
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>

            </div>
            </div>
        </section>
    );
}
