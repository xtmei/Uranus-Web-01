// Core data types for the Stalingrad Map Visualization

export type Side = 'Axis' | 'Soviet';

export type UnitType =
  | 'Army'
  | 'Corps'
  | 'Division'
  | 'Brigade'
  | 'Regiment'
  | 'Air'
  | 'Flak'
  | 'Front';

export interface Battle {
  id: string;
  name: string;
  start_date: string; // YYYY-MM-DD
  end_date: string;
  bbox_json: { west: number; east: number; south: number; north: number };
  description: string;
}

export interface Day {
  id: string;
  battle_id: string;
  date: string; // YYYY-MM-DD
  day_index: number;
}

export interface Unit {
  id: string;
  battle_id: string;
  name: string;
  side: Side;
  unit_type: UnitType;
  parent: string | null;
  emblem_seed: string;
  notes: string;
}

export interface UnitStatusByDay {
  id: string;
  unit_id: string;
  day_id: string;
  strength: number;
  morale: number;
  supply: number;
  losses: number;
  status_text: string;
}

export interface UnitPositionByDay {
  id: string;
  unit_id: string;
  day_id: string;
  lon: number;
  lat: number;
  heading_deg: number;
  label: string;
  confidence: 'high' | 'medium' | 'low';
}

export interface BattleEvent {
  battle_id: string;
  date: string;
  title: string;
  description: string;
  tags: string[];
}

export interface WeatherByDay {
  id: string;
  battle_id: string;
  day_id: string;
  cloud: number; // 0-1
  precipitation: 'none' | 'rain' | 'snow' | 'sleet';
  wind: number; // km/h
  temperature_c: number;
  fog: number; // 0-1
  visibility_km: number;
  sun_intensity: number; // 0-1
  note: string;
}

export interface FrontlineByDay {
  id: string;
  battle_id: string;
  day_id: string;
  geojson: GeoJSON.Feature;
}

export interface ControlledAreaByDay {
  id: string;
  battle_id: string;
  day_id: string;
  geojson: GeoJSON.Feature;
}

// UI State types
export interface MapViewState {
  longitude: number;
  latitude: number;
  zoom: number;
  pitch: number;
  bearing: number;
}

export interface TimelineState {
  currentDayIndex: number;
  isPlaying: boolean;
  speed: number; // 1, 2, 4, 8
}

export interface UnitWithPosition extends Unit {
  position?: UnitPositionByDay;
  status?: UnitStatusByDay;
}
