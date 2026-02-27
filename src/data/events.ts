import type { BattleEvent } from '../types';

export const battleEvents: BattleEvent[] = [
  {
    battle_id: 'stalingrad_1942',
    date: '1942-11-19',
    title: 'Operation Uranus begins',
    description:
      'Soviet counteroffensive strikes Axis flanks; start of encirclement operation.',
    tags: ['uranus', 'turning-point'],
  },
  {
    battle_id: 'stalingrad_1942',
    date: '1942-11-23',
    title: 'Encirclement completed',
    description:
      'Axis forces around Stalingrad pocket sealed (Kalach area link-up).',
    tags: ['pocket'],
  },
  {
    battle_id: 'stalingrad_1942',
    date: '1942-12-12',
    title: 'Operation Winter Storm begins',
    description: 'German relief attempt from the southwest begins.',
    tags: ['winter-storm'],
  },
  {
    battle_id: 'stalingrad_1942',
    date: '1942-12-23',
    title: 'Winter Storm halted',
    description: 'Relief attempt fails; Axis relief forces stop/withdraw.',
    tags: ['winter-storm'],
  },
  {
    battle_id: 'stalingrad_1942',
    date: '1943-01-10',
    title: 'Operation Ring begins',
    description: 'Final Soviet reduction of the pocket begins.',
    tags: ['ring'],
  },
  {
    battle_id: 'stalingrad_1942',
    date: '1943-02-02',
    title: 'Final surrender',
    description:
      'Remaining Axis forces in Stalingrad pocket capitulate.',
    tags: ['surrender'],
  },
];

export function getEventsForDate(date: string): BattleEvent[] {
  return battleEvents.filter((e) => e.date === date);
}
