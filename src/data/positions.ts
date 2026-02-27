import type { UnitPositionByDay } from '../types';
import { units } from './units';
import { stalingradDays } from './days';

// Synthetic placeholder positions for MVP
// These are approximate positions around the Stalingrad area
// confidence="low" for all synthetic data

interface BasePosition {
  unitId: string;
  lon: number;
  lat: number;
  heading: number;
  // Movement vector per day (small drift to simulate operational movement)
  dLon: number;
  dLat: number;
}

// Seed positions for key units - arranged around the Stalingrad pocket
// Axis units: clustered inside/around the city
// Soviet units: encircling from multiple directions
const basePositions: BasePosition[] = [
  // === AXIS: German 6th Army HQ & Corps inside pocket ===
  { unitId: 'axis_6a', lon: 44.52, lat: 48.70, heading: 180, dLon: -0.001, dLat: -0.001 },
  { unitId: 'axis_iv_corps', lon: 44.40, lat: 48.78, heading: 200, dLon: -0.002, dLat: -0.001 },
  { unitId: 'axis_29_mot', lon: 44.35, lat: 48.82, heading: 210, dLon: -0.002, dLat: -0.001 },
  { unitId: 'axis_297_inf', lon: 44.38, lat: 48.75, heading: 190, dLon: -0.001, dLat: -0.001 },
  { unitId: 'axis_371_inf', lon: 44.42, lat: 48.80, heading: 200, dLon: -0.002, dLat: 0.000 },

  { unitId: 'axis_viii_corps', lon: 44.60, lat: 48.72, heading: 170, dLon: -0.001, dLat: -0.001 },
  { unitId: 'axis_76_inf', lon: 44.58, lat: 48.74, heading: 160, dLon: -0.001, dLat: -0.001 },
  { unitId: 'axis_113_inf', lon: 44.62, lat: 48.70, heading: 180, dLon: 0.000, dLat: -0.001 },

  { unitId: 'axis_xi_corps', lon: 44.48, lat: 48.65, heading: 190, dLon: 0.001, dLat: 0.001 },
  { unitId: 'axis_44_inf', lon: 44.45, lat: 48.63, heading: 200, dLon: 0.001, dLat: 0.001 },
  { unitId: 'axis_376_inf', lon: 44.50, lat: 48.67, heading: 180, dLon: 0.000, dLat: 0.001 },

  { unitId: 'axis_xiv_pz_corps', lon: 44.30, lat: 48.85, heading: 220, dLon: -0.002, dLat: -0.001 },
  { unitId: 'axis_16_pz', lon: 44.28, lat: 48.87, heading: 230, dLon: -0.003, dLat: -0.001 },
  { unitId: 'axis_3_mot', lon: 44.32, lat: 48.83, heading: 210, dLon: -0.002, dLat: -0.001 },

  { unitId: 'axis_li_corps', lon: 44.55, lat: 48.68, heading: 90, dLon: -0.001, dLat: 0.000 },
  { unitId: 'axis_71_inf', lon: 44.53, lat: 48.71, heading: 80, dLon: -0.001, dLat: 0.001 },
  { unitId: 'axis_295_inf', lon: 44.57, lat: 48.66, heading: 100, dLon: 0.000, dLat: -0.001 },
  { unitId: 'axis_14_pz', lon: 44.50, lat: 48.73, heading: 90, dLon: -0.001, dLat: 0.001 },
  { unitId: 'axis_24_pz', lon: 44.52, lat: 48.69, heading: 110, dLon: -0.001, dLat: 0.000 },

  // Romanian armies on flanks
  { unitId: 'axis_rom_3a', lon: 43.90, lat: 48.95, heading: 270, dLon: 0.003, dLat: -0.002 },
  { unitId: 'axis_rom_4a', lon: 44.20, lat: 48.30, heading: 90, dLon: 0.002, dLat: 0.002 },

  // === SOVIET: encircling forces ===
  { unitId: 'sov_stf', lon: 44.80, lat: 48.50, heading: 0, dLon: 0.000, dLat: 0.002 },

  // 62nd Army - inside city, east bank
  { unitId: 'sov_62a', lon: 44.55, lat: 48.72, heading: 270, dLon: -0.001, dLat: 0.000 },
  { unitId: 'sov_13g', lon: 44.53, lat: 48.73, heading: 270, dLon: -0.001, dLat: 0.001 },
  { unitId: 'sov_37g', lon: 44.54, lat: 48.71, heading: 260, dLon: -0.001, dLat: 0.000 },
  { unitId: 'sov_39g', lon: 44.56, lat: 48.70, heading: 280, dLon: -0.001, dLat: 0.001 },
  { unitId: 'sov_95rd', lon: 44.52, lat: 48.74, heading: 270, dLon: -0.001, dLat: 0.000 },
  { unitId: 'sov_138rd', lon: 44.57, lat: 48.69, heading: 270, dLon: -0.001, dLat: 0.001 },
  { unitId: 'sov_308rd', lon: 44.54, lat: 48.72, heading: 260, dLon: -0.001, dLat: 0.000 },
  { unitId: 'sov_84tb', lon: 44.51, lat: 48.75, heading: 280, dLon: -0.002, dLat: 0.001 },

  // 64th Army - south of city
  { unitId: 'sov_64a', lon: 44.45, lat: 48.55, heading: 0, dLon: 0.001, dLat: 0.002 },
  { unitId: 'sov_36g', lon: 44.43, lat: 48.57, heading: 10, dLon: 0.001, dLat: 0.002 },
  { unitId: 'sov_29rd', lon: 44.47, lat: 48.53, heading: 350, dLon: 0.001, dLat: 0.002 },
  { unitId: 'sov_157rd', lon: 44.40, lat: 48.56, heading: 20, dLon: 0.002, dLat: 0.002 },

  // 57th Army - southwest, striking north
  { unitId: 'sov_57a', lon: 44.10, lat: 48.45, heading: 30, dLon: 0.003, dLat: 0.003 },

  // 28th Army - south
  { unitId: 'sov_28a', lon: 44.30, lat: 48.35, heading: 0, dLon: 0.001, dLat: 0.003 },

  // 51st Army - southeast
  { unitId: 'sov_51a', lon: 44.70, lat: 48.40, heading: 340, dLon: -0.002, dLat: 0.003 },
];

