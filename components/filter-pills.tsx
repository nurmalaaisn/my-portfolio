"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export interface FilterItem<T extends string> {
    id: T;
    label: string;
    icon?: LucideIcon;
}

interface FilterPillsProps<T extends string> {
    items: FilterItem<T>[];
    active: T;
    onChange: (id: T) => void;
}

export default function FilterPills<T extends string>({
    items,
    active,
    onChange,
}: FilterPillsProps<T>) {
    const groupId = useId();

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
            className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 bg-white/55 backdrop-blur-md p-1.5 rounded-2xl border border-white/80 shadow-2xs"
        >
            {items.map((item) => {
                const isActive = active === item.id;
                const Icon = item.icon;

                return (
                    <motion.button
                        key={item.id}
                        type="button"
                        onClick={() => onChange(item.id)}
                        whileTap={{ scale: 0.95 }}
                        className={`relative px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors duration-300 ${isActive
                                ? "text-white"
                                : "text-peony-900/75 hover:text-peony-900 hover:bg-white/60"
                            }`}
                    >
                        {isActive && (
                            <motion.span
                                layoutId={`pill-${groupId}`}
                                className="absolute inset-0 rounded-xl bg-[#AD1457] shadow-sm"
                                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            />
                        )}
                        <span className="relative z-10 flex items-center gap-1.5">
                            {Icon && <Icon className="w-3.5 h-3.5" />}
                            {item.label}
                        </span>
                    </motion.button>
                );
            })}
        </motion.div>
    );
}