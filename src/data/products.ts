// Product data for all 12 portable power stations
export interface PowerStation {
  id: string;
  slug: string;
  name: string;
  brand: string;
  capacityWh: number;
  outputWatts: number;
  surgeWatts: number;
  weight: number; // lbs
  price: number;
  rating: number; // 1-5
  affiliateUrl: string;
  goSlug: string; // /go/{slug}
  useCases: string[];
  chargingTimeHours: number;
  ports: {
    ac: number;
    usbc: number;
    usba: number;
    dc: number;
  };
  features: string[];
  pros: string[];
  cons: string[];
  imageUrl: string;
  bestValue?: boolean;
}

export const products: PowerStation[] = [
  {
    id: "jackery-300-plus",
    slug: "jackery-300-plus",
    name: "Jackery Explorer 300 Plus",
    brand: "Jackery",
    capacityWh: 288,
    outputWatts: 300,
    surgeWatts: 600,
    weight: 7.5,
    price: 299,
    rating: 4.5,
    affiliateUrl: "https://www.amazon.com/dp/B0EXAMPLE1?tag=portpower-20",
    goSlug: "jackery-300-plus",
    useCases: ["camping", "emergency"],
    chargingTimeHours: 2,
    ports: { ac: 1, usbc: 1, usba: 1, dc: 1 },
    features: ["LiFePO4 Battery", "App Control", "Solar Ready"],
    pros: ["Ultra-lightweight", "Fast charging", "Long battery life"],
    cons: ["Limited AC output", "Single AC outlet"],
    imageUrl: "/images/jackery-300-plus.webp",
  },
  {
    id: "ecoflow-delta-2",
    slug: "ecoflow-delta-2",
    name: "EcoFlow DELTA 2",
    brand: "EcoFlow",
    capacityWh: 1024,
    outputWatts: 1500,
    surgeWatts: 2400,
    weight: 27,
    price: 999,
    rating: 4.7,
    affiliateUrl: "https://www.amazon.com/dp/B0EXAMPLE2?tag=portpower-20",
    goSlug: "ecoflow-delta-2",
    useCases: ["home-backup", "camping", "remote-work"],
    chargingTimeHours: 1.3,
    ports: { ac: 6, usbc: 2, usba: 4, dc: 2 },
    features: ["X-Stream Charging", "Expandable", "Smart App"],
    pros: ["Fast AC charging", "Expandable capacity", "Many outlets"],
    cons: ["Heavy", "Expensive"],
    imageUrl: "/images/ecoflow-delta-2.webp",
    bestValue: true,
  },
  {
    id: "bluetti-ac200p",
    slug: "bluetti-ac200p",
    name: "BLUETTI AC200P",
    brand: "BLUETTI",
    capacityWh: 2000,
    outputWatts: 2000,
    surgeWatts: 4800,
    weight: 60.6,
    price: 1499,
    rating: 4.4,
    affiliateUrl: "https://www.amazon.com/dp/B0EXAMPLE3?tag=portpower-20",
    goSlug: "bluetti-ac200p",
    useCases: ["home-backup", "rv-vanlife"],
    chargingTimeHours: 4,
    ports: { ac: 6, usbc: 1, usba: 4, dc: 2 },
    features: ["LiFePO4", "Wireless Charging Pad", "Touchscreen"],
    pros: ["Huge capacity", "High output", "Touchscreen display"],
    cons: ["Very heavy", "Slow charging"],
    imageUrl: "/images/bluetti-ac200p.webp",
  },
  {
    id: "anker-757",
    slug: "anker-757",
    name: "Anker 757 PowerHouse",
    brand: "Anker",
    capacityWh: 1229,
    outputWatts: 1500,
    surgeWatts: 2400,
    weight: 43.9,
    price: 1099,
    rating: 4.6,
    affiliateUrl: "https://www.amazon.com/dp/B0EXAMPLE4?tag=portpower-20",
    goSlug: "anker-757",
    useCases: ["home-backup", "camping"],
    chargingTimeHours: 1.5,
    ports: { ac: 6, usbc: 2, usba: 4, dc: 1 },
    features: ["LiFePO4", "HyperFlash Charging", "Unibody Drop-Proof"],
    pros: ["Durable build", "Fast charging", "Long lifespan"],
    cons: ["Heavy", "Premium price"],
    imageUrl: "/images/anker-757.webp",
  },
  {
    id: "goal-zero-yeti-500x",
    slug: "goal-zero-yeti-500x",
    name: "Goal Zero Yeti 500X",
    brand: "Goal Zero",
    capacityWh: 505,
    outputWatts: 300,
    surgeWatts: 600,
    weight: 12.9,
    price: 449,
    rating: 4.3,
    affiliateUrl: "https://www.amazon.com/dp/B0EXAMPLE5?tag=portpower-20",
    goSlug: "goal-zero-yeti-500x",
    useCases: ["camping", "remote-work"],
    chargingTimeHours: 3.5,
    ports: { ac: 2, usbc: 1, usba: 2, dc: 1 },
    features: ["MPPT Solar", "Chainable", "WiFi App"],
    pros: ["Reliable brand", "Chainable with other Yetis", "MPPT controller"],
    cons: ["Lower output", "Slower charging"],
    imageUrl: "/images/goal-zero-yeti-500x.webp",
  },
  {
    id: "ecoflow-river-2",
    slug: "ecoflow-river-2",
    name: "EcoFlow RIVER 2",
    brand: "EcoFlow",
    capacityWh: 256,
    outputWatts: 300,
    surgeWatts: 600,
    weight: 7.7,
    price: 199,
    rating: 4.5,
    affiliateUrl: "https://www.amazon.com/dp/B0EXAMPLE6?tag=portpower-20",
    goSlug: "ecoflow-river-2",
    useCases: ["camping", "emergency"],
    chargingTimeHours: 1,
    ports: { ac: 2, usbc: 1, usba: 2, dc: 1 },
    features: ["LiFePO4", "X-Stream Charging", "Compact"],
    pros: ["Budget-friendly", "Ultra-fast charging", "Lightweight"],
    cons: ["Small capacity", "Limited output"],
    imageUrl: "/images/ecoflow-river-2.webp",
  },
  {
    id: "jackery-1000-pro",
    slug: "jackery-1000-pro",
    name: "Jackery Explorer 1000 Pro",
    brand: "Jackery",
    capacityWh: 1002,
    outputWatts: 1000,
    surgeWatts: 2000,
    weight: 25.4,
    price: 799,
    rating: 4.4,
    affiliateUrl: "https://www.amazon.com/dp/B0EXAMPLE7?tag=portpower-20",
    goSlug: "jackery-1000-pro",
    useCases: ["camping", "rv-vanlife", "remote-work"],
    chargingTimeHours: 1.8,
    ports: { ac: 3, usbc: 2, usba: 1, dc: 1 },
    features: ["Solar Ready", "Fast Wall Charging", "Foldable Handle"],
    pros: ["Good mid-range option", "Solar compatible", "Portable for size"],
    cons: ["NMC battery", "Moderate lifespan"],
    imageUrl: "/images/jackery-1000-pro.webp",
  },
  {
    id: "bluetti-eb3a",
    slug: "bluetti-eb3a",
    name: "BLUETTI EB3A",
    brand: "BLUETTI",
    capacityWh: 268,
    outputWatts: 600,
    surgeWatts: 1200,
    weight: 10.1,
    price: 249,
    rating: 4.3,
    affiliateUrl: "https://www.amazon.com/dp/B0EXAMPLE8?tag=portpower-20",
    goSlug: "bluetti-eb3a",
    useCases: ["camping", "emergency"],
    chargingTimeHours: 1.2,
    ports: { ac: 2, usbc: 1, usba: 2, dc: 1 },
    features: ["LiFePO4", "Built-in Light", "Fast Charging"],
    pros: ["Great value", "LiFePO4 at budget price", "Higher output than class"],
    cons: ["Small capacity", "Fan noise"],
    imageUrl: "/images/bluetti-eb3a.webp",
  },
  {
    id: "ecoflow-delta-pro",
    slug: "ecoflow-delta-pro",
    name: "EcoFlow DELTA Pro",
    brand: "EcoFlow",
    capacityWh: 3600,
    outputWatts: 3600,
    surgeWatts: 7200,
    weight: 99,
    price: 2699,
    rating: 4.8,
    affiliateUrl: "https://www.amazon.com/dp/B0EXAMPLE9?tag=portpower-20",
    goSlug: "ecoflow-delta-pro",
    useCases: ["home-backup"],
    chargingTimeHours: 2.7,
    ports: { ac: 5, usbc: 2, usba: 4, dc: 2 },
    features: ["Home Integration", "Smart Panel", "Expandable to 25kWh"],
    pros: ["Massive capacity", "Home backup capable", "Expandable"],
    cons: ["Very expensive", "Extremely heavy"],
    imageUrl: "/images/ecoflow-delta-pro.webp",
  },
  {
    id: "anker-521",
    slug: "anker-521",
    name: "Anker 521 PowerHouse",
    brand: "Anker",
    capacityWh: 256,
    outputWatts: 200,
    surgeWatts: 400,
    weight: 7.0,
    price: 219,
    rating: 4.2,
    affiliateUrl: "https://www.amazon.com/dp/B0EXAMPLE10?tag=portpower-20",
    goSlug: "anker-521",
    useCases: ["camping", "emergency"],
    chargingTimeHours: 3,
    ports: { ac: 1, usbc: 1, usba: 2, dc: 1 },
    features: ["LiFePO4", "Compact Design", "5-Year Warranty"],
    pros: ["Affordable", "Long warranty", "LiFePO4 battery"],
    cons: ["Low output", "Few ports"],
    imageUrl: "/images/anker-521.webp",
  },
  {
    id: "jackery-2000-plus",
    slug: "jackery-2000-plus",
    name: "Jackery Explorer 2000 Plus",
    brand: "Jackery",
    capacityWh: 2042,
    outputWatts: 3000,
    surgeWatts: 6000,
    weight: 61.5,
    price: 2499,
    rating: 4.6,
    affiliateUrl: "https://www.amazon.com/dp/B0EXAMPLE11?tag=portpower-20",
    goSlug: "jackery-2000-plus",
    useCases: ["home-backup", "rv-vanlife"],
    chargingTimeHours: 2,
    ports: { ac: 5, usbc: 2, usba: 2, dc: 1 },
    features: ["LiFePO4", "Expandable", "ChargeShield"],
    pros: ["High capacity", "Expandable to 12kWh", "LiFePO4"],
    cons: ["Expensive", "Heavy"],
    imageUrl: "/images/jackery-2000-plus.webp",
  },
  {
    id: "bluetti-ac180",
    slug: "bluetti-ac180",
    name: "BLUETTI AC180",
    brand: "BLUETTI",
    capacityWh: 1152,
    outputWatts: 1800,
    surgeWatts: 2700,
    weight: 35.3,
    price: 999,
    rating: 4.5,
    affiliateUrl: "https://www.amazon.com/dp/B0EXAMPLE12?tag=portpower-20",
    goSlug: "bluetti-ac180",
    useCases: ["home-backup", "camping", "rv-vanlife", "remote-work"],
    chargingTimeHours: 1.3,
    ports: { ac: 4, usbc: 1, usba: 4, dc: 1 },
    features: ["LiFePO4", "Turbo Charging", "UPS Mode"],
    pros: ["Great all-rounder", "Fast charging", "UPS functionality"],
    cons: ["Only 1 USB-C port", "Moderate weight"],
    imageUrl: "/images/bluetti-ac180.webp",
  },
];

export const useCases = [
  { id: "camping", label: "Camping & Outdoors", slug: "camping" },
  { id: "home-backup", label: "Home Backup", slug: "home-backup" },
  { id: "rv-vanlife", label: "RV & Van Life", slug: "rv-vanlife" },
  { id: "remote-work", label: "Remote Work", slug: "remote-work" },
] as const;

export type UseCaseId = (typeof useCases)[number]["id"];

export function getProductsByUseCase(useCaseId: string): PowerStation[] {
  return products.filter((p) => p.useCases.includes(useCaseId));
}

export function getProductBySlug(slug: string): PowerStation | undefined {
  return products.find((p) => p.slug === slug);
}

export function sortProducts(
  items: PowerStation[],
  sortBy: "capacity" | "price" | "weight" | "rating"
): PowerStation[] {
  return [...items].sort((a, b) => {
    switch (sortBy) {
      case "capacity":
        return b.capacityWh - a.capacityWh;
      case "price":
        return a.price - b.price;
      case "weight":
        return a.weight - b.weight;
      case "rating":
        return b.rating - a.rating;
    }
  });
}
