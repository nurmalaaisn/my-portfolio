"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { motion } from "framer-motion";
import Navbar from "@/components/navbar";
import About from "@/components/about";
import Skills from "@/components/skills";
import Projects from "@/components/projects";
import Experience from "@/components/experience";
import Achievements from "@/components/achievements";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import PageCursorGlow from "@/components/PageCursorGlow";
import { ArrowRight, Code2, Database, Hexagon } from "lucide-react";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

function SplitWords({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const words = text.split(" ");

  return (
    <span className={`inline-flex flex-wrap gap-x-[0.28em] ${className}`}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="gsap-word inline-block will-change-transform"
        >
          {word}
        </span>
      ))}
    </span>
  );
}

export default function Home() {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const el = document.querySelector<HTMLElement>(href);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el, { offset: -72 });
      }
    };

    document.addEventListener("click", handleAnchorClick);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".gsap-word-heading").forEach((heading) => {
        const words = heading.querySelectorAll<HTMLElement>(".gsap-word");
        if (!words.length) return;

        gsap.fromTo(
          words,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    }, mainRef);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <main
      ref={mainRef}
      className="min-h-screen relative overflow-x-clip bg-gradient-to-b from-[#FFE4E1] via-[#FFF0F3] to-[#F7B6C8]/30 text-peony-900 selection:bg-peony-500 selection:text-white"
    >

      {/* Efek cahaya pink tua mengikuti kursor dari atas ke bawah satu halaman */}
      <PageCursorGlow />

      <div className="relative z-10">
        <Navbar />

        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center pt-24 pb-16 px-6 relative z-10">
          <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Kolom Teks (Kiri - 7 Kolom) */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">

              {/* Badge Status */}
              <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-md border border-white/80 text-peony-700 text-xs font-semibold px-4 py-2 rounded-full shadow-xs">
                <span className="w-2 h-2 rounded-full bg-peony-500 animate-pulse"></span>
                <span>SMK Telkom Malang • RPL Student</span>
              </div>

              {/* Heading Utama */}
              <h1 className="gsap-word-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-peony-900 leading-[1.15]">
                <SplitWords text="Hi, I'm Nurmala" /> <br />
                <span className="text-peony-500">
                  <SplitWords text="Backend Developer" />
                </span>
              </h1>

              {/* Deskripsi */}
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Berfokus pada pembangunan RESTful API yang handal, pengelolaan database modern, dan eksplorasi ekosistem web full-stack dengan <span className="font-semibold text-peony-700">Next.js & TypeScript</span>.
              </p>

              {/* Tombol Aksi - Warna Gelap & Kontras Tinggi */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <a
                  href="#projects"
                  className="bg-[#AD1457] hover:bg-[#880e4f] text-white font-semibold px-6 py-3 rounded-2xl shadow-lg transition transform hover:scale-105 text-sm flex items-center gap-2"
                >
                  Explore Projects <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  className="bg-white/80 hover:bg-white text-peony-900 border border-peony-200 font-semibold px-6 py-3 rounded-2xl shadow-sm transition text-sm backdrop-blur-sm"
                >
                  Let's Talk
                </a>
              </div>

              {/* Tech Quick Tags */}
              <div className="pt-4 flex items-center justify-center lg:justify-start gap-3 text-xs text-slate-500 font-medium">
                <span className="flex items-center gap-1.5"><Code2 className="w-4 h-4 text-peony-500" /> NestJS</span>
                <span>•</span>
                <span className="flex items-center gap-1.5"><Database className="w-4 h-4 text-peony-500" /> PostgreSQL</span>
                <span>•</span>
                <span>Prisma ORM</span>
              </div>

            </div>

            {/* Kolom Foto Profil Interaktif */}
            <div className="lg:col-span-5 flex justify-center items-center py-12">
              <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative w-72 h-96 sm:w-80 sm:h-[440px] group"
              >

                {/* Background Glow */}
                <motion.div
                  animate={{
                    scale: [1, 1.08, 1],
                    rotate: [0, 5, 0],
                    opacity: [0.6, 0.85, 0.6],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-5 bg-gradient-to-br from-[#C92F6B] via-[#AD1457] to-[#6B123E] rounded-[45%_55%_60%_40%] blur-2xl"
                />

                {/* Decorative Circle */}
                <motion.div
                  animate={{ y: [-10, 10, -10], rotate: [0, 180, 360] }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-5 -right-5 w-20 h-20 rounded-full border-2 border-[#C92F6B]/40"
                />

                {/* Main Card */}
                <motion.div
                  whileHover={{
                    rotate: 0,
                    scale: 1.025,
                    y: -8,
                  }}
                  transition={{ type: "spring", stiffness: 180, damping: 15 }}
                  className="absolute inset-4 rounded-[40px] bg-gradient-to-br from-[#C92F6B] to-[#6B123E] p-[3px] shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-500"
                >
                  <div className="relative w-full h-full rounded-[38px] bg-white overflow-visible">

                    {/* Inner Background */}
                    <div className="absolute inset-0 rounded-[38px] bg-gradient-to-br from-[#FCE7F0] via-white to-[#F8D5E3]" />

                    {/* Background Decorative Shapes */}
                    <div className="absolute top-0 right-0 w-40 h-40 bg-[#C92F6B]/10 rounded-full blur-2xl" />
                    <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#AD1457]/10 rounded-full blur-2xl" />

                    {/* Profile Image - Pop Out */}
                    <motion.div
                      whileHover={{
                        y: -12,
                        scale: 1.06,
                        rotate: -2,
                      }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className="absolute -top-8 -left-5 -right-5 bottom-20 z-10"
                    >
                      <div className="relative w-full h-full">
                        <Image
                          src="/malaa.png"
                          alt="Foto Nurmala Aprilia"
                          fill
                          priority
                          sizes="(min-width: 640px) 320px, 288px"
                          className="object-contain object-bottom drop-shadow-[0_20px_25px_rgba(107,18,62,0.3)]"
                        />
                      </div>
                    </motion.div>

                    {/* Bottom Profile Information */}
                    <div className="absolute bottom-0 left-0 right-0 z-20 p-5 text-center bg-white/90 backdrop-blur-md rounded-b-[38px] border-t border-[#C92F6B]/10">

                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                      >
                        <h3 className="text-sm sm:text-base font-extrabold tracking-widest text-[#6B123E]">
                          NURMALA APRILIA
                        </h3>

                        <p className="text-xs text-slate-500 mt-1 font-medium">
                          Junior Backend Developer
                        </p>

                        <div className="flex justify-center mt-3">
                          <span className="px-4 py-1.5 rounded-full bg-[#C92F6B]/10 text-[#AD1457] text-[10px] font-bold tracking-wider border border-[#C92F6B]/20">
                            AVAILABLE TO COLLABORATE
                          </span>
                        </div>
                      </motion.div>

                    </div>

                  </div>
                </motion.div>

                {/* Floating Code Icon */}
                <motion.div
                  animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute top-16 -left-8 z-30 w-12 h-12 rounded-2xl bg-white shadow-xl flex items-center justify-center text-[#C92F6B]"
                >
                  <Code2 className="w-6 h-6" />
                </motion.div>

                {/* Floating Hexagon */}
                <motion.div
                  animate={{ y: [0, 10, 0], rotate: [0, 180, 360] }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="absolute -bottom-3 -right-4 z-30 text-[#C92F6B]"
                >
                  <Hexagon className="w-10 h-10" />
                </motion.div>

              </motion.div>
            </div>


          </div>
        </section>

        {/* Seluruh Section Portfolio */}
        <div className="relative z-10">
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Achievements />
          <Contact />
          <Footer />
        </div>
      </div>

    </main>
  );
}