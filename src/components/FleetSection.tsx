"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Fuel, Users, Settings2, ArrowUpRight } from "lucide-react";
import {
  FLEET_VEHICLES,
  VEHICLE_CATEGORIES,
  type Vehicle,
  type VehicleCategory,
} from "@/data/fleet";

interface FleetSectionProps {
  onSelectVehicle: (vehicle: Vehicle) => void;
}

export function FleetSection({ onSelectVehicle }: FleetSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<VehicleCategory>("All");

  const filteredVehicles =
    selectedCategory === "All"
      ? FLEET_VEHICLES
      : FLEET_VEHICLES.filter((v) => v.category === selectedCategory);

  return (
    <section id="fleet" className="bg-[#080809] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#C9A96E]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#C9A96E]">
                The Collection
              </span>
            </div>
            <h2 className="font-serif text-4xl text-[#F5F2EB] sm:text-5xl">
              Curated <span className="italic text-[#C9A96E]">Fleet</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A8A298]">
            Every vehicle is maintained to manufacturer standards and presented
            with transparent daily rates in Moroccan Dirhams (MAD).{" "}
            <span className="text-[#F5F2EB]/70">
              Illustrative demo inventory.
            </span>
          </p>
        </div>

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Filter vehicles by category"
          className="mt-8 flex flex-wrap gap-2 sm:gap-3"
        >
          {VEHICLE_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative px-4 py-2.5 text-xs uppercase tracking-[0.16em] transition-colors duration-300 ${
                  isActive
                    ? "text-[#080809]"
                    : "border border-white/10 bg-[#101114] text-[#A8A298] hover:border-white/25 hover:text-[#F5F2EB]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="fleet-filter-pill"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-0 bg-[#C9A96E]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Fleet Grid */}
        <motion.div
          layout
          className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredVehicles.map((vehicle) => (
              <motion.article
                key={vehicle.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col justify-between border border-white/[0.08] bg-[#101114] transition-colors duration-500 hover:border-[#C9A96E]/45"
              >
                <div>
                  {/* Photographic Frame */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#16181D]">
                    <Image
                      src={vehicle.image}
                      alt={vehicle.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101114] via-transparent to-transparent opacity-80" />
                    <span className="absolute top-4 left-4 border border-white/15 bg-[#080809]/75 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#F5F2EB] backdrop-blur-md">
                      {vehicle.category}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#C9A96E]">
                      {vehicle.brand}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl text-[#F5F2EB]">
                      {vehicle.model}
                    </h3>
                    <p className="mt-1 text-xs text-[#A8A298]">
                      {vehicle.generation}
                    </p>

                    {/* Key Specs */}
                    <div className="mt-5 grid grid-cols-3 gap-3 border-y border-white/[0.07] py-4 text-[11px] text-[#A8A298]">
                      <div className="flex items-center gap-1.5">
                        <Settings2 className="h-3.5 w-3.5 shrink-0 text-[#C9A96E]" />
                        <span className="truncate">
                          {vehicle.transmission.split(" ")[0]}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Fuel className="h-3.5 w-3.5 shrink-0 text-[#C9A96E]" />
                        <span className="truncate">{vehicle.fuelType}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 shrink-0 text-[#C9A96E]" />
                        <span>{vehicle.passengers} Seats</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Price + CTA */}
                <div className="flex items-center justify-between px-6 pb-6">
                  <div>
                    <p className="font-mono text-lg text-[#F5F2EB]">
                      {vehicle.dailyRateMad.toLocaleString()}{" "}
                      <span className="text-xs text-[#C9A96E]">MAD</span>
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#A8A298]">
                      Per Day (Demo)
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectVehicle(vehicle)}
                    className="inline-flex items-center gap-1.5 border border-white/15 px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-[#F5F2EB] transition-all duration-300 hover:border-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#080809]"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
