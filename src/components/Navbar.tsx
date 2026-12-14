"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Our Fleet", href: "#fleet" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#080809]/92 backdrop-blur-md border-b border-white/[0.08] py-4"
            : "bg-gradient-to-b from-[#080809]/80 to-transparent py-6"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Wordmark */}
          <a
            href="#home"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label={BRAND_CONFIG.name}
          >
            <span className="h-2.5 w-2.5 rotate-45 border border-[#C9A96E] bg-[#C9A96E]/20 transition-transform duration-500 group-hover:rotate-[135deg]" />
            <span className="font-serif text-xl tracking-[0.26em] text-[#F5F2EB] sm:text-2xl">
              LUXE <span className="text-[#C9A96E]">DRIVE</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-9 md:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative text-xs uppercase tracking-[0.2em] text-[#A8A298] transition-colors duration-300 hover:text-[#F5F2EB]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-4 md:flex">
            <a
              href="#booking"
              className="group inline-flex items-center gap-2 border border-[#C9A96E]/60 bg-[#C9A96E]/10 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F5F2EB] transition-all duration-300 hover:border-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#080809]"
            >
              <span>Reserve</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-[#101114]/80 text-[#F5F2EB] md:hidden"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#080809]/98 px-8 pt-28 pb-10 backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-6">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                  className="border-b border-white/[0.06] pb-4 font-serif text-3xl tracking-wide text-[#F5F2EB] transition-colors hover:text-[#C9A96E]"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4">
              <a
                href="#booking"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 bg-[#C9A96E] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#080809]"
              >
                Book Your Experience
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="text-center text-xs tracking-wider text-[#A8A298]">
                {BRAND_CONFIG.city} · {BRAND_CONFIG.contact.hours}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
