"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Layers } from "lucide-react";
import SectionHeading from "./section-heading";
import FilterPills, { type FilterItem } from "./filter-pills";
import InspectorBar from "./inspector-bar";
import AnimatedCard from "./animated-card";
import CertificateModal, {
    type CertificateData,
    type CertificateModalData,
} from "./certificate-modal";

type AchievementFilter = "all" | "business-plan" | "business-idea";

interface AchievementItem {
    id: string;
    title: string;
    subtitle: string;
    filterGroup: Exclude<AchievementFilter, "all">;
    description: string;
    highlight: string;
    tags: string[];
    certificate: CertificateData;
}

const achievements: AchievementItem[] = [
    {
        id: "future-researchers-competition",
        title: "Semifinalist Future Researchers Competition",
        subtitle: "Business Plan — Telkom University",
        filterGroup: "business-plan",
        description:
            "Berhasil lolos hingga babak semifinal dalam kompetisi business plan tingkat nasional dengan inovasi sistem berbasis digital.",
        highlight:
            "Merancang proposisi nilai bisnis dan model solusi digital yang terstruktur hingga menembus tahap semifinal nasional.",
        tags: ["Business Plan", "Telkom University", "Semifinalist"],
        certificate: {
            title: "Sertifikat Semifinalist Future Researchers Competition",
            issuer: "Telkom University • Business Plan",
            year: "Achievement",
            // Ganti dengan path gambar di folder public, misal: "/certificates/frc.jpg"
            imageUrl: "",
            notes:
                "Penghargaan atas pencapaian babak semifinal kompetisi business plan tingkat nasional.",
        },
    },
    {
        id: "manifest-business-plan-31",
        title: "Semifinalist Manifest Business Plan 31",
        subtitle: "ITS (Institut Teknologi Sepuluh Nopember)",
        filterGroup: "business-plan",
        description:
            "Menampilkan inovasi rencana bisnis dan strategi pengembangan teknologi yang kompetitif.",
        highlight:
            "Menyusun rencana bisnis dan strategi pemanfaatan teknologi yang kompetitif pada ajang Manifest Business Plan 31 ITS.",
        tags: ["Business Plan", "ITS", "Tech Strategy"],
        certificate: {
            title: "Sertifikat Semifinalist Manifest Business Plan 31",
            issuer: "Institut Teknologi Sepuluh Nopember (ITS)",
            year: "Achievement",
            // Ganti dengan path gambar di folder public, misal: "/certificates/manifest-31.jpg"
            imageUrl: "Semifinalist Manifest Business Plan 31.jpg",
            notes:
                "Bukti keikutsertaan dan pencapaian babak semifinal pada Manifest Business Plan 31 ITS.",
        },
    },
    {
        id: "top-27-mic-event-school",
        title: "Top 27 MIC Event School",
        subtitle: "Business Idea Competition",
        filterGroup: "business-idea",
        description:
            "Masuk dalam jajaran ide bisnis terbaik tingkat sekolah menengah dengan penilaian juri profesional.",
        highlight:
            "Terpilih masuk Top 27 ide bisnis tingkat sekolah menengah melalui presentasi konsep dan kelayakan ide di hadapan juri.",
        tags: ["Business Idea", "Top 27", "High School"],
        certificate: {
            title: "Sertifikat Top 27 MIC Event School",
            issuer: "MIC Event School • Business Idea Competition",
            year: "Achievement",
            // Ganti dengan path gambar di folder public, misal: "/certificates/mic-top27.jpg"
            imageUrl: "Top 27 MIC Event School.jpg",
            notes:
                "Apresiasi atas keberhasilan masuk jajaran Top 27 pada kompetisi ide bisnis tingkat sekolah menengah.",
        },
    },
];

const filterItems: FilterItem<AchievementFilter>[] = [
    { id: "all", label: "All Achievements", icon: Layers },
    { id: "business-plan", label: "Business Plan" },
    { id: "business-idea", label: "Business Idea" },
];

