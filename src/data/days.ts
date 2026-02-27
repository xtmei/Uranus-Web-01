import type { Day } from '../types';

function generateDays(
  battleId: string,
  startDate: string,
  endDate: string
): Day[] {
  const days: Day[] = [];
  const start = new Date(startDate);
  const end = new Date(endDate);
  let idx = 0;
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const dateStr = d.toISOString().slice(0, 10);
    days.push({
      id: `${battleId}_day_${idx}`,
      battle_id: battleId,
      date: dateStr,
      day_index: idx,
    });
    idx++;
  }
  return days;
}

export const stalingradDays = generateDays(
  'stalingrad_1942',
  '1942-11-18',
  '1943-02-02'
);

// Quick lookup by index
export function getDayByIndex(index: number): Day | undefined {
  return stalingradDays[index];
}

export function getDayByDate(date: string): Day | undefined {
  return stalingradDays.find((d) => d.date === date);
}
