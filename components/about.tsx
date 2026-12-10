"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, GraduationCap, Layers, Server } from "lucide-react";
import SectionHeading from "./section-heading";
import FilterPills, { type FilterItem } from "./filter-pills";
import AnimatedCard from "./animated-card";

type FocusKey = "all" | "education" | "backend" | "stack";

const cards = [
    {
        id: "education" as const,
        title: "Education",
        badge: "Academic Base",
        summary: (
            <>
                Kelas 12 Rekayasa Perangkat Lunak (RPL) di{" "}
                <span className="font-semibold text-peony-700">SMK Telkom Malang</span>.
            </>
        ),
        highlight:
            "Membangun fondasi logika pemrograman, struktur data, dan rekayasa perangkat lunak terstruktur sejak bangku SMK.",
        tags: ["RPL", "Software Engineering", "Problem Solving"],
        icon: GraduationCap,
    },
    {
        id: "backend" as const,
        title: "Backend Focus",
        badge: "Core Specialty",
        summary:
            "Berfokus pada pengembangan backend, REST API, pengelolaan database, dan arsitektur server yang handal.",
        highlight:
            "Merancang endpoint yang rapi, validasi data yang aman, serta skema relasi database yang efisien dan mudah dirawat.",
        tags: ["REST API", "Database Design", "Server Logic"],
        icon: Server,
    },
    {
        id: "stack" as const,
        title: "Modern Stack",
        badge: "Tech Ecosystem",
        summary:
            "Mengeksplorasi ekosistem modern seperti NestJS, TypeScript, Prisma, PostgreSQL, dan Next.js Fullstack.",
        highlight:
            "Menghubungkan backend berbasis TypeScript & Prisma/PostgreSQL dengan antarmuka Next.js yang responsif dan modern.",
        tags: ["NestJS", "TypeScript", "Prisma", "PostgreSQL", "Next.js"],
        icon: Code2,
    },
];

const filterItems: FilterItem<FocusKey>[] = [
    { id: "all", label: "All Pillars", icon: Layers },
    ...cards.map((c) => ({ id: c.id, label: c.title })),
];

export default function About() {
    const [activeFocus, setActiveFocus] = useState<FocusKey>("all");

    const toggleCard = (id: Exclude<FocusKey, "all">) =>
        setActiveFocus((prev) => (prev === id ? "all" : id));

    return (
        <section id="about" className="py-28 px-4 flex justify-center relative">
            <div className="w-full max-w-5xl relative">
                <SectionHeading
                    badge="Interactive Profile"
                    title="About Me"
                    subtitle="Get to know more about my background and passion"
                >
                    <FilterPills
                        items={filterItems}
                        active={activeFocus}
                        onChange={setActiveFocus}
                    />
                </SectionHeading>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {cards.map((card, index) => {
                        const Icon = card.icon;
                        const isFocused = activeFocus === "all" || activeFocus === card.id;
                        const isHighlighted = activeFocus === card.id;

                        return (
                            <AnimatedCard
                                key={card.id}
                                index={index}
                                role="button"
                                tabIndex={0}
                                onClick={() => toggleCard(card.id)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        toggleCard(card.id);
                                    }
                                }}
                                className="h-full cursor-pointer"
                            >
                                <div
                                    className={`group relative h-full flex flex-col justify-between bg-white/65 hover:bg-white/85 backdrop-blur-md p-6 rounded-3xl transition-all duration-500 ${isHighlighted
                                            ? "border-2 border-[#AD1457]/60 shadow-xl ring-4 ring-peony-300/25"
                                            : isFocused
                                                ? "border border-white/80 shadow-sm hover:shadow-xl"
                                                : "border border-white/60 opacity-60 hover:opacity-95 shadow-2xs"
                                        }`}
                                >
                                    <div>
                                        {/* Icon + Badge */}
                                        <div className="flex items-center justify-between mb-4">
                                            <motion.div
                                                whileHover={{ rotate: -8, scale: 1.1 }}
                                                className="w-11 h-11 bg-peony-100/90 group-hover:bg-[#AD1457] group-hover:text-white rounded-2xl flex items-center justify-center text-peony-700 transition-colors duration-500 shadow-inner"
                                            >
                                                <Icon className="w-5 h-5" />
                                            </motion.div>
                                            <span className="text-[11px] font-semibold text-peony-700 bg-peony-50/90 border border-peony-100 px-2.5 py-1 rounded-full">
                                                {card.badge}
                                            </span>
                                        </div>

                                        <h3 className="font-bold text-lg text-peony-900 mb-1.5 group-hover:text-peony-700 transition-colors duration-300">
                                            {card.title}
                                        </h3>
                                        <p className="text-sm text-slate-600 leading-relaxed">
                                            {card.summary}
                                        </p>

                                        {/* Detail tambahan: terbuka saat kartu aktif */}
                                        <motion.div
                                            initial={false}
                                            animate={{
                                                height: isFocused ? "auto" : 0,
                                                opacity: isFocused ? 1 : 0,
                                            }}
                                            transition={{ duration: 0.35, ease: "easeInOut" }}
                                            className="overflow-hidden"
                                        >
                                            <div className="mt-3 pt-3 border-t border-peony-100/80 text-xs text-slate-600 leading-relaxed">
                                                {card.highlight}
                                            </div>
                                        </motion.div>
                                    </div>

                                    {/* Tags */}
                                    <div className="mt-4 pt-2 flex flex-wrap gap-1.5">
                                        {card.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="text-[11px] font-medium text-peony-900/80 bg-white/75 border border-peony-100/80 px-2.5 py-0.5 rounded-full group-hover:border-peony-300 transition-colors duration-300"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </AnimatedCard>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}