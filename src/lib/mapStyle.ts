// Vintage military paper-map style for MapLibre
// Sepia-toned, aged parchment feel — HOI-like 2.5D war-room aesthetic

import type { StyleSpecification } from 'maplibre-gl';

export const MILITARY_MAP_STYLE: StyleSpecification = {
  version: 8,
  name: 'Stalingrad Vintage Military',
  sources: {
    'carto-light': {
      type: 'raster',
      tiles: [
        'https://a.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}@2x.png',
        'https://b.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}@2x.png',
        'https://c.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}@2x.png',
      ],
      tileSize: 256,
      attribution:
        '&copy; <a href="https://carto.com/">CARTO</a>, &copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
    },
  },
  layers: [
    {
      id: 'background',
      type: 'background',
      paint: {
        // Aged parchment base tone
        'background-color': '#d4c5a0',
      },
    },
    {
      id: 'base-tiles',
      type: 'raster',
      source: 'carto-light',
      paint: {
        // Full desaturation → sepia via parchment background blend
        'raster-saturation': -1.0,
        'raster-brightness-min': 0.15,
        'raster-brightness-max': 0.55,
        'raster-contrast': 0.15,
        'raster-opacity': 0.6,
      },
    },
  ],
  glyphs: 'https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf',
};

// Default view: slight pitch for 2.5D war-table feel
export const DEFAULT_VIEW_STATE = {
  longitude: 44.51472,
  latitude: 48.70861,
  zoom: 9,
  pitch: 35,
  bearing: -5,
};

export const BATTLE_BBOX = {
  west: 43.8,
  east: 45.2,
  south: 47.7,
  north: 49.2,
};