// Generate positions for all days
export function generateSyntheticPositions(): UnitPositionByDay[] {
  const positions: UnitPositionByDay[] = [];
  let idCounter = 0;

  for (const bp of basePositions) {
    const unit = units.find((u) => u.id === bp.unitId);
    if (!unit) continue;

    for (const day of stalingradDays) {
      const dayIdx = day.day_index;
      // Add some noise and drift
      const noise = () => (Math.sin(dayIdx * 0.7 + bp.lon * 100) * 0.005);
      const lon = bp.lon + bp.dLon * dayIdx + noise();
      const lat = bp.lat + bp.dLat * dayIdx + noise() * 0.5;

      // Clamp to bounding box
      const clampedLon = Math.max(43.8, Math.min(45.2, lon));
      const clampedLat = Math.max(47.7, Math.min(49.2, lat));

      positions.push({
        id: `pos_${idCounter++}`,
        unit_id: bp.unitId,
        day_id: day.id,
        lon: clampedLon,
        lat: clampedLat,
        heading_deg: bp.heading + Math.sin(dayIdx * 0.3) * 15,
        label: unit.name,
        confidence: 'low',
      });
    }
  }

  return positions;
}

// Pre-computed positions
let _cachedPositions: UnitPositionByDay[] | null = null;

export function getAllPositions(): UnitPositionByDay[] {
  if (!_cachedPositions) {
    _cachedPositions = generateSyntheticPositions();
  }
  return _cachedPositions;
}

export function getPositionsForDay(dayId: string): UnitPositionByDay[] {
  return getAllPositions().filter((p) => p.day_id === dayId);
}

export function getPositionForUnit(
  unitId: string,
  dayId: string
): UnitPositionByDay | undefined {
  return getAllPositions().find(
    (p) => p.unit_id === unitId && p.day_id === dayId
  );
}
