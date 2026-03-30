// Core calculator logic — extracted for testability
import type { PowerStation } from "../data/products";
import type { Device } from "../data/devices";

export interface DeviceSelection {
  deviceId: string;
  quantity: number;
}

export interface CalculatorResult {
  totalWatts: number;
  recommendations: StationRecommendation[];
}

export interface StationRecommendation {
  station: PowerStation;
  runtimeHours: number;
  sufficient: boolean;
}

const EFFICIENCY_FACTOR = 0.85;

/**
 * Calculate the estimated runtime for a power station given total watts drawn.
 * Formula: runtime = (capacity_wh * efficiency) / total_watts
 */
export function calculateRuntime(capacityWh: number, totalWatts: number): number {
  if (totalWatts <= 0) return Infinity;
  return (capacityWh * EFFICIENCY_FACTOR) / totalWatts;
}

/**
 * Calculate total watts from device selections.
 */
export function calculateTotalWatts(
  selections: DeviceSelection[],
  deviceLookup: Map<string, Device>
): number {
  return selections.reduce((total, sel) => {
    const device = deviceLookup.get(sel.deviceId);
    if (!device) return total;
    return total + device.watts * sel.quantity;
  }, 0);
}

/**
 * Get station recommendations sorted by best runtime.
 * Only stations whose outputWatts >= totalWatts are "sufficient".
 */
export function getRecommendations(
  totalWatts: number,
  stations: PowerStation[]
): StationRecommendation[] {
  return stations
    .map((station) => ({
      station,
      runtimeHours: calculateRuntime(station.capacityWh, totalWatts),
      sufficient: station.outputWatts >= totalWatts,
    }))
    .sort((a, b) => {
      // Sufficient stations first, then by runtime descending
      if (a.sufficient && !b.sufficient) return -1;
      if (!a.sufficient && b.sufficient) return 1;
      return b.runtimeHours - a.runtimeHours;
    });
}

/**
 * Format runtime hours to a human-friendly string.
 */
export function formatRuntime(hours: number): string {
  if (hours === Infinity) return "∞";
  if (hours >= 100) return `${Math.round(hours)} hrs`;
  if (hours >= 10) return `${hours.toFixed(1)} hrs`;
  const wholeHours = Math.floor(hours);
  const minutes = Math.round((hours - wholeHours) * 60);
  if (wholeHours === 0) return `${minutes} min`;
  if (minutes === 0) return `${wholeHours} hr${wholeHours !== 1 ? "s" : ""}`;
  return `${wholeHours}h ${minutes}m`;
}

/**
 * Encode device selections into URL search params for sharing.
 */
export function encodeSelectionsToURL(selections: DeviceSelection[]): string {
  const filtered = selections.filter((s) => s.quantity > 0);
  if (filtered.length === 0) return "";
  const param = filtered.map((s) => `${s.deviceId}:${s.quantity}`).join(",");
  return `?devices=${encodeURIComponent(param)}`;
}

/**
 * Decode device selections from URL search params.
 */
export function decodeSelectionsFromURL(search: string): DeviceSelection[] {
  const params = new URLSearchParams(search);
  const devicesParam = params.get("devices");
  if (!devicesParam) return [];

  return decodeURIComponent(devicesParam)
    .split(",")
    .map((entry) => {
      const [deviceId, qty] = entry.split(":");
      const quantity = parseInt(qty, 10);
      if (!deviceId || isNaN(quantity) || quantity <= 0) return null;
      return { deviceId, quantity };
    })
    .filter((s): s is DeviceSelection => s !== null);
}
