"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Cpu,
  FolderGit2,
  Menu,
  MessageSquare,
  User,
  X,
  Code2
} from "lucide-react";

const navItems = [
  { id: "about", label: "About", href: "#about", icon: User },
  { id: "skills", label: "Skills", href: "#skills", icon: Cpu },
  { id: "projects", label: "Projects", href: "#projects", icon: FolderGit2 },
  { id: "experience", label: "Experience", href: "#experience", icon: Briefcase },
  {
    id: "achievements",
    label: "Achievements",
    href: "#achievements",
    icon: Award,
  },
];

// Section yang dilacak untuk penanda aktif (contact tidak ada di menu, tapi tetap dilacak)
const trackedIds = [...navItems.map((item) => item.id), "contact"];

// Posisi akhir section setelah Lenis scrollTo (offset -72 di page.tsx)
const SCROLL_TARGET_TOP = 72;

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const progressRef = useRef<HTMLDivElement>(null);
  // Kunci deteksi aktif selama scroll hasil klik menu masih berjalan
  const navLockRef = useRef<{ id: string; until: number } | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0
          ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))
          : 0;

      // Diubah langsung ke DOM: tanpa state, tanpa render ulang
      if (progressRef.current) {
        progressRef.current.style.width = `${progress}%`;
      }

      const lock = navLockRef.current;
      if (lock) {
        let reached: boolean;
        if (lock.id === "") {
          reached = scrollTop < 8;
        } else {
          const el = document.getElementById(lock.id);
          reached =
            !!el &&
            Math.abs(el.getBoundingClientRect().top - SCROLL_TARGET_TOP) < 12;
        }

        if (reached || Date.now() > lock.until) {
          navLockRef.current = null;
        } else {
          return; // masih meluncur ke tujuan, jangan ganti menu aktif
        }
      }

      if (scrollTop < 180) {
        setActiveSection("");
        return;
      }

      const offsets = trackedIds
        .map((id) => {
          const el = document.getElementById(id);
          if (!el) return null;
          return { id, top: el.getBoundingClientRect().top };
        })
        .filter((v): v is { id: string; top: number } => v !== null);

      const current = offsets
        .filter((item) => item.top <= 220)
        .sort((a, b) => b.top - a.top)[0];

      if (current) {
        setActiveSection(current.id);
      }
    };

    // Kalau pengguna scroll manual, lepaskan kunci supaya menu kembali mengikuti
    const releaseLock = () => {
      navLockRef.current = null;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", releaseLock, { passive: true });
    window.addEventListener("touchstart", releaseLock, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", releaseLock);
      window.removeEventListener("touchstart", releaseLock);
    };
  }, []);

  // Scroll-nya sendiri ditangani Lenis di app/page.tsx (klik anchor "#...").
  // Di sini cukup menandai menu aktif, mengunci deteksi, dan menutup menu mobile.
  const handleNavClick = (id: string) => {
    navLockRef.current = { id, until: Date.now() + 2500 };
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  const handleLogoClick = () => {
    navLockRef.current = { id: "", until: Date.now() + 2500 };
    setActiveSection("");
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center p-4">
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        aria-label="Primary Navigation"
        className="relative w-full max-w-5xl backdrop-blur-md bg-white/70 border border-white/80 rounded-full px-6 py-3 shadow-lg flex items-center justify-between gap-4 text-peony-900 overflow-hidden"
      >
        {/* Logo */}
        <a
          href="#top"
          onClick={handleLogoClick}
          className="group font-bold text-lg flex items-center gap-2.5 shrink-0 hover:opacity-85 transition cursor-pointer"
        >
          <motion.span
            whileHover={{ rotate: 180, scale: 1.15 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="inline-flex"
          >
            <Code2 className="w-5 h-5 text-[#AD1457]" />
          </motion.span>
          <span>
            Mala<span className="text-[#AD1457]">.</span>dev
          </span>
        </a>

        {/* Menu desktop */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={`group relative inline-flex items-center gap-2 py-1 transition-colors cursor-pointer ${
                  isActive
                    ? "text-[#AD1457] font-semibold"
                    : "text-peony-900 hover:text-[#AD1457]"
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                    isActive
                      ? "text-[#AD1457]"
                      : "text-[#AD1457]/75 group-hover:text-[#AD1457]"
                  }`}
                />
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full bg-[#AD1457]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Tombol aksi + toggle mobile */}
        <div className="flex items-center gap-2.5 shrink-0">
          <motion.a
            href="#contact"
            onClick={() => handleNavClick("contact")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="group bg-[#AD1457] hover:bg-[#880e4f] text-white text-sm font-medium px-4 py-2 rounded-full shadow-md transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110" />
            <span>Let&apos;s Talk</span>
          </motion.a>

          <motion.button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            whileTap={{ scale: 0.9 }}
            aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2 rounded-full bg-white/70 hover:bg-white text-peony-900 hover:text-[#AD1457] border border-white/80 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </motion.button>
        </div>

        {/* Garis progres scroll (lebar diatur lewat ref, tanpa transisi agar tidak tertinggal) */}
        <div
          ref={progressRef}
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#AD1457]/75"
        />
      </motion.nav>

      {/* Dropdown menu mobile */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="md:hidden w-full max-w-5xl mt-2.5 backdrop-blur-md bg-white/70 border border-white/80 rounded-3xl px-5 py-3.5 shadow-lg flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-sm font-medium text-peony-900"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  className={`group inline-flex items-center gap-2 py-1 transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#AD1457] font-semibold"
                      : "text-peony-900 hover:text-[#AD1457]"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                      isActive
                        ? "text-[#AD1457]"
                        : "text-[#AD1457]/75 group-hover:text-[#AD1457]"
                    }`}
                  />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}