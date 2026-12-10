"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Briefcase, Layers } from "lucide-react";
import SectionHeading from "./section-heading";
import FilterPills, { type FilterItem } from "./filter-pills";
import InspectorBar from "./inspector-bar";
import AnimatedCard from "./animated-card";
import CertificateModal, {
  type CertificateData,
  type CertificateModalData,
} from "./certificate-modal";

type ExperienceFilter = "all" | "leadership";

interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  filterGroup: Exclude<ExperienceFilter, "all">;
  description: string;
  highlight: string;
  focusAreas: string[];
  certificate: CertificateData;
}

const experiences: ExperienceItem[] = [
  {
    id: "bendahara-dewan-ambalan",
    role: "Bendahara Dewan Ambalan",
    organization: "SMK Telkom Malang",
    period: "Periode Aktif",
    filterGroup: "leadership",
    description:
      "Bertanggung jawab atas pengelolaan keuangan, pencatatan dana, serta transparansi anggaran dalam setiap kegiatan organisasi.",
    highlight:
      "Menyusun rekap pemasukan dan pengeluaran kegiatan secara tertib, memastikan akurasi kas, serta menjaga transparansi laporan keuangan organisasi.",
    focusAreas: ["Financial Management", "Budget Transparency", "Record Keeping"],
    certificate: {
      title: "Sertifikat Pengurus / Bendahara Dewan Ambalan",
      issuer: "Dewan Ambalan • SMK Telkom Malang",
      year: "Periode Aktif",
      // Ganti dengan path gambar di folder public, misal: "/certificates/dewan-ambalan.jpg"
      imageUrl: "/bendahara.jpg",
      notes:
        "Bukti keaktifan dan tanggung jawab pengelolaan administrasi serta keuangan kegiatan kepramukaan/organisasi.",
    },
  },
];

const focusNotes: Record<string, string> = {
  "Financial Management":
    "Mengelola arus kas masuk dan keluar organisasi secara teratur untuk mendukung kelancaran program kerja.",
  "Budget Transparency":
    "Menyajikan laporan dan rekap anggaran yang jelas serta dapat dipertanggungjawabkan di setiap kegiatan.",
  "Record Keeping":
    "Mencatat setiap transaksi, bukti dana, dan dokumen keuangan organisasi dengan rapi dan akurat.",
};

const filterItems: FilterItem<ExperienceFilter>[] = [
  { id: "all", label: "All Experience", icon: Layers },
  { id: "leadership", label: "Organization & Leadership" },
];

export default function Experience() {
  const [activeFilter, setActiveFilter] = useState<ExperienceFilter>("all");
  const [selectedExp, setSelectedExp] = useState<ExperienceItem>(
    experiences[0]
  );
  const [activeFocus, setActiveFocus] = useState<string>(
    experiences[0].focusAreas[0]
  );
  const [modal, setModal] = useState<CertificateModalData | null>(null);

  const openCertificateModal = (exp: ExperienceItem) => {
    setSelectedExp(exp);
    setModal({
      certificate: exp.certificate,
      previewTitle: exp.role,
      previewSubtitle: `${exp.organization} (${exp.period})`,
      dataLabel: "experience",
    });
  };

  return (
    <section
      id="experience"
      className="py-28 px-4 flex justify-center relative z-10"
    >
      <div className="w-full max-w-4xl relative">
        <SectionHeading
          badge="Organizational Track"
          title="Experience"
          subtitle="My organizational journey and leadership track"
        >
          <FilterPills
            items={filterItems}
            active={activeFilter}
            onChange={setActiveFilter}
          />
        </SectionHeading>

        <InspectorBar
          className="max-w-2xl mx-auto"
          title={selectedExp.role}
          badge={activeFocus}
          text={focusNotes[activeFocus] ?? selectedExp.highlight}
          aside={
            <motion.button
              type="button"
              onClick={() => openCertificateModal(selectedExp)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-xs font-semibold text-[#AD1457] hover:text-white bg-peony-100/90 hover:bg-[#AD1457] px-3.5 py-1.5 rounded-xl transition-colors duration-200 cursor-pointer shrink-0 self-start sm:self-center inline-flex items-center gap-1.5"
            >
              <Award className="w-3.5 h-3.5" />
              <span>Sertifikat</span>
            </motion.button>
          }
        />

        <div className="max-w-2xl mx-auto space-y-6">
          {experiences.map((exp, index) => {
            const isMatched =
              activeFilter === "all" || activeFilter === exp.filterGroup;
            const isHighlighted =
              activeFilter !== "all" && activeFilter === exp.filterGroup;

            return (
              <AnimatedCard
                key={exp.id}
                index={index}
                role="button"
                tabIndex={0}
                onClick={() => openCertificateModal(exp)}
                onMouseEnter={() => setSelectedExp(exp)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openCertificateModal(exp);
                  }
                }}
                className="cursor-pointer"
              >
                <div
                  className={`group relative text-left bg-white/65 hover:bg-white/85 backdrop-blur-md p-6 rounded-3xl transition-all duration-500 ${
                    isHighlighted
                      ? "border-2 border-[#AD1457]/60 shadow-xl ring-4 ring-peony-300/25"
                      : isMatched
                      ? "border border-white/80 shadow-sm hover:shadow-xl"
                      : "border border-white/60 opacity-60 hover:opacity-95 shadow-2xs"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-peony-700 bg-peony-100/90 border border-peony-200/70 px-3 py-1 rounded-full transition-transform duration-200 group-hover:translate-x-0.5">
                      {exp.period}
                    </span>

                    <motion.div
                      whileHover={{ rotate: -8, scale: 1.1 }}
                      className="w-10 h-10 rounded-2xl bg-peony-100/90 group-hover:bg-[#AD1457] group-hover:text-white text-[#AD1457] flex items-center justify-center transition-colors duration-300 shadow-inner"
                    >
                      <Briefcase className="w-5 h-5" />
                    </motion.div>
                  </div>

                  <h3 className="font-bold text-lg text-[#AD1457] group-hover:text-peony-900 transition-colors mt-3">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-medium text-slate-600 mb-2">
                    {exp.organization}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {exp.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-peony-100/80 flex flex-wrap items-center justify-between gap-3">
                    {/* Focus Area Pills */}
                    <div className="flex flex-wrap gap-1.5">
                      {exp.focusAreas.map((area) => {
                        const isFocusSelected = activeFocus === area;
                        return (
                          <motion.button
                            key={area}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedExp(exp);
                              setActiveFocus(area);
                            }}
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors duration-200 cursor-pointer border ${
                              isFocusSelected
                                ? "bg-[#AD1457] text-white border-[#AD1457] shadow-xs"
                                : "bg-white/75 text-[#AD1457] border-peony-300/80 hover:border-[#AD1457]"
                            }`}
                          >
                            {area}
                          </motion.button>
                        );
                      })}
                    </div>

                    <motion.button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openCertificateModal(exp);
                      }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#AD1457] hover:text-white bg-peony-100/90 hover:bg-[#AD1457] px-3.5 py-1.5 rounded-xl transition-colors duration-200 cursor-pointer"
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