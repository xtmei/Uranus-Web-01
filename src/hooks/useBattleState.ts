import { useState, useCallback, useRef, useEffect } from 'react';
import type { TimelineState, UnitPositionByDay, UnitStatusByDay } from '../types';
import {
  stalingradDays,
  getDayByIndex,
  getPositionsForDay,
  getStatusesForDay,
  getEventsForDate,
} from '../data';
import { getWeatherForDay } from '../data/weather';
import type { WeatherByDay, BattleEvent } from '../types';

export interface BattleState {
  timeline: TimelineState;
  currentDate: string;
  currentDayId: string;
  totalDays: number;
  positions: UnitPositionByDay[];
  statuses: UnitStatusByDay[];
  weather: WeatherByDay | undefined;
  events: BattleEvent[];
  hoveredUnitId: string | null;
  selectedUnitId: string | null;
  setDayIndex: (idx: number) => void;
  togglePlay: () => void;
  setSpeed: (speed: number) => void;
  setHoveredUnit: (id: string | null) => void;
  setSelectedUnit: (id: string | null) => void;
}

export function useBattleState(): BattleState {
  const [timeline, setTimeline] = useState<TimelineState>({
    currentDayIndex: 0,
    isPlaying: false,
    speed: 1,
  });
  const [hoveredUnitId, setHoveredUnitId] = useState<string | null>(null);
  const [selectedUnitId, setSelectedUnitId] = useState<string | null>(null);

  const intervalRef = useRef<number | null>(null);

  const totalDays = stalingradDays.length;

  const currentDay = getDayByIndex(timeline.currentDayIndex);
  const currentDate = currentDay?.date ?? '1942-11-18';
  const currentDayId = currentDay?.id ?? 'stalingrad_1942_day_0';

  // Pre-compute current day data
  const positions = getPositionsForDay(currentDayId);
  const statuses = getStatusesForDay(currentDayId);
  const weather = getWeatherForDay(currentDayId);
  const events = getEventsForDate(currentDate);

  const setDayIndex = useCallback((idx: number) => {
    setTimeline((prev) => ({
      ...prev,
      currentDayIndex: Math.max(0, Math.min(totalDays - 1, idx)),
    }));
  }, [totalDays]);

  const togglePlay = useCallback(() => {
    setTimeline((prev) => ({ ...prev, isPlaying: !prev.isPlaying }));
  }, []);

  const setSpeed = useCallback((speed: number) => {
    setTimeline((prev) => ({ ...prev, speed }));
  }, []);

  // Playback timer
  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (timeline.isPlaying) {
      const ms = Math.max(100, 1000 / timeline.speed);
      intervalRef.current = window.setInterval(() => {
        setTimeline((prev) => {
          const next = prev.currentDayIndex + 1;
          if (next >= totalDays) {
            return { ...prev, isPlaying: false, currentDayIndex: totalDays - 1 };
          }
          return { ...prev, currentDayIndex: next };
        });
      }, ms);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [timeline.isPlaying, timeline.speed, totalDays]);

  return {
    timeline,
    currentDate,
    currentDayId,
    totalDays,
    positions,
    statuses,
    weather,
    events,
    hoveredUnitId,
    selectedUnitId,
    setDayIndex,
    togglePlay,
    setSpeed,
    setHoveredUnit: setHoveredUnitId,
    setSelectedUnit: setSelectedUnitId,
  };
}
