"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  MapPin,
  Car,
  User,
  Phone,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { FLEET_VEHICLES } from "@/data/fleet";
import { BRAND_CONFIG, buildWhatsAppInquiryUrl } from "@/config/brand";

interface BookingSectionProps {
  selectedVehicleId: string;
  onSelectVehicleId: (id: string) => void;
}

interface FormErrors {
  vehicleId?: string;
  pickupDate?: string;
  returnDate?: string;
  pickupLocation?: string;
}

export function BookingSection({
  selectedVehicleId,
  onSelectVehicleId,
}: BookingSectionProps) {
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [pickupLocation, setPickupLocation] = useState<string>(
    BRAND_CONFIG.pickupLocations[0]
  );
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [generatedMessage, setGeneratedMessage] = useState<string | null>(null);

  const selectedVehicle = useMemo(
    () =>
      FLEET_VEHICLES.find((v) => v.id === selectedVehicleId) ??
      FLEET_VEHICLES[0],
    [selectedVehicleId]
  );

  const rentalDays = useMemo(() => {
    if (!pickupDate || !returnDate) return 0;
    const start = new Date(pickupDate);
    const end = new Date(returnDate);
    const diff = Math.ceil(
      (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
    );
    return diff > 0 ? diff : 0;
  }, [pickupDate, returnDate]);

  const estimatedTotal = rentalDays * selectedVehicle.dailyRateMad;

  const validate = (): boolean => {
    const todayIso = new Date().toISOString().split("T")[0];
    const nextErrors: FormErrors = {};
    if (!selectedVehicleId) {
      nextErrors.vehicleId = "Please choose a vehicle.";
    }
    if (!pickupDate) {
      nextErrors.pickupDate = "Select a pickup date.";
    } else if (pickupDate < todayIso) {
      nextErrors.pickupDate = "Pickup date cannot be in the past.";
    }
    if (!returnDate) {
      nextErrors.returnDate = "Select a return date.";
    } else if (pickupDate && returnDate <= pickupDate) {
      nextErrors.returnDate = "Return date must be after pickup date.";
    }
    if (!pickupLocation) {
      nextErrors.pickupLocation = "Select a pickup location.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setGeneratedMessage(null);
      return;
    }

    const lines = [
      "Hello LUXE DRIVE Concierge,",
      "",
      "I would like to request a reservation (Demo Inquiry):",
      `• Vehicle: ${selectedVehicle.brand} ${selectedVehicle.model} (${selectedVehicle.generation})`,
      `• Pickup Date: ${pickupDate}`,
      `• Return Date: ${returnDate} (${rentalDays} ${rentalDays === 1 ? "day" : "days"})`,
      `• Pickup Location: ${pickupLocation}`,
      `• Illustrative Estimate: ${estimatedTotal.toLocaleString()} MAD (${selectedVehicle.dailyRateMad.toLocaleString()} MAD/day)`,
    ];

    if (customerName.trim()) {
      lines.push(`• Name: ${customerName.trim()}`);
    }
    if (customerPhone.trim()) {
      lines.push(`• Phone: ${customerPhone.trim()}`);
    }

    lines.push("", "Please confirm availability and delivery arrangements.");
    const msg = lines.join("\n");
    setGeneratedMessage(msg);
  };

  return (
    <section
      id="booking"
      className="border-t border-white/[0.06] bg-[#0B0C0E] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Concierge Summary */}
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#C9A96E]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#C9A96E]">
                Private Reservation
              </span>
            </div>
            <h2 className="font-serif text-4xl leading-tight text-[#F5F2EB] sm:text-5xl">
              Reserve Your{" "}
              <span className="italic text-[#C9A96E]">Experience</span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#A8A298]">
              Select your preferred vehicle, dates, and handover point. Upon
              submission, our concierge interface prepares a formatted WhatsApp
              inquiry for instant confirmation.
            </p>

            {/* Live Estimate Card */}
            <div className="mt-10 border border-white/[0.1] bg-[#101114] p-7">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#C9A96E]">
                Selected Configuration
              </p>
              <h3 className="mt-2 font-serif text-2xl text-[#F5F2EB]">
                {selectedVehicle.brand} {selectedVehicle.model}
              </h3>
              <p className="mt-1 text-xs text-[#A8A298]">
                {selectedVehicle.generation}
              </p>

              <div className="mt-6 space-y-3 border-y border-white/[0.08] py-5 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#A8A298]">Daily Rate</span>
                  <span className="font-mono text-[#F5F2EB]">
                    {selectedVehicle.dailyRateMad.toLocaleString()} MAD
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#A8A298]">Duration</span>
                  <span className="font-mono text-[#F5F2EB]">
                    {rentalDays > 0
                      ? `${rentalDays} ${rentalDays === 1 ? "day" : "days"}`
                      : "—"}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-[0.18em] text-[#A8A298]">
                  Illustrative Total
                </span>
                <span className="font-mono text-2xl text-[#C9A96E]">
                  {estimatedTotal > 0
                    ? `${estimatedTotal.toLocaleString()} MAD`
                    : "—"}
                </span>
              </div>
              <p className="mt-3 text-[11px] text-[#6E6A62]">
                {BRAND_CONFIG.demoNotice}
              </p>
            </div>
          </div>

          {/* Right Booking Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-white/[0.08] bg-[#101114] p-6 sm:p-10"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                {/* Vehicle */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-vehicle"
                    className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#A8A298]"
                  >
                    <Car className="h-3.5 w-3.5 text-[#C9A96E]" />
                    Vehicle
                  </label>
                  <select
                    id="booking-vehicle"
                    value={selectedVehicleId}
                    onChange={(e) => {
                      onSelectVehicleId(e.target.value);
                      setGeneratedMessage(null);
                    }}
                    className="w-full border border-white/15 bg-[#080809] px-4 py-3.5 text-sm text-[#F5F2EB] focus:border-[#C9A96E] focus:outline-none"
                  >
                    {FLEET_VEHICLES.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.brand} {v.model} — {v.dailyRateMad.toLocaleString()}{" "}
                        MAD/day
                      </option>
                    ))}
                  </select>
                  {errors.vehicleId && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.vehicleId}
                    </p>
                  )}
                </div>

                {/* Pickup Date */}
                <div>
                  <label
                    htmlFor="booking-pickup"
                    className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#A8A298]"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#C9A96E]" />
                    Pickup Date
                  </label>
                  <input
                    id="booking-pickup"
                    type="date"
                    value={pickupDate}
                    onChange={(e) => {
                      setPickupDate(e.target.value);
                      setGeneratedMessage(null);
                    }}
                    className="w-full border border-white/15 bg-[#080809] px-4 py-3.5 text-sm text-[#F5F2EB] [color-scheme:dark] focus:border-[#C9A96E] focus:outline-none"
                  />
                  {errors.pickupDate && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.pickupDate}
                    </p>
                  )}
                </div>

                {/* Return Date */}
                <div>
                  <label
                    htmlFor="booking-return"
                    className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#A8A298]"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#C9A96E]" />
                    Return Date
                  </label>
                  <input
                    id="booking-return"
                    type="date"
                    min={pickupDate || undefined}
                    value={returnDate}
                    onChange={(e) => {
                      setReturnDate(e.target.value);
                      setGeneratedMessage(null);
                    }}
                    className="w-full border border-white/15 bg-[#080809] px-4 py-3.5 text-sm text-[#F5F2EB] [color-scheme:dark] focus:border-[#C9A96E] focus:outline-none"
                  />
                  {errors.returnDate && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.returnDate}
                    </p>
                  )}
                </div>

                {/* Pickup Location */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-location"
                    className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#A8A298]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#C9A96E]" />
                    Pickup Location
                  </label>
                  <select
                    id="booking-location"
                    value={pickupLocation}
                    onChange={(e) => {
                      setPickupLocation(e.target.value);
                      setGeneratedMessage(null);
                    }}
                    className="w-full border border-white/15 bg-[#080809] px-4 py-3.5 text-sm text-[#F5F2EB] focus:border-[#C9A96E] focus:outline-none"
                  >
                    {BRAND_CONFIG.pickupLocations.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                  {errors.pickupLocation && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.pickupLocation}
                    </p>
                  )}
                </div>

                {/* Optional Name */}
                <div>
                  <label
                    htmlFor="booking-name"
                    className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#A8A298]"
                  >
                    <User className="h-3.5 w-3.5 text-[#C9A96E]" />
                    Your Name (Optional)
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    placeholder="e.g. Karim Bennani"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full border border-white/15 bg-[#080809] px-4 py-3.5 text-sm text-[#F5F2EB] placeholder:text-[#6E6A62] focus:border-[#C9A96E] focus:outline-none"
                  />
                </div>

                {/* Optional Phone */}
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#A8A298]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C9A96E]" />
                    Phone Number (Optional)
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    placeholder="+212 6XX XXX XXX"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full border border-white/15 bg-[#080809] px-4 py-3.5 text-sm text-[#F5F2EB] placeholder:text-[#6E6A62] focus:border-[#C9A96E] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-8 flex w-full items-center justify-center gap-2 bg-[#C9A96E] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#080809] transition-colors hover:bg-[#DFC494]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Prepare WhatsApp Inquiry</span>
              </button>

              {/* Generated WhatsApp Inquiry Preview */}
              {generatedMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 border border-[#C9A96E]/40 bg-[#080809] p-5"
                >
                  <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#C9A96E]">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Inquiry Ready for Concierge</span>
                  </div>
                  <pre className="mt-3 whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#A8A298]">
                    {generatedMessage}
                  </pre>
                  <a
                    href={buildWhatsAppInquiryUrl(generatedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 border border-[#C9A96E] bg-[#C9A96E]/15 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F2EB] transition-colors hover:bg-[#C9A96E] hover:text-[#080809]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Open in WhatsApp</span>
                  </a>
                </motion.div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
