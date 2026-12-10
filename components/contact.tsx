"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  MessageSquare,
  RotateCcw,
  Send,
} from "lucide-react";
import SectionHeading from "./section-heading";
import InspectorBar from "./inspector-bar";
import AnimatedCard from "./animated-card";

type TopicId = "backend" | "collaboration" | "internship";
type InspectorMode = "topic" | "email" | "location" | "school";

interface TopicOption {
  id: TopicId;
  label: string;
  badge: string;
  sampleMessage: string;
}

const topics: TopicOption[] = [
  {
    id: "backend",
    label: "Backend & API",
    badge: "REST API • DB • NestJS",
    sampleMessage:
      "Halo Nurmala, saya tertarik berdiskusi mengenai pengembangan RESTful API, PostgreSQL/Prisma, dan arsitektur backend.",
  },
  {
    id: "collaboration",
    label: "Kolaborasi Project",
    badge: "Fullstack & Team Dev",
    sampleMessage:
      "Halo Nurmala, saya punya ide project web/fullstack dan ingin mengajak kolaborasi.",
  },
  {
    id: "internship",
    label: "Peluang Magang",
    badge: "Junior Developer Track",
    sampleMessage:
      "Halo Nurmala, kami membuka kesempatan magang untuk posisi Junior Backend / Fullstack Developer.",
  },
];

const quickPhrases = [
  "Boleh diskusi seputar arsitektur REST API & database?",
  "Apakah tersedia untuk kolaborasi project web?",
  "Boleh tahu ketersediaan waktu untuk magang?",
];

// Ganti dengan email asli sebelum deploy
const EMAIL_ADDRESS = "nurmalaaisn@gmail.com";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Malang,+Jawa+Timur,+Indonesia";

const inputClass =
  "w-full px-4 py-2.5 rounded-2xl bg-white/80 border border-peony-200/90 focus:border-[#AD1457] focus:outline-none focus:ring-2 focus:ring-peony-300/30 text-sm text-peony-900 placeholder:text-slate-400 transition-all";

