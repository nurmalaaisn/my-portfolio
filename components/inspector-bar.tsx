"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, type LucideIcon } from "lucide-react";

interface InspectorBarProps {
    title: string;
    badge: string;
    text: string;
    icon?: LucideIcon;
    /** Konten di sisi kanan (tombol / petunjuk). Tidak ikut dianimasikan. */
    aside?: ReactNode;
    /** Ganti key agar animasi swap berjalan saat konten berubah. */
    swapKey?: string;
    className?: string;
}

export default function InspectorBar({
    title,
    badge,
    text,
    icon: Icon = CheckCircle2,
    aside,
    swapKey,
    className = "",
}: InspectorBarProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={`mb-8 bg-white/70 backdrop-blur-md border border-white/90 rounded-2xl px-5 py-3.5 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${className}`}
        >
            <AnimatePresence mode="wait" initial={false}>
                <motion.div
                    key={swapKey ?? `${title}-${badge}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="flex items-start sm:items-center gap-3 min-w-0"
                >
                    <div className="w-9 h-9 rounded-xl bg-peony-100 text-[#AD1457] flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                        <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-bold text-peony-900">{title}</span>
                            <span className="text-[11px] font-semibold text-peony-700 bg-peony-50 border border-peony-200/80 px-2 py-0.5 rounded-full">
                                {badge}
                            </span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{text}</p>
                    </div>
                </motion.div>
            </AnimatePresence>

            {aside}
        </motion.div>
    );
}