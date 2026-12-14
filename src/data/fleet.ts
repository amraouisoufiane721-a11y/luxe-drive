export type VehicleCategory =
  | "All"
  | "Flagship Sedan"
  | "Grand Tourer"
  | "Luxury SUV"
  | "Executive"
  | "Modern Compact";

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  generation: string;
  category: Exclude<VehicleCategory, "All">;
  dailyRateMad: number;
  transmission: "Automatic" | "PDK Dual-Clutch" | "DSG Automatic";
  fuelType: "Petrol" | "Mild Hybrid" | "Diesel" | "Hybrid";
  passengers: number;
  powerHp: number;
  acceleration: string;
  drivetrain: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
  featured?: boolean;
}

export const VEHICLE_CATEGORIES: VehicleCategory[] = [
  "All",
  "Flagship Sedan",
  "Grand Tourer",
  "Luxury SUV",
  "Executive",
  "Modern Compact",
];

export const FLEET_VEHICLES: Vehicle[] = [
  {
    id: "mercedes-s-class",
    brand: "Mercedes-Benz",
    model: "S-Class",
    generation: "W223 · S 580 4MATIC",
    category: "Flagship Sedan",
    dailyRateMad: 4800,
    transmission: "Automatic",
    fuelType: "Mild Hybrid",
    passengers: 5,
    powerHp: 496,
    acceleration: "4.4 s (0–100 km/h)",
    drivetrain: "4MATIC All-Wheel Drive",
    image: "/images/fleet/mercedes-s-class.jpg",
    imageAlt: "Black Mercedes-Benz S-Class W223 luxury flagship sedan",
    summary:
      "Whisper-quiet executive sanctuary with Burmester 4D surround acoustics, rear-axle steering, and Nappa leather lounge seating.",
    highlights: [
      "AIRMATIC air suspension",
      "Executive rear lounge package",
      "Ambient active lighting",
      "Chauffeur option available",
    ],
    featured: true,
  },
  {
    id: "porsche-911",
    brand: "Porsche",
    model: "911 Carrera S",
    generation: "992 · Coupé",
    category: "Grand Tourer",
    dailyRateMad: 6200,
    transmission: "PDK Dual-Clutch",
    fuelType: "Petrol",
    passengers: 4,
    powerHp: 450,
    acceleration: "3.5 s (0–100 km/h)",
    drivetrain: "Rear-Wheel Drive",
    image: "/images/fleet/porsche-911.jpg",
    imageAlt: "Porsche 911 Carrera S 992 coupe exterior profile",
    summary:
      "An unmistakable silhouette engineered for coastal grand touring and Atlas mountain passes, pairing twin-turbo flat-six precision with daily composure.",
    highlights: [
      "Sport Chrono Package",
      "PASM adaptive dampers",
      "8-speed PDK transmission",
      "Bose surround sound",
    ],
    featured: true,
  },
  {
    id: "range-rover-sport",
    brand: "Range Rover",
    model: "Sport",
    generation: "L461 · Autobiography",
    category: "Luxury SUV",
    dailyRateMad: 4400,
    transmission: "Automatic",
    fuelType: "Hybrid",
    passengers: 5,
    powerHp: 440,
    acceleration: "5.4 s (0–100 km/h)",
    drivetrain: "Intelligent All-Wheel Drive",
    image: "/images/fleet/range-rover-sport.jpg",
    imageAlt: "Range Rover Sport L461 luxury performance SUV",
    summary:
      "Commanding presence meets minimalist British craftsmanship—effortless across boulevard arrivals, desert retreats, and mountain ascents.",
    highlights: [
      "Dynamic Air Suspension",
      "Panoramic glass roof",
      "Meridian Signature Audio",
      "Terrain Response 2",
    ],
    featured: true,
  },
  {
    id: "bmw-5-series",
    brand: "BMW",
    model: "5 Series",
    generation: "G60 · 520i M Sport",
    category: "Executive",
    dailyRateMad: 2600,
    transmission: "Automatic",
    fuelType: "Mild Hybrid",
    passengers: 5,
    powerHp: 208,
    acceleration: "7.5 s (0–100 km/h)",
    drivetrain: "Rear-Wheel Drive",
    image: "/images/fleet/bmw-5-series.jpg",
    imageAlt: "BMW 5 Series G60 executive sedan",
    summary:
      "Sculpted proportions, curved panoramic display, and poised chassis dynamics tailored for effortless business and intercity travel.",
    highlights: [
      "BMW Curved Display",
      "M Sport adaptive suspension",
      "Harman Kardon audio",
      "Wireless Apple CarPlay",
    ],
  },
  {
    id: "mercedes-c-class",
    brand: "Mercedes-Benz",
    model: "C-Class",
    generation: "W206 · C 200 Avantgarde",
    category: "Executive",
    dailyRateMad: 1950,
    transmission: "Automatic",
    fuelType: "Mild Hybrid",
    passengers: 5,
    powerHp: 204,
    acceleration: "7.3 s (0–100 km/h)",
    drivetrain: "Rear-Wheel Drive",
    image: "/images/fleet/mercedes-c-class.jpg",
    imageAlt: "Mercedes-Benz C-Class W206 sedan",
    summary:
      "Distilled S-Class elegance in a nimble executive footprint, featuring MBUX portrait cockpit and refined acoustic glazing.",
    highlights: [
      "MBUX vertical touchscreen",
      "LED High Performance headlamps",
      "64-color ambient lighting",
      "Keyless-Go comfort",
    ],
  },
  {
    id: "audi-q5",
    brand: "Audi",
    model: "Q5",
    generation: "S line · quattro",
    category: "Luxury SUV",
    dailyRateMad: 2300,
    transmission: "Automatic",
    fuelType: "Diesel",
    passengers: 5,
    powerHp: 204,
    acceleration: "7.6 s (0–100 km/h)",
    drivetrain: "quattro All-Wheel Drive",
    image: "/images/fleet/audi-q5.jpg",
    imageAlt: "Audi Q5 luxury midsize SUV",
    summary:
      "Balanced all-weather confidence with Audi Virtual Cockpit, Matrix LED signatures, and generous luggage volume for weekend escapes.",
    highlights: [
      "quattro all-wheel drive",
      "Audi Virtual Cockpit Plus",
      "Tri-zone climate control",
      "Power tailgate",
    ],
  },
  {
    id: "vw-golf-8",
    brand: "Volkswagen",
    model: "Golf 8",
    generation: "Mk8 · Style eTSI",
    category: "Modern Compact",
    dailyRateMad: 950,
    transmission: "DSG Automatic",
    fuelType: "Mild Hybrid",
    passengers: 5,
    powerHp: 150,
    acceleration: "8.5 s (0–100 km/h)",
    drivetrain: "Front-Wheel Drive",
    image: "/images/fleet/vw-golf-8.jpg",
    imageAlt: "Volkswagen Golf 8 modern compact hatchback",
    summary:
      "Crisp German engineering for agile city navigation and coastal drives, with digital cockpit clarity and effortless DSG shifts.",
    highlights: [
      "Digital Cockpit Pro",
      "7-speed DSG dual-clutch",
      "Adaptive Cruise Control",
      "IQ.Light LED matrix",
    ],
  },
  {
    id: "vw-t-roc",
    brand: "Volkswagen",
    model: "T-Roc",
    generation: "R-Line · Compact Crossover",
    category: "Modern Compact",
    dailyRateMad: 1150,
    transmission: "DSG Automatic",
    fuelType: "Petrol",
    passengers: 5,
    powerHp: 150,
    acceleration: "8.4 s (0–100 km/h)",
    drivetrain: "Front-Wheel Drive",
    image: "/images/fleet/vw-t-roc.jpg",
    imageAlt: "Volkswagen T-Roc compact crossover SUV",
    summary:
      "Elevated urban poise with sharp coupe-inspired lines, responsive TSI performance, and versatile cabin comfort.",
    highlights: [
      "Elevated driving position",
      "Apple CarPlay & Android Auto",
      "Park Assist sensors",
      "Dual-zone Climatronic",
    ],
  },
];