export default function Contact() {
  const [selectedTopic, setSelectedTopic] = useState<TopicId>("backend");
  const [inspectorMode, setInspectorMode] = useState<InspectorMode>("topic");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [showLocationInfo, setShowLocationInfo] = useState(false);
  const [showSchoolInfo, setShowSchoolInfo] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const activeTopicObj =
    topics.find((t) => t.id === selectedTopic) ?? topics[0];

  const handleCopyEmail = async () => {
    setInspectorMode("email");
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSelectTopic = (topic: TopicOption, autoFill = false) => {
    setSelectedTopic(topic.id);
    setInspectorMode("topic");
    setSubmitted(false);
    setErrorMsg("");
    if (autoFill || !message.trim()) {
      setMessage(topic.sampleMessage);
    }
  };

  const handleToggleLocation = () => {
    setInspectorMode("location");
    setShowLocationInfo((prev) => !prev);
  };

  const handleToggleSchool = () => {
    setInspectorMode("school");
    setShowSchoolInfo((prev) => !prev);
  };

  const handleAppendPhrase = (phrase: string) => {
    setSubmitted(false);
    setErrorMsg("");
    setMessage((prev) => (prev.trim() ? `${prev.trim()} ${phrase}` : phrase));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("Mohon lengkapi nama, email, dan pesan terlebih dahulu.");
      return;
    }
    setErrorMsg("");
    setSubmitted(true);

    // Buka aplikasi email dengan pesan yang sudah terisi
    const subject = `Diskusi ${activeTopicObj.label} — ${name.trim()}`;
    const body = `${message.trim()}\n\nSalam,\n${name.trim()}\n${email.trim()}`;
    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setMessage("");
    setSubmitted(false);
    setErrorMsg("");
  };

  const getInspectorContent = () => {
    if (inspectorMode === "email") {
      return {
        title: EMAIL_ADDRESS,
        badge: copied ? "Copied to Clipboard" : "Direct Email",
        detail:
          "Klik kotak email untuk menyalin alamat secara instan atau klik ikon panah keluar untuk membuka aplikasi email bawaan.",
        actionLabel: copied ? "Tersalin!" : "Salin Email",
        onAction: handleCopyEmail,
      };
    }

    if (inspectorMode === "location") {
      return {
        title: "Malang, Jawa Timur, Indonesia",
        badge: "WIB • Hybrid / Remote",
        detail:
          "Berbasis di Malang, Jawa Timur. Terbuka untuk kolaborasi remote maupun diskusi langsung di area Malang.",
        actionLabel: "Buka Maps",
        onAction: () => window.open(MAPS_URL, "_blank", "noopener,noreferrer"),
      };
    }

    if (inspectorMode === "school") {
      return {
        title: "SMK Telkom Malang — Rekayasa Perangkat Lunak",
        badge: "RPL • Backend Focus",
        detail:
          "Mendalami rekayasa perangkat lunak, RESTful API, manajemen database relasional, dan pengembangan web modern.",
        actionLabel: "Isi Pesan RPL",
        onAction: () => handleSelectTopic(activeTopicObj, true),
      };
    }

    return {
      title: `Topik: ${activeTopicObj.label}`,
      badge: activeTopicObj.badge,
      detail: activeTopicObj.sampleMessage,
      actionLabel: "Gunakan Pesan Ini",
      onAction: () => handleSelectTopic(activeTopicObj, true),
    };
  };

  const inspector = getInspectorContent();

  return (
    <section id="contact" className="py-28 px-4 flex justify-center relative">
      <div className="w-full max-w-5xl relative">
        <SectionHeading
          badge="Interactive Contact"
          title="Let's Connect"
          subtitle="Have a project in mind or want to discuss opportunities? Reach out!"
        />

        <InspectorBar
          icon={MessageSquare}
          title={inspector.title}
          badge={inspector.badge}
          text={inspector.detail}
          aside={
            <motion.button
              type="button"
              onClick={inspector.onAction}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-xs font-semibold text-[#AD1457] hover:text-white bg-peony-100/90 hover:bg-[#AD1457] px-3.5 py-1.5 rounded-xl transition-colors duration-300 cursor-pointer shrink-0 self-start sm:self-center"
            >
              {inspector.actionLabel}
            </motion.button>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Kolom kiri: kartu kontak interaktif */}
          <div className="lg:col-span-5 space-y-5">
            <AnimatedCard index={0} lift={6}>
              <div className="bg-white/65 hover:bg-white/85 backdrop-blur-md border border-white/80 p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 space-y-5">
                <div>
                  <h3 className="text-xl font-bold text-[#AD1457]">
                    Get in Touch
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">
                    Saya selalu terbuka untuk berdiskusi seputar pengembangan
                    backend, project kolaborasi, atau peluang magang sebagai
                    Junior Developer.
                  </p>
                </div>

                {/* Topic Pills */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {topics.map((topic) => {
                    const isSelected =
                      inspectorMode === "topic" && selectedTopic === topic.id;
                    return (
                      <motion.button
                        key={topic.id}
                        type="button"
                        onClick={() => handleSelectTopic(topic, false)}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors duration-300 cursor-pointer border ${isSelected
                            ? "bg-[#AD1457] text-white border-[#AD1457] shadow-md"
                            : "bg-white/75 text-[#AD1457] border-peony-300/80 hover:bg-peony-50 hover:border-[#AD1457]"
                          }`}
                      >
                        {topic.label}
                      </motion.button>
                    );
                  })}
                </div>

                <div className="pt-2 border-t border-peony-100/80 space-y-3">
                  {/* Email Box */}
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={handleCopyEmail}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleCopyEmail();
                      }
                    }}
                    className={`group flex items-center justify-between gap-2 bg-white/75 hover:bg-white rounded-2xl p-3 transition-all duration-300 cursor-pointer ${inspectorMode === "email"
                        ? "border-2 border-[#AD1457]/60 shadow-sm"
                        : "border border-peony-200/70 hover:border-[#AD1457]/50"
                      }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-peony-100/90 group-hover:bg-[#AD1457] group-hover:text-white text-[#AD1457] flex items-center justify-center transition-colors duration-300 shrink-0">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-sm font-medium text-peony-900 group-hover:text-[#AD1457] truncate block transition-colors">
                          {EMAIL_ADDRESS}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          {copied
                            ? "Alamat email tersalin ke clipboard"
                            : "Klik untuk salin email"}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopyEmail();
                        }}
                        title="Salin email"
                        aria-label="Salin alamat email"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#AD1457] hover:text-white bg-peony-100/90 hover:bg-[#AD1457] px-2.5 py-1.5 rounded-xl transition-colors cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
                          `Diskusi ${activeTopicObj.label}`
                        )}`}
                        onClick={(e) => e.stopPropagation()}
                        title="Buka aplikasi email"
                        aria-label="Buka aplikasi email"
                        className="p-1.5 rounded-xl bg-white/80 hover:bg-[#AD1457] text-[#AD1457] hover:text-white border border-peony-200/80 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Location Box */}
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={handleToggleLocation}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleToggleLocation();
                      }
                    }}
                    className={`group bg-white/75 hover:bg-white rounded-2xl p-3 transition-all duration-300 cursor-pointer ${inspectorMode === "location"
                        ? "border-2 border-[#AD1457]/60 shadow-sm"
                        : "border border-peony-200/70 hover:border-[#AD1457]/50"
                      }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-peony-100/90 group-hover:bg-[#AD1457] group-hover:text-white text-[#AD1457] flex items-center justify-center transition-colors duration-300 shrink-0">
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-sm font-medium text-peony-900 group-hover:text-[#AD1457] block transition-colors">
                            Malang, Jawa Timur, Indonesia
                          </span>
                          <span className="text-[11px] text-slate-500">
                            Klik untuk detail lokasi & peta
                          </span>
                        </div>
                      </div>

                      <a
                        href={MAPS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        title="Buka di Google Maps"
                        aria-label="Buka Malang di Google Maps"
                        className="p-1.5 rounded-xl bg-white/80 hover:bg-[#AD1457] text-[#AD1457] hover:text-white border border-peony-200/80 transition-colors shrink-0"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <AnimatePresence initial={false}>
                      {showLocationInfo && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <p className="mt-2.5 pt-2.5 border-t border-peony-100 text-xs text-slate-600 leading-relaxed">
                            Berdomisili di Malang, Jawa Timur (WIB) • Fleksibel
                            untuk kolaborasi remote maupun diskusi langsung di
                            area Malang.
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </AnimatedCard>

            {/* Kartu sekolah / jurusan */}
            <AnimatedCard
              index={1}
              lift={5}
              role="button"
              tabIndex={0}
              onClick={handleToggleSchool}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleToggleSchool();
                }
              }}
              className="cursor-pointer"
            >
              <div
                className={`group bg-white/65 hover:bg-white/85 backdrop-blur-md px-5 py-4 rounded-2xl shadow-2xs hover:shadow-md transition-all duration-300 ${inspectorMode === "school"
                    ? "border-2 border-[#AD1457]/60"
                    : "border border-white/80 hover:border-[#AD1457]/50"
                  }`}
              >
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5">
                    <GraduationCap className="w-4 h-4 text-[#AD1457] shrink-0" />
                    <span className="text-xs sm:text-sm font-medium text-peony-900 group-hover:text-[#AD1457] transition-colors">
                      SMK Telkom Malang — Rekayasa Perangkat Lunak
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-peony-700 shrink-0">
                    {showSchoolInfo ? "Tutup" : "Detail"}
                  </span>
                </div>

                <AnimatePresence initial={false}>
                  {showSchoolInfo && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="mt-2.5 pt-2.5 border-t border-peony-100 text-xs text-slate-600 leading-relaxed">
                        Siswa RPL SMK Telkom Malang dengan fokus pengembangan
                        backend (NestJS, TypeScript, Prisma, PostgreSQL) dan web
                        modern (Next.js).
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </AnimatedCard>
          </div>

          {/* Kolom kanan: form pesan */}
          <AnimatedCard index={1} lift={0} className="lg:col-span-7">
            <div className="bg-white/65 hover:bg-white/85 backdrop-blur-md border border-white/80 p-6 sm:p-7 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500">
              <AnimatePresence mode="wait" initial={false}>
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                    className="py-10 text-center space-y-4"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -30 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 260, damping: 16 }}
                      className="w-12 h-12 rounded-2xl bg-[#AD1457] text-white flex items-center justify-center mx-auto shadow-md"
                    >
                      <CheckCircle2 className="w-6 h-6" />
                    </motion.div>
                    <h3 className="text-lg font-bold text-[#AD1457]">
                      Pesan Siap Dikirim!
                    </h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                      Terima kasih,{" "}
                      <span className="font-semibold text-peony-900">
                        {name}
                      </span>
                      . Aplikasi emailmu akan terbuka dengan pesan terkait{" "}
                      <span className="font-semibold text-peony-700">
                        {activeTopicObj.label}
                      </span>
                      . Tekan kirim di sana untuk menyelesaikannya.
                    </p>
                    <div className="bg-white/80 border border-peony-200/80 rounded-2xl p-4 text-left text-xs text-slate-600 max-w-md mx-auto">
                      <p className="font-semibold text-peony-900 mb-1">
                        Ringkasan Pesan ({email}):
                      </p>
                      <p className="whitespace-pre-line leading-relaxed">
                        {message}
                      </p>
                    </div>
                    <motion.button
                      type="button"
                      onClick={handleReset}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-[#AD1457] hover:bg-[#880e4f] text-white text-xs font-semibold px-5 py-2.5 rounded-2xl shadow-md transition-colors cursor-pointer"
                    >
                      Kirim Pesan Lain
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#AD1457] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errorMsg) setErrorMsg("");
                        }}
                        placeholder="John Doe"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#AD1457] mb-1.5"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errorMsg) setErrorMsg("");
                        }}
                        placeholder="john@example.com"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-semibold text-[#AD1457]"
                        >
                          Message
                        </label>
                        <div className="flex items-center gap-2">
                          {message.length > 0 && (
                            <button
                              type="button"
                              onClick={() => setMessage("")}
                              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#AD1457] hover:underline cursor-pointer"
                            >
                              <RotateCcw className="w-3 h-3" />
                              <span>Clear</span>
                            </button>
                          )}
                          <span className="text-[11px] text-slate-500">
                            {message.length} karakter
                          </span>
                        </div>
                      </div>

                      {/* Quick Phrase Chips */}
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {quickPhrases.map((phrase) => (
                          <motion.button
                            key={phrase}
                            type="button"
                            onClick={() => handleAppendPhrase(phrase)}
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.96 }}
                            className="text-[11px] font-medium text-[#AD1457] bg-white/75 hover:bg-peony-100/90 border border-peony-200/80 hover:border-[#AD1457]/50 px-2.5 py-1 rounded-full transition-colors cursor-pointer text-left"
                          >
                            + {phrase}
                          </motion.button>
                        ))}
                      </div>

                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errorMsg) setErrorMsg("");
                        }}
                        placeholder="Write your message here..."
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    <AnimatePresence>
                      {errorMsg && (
                        <motion.p
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          role="alert"
                          className="text-xs font-medium text-[#AD1457] bg-peony-100/80 border border-peony-200 px-3.5 py-2 rounded-xl"
                        >
                          {errorMsg}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-[#AD1457] hover:bg-[#880e4f] text-white font-semibold py-3 px-6 rounded-2xl shadow-lg transition-colors duration-200 text-sm flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </AnimatedCard>
        </div>
      </div>
    </section>
  );
}