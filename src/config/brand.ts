export const BRAND_CONFIG = {
  name: "LUXE DRIVE",
  tagline: "Curated Automotive Excellence",
  city: "Casablanca & Marrakech",
  country: "Morocco",
  currency: "MAD",
  isDemo: true,
  demoNotice:
    "Illustrative agency demonstration. Vehicles, rates, and contact details are curated demo placeholders.",
  contact: {
    whatsappNumber: "212600000000", // Demo placeholder (international format without +)
    whatsappDisplay: "+212 600 000 000 (Demo)",
    email: "concierge@luxedrive-demo.example",
    instagramHandle: "@luxedrive.demo",
    instagramUrl: "https://instagram.com",
    addressLine1: "Boulevard d'Anfa, Quartier Racine (Demo)",
    addressLine2: "Casablanca 20050, Morocco",
    hours: "Daily · 08:00 – 22:00",
  },
  pickupLocations: [
    "Casablanca — Anfa Private Lounge (Demo)",
    "Casablanca — Mohammed V Airport VIP",
    "Marrakech — Gueliz Concierge Desk (Demo)",
    "Marrakech — Menara Airport Private Terminal",
    "Rabat — Hay Riad Delivery",
    "Chauffeur / Doorstep Delivery",
  ],
} as const;

export function buildWhatsAppInquiryUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BRAND_CONFIG.contact.whatsappNumber}?text=${encoded}`;
}
