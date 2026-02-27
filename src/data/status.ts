import type { UnitStatusByDay } from '../types';
import { units } from './units';
import { stalingradDays } from './days';

// Synthetic unit status data for MVP
// Models gradual degradation of Axis forces inside the pocket
// and strengthening of Soviet encircling forces

function generateSyntheticStatus(): UnitStatusByDay[] {
  const statuses: UnitStatusByDay[] = [];
  let idCounter = 0;

  for (const unit of units) {
    const isAxis = unit.side === 'Axis';
    // Armies/Fronts/Corps don't need detailed status (aggregate only)
    const isHighLevel = ['Army', 'Front', 'Corps', 'Air'].includes(unit.unit_type);

    for (const day of stalingradDays) {
      const idx = day.day_index;
      const progress = idx / stalingradDays.length;

      let strength: number;
      let morale: number;
      let supply: number;
      let losses: number;
      let statusText: string;

      if (isAxis) {
        if (isHighLevel) {
          strength = Math.round(85 - progress * 60);
          morale = Math.round(70 - progress * 50);
          supply = Math.round(80 - progress * 70);
          losses = Math.round(progress * 40);
        } else {
          // Divisions degrade faster
          const unitHash = unit.id.charCodeAt(5) * 0.01;
          strength = Math.round(Math.max(5, 90 - progress * 75 + Math.sin(idx * 0.5 + unitHash) * 5));
          morale = Math.round(Math.max(5, 65 - progress * 55 + Math.sin(idx * 0.7 + unitHash) * 5));
          supply = Math.round(Math.max(2, 70 - progress * 65 + Math.sin(idx * 0.3 + unitHash) * 5));
          losses = Math.round(Math.min(90, progress * 50 + Math.sin(idx * 0.4) * 5));
        }

        if (progress < 0.05) statusText = 'Holding';
        else if (progress < 0.1) statusText = 'Encircled';
        else if (progress < 0.5) statusText = 'Defending pocket';
        else if (progress < 0.85) statusText = 'Critical supply';
        else statusText = 'Collapsing';
      } else {
        // Soviet forces: strengthening over time
        if (isHighLevel) {
          strength = Math.round(70 + progress * 25);
          morale = Math.round(65 + progress * 30);
          supply = Math.round(75 + progress * 15);
          losses = Math.round(progress * 20);
        } else {
          const unitHash = unit.id.charCodeAt(4) * 0.01;
          strength = Math.round(Math.min(100, 65 + progress * 30 + Math.sin(idx * 0.4 + unitHash) * 5));
          morale = Math.round(Math.min(100, 60 + progress * 35 + Math.sin(idx * 0.6 + unitHash) * 5));
          supply = Math.round(Math.min(100, 70 + progress * 20 + Math.sin(idx * 0.5 + unitHash) * 5));
          losses = Math.round(Math.min(40, progress * 25 + Math.sin(idx * 0.3) * 3));
        }

        if (progress < 0.05) statusText = 'Preparing';
        else if (progress < 0.1) statusText = 'Attacking';
        else if (progress < 0.5) statusText = 'Tightening ring';
        else if (progress < 0.85) statusText = 'Pressing attack';
        else statusText = 'Final assault';
      }

      statuses.push({
        id: `status_${idCounter++}`,
        unit_id: unit.id,
        day_id: day.id,
        strength: Math.max(0, Math.min(100, strength)),
        morale: Math.max(0, Math.min(100, morale)),
        supply: Math.max(0, Math.min(100, supply)),
        losses: Math.max(0, Math.min(100, losses)),
        status_text: statusText,
      });
    }
  }

  return statuses;
}

let _cached: UnitStatusByDay[] | null = null;

export function getAllStatuses(): UnitStatusByDay[] {
  if (!_cached) _cached = generateSyntheticStatus();
  return _cached;
}

export function getStatusesForDay(dayId: string): UnitStatusByDay[] {
  return getAllStatuses().filter((s) => s.day_id === dayId);
}

export function getStatusForUnit(
  unitId: string,
  dayId: string
): UnitStatusByDay | undefined {
  return getAllStatuses().find(
    (s) => s.unit_id === unitId && s.day_id === dayId
  );
}
