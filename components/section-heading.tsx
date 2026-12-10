git status"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import SplitWords from "./split-words";

interface SectionHeadingProps {
    badge: string;
    title: string;
    subtitle: string;
    children?: ReactNode;
}

export default function SectionHeading({
    badge,
    title,
    subtitle,
    children,
}: SectionHeadingProps) {
    return (
        <div className="text-center mb-10">
            <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="inline-flex items-center gap-1.5 bg-white/70 backdrop-blur-md border border-white/80 text-peony-700 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-3 shadow-2xs"
            >
                <Sparkles className="w-3.5 h-3.5 text-peony-500" />
                <span>{badge}</span>
            </motion.div>

            {/* Dianimasikan per kata oleh GSAP ScrollTrigger (lihat app/page.tsx) */}
            <h2 className="gsap-word-heading text-3xl sm:text-4xl font-extrabold text-peony-900 tracking-tight">
                <SplitWords text={title} className="justify-center" />
            </h2>

            <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
                className="text-sm sm:text-base text-slate-600 mt-2"
            >
                {subtitle}
            </motion.p>

            {children}
        </div>
    );
}