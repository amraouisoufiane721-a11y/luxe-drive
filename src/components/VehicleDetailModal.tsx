"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Check,
  MessageCircle,
  CalendarCheck,
  Gauge,
  Fuel,
  Users,
  Settings2,
} from "lucide-react";
import type { Vehicle } from "@/data/fleet";
import { buildWhatsAppInquiryUrl } from "@/config/brand";

interface VehicleDetailModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
  onProceedToBooking: (vehicle: Vehicle) => void;
}

export function VehicleDetailModal({
  vehicle,
  onClose,
  onProceedToBooking,
}: VehicleDetailModalProps) {
  useEffect(() => {
    if (!vehicle) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [vehicle, onClose]);

  return (
    <AnimatePresence>
      {vehicle && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${vehicle.brand} ${vehicle.model} details`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-white/[0.12] bg-[#101114]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close vehicle details"
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center border border-white/15 bg-[#080809]/80 text-[#F5F2EB] backdrop-blur-md transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid lg:grid-cols-12">
              {/* Left Photography & Key Performance */}
              <div className="lg:col-span-7">
                <div className="relative aspect-[16/10] w-full bg-[#16181D]">
                  <Image
                    src={vehicle.image}
                    alt={vehicle.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101114] via-transparent to-transparent" />
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-white/[0.08] p-6 sm:grid-cols-4">
                  <div>
                    <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#A8A298]">
                      <Gauge className="h-3 w-3 text-[#C9A96E]" /> Power
                    </p>
                    <p className="mt-1 font-mono text-sm text-[#F5F2EB]">
                      {vehicle.powerHp} HP
                    </p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#A8A298]">
                      <Settings2 className="h-3 w-3 text-[#C9A96E]" /> Gearbox
                    </p>
                    <p className="mt-1 font-mono text-sm text-[#F5F2EB]">
                      {vehicle.transmission.split(" ")[0]}
                    </p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#A8A298]">
                      <Fuel className="h-3 w-3 text-[#C9A96E]" /> Fuel
                    </p>
                    <p className="mt-1 font-mono text-sm text-[#F5F2EB]">
                      {vehicle.fuelType}
                    </p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#A8A298]">
                      <Users className="h-3 w-3 text-[#C9A96E]" /> Cabin
                    </p>
                    <p className="mt-1 font-mono text-sm text-[#F5F2EB]">
                      {vehicle.passengers} Guests
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Details & Actions */}
              <div className="flex flex-col justify-between border-t border-white/[0.08] p-6 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.24em] text-[#C9A96E]">
                    {vehicle.category}
                  </span>
                  <h3 className="mt-2 font-serif text-3xl text-[#F5F2EB]">
                    {vehicle.brand} {vehicle.model}
                  </h3>
                  <p className="mt-1 text-xs text-[#A8A298]">
                    {vehicle.generation} · {vehicle.acceleration}
                  </p>

                  <p className="mt-5 text-sm leading-relaxed text-[#A8A298]">
                    {vehicle.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5">
                    {vehicle.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-xs text-[#F5F2EB]/90"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#C9A96E]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 border border-white/[0.08] bg-[#080809]/60 p-4 text-xs text-[#A8A298]">
                    <p className="font-medium text-[#F5F2EB]">
                      Rental Information (Demo)
                    </p>
                    <p className="mt-1 leading-relaxed">
                      Includes comprehensive insurance, 250 km/day allowance,
                      and 24/7 roadside concierge. Rates are illustrative.
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-3 border-t border-white/[0.08] pt-6">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs uppercase tracking-[0.18em] text-[#A8A298]">
                      Daily Rate
                    </span>
                    <span className="font-mono text-2xl text-[#F5F2EB]">
                      {vehicle.dailyRateMad.toLocaleString()}{" "}
                      <span className="text-xs text-[#C9A96E]">MAD / day</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onProceedToBooking(vehicle)}
                    className="flex w-full items-center justify-center gap-2 bg-[#C9A96E] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#080809] transition-colors hover:bg-[#DFC494]"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    <span>Proceed to Booking</span>
                  </button>

                  <a
                    href={buildWhatsAppInquiryUrl(
                      `Hello LUXE DRIVE Concierge, I would like to inquire about the ${vehicle.brand} ${vehicle.model} (${vehicle.dailyRateMad.toLocaleString()} MAD/day — Demo Inquiry).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 border border-white/15 px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-[#F5F2EB] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#C9A96E]" />
                    <span>WhatsApp Inquiry</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
