"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Shield, Clock, Award, KeyRound, Compass } from "lucide-react";

const PILLARS = [
  {
    icon: Award,
    title: "Carefully Selected Vehicles",
    description:
      "Every flagship sedan, grand tourer, and SUV is hand-picked for specification, cabin craftsmanship, and mechanical poise.",
  },
  {
    icon: Clock,
    title: "Flexible Rental Options",
    description:
      "Tailored daily, weekend, or extended chauffeur and self-drive arrangements designed around your itinerary.",
  },
  {
    icon: Shield,
    title: "Dedicated Concierge Assistance",
    description:
      "Discreet 24/7 bilingual support from initial inquiry to final handover at your hotel, villa, or private terminal.",
  },
  {
    icon: Compass,
    title: "Memorable Journeys",
    description:
      "From coastal boulevards in Casablanca to Atlas foothills outside Marrakech, travel without compromise.",
  },
  {
    icon: KeyRound,
    title: "Effortless Booking Process",
    description:
      "Direct WhatsApp concierge confirmation with transparent MAD pricing and zero bureaucratic friction.",
  },
];

export function ExperienceSection() {
  return (
    <>
      {/* Editorial Brand Experience */}
      <section
        id="experience"
        className="border-t border-white/[0.06] bg-[#0B0C0E] py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Editorial Visual */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative lg:col-span-6"
            >
              <div className="relative aspect-[4/3] overflow-hidden border border-white/[0.1] bg-[#16181D]">
                <Image
                  src="/images/fleet/editorial-showroom.jpg"
                  alt="Luxury sedan showcased under architectural studio lighting"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#080809]/70 via-transparent to-transparent" />
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-4 text-[11px] uppercase tracking-[0.2em] text-[#A8A298]">
                <span>White-Glove Handover</span>
                <span className="text-[#C9A96E]">01 · Editorial</span>
              </div>
            </motion.div>

            {/* Editorial Narrative */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.75,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="lg:col-span-6"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-[#C9A96E]" />
                <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#C9A96E]">
                  The Experience
                </span>
              </div>

              <h2 className="font-serif text-4xl leading-[1.1] text-[#F5F2EB] sm:text-5xl">
                Beyond Transportation.{" "}
                <span className="italic text-[#C9A96E]">Pure Presence.</span>
              </h2>

              <p className="mt-6 text-base leading-relaxed text-[#A8A298]">
                True luxury is measured in silence, punctuality, and the
                confidence of a vehicle prepared to perfection. Whether arriving
                for a private summit or escaping for a coastal weekend, LUXE
                DRIVE curates every detail before you turn the key.
              </p>

              <div className="mt-10 grid grid-cols-2 gap-8 border-t border-white/[0.08] pt-8">
                <div>
                  <p className="font-serif text-3xl text-[#C9A96E]">Comfort</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#A8A298]">
                    Bespoke interiors, acoustic serenity, and climate-ready
                    preparation prior to every delivery.
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-[#C9A96E]">Freedom</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#A8A298]">
                    Seamless airport, hotel, or residence handover across
                    Morocco&apos;s premier destinations.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us / About */}
      <section
        id="about"
        className="border-t border-white/[0.06] bg-[#080809] py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#C9A96E]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#C9A96E]">
                Why LUXE DRIVE
              </span>
            </div>
            <h2 className="font-serif text-4xl text-[#F5F2EB] sm:text-5xl">
              Standards Without{" "}
              <span className="italic text-[#C9A96E]">Compromise</span>
            </h2>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="border border-white/[0.08] bg-[#101114] p-8 transition-colors duration-300 hover:border-[#C9A96E]/40"
                >
                  <div className="flex h-10 w-10 items-center justify-center border border-[#C9A96E]/30 bg-[#C9A96E]/10 text-[#C9A96E]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-6 font-serif text-2xl text-[#F5F2EB]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A8A298]">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
