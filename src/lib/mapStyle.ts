// Dark military-style MapLibre map configuration
// HOI-inspired desaturated palette with province-like control zones

import type { StyleSpecification } from 'maplibre-gl';

export const MILITARY_MAP_STYLE: StyleSpecification = {
  version: 8,
  name: 'Stalingrad Military',
  sources: {
    'osm-tiles': {
      type: 'raster',
      tiles: [
        'https://a.tile.openstreetmap.org/{z}/{x}/{y}.png',
        'https://b.tile.openstreetmap.org/{z}/{x}/{y}.png',
        'https://c.tile.openstreetmap.org/{z}/{x}/{y}.png',
      ],
      tileSize: 256,
      attribution: '&copy; OpenStreetMap contributors',
    },
  },
  layers: [
    {
      id: 'background',
      type: 'background',
      paint: {
        'background-color': '#1a1f2a',
      },
    },
    {
      id: 'osm-base',
      type: 'raster',
      source: 'osm-tiles',
      paint: {
        'raster-saturation': -0.85,
        'raster-brightness-min': 0.05,
        'raster-brightness-max': 0.35,
        'raster-contrast': 0.3,
        'raster-opacity': 0.9,
      },
    },
  ],
  glyphs: 'https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf',
};

// Default view state for the Stalingrad battle area
export const DEFAULT_VIEW_STATE = {
  longitude: 44.51472,
  latitude: 48.70861,
  zoom: 9,
  pitch: 0,
  bearing: 0,
};

// Bounding box for the battle area
export const BATTLE_BBOX = {
  west: 43.8,
  east: 45.2,
  south: 47.7,
  north: 49.2,
};
