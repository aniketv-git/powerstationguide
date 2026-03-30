// Device data for the Power Calculator — all 28 devices
export interface Device {
  id: string;
  name: string;
  watts: number;
  category: DeviceCategory;
  icon: string;
}

export type DeviceCategory =
  | "electronics"
  | "kitchen"
  | "lighting"
  | "medical"
  | "tools"
  | "outdoor";

export const deviceCategories: { id: DeviceCategory; label: string }[] = [
  { id: "electronics", label: "Electronics" },
  { id: "kitchen", label: "Kitchen" },
  { id: "lighting", label: "Lighting" },
  { id: "medical", label: "Medical" },
  { id: "tools", label: "Tools" },
  { id: "outdoor", label: "Outdoor" },
];

export const devices: Device[] = [
  // Electronics (8 devices)
  { id: "smartphone", name: "Smartphone Charger", watts: 5, category: "electronics", icon: "📱" },
  { id: "laptop", name: "Laptop", watts: 60, category: "electronics", icon: "💻" },
  { id: "tablet", name: "Tablet", watts: 15, category: "electronics", icon: "📋" },
  { id: "monitor", name: "Monitor", watts: 40, category: "electronics", icon: "🖥️" },
  { id: "router", name: "WiFi Router", watts: 12, category: "electronics", icon: "📡" },
  { id: "tv-32", name: '32" TV', watts: 50, category: "electronics", icon: "📺" },
  { id: "tv-55", name: '55" TV', watts: 100, category: "electronics", icon: "📺" },
  { id: "gaming-console", name: "Gaming Console", watts: 150, category: "electronics", icon: "🎮" },

  // Kitchen (6 devices)
  { id: "mini-fridge", name: "Mini Fridge", watts: 60, category: "kitchen", icon: "🧊" },
  { id: "coffee-maker", name: "Coffee Maker", watts: 800, category: "kitchen", icon: "☕" },
  { id: "microwave", name: "Microwave", watts: 1000, category: "kitchen", icon: "🔲" },
  { id: "electric-kettle", name: "Electric Kettle", watts: 1200, category: "kitchen", icon: "🫖" },
  { id: "blender", name: "Blender", watts: 300, category: "kitchen", icon: "🥤" },
  { id: "toaster", name: "Toaster", watts: 850, category: "kitchen", icon: "🍞" },

  // Lighting (4 devices)
  { id: "led-bulb", name: "LED Light Bulb", watts: 10, category: "lighting", icon: "💡" },
  { id: "string-lights", name: "String Lights", watts: 20, category: "lighting", icon: "✨" },
  { id: "desk-lamp", name: "Desk Lamp", watts: 15, category: "lighting", icon: "🔦" },
  { id: "floodlight", name: "Floodlight", watts: 50, category: "lighting", icon: "🔆" },

  // Medical (3 devices)
  { id: "cpap", name: "CPAP Machine", watts: 60, category: "medical", icon: "😴" },
  { id: "oxygen-concentrator", name: "Oxygen Concentrator", watts: 300, category: "medical", icon: "🫁" },
  { id: "nebulizer", name: "Nebulizer", watts: 50, category: "medical", icon: "💨" },

  // Tools (4 devices)
  { id: "drill", name: "Power Drill", watts: 600, category: "tools", icon: "🔧" },
  { id: "circular-saw", name: "Circular Saw", watts: 1400, category: "tools", icon: "🪚" },
  { id: "air-compressor", name: "Air Compressor", watts: 1500, category: "tools", icon: "💨" },
  { id: "heat-gun", name: "Heat Gun", watts: 1500, category: "tools", icon: "🔥" },

  // Outdoor (3 devices)
  { id: "electric-cooler", name: "Electric Cooler", watts: 50, category: "outdoor", icon: "❄️" },
  { id: "portable-fan", name: "Portable Fan", watts: 30, category: "outdoor", icon: "🌀" },
  { id: "electric-grill", name: "Electric Grill", watts: 1500, category: "outdoor", icon: "🔥" },
];

export function getDevicesByCategory(category: DeviceCategory): Device[] {
  return devices.filter((d) => d.category === category);
}

export function getDeviceById(id: string): Device | undefined {
  return devices.find((d) => d.id === id);
}
