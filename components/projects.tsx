"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, ExternalLink, FolderGit2, Layers } from "lucide-react";
import SectionHeading from "./section-heading";
import FilterPills, { type FilterItem } from "./filter-pills";
import InspectorBar from "./inspector-bar";
import AnimatedCard from "./animated-card";

type ProjectFilter = "all" | "backend" | "fullstack" | "design";

interface ProjectItem {
  id: string;
  title: string;
  categoryLabel: string;
  filterGroup: Exclude<ProjectFilter, "all">;
  description: string;
  highlight: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
}

const projects: ProjectItem[] = [
  {
    id: "bank-sampah-digital",
    title: "Bank Sampah Digital",
    categoryLabel: "Backend API",
    filterGroup: "backend",
    description:
      "RESTful API backend untuk sistem pengelolaan bank sampah digital. Mengatur transaksi, nasabah, dan tabungan sampah secara terstruktur.",
    highlight:
      "Struktur modul terorganisir dengan relasi nasabah, jenis sampah, saldo tabungan, dan pencatatan transaksi yang konsisten.",
    stack: ["NestJS", "TypeScript", "PostgreSQL", "Prisma", "JWT"],
    // Ganti dengan link repository / demo project yang sebenarnya
    repoUrl: "https://github.com/nurmalaaisn/Bank-Sampah",
    liveUrl: "",
  },
  {
    id: "dailybake",
    title: "DailyBake",
    categoryLabel: "Fullstack Web",
    filterGroup: "fullstack",
    description:
      "Aplikasi web fungsional dengan fitur manajemen pesanan dan produk untuk kebutuhan fungsional harian berbasis web.",
    highlight:
      "Alur pengelolaan katalog produk, status pesanan, dan penyimpanan data relasional yang rapi untuk operasional harian.",
    stack: ["TypeScript", "Node.js", "Express", "Database"],
    repoUrl: "https://github.com/nurmalaaisn/daily-bake",
    liveUrl: "https://ukl-2026-tau.vercel.app/",
  },
  {
    id: "cloudtalk",
    title: "CloudTalk",
    categoryLabel: "UI/UX Concept",
    filterGroup: "design",
    description:
      "Konsep aplikasi layanan kesehatan mental (Mental Health App) yang dirancang untuk mendukung interaksi dan konsultasi digital.",
    highlight:
      "Perancangan alur antarmuka yang menenangkan, hierarki informasi yang jelas, dan komponen visual yang ramah pengguna.",
    stack: ["UI/UX Design", "Figma", "Frontend Concept"],
    repoUrl: "",
    liveUrl: "https://www.figma.com/proto/0CcYq5tarILyVrmRqXf8Ko/CloudTalk?node-id=2-3&p=f&t=jXaBRWMpmlfGL8nJ-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A3",
  },
  {
    id: "invenity",
    title: "Invenity",
    categoryLabel: "UI/UX Concept",
    filterGroup: "design",
    description:
      "Konsep platform digital berbasis online yang mengintegrasikan berbagai event dan kompetisi dalam satu aplikasi, memudahkan pengguna menemukan serta mengikuti beragam kegiatan sesuai minat mereka.",
    highlight:
      "Menghadirkan konsep platform event dan kompetisi tanpa batas dengan pengalaman pengguna yang intuitif, eksplorasi event yang mudah, serta akses partisipasi secara digital.",
    stack: ["UI/UX Design", "Figma", "Frontend Concept"],
    repoUrl: "",
    liveUrl: "https://www.figma.com/proto/uxscX6TIswMf5xE9wnPMjK/Invenity-Project?node-id=2-9&starting-point-node-id=2%3A9",
  },
];

const filterItems: FilterItem<ProjectFilter>[] = [
  { id: "all", label: "All Projects", icon: Layers },
  { id: "backend", label: "Backend API" },
  { id: "fullstack", label: "Fullstack Web" },
  { id: "design", label: "UI/UX Concept" },
];

