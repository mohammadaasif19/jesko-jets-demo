"use client";

import React, { use } from "react";

interface StaggeredLinkProps {
    href: string;
    text: string;
    className?: string;
}

export function StaggeredLink({ href, text, className = "" }: StaggeredLinkProps) {
    const letters = text.split("");

    return (
        <a
            href={href}
            className={`group relative inline-flex overflow-hidden ${className}`}
        >
            <span className="flex">
                {letters.map((letter, i) => (
                    <span
                        key={i}
                        className="inline-block transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full group-hover:opacity-0"
                        style={{ transitionDelay: `${i * 0.015}s` }}
                    >
                        {letter === " " ? "\u00A0" : letter}
                    </span>
                ))}
            </span>
            <span className="absolute inset-0 flex aria-hidden">
                {letters.map((letter, i) => (
                    <span
                        key={i}
                        className="inline-block translate-y-full opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100"
                        style={{ transitionDelay: `${i * 0.015}s` }}
                    >
                        {letter === " " ? "\u00A0" : letter}
                    </span>
                ))}
            </span>
        </a>
    );
}
