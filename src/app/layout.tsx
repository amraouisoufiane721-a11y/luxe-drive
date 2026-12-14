import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "LUXE DRIVE — Curated Luxury Car Rental | Morocco",
  description:
    "Private automotive concierge in Casablanca & Marrakech. Reserve flagship sedans, grand tourers, and luxury SUVs including Mercedes-Benz S-Class, Porsche 911, and Range Rover Sport.",
  keywords: [
    "luxury car rental morocco",
    "casablanca luxury car hire",
    "marrakech exotic car rental",
    "mercedes s-class rental",
    "porsche 911 rental",
    "luxe drive",
  ],
  openGraph: {
    title: "LUXE DRIVE — Curated Automotive Excellence",
    description:
      "Bespoke luxury vehicle rentals across Casablanca, Marrakech, and Rabat.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-[#080809] text-[#F5F2EB] antialiased">
        {children}
      </body>
    </html>
  );
}
