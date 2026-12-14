"use client";

import { useState } from "react";
import { FLEET_VEHICLES, type Vehicle } from "@/data/fleet";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { Showroom3DSection } from "@/components/Showroom3DSection";
import { FleetSection } from "@/components/FleetSection";
import { VehicleDetailModal } from "@/components/VehicleDetailModal";
import { ExperienceSection } from "@/components/ExperienceSection";
import { BookingSection } from "@/components/BookingSection";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  const [activeModalVehicle, setActiveModalVehicle] = useState<Vehicle | null>(
    null
  );
  const [bookingVehicleId, setBookingVehicleId] = useState<string>(
    FLEET_VEHICLES[0].id
  );

  const handleProceedToBooking = (vehicle: Vehicle) => {
    setBookingVehicleId(vehicle.id);
    setActiveModalVehicle(null);
    const el = document.getElementById("booking");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#080809] text-[#F5F2EB]">
      <Navbar />

      <main>
        <HeroSection />
        <Showroom3DSection onSelectVehicle={setActiveModalVehicle} />
        <FleetSection onSelectVehicle={setActiveModalVehicle} />
        <ExperienceSection />
        <BookingSection
          selectedVehicleId={bookingVehicleId}
          onSelectVehicleId={setBookingVehicleId}
        />
      </main>

      <ContactFooter />

      <VehicleDetailModal
        vehicle={activeModalVehicle}
        onClose={() => setActiveModalVehicle(null)}
        onProceedToBooking={handleProceedToBooking}
      />
    </div>
  );
}