export default function Achievements() {
    const [activeFilter, setActiveFilter] = useState<AchievementFilter>("all");
    // Isi bar inspector: berganti saat hover maupun klik
    const [selectedAchievement, setSelectedAchievement] =
        useState<AchievementItem>(achievements[0]);
    const [modal, setModal] = useState<CertificateModalData | null>(null);

    const openCertificateModal = (item: AchievementItem) => {
        setSelectedAchievement(item);
        setModal({
            certificate: item.certificate,
            previewTitle: item.title,
            previewSubtitle: item.subtitle,
            dataLabel: "achievement",
        });
    };

    const handleFilterChange = (next: AchievementFilter) => {
        setActiveFilter(next);
        if (next === "all") return;

        // Isi bar inspector harus cocok dengan filter yang dipilih
        if (selectedAchievement.filterGroup !== next) {
            const firstMatch = achievements.find((a) => a.filterGroup === next);
            if (firstMatch) setSelectedAchievement(firstMatch);
        }
    };

    return (
        <section
            id="achievements"
            className="py-28 px-4 flex justify-center relative"
        >
            <div className="w-full max-w-5xl relative">
                <SectionHeading
                    badge="Competition & Recognition"
                    title="Achievements"
                    subtitle="Klik salah satu kotak prestasi untuk melihat sertifikat & detail interaktif!"
                >
                    <FilterPills
                        items={filterItems}
                        active={activeFilter}
                        onChange={handleFilterChange}
                    />
                </SectionHeading>

                <InspectorBar
                    title={selectedAchievement.title}
                    badge={selectedAchievement.subtitle}
                    text={selectedAchievement.highlight}
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {achievements.map((item, index) => {
                        const isMatched =
                            activeFilter === "all" || activeFilter === item.filterGroup;
                        const isHighlighted =
                            activeFilter !== "all" && activeFilter === item.filterGroup;

                        return (
                            <AnimatedCard
                                key={item.id}
                                index={index}
                                role="button"
                                tabIndex={0}
                                onClick={() => openCertificateModal(item)}
                                onMouseEnter={() => setSelectedAchievement(item)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        openCertificateModal(item);
                                    }
                                }}
                                className="h-full cursor-pointer"
                            >
                                <div
                                    className={`group relative h-full text-left flex flex-col justify-between bg-white/65 hover:bg-white/85 backdrop-blur-md p-6 rounded-3xl transition-all duration-500 ${isHighlighted
                                            ? "border-2 border-[#AD1457]/60 shadow-xl ring-4 ring-peony-300/25"
                                            : isMatched
                                                ? "border border-white/80 shadow-sm hover:shadow-xl"
                                                : "border border-white/60 opacity-60 hover:opacity-95 shadow-2xs"
                                        }`}
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-3 mb-5">
                                            <motion.div
                                                whileHover={{ rotate: -8, scale: 1.1 }}
                                                className="w-11 h-11 rounded-2xl bg-peony-100/90 group-hover:bg-[#AD1457] group-hover:text-white text-[#AD1457] flex items-center justify-center transition-colors duration-500 shadow-inner"
                                            >
                                                <Award className="w-5 h-5" />
                                            </motion.div>
                                        </div>

                                        <h3 className="font-bold text-lg text-[#AD1457] group-hover:text-peony-900 transition-colors duration-300 leading-snug">
                                            {item.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm font-medium text-[#AD1457]/85 mt-1.5 pb-4 border-b border-peony-200/70">
                                            {item.subtitle}
                                        </p>

                                        <p className="text-sm text-slate-600 leading-relaxed mt-4">
                                            {item.description}
                                        </p>
                                    </div>

                                    <div className="mt-5 pt-3 border-t border-peony-100/80 space-y-3">
                                        <div className="flex flex-wrap gap-1.5">
                                            {item.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="px-3 py-1 rounded-full text-xs font-semibold bg-white/75 text-[#AD1457] border border-peony-300/80 group-hover:border-[#AD1457]/60 transition-colors duration-300"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <motion.button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                openCertificateModal(item);
                                            }}
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#AD1457] hover:text-white bg-peony-100/90 hover:bg-[#AD1457] px-3.5 py-1.5 rounded-xl transition-colors duration-300 cursor-pointer"
                                        >
                                            <Award className="w-3.5 h-3.5" />
                                            <span>Lihat Sertifikat</span>
                                        </motion.button>
                                    </div>
                                </div>
                            </AnimatedCard>
                        );
                    })}
                </div>
            </div>

            <CertificateModal modal={modal} onClose={() => setModal(null)} />
        </section>
    );
}