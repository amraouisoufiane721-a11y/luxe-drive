"use client";

import { MessageCircle, MapPin, ArrowUpRight } from "lucide-react";
import { BRAND_CONFIG, buildWhatsAppInquiryUrl } from "@/config/brand";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function ContactFooter() {
  const defaultInquiryUrl = buildWhatsAppInquiryUrl(
    "Hello LUXE DRIVE Concierge, I would like to learn more about your luxury fleet (Demo Inquiry)."
  );

  return (
    <footer
      id="contact"
      className="border-t border-white/[0.08] bg-[#080809] pt-24 pb-12"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Contact Header */}
        <div className="grid gap-12 border-b border-white/[0.08] pb-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#C9A96E]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#C9A96E]">
                Private Concierge
              </span>
            </div>
            <h2 className="font-serif text-4xl text-[#F5F2EB] sm:text-5xl">
              Begin Your <span className="italic text-[#C9A96E]">Journey</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#A8A298]">
              Reach our concierge desk directly via WhatsApp or Instagram for
              bespoke itineraries, airport meet-and-greet, and chauffeur
              requests.
            </p>
          </div>

          {/* Contact Cards (From Central Config) */}
          <div className="grid gap-6 sm:grid-cols-3 lg:col-span-7">
            <a
              href={defaultInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between border border-white/[0.08] bg-[#101114] p-6 transition-colors hover:border-[#C9A96E]/50"
            >
              <div className="flex items-center justify-between">
                <MessageCircle className="h-5 w-5 text-[#C9A96E]" />
                <ArrowUpRight className="h-4 w-4 text-[#A8A298] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C9A96E]" />
              </div>
              <div className="mt-8">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#A8A298]">
                  WhatsApp Concierge
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#F5F2EB]">
                  {BRAND_CONFIG.contact.whatsappDisplay}
                </p>
              </div>
            </a>

            <a
              href={BRAND_CONFIG.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between border border-white/[0.08] bg-[#101114] p-6 transition-colors hover:border-[#C9A96E]/50"
            >
              <div className="flex items-center justify-between">
                <InstagramIcon className="h-5 w-5 text-[#C9A96E]" />
                <ArrowUpRight className="h-4 w-4 text-[#A8A298] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C9A96E]" />
              </div>
              <div className="mt-8">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#A8A298]">
                  Instagram
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#F5F2EB]">
                  {BRAND_CONFIG.contact.instagramHandle}
                </p>
              </div>
            </a>

            <div className="flex flex-col justify-between border border-white/[0.08] bg-[#101114] p-6">
              <MapPin className="h-5 w-5 text-[#C9A96E]" />
              <div className="mt-8">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#A8A298]">
                  Private Lounge
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#F5F2EB]">
                  {BRAND_CONFIG.contact.addressLine1}
                  <br />
                  <span className="text-[#A8A298]">
                    {BRAND_CONFIG.contact.addressLine2}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Navigation */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rotate-45 border border-[#C9A96E]" />
            <span className="font-serif text-lg tracking-[0.24em] text-[#F5F2EB]">
              LUXE <span className="text-[#C9A96E]">DRIVE</span>
            </span>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-6 text-xs uppercase tracking-[0.18em] text-[#A8A298]"
          >
            <a href="#home" className="transition-colors hover:text-[#F5F2EB]">
              Home
            </a>
            <a href="#fleet" className="transition-colors hover:text-[#F5F2EB]">
              Our Fleet
            </a>
            <a
              href="#experience"
              className="transition-colors hover:text-[#F5F2EB]"
            >
              Experience
            </a>
            <a href="#about" className="transition-colors hover:text-[#F5F2EB]">
              About
            </a>
            <a
              href="#booking"
              className="transition-colors hover:text-[#F5F2EB]"
            >
              Reserve
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-white/[0.06] pt-8 text-[11px] text-[#6E6A62] sm:flex-row sm:items-center">
          <p>
            © 2026 {BRAND_CONFIG.name}. Agency showcase demonstration.
          </p>
          <p>{BRAND_CONFIG.demoNotice}</p>
        </div>
      </div>
    </footer>
  );
}
