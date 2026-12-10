"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Database, Layers, Wrench } from "lucide-react";
import SectionHeading from "./section-heading";
import FilterPills, { type FilterItem } from "./filter-pills";
import InspectorBar from "./inspector-bar";
import AnimatedCard from "./animated-card";

type CategoryId = "all" | "backend" | "frontend" | "tools";

interface SkillItem {
    name: string;
    role: string;
    note: string;
}

interface SkillCategory {
    id: Exclude<CategoryId, "all">;
    title: string;
    subtitle: string;
    icon: typeof Database;
    skills: SkillItem[];
}

const categories: SkillCategory[] = [
    {
        id: "backend",
        title: "Backend & Database",
        subtitle: "API architecture, auth & relational data",
        icon: Database,
        skills: [
            {
                name: "NestJS",
                role: "Backend Framework",
                note: "Modular architecture, guards, pipes, dan struktur REST API yang rapi.",
            },
            {
                name: "TypeScript",
                role: "Type-Safe Development",
                note: "Menjaga konsistensi tipe data dari payload API hingga lapisan aplikasi.",
            },
            {
                name: "PostgreSQL",
                role: "Relational Database",
                note: "Desain tabel berelasi, indexing dasar, dan penyimpanan data utama.",
            },
            {
                name: "MySQL",
                role: "Relational Database",
                note: "Query SQL, relasi antar tabel, dan manajemen database web klasik.",
            },
            {
                name: "Prisma ORM",
                role: "Schema & Query Layer",
                note: "Schema modeling, migration, dan type-safe database queries.",
            },
            {
                name: "REST API",
                role: "Service Design",
                note: "Endpoint CRUD, status code yang jelas, dan integrasi frontend-backend.",
            },
            {
                name: "JWT",
                role: "Authentication",
                note: "Token-based auth flow dan perlindungan route/endpoint aplikasi.",
            },
        ],
    },
    {
        id: "frontend",
        title: "Frontend & Web",
        subtitle: "Modern UI, routing & responsive styling",
        icon: Layers,
        skills: [
            {
                name: "React.js",
                role: "UI Library",
                note: "Komponen modular, state interaktif, dan pengalaman antarmuka dinamis.",
            },
            {
                name: "Next.js",
                role: "Fullstack React Framework",
                note: "App Router, server/client components, dan integrasi web modern.",
            },
            {
                name: "Tailwind CSS",
                role: "Utility Styling",
                note: "Styling cepat, glassmorphism, gradasi kustom, dan layout responsif.",
            },
            {
                name: "HTML",
                role: "Semantic Markup",
                note: "Struktur dokumen web yang bersih, semantik, dan aksesibel.",
            },
            {
                name: "CSS",
                role: "Visual & Layout Styling",
                note: "Grid, flexbox, animasi, dan kontrol visual detail pada halaman.",
            },
        ],
    },
    {
        id: "tools",
        title: "Tools & Version Control",
        subtitle: "Workflow, API testing & design handoff",
        icon: Wrench,
        skills: [
            {
                name: "Git",
                role: "Version Control",
                note: "Pelacakan perubahan kode, branching, dan riwayat commit teratur.",
            },
            {
                name: "GitHub",
                role: "Code Hosting & Collab",
                note: "Penyimpanan repository, dokumentasi project, dan kolaborasi tim.",
            },
            {
                name: "Postman",
                role: "API Testing",
                note: "Pengujian endpoint, header auth, dan validasi response JSON.",
            },
            {
                name: "Figma",
                role: "UI/UX & Wireframing",
                note: "Eksplorasi layout, komponen visual, dan referensi desain antarmuka.",
            },
            {
                name: "Canva",
                role: "Visual & Presentation",
                note: "Pembuatan aset grafis pendukung, banner, dan materi presentasi.",
            },
        ],
    },
];

const filterItems: FilterItem<CategoryId>[] = [
    { id: "all", label: "All Skills", icon: Cpu },
    ...categories.map((c) => ({ id: c.id, label: c.title })),
];

export default function Skills() {
    const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
    const [selectedSkill, setSelectedSkill] = useState<SkillItem>(
        categories[0].skills[0]
    );

    return (
        <section id="skills" className="py-28 px-4 flex justify-center relative">
            <div className="w-full max-w-5xl relative">
                <SectionHeading
                    badge="Interactive Stack"
                    title="Technical Skills"
                    subtitle="Technologies and tools I use to build robust applications"
                >
                    <FilterPills
                        items={filterItems}
                        active={activeCategory}
                        onChange={setActiveCategory}
                    />
                </SectionHeading>

                <InspectorBar
                    title={selectedSkill.name}
                    badge={selectedSkill.role}
                    text={selectedSkill.note}
                    aside={
                        <span className="text-[11px] text-peony-700/80 font-medium shrink-0">
                            Klik atau arahkan ke kartu skill
                        </span>
                    }
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {categories.map((cat, index) => {
                        const Icon = cat.icon;
                        const isMatched =
                            activeCategory === "all" || activeCategory === cat.id;
                        const isFocused = activeCategory === cat.id;

                        return (
                            <AnimatedCard key={cat.id} index={index} lift={6} className="h-full">
                                <div
                                    className={`h-full flex flex-col justify-between bg-white/65 hover:bg-white/80 backdrop-blur-md p-6 rounded-3xl transition-all duration-500 ${isFocused
                                            ? "border-2 border-[#AD1457]/50 shadow-xl ring-4 ring-peony-300/20"
                                            : isMatched
                                                ? "border border-white/80 shadow-sm hover:shadow-xl"
                                                : "border border-white/60 opacity-55 hover:opacity-90 shadow-2xs"
                                        }`}
                                >
                                    <div>
                                        {/* Card Header */}
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-10 h-10 rounded-2xl bg-peony-100/90 text-[#AD1457] flex items-center justify-center shadow-inner">
                                                <Icon className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-base sm:text-lg text-[#AD1457] leading-snug">
                                                    {cat.title}
                                                </h3>
                                                <p className="text-[11px] text-slate-500">
                                                    {cat.subtitle}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Skill Pills */}
                                        <div className="mt-5 flex flex-wrap gap-2">
                                            {cat.skills.map((skill) => {
                                                const isSelected = selectedSkill.name === skill.name;
                                                return (
                                                    <motion.button
                                                        key={skill.name}
                                                        type="button"
                                                        onClick={() => setSelectedSkill(skill)}
                                                        onMouseEnter={() => setSelectedSkill(skill)}
                                                        whileHover={{ y: -2, scale: 1.04 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors duration-200 cursor-pointer border ${isSelected
                                                                ? "bg-[#AD1457] text-white border-[#AD1457] shadow-md"
                                                                : "bg-white/75 text-[#AD1457] border-peony-300/80 hover:bg-peony-50 hover:border-[#AD1457]"
                                                            }`}
                                                    >
                                                        {skill.name}
                                                    </motion.button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* Footer count */}
                                    <div className="mt-6 pt-3 border-t border-peony-100/80 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                                        <span>{cat.skills.length} technologies</span>
                                        <span className="text-peony-700 font-semibold">
                                            Interactive
                                        </span>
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