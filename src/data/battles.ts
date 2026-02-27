import type { Battle } from '../types';

export const BATTLE_STALINGRAD: Battle = {
  id: 'stalingrad_1942',
  name: 'Battle of Stalingrad (Map-First Visualization)',
  start_date: '1942-11-18',
  end_date: '1943-02-02',
  bbox_json: { west: 43.8, east: 45.2, south: 47.7, north: 49.2 },
  description:
    'The encirclement, relief attempt, and final reduction of Axis forces at Stalingrad.',
};

export const battles: Battle[] = [BATTLE_STALINGRAD];