const linkProps = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");
  // Isi bar inspector: berganti saat hover maupun klik
  const [previewProject, setPreviewProject] = useState<ProjectItem>(
    projects[0]
  );

  const handleFilterChange = (next: ProjectFilter) => {
    setActiveFilter(next);
    if (next === "all") return;

    // Isi bar inspector harus cocok dengan filter yang dipilih
    if (previewProject.filterGroup !== next) {
      const firstMatch = projects.find((p) => p.filterGroup === next);
      if (firstMatch) setPreviewProject(firstMatch);
    }
  };

  // Sama seperti kartu di About: klik memilih filter kartu itu, klik lagi kembali ke "All"
  const toggleProject = (project: ProjectItem) => {
    setPreviewProject(project);
    setActiveFilter((prev) =>
      prev === project.filterGroup ? "all" : project.filterGroup
    );
  };

  return (
    <section id="projects" className="py-28 px-4 flex justify-center relative">
      <div className="w-full max-w-5xl relative">
        <SectionHeading
          badge="Interactive Showcase"
          title="Featured Projects"
          subtitle="Some of the applications and systems I have built"
        >
          <FilterPills
            items={filterItems}
            active={activeFilter}
            onChange={handleFilterChange}
          />
        </SectionHeading>

        <InspectorBar
          title={previewProject.title}
          badge={previewProject.categoryLabel}
          text={previewProject.highlight}
          aside={
            <span className="text-[11px] text-peony-700/80 font-medium shrink-0">
              Klik atau arahkan ke kartu project
            </span>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const isMatched =
              activeFilter === "all" || activeFilter === project.filterGroup;
            const isHighlighted =
              activeFilter !== "all" && activeFilter === project.filterGroup;

            return (
              <AnimatedCard
                key={project.id}
                index={index}
                role="button"
                tabIndex={0}
                onClick={() => toggleProject(project)}
                onMouseEnter={() => setPreviewProject(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleProject(project);
                  }
                }}
                className="h-full cursor-pointer"
              >
                <div
                  className={`group relative h-full flex flex-col justify-between bg-white/65 hover:bg-white/85 backdrop-blur-md p-6 rounded-3xl transition-all duration-500 ${isHighlighted
                      ? "border-2 border-[#AD1457]/60 shadow-xl ring-4 ring-peony-300/25"
                      : isMatched
                        ? "border border-white/80 shadow-sm hover:shadow-xl"
                        : "border border-white/60 opacity-60 hover:opacity-95 shadow-2xs"
                    }`}
                >
                  <div>
                    {/* Folder Icon + Action Links */}
                    <div className="flex items-center justify-between mb-5">
                      <motion.div
                        whileHover={{ rotate: -8, scale: 1.1 }}
                        className="w-11 h-11 rounded-2xl bg-peony-100/90 group-hover:bg-[#AD1457] group-hover:text-white text-[#AD1457] flex items-center justify-center transition-colors duration-500 shadow-inner"
                      >
                        <FolderGit2 className="w-5 h-5" />
                      </motion.div>

                      <div className="flex items-center gap-1.5">
                        {project.repoUrl && (
                          <motion.a
                            href={project.repoUrl}
                            {...linkProps}
                            onClick={(e) => e.stopPropagation()}
                            whileHover={{ y: -2, scale: 1.08 }}
                            whileTap={{ scale: 0.92 }}
                            title="Source Code"
                            aria-label={`${project.title} source code`}
                            className="p-2 rounded-xl bg-white/60 hover:bg-[#AD1457] text-[#AD1457] hover:text-white border border-peony-200/80 transition-colors duration-300"
                          >
                            <Code2 className="w-4 h-4" />
                          </motion.a>
                        )}
                        {project.liveUrl && (
                          <motion.a
                            href={project.liveUrl}
                            {...linkProps}
                            onClick={(e) => e.stopPropagation()}
                            whileHover={{ y: -2, scale: 1.08 }}
                            whileTap={{ scale: 0.92 }}
                            title="Live Demo / Preview"
                            aria-label={`${project.title} live preview`}
                            className="p-2 rounded-xl bg-white/60 hover:bg-[#AD1457] text-[#AD1457] hover:text-white border border-peony-200/80 transition-colors duration-300"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </motion.a>
                        )}
                      </div>
                    </div>

                    <h3 className="font-bold text-lg text-[#AD1457] group-hover:text-peony-900 transition-colors duration-300 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed pb-5 border-b border-peony-200/70">
                      {project.description}
                    </p>
                  </div>

                  {/* Stack Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full text-xs font-semibold bg-white/75 text-[#AD1457] border border-peony-300/80 group-hover:border-[#AD1457]/60 transition-colors duration-300"
                      >
                        {tech}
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