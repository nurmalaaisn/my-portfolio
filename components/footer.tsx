"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Sparkles, Heart } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

function SplitWords({ text }: { text: string }) {
  return (
    <span className="inline-flex flex-wrap justify-center gap-x-[0.28em]">
      {text.split(" ").map((word, idx) => (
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

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".gsap-word-heading").forEach((heading) => {
        const words = heading.querySelectorAll<HTMLElement>(".gsap-word");
        if (!words.length) return;

        gsap.fromTo(
          words,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 96%",
              once: true,
            },
          }
        );
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative py-8 px-4 border-t border-peony-100 bg-white/40 backdrop-blur-md text-xs text-slate-600"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4"
      >
        {/* Brand */}
        <motion.div
          whileHover={{ y: -3, scale: 1.03 }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
          className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-md border border-white/80 px-4 py-2 rounded-full shadow-xs cursor-default"
        >
          <motion.span
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="inline-flex"
          >
            <Sparkles className="w-4 h-4 text-[#AD1457]" />
          </motion.span>
          <span className="gsap-word-heading font-semibold text-peony-900">
            <SplitWords text="Nurmala Aprilia — Portfolio 2026" />
          </span>
        </motion.div>

        {/* Credit */}
        <motion.p
          whileHover={{ y: -3 }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
          className="flex items-center gap-1.5 cursor-default"
        >
          <span>Built with Next.js, Tailwind CSS &amp;</span>
          <motion.span
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex"
          >
            <Heart className="w-3.5 h-3.5 text-[#AD1457] fill-[#AD1457]" />
          </motion.span>
        </motion.p>
      </motion.div>
    </footer>
  );
}