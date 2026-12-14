"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#080809] pt-28 pb-16 sm:items-center sm:pb-0"
    >
      {/* Background Cinematic Vehicle Photography */}
      <motion.div
        style={{ scale: imageScale, y: imageY }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/fleet/hero-porsche.jpg"
          alt="Porsche 911 Carrera 4 GTS in dramatic twilight setting"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center brightness-[0.68] contrast-[1.06]"
        />
        {/* Editorial Multi-Stop Vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#080809] via-[#080809]/65 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080809] via-transparent to-[#080809]/60" />
      </motion.div>

      {/* Subtle Ambient Champagne Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 z-0 h-[520px] w-[520px] rounded-full bg-[#C9A96E]/[0.06] blur-[140px]"
      />

      {/* Foreground Editorial Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10"
      >
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-[#C9A96E]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#C9A96E]">
              {BRAND_CONFIG.city} · Private Concierge
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl leading-[1.03] font-normal tracking-tight text-[#F5F2EB] sm:text-6xl lg:text-7xl"
          >
            The Art of{" "}
            <span className="italic text-[#C9A96E]">Effortless</span> Arrival.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-lg text-base leading-relaxed font-light text-[#A8A298] sm:text-lg"
          >
            Curated flagship sedans, grand tourers, and luxury SUVs delivered to
            your hotel, villa, or private terminal with discreet white-glove
            service.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <a
              href="#fleet"
              className="group inline-flex items-center justify-center gap-3 bg-[#C9A96E] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#080809] transition-all duration-300 hover:bg-[#DFC494]"
            >
              <span>Explore Our Fleet</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#booking"
              className="inline-flex items-center justify-center border border-white/20 bg-[#101114]/60 px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#F5F2EB] backdrop-blur-sm transition-all duration-300 hover:border-[#C9A96E]/70 hover:bg-[#101114]/90"
            >
              Book Your Experience
            </a>
          </motion.div>

          {/* Editorial Metrics Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-14 grid grid-cols-3 gap-6 border-t border-white/[0.1] pt-6 sm:max-w-md"
          >
            <div>
              <p className="font-mono text-lg text-[#F5F2EB]">8+</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#A8A298]">
                Curated Models
              </p>
            </div>
            <div>
              <p className="font-mono text-lg text-[#F5F2EB]">24/7</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#A8A298]">
                VIP Concierge
              </p>
            </div>
            <div>
              <p className="font-mono text-lg text-[#F5F2EB]">MAD</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#A8A298]">
                Transparent Rates
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.a
        href="#showroom"
        aria-label="Scroll to 3D showroom"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-[#A8A298] transition-colors hover:text-[#C9A96E] sm:flex"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4 text-[#C9A96E]" />
        </motion.span>
      </motion.a>
    </section>
  );
}
