import { useRef, useEffect, useState, useCallback } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { MILITARY_MAP_STYLE, DEFAULT_VIEW_STATE } from '../../lib/mapStyle';
import type { UnitPositionByDay } from '../../types';
import { units } from '../../data';
import { generateEmblemSvg } from '../../utils/emblemGenerator';

interface BattleMapProps {
  positions: UnitPositionByDay[];
  hoveredUnitId: string | null;
  selectedUnitId: string | null;
  onHoverUnit: (id: string | null) => void;
  onSelectUnit: (id: string | null) => void;
}

const UNIT_SOURCE = 'unit-positions';
const UNIT_LAYER = 'unit-icons';
const UNIT_LABEL_LAYER = 'unit-labels';

// Render SVG string → canvas ImageData for use as a map sprite image
function svgToImageData(svgStr: string, size: number): Promise<ImageData> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(img, 0, 0, size, size);
      resolve(ctx.getImageData(0, 0, size, size));
    };
    img.onerror = reject;
    img.src = url;
  });
}

// Build GeoJSON FeatureCollection from current positions
function buildGeoJSON(
  positions: UnitPositionByDay[],
  hoveredId: string | null,
  selectedId: string | null
): GeoJSON.FeatureCollection {
  return {
    type: 'FeatureCollection',
    features: positions.map((pos) => {
      const unit = units.find((u) => u.id === pos.unit_id);
      return {
        type: 'Feature' as const,
        geometry: {
          type: 'Point' as const,
          coordinates: [pos.lon, pos.lat],
        },
        properties: {
          unitId: pos.unit_id,
          name: unit?.name ?? pos.unit_id,
          side: unit?.side ?? 'Axis',
          unitType: unit?.unit_type ?? 'Division',
          emblemSeed: unit?.emblem_seed ?? pos.unit_id,
          confidence: pos.confidence,
          highlighted:
            pos.unit_id === hoveredId || pos.unit_id === selectedId,
          shortLabel: unit ? getShortLabel(unit.name) : '',
        },
      };
    }),
  };
}

// Compact label for map display
function getShortLabel(name: string): string {
  const m = name.match(/(\d+)\w*\s+(.*)/);
  if (!m) {
    if (name.includes('Stalingrad Front')) return 'STF';
    if (name.includes('Luftwaffe')) return 'LW';
    return name.slice(0, 8);
  }
  const num = m[1];
  const rest = m[2];
  if (rest.includes('Guards')) return `${num} Gds`;
  if (rest.includes('Panzer') && rest.includes('Corps')) return `XIV Pz`;
  if (rest.includes('Panzer')) return `${num} Pz`;
  if (rest.includes('Motorized')) return `${num} Mot`;
  if (rest.includes('Cavalry')) return `${num} Cav`;
  if (rest.includes('Tank')) return `${num} Tk`;
  if (rest.includes('Naval')) return `${num} Nav`;
  if (rest.includes('Rifle Div')) return `${num} RD`;
  if (rest.includes('Rifle Brig')) return `${num} RB`;
  if (rest.includes('Infantry Div')) return `${num} ID`;
  if (rest.includes('Army')) return `${num}A`;
  if (rest.includes('Corps')) return `${num} C`;
  if (rest.includes('Flak')) return `${num} Flk`;
  if (rest.includes('Jäger')) return `${num} Jg`;
  return num;
}

export default function BattleMap({
  positions,
  hoveredUnitId,
  selectedUnitId,
  onHoverUnit,
  onSelectUnit,
}: BattleMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const popupRef = useRef<maplibregl.Popup | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const iconsLoadedRef = useRef(false);

  // Register all unit emblem images into map sprite atlas
  const loadIcons = useCallback(async (map: maplibregl.Map) => {
    if (iconsLoadedRef.current) return;
    const iconSize = 48;
    const seen = new Set<string>();

    for (const unit of units) {
      for (const hl of [false, true]) {
        const iconId = `emblem-${unit.emblem_seed}${hl ? '-hl' : ''}`;
        if (seen.has(iconId)) continue;
        seen.add(iconId);
        try {
          const svgStr = generateEmblemSvg(
            unit.emblem_seed,
            unit.side,
            unit.unit_type,
            { size: iconSize, highlighted: hl }
          );
          const imageData = await svgToImageData(svgStr, iconSize);
          if (!map.hasImage(iconId)) {
            map.addImage(iconId, imageData, { pixelRatio: 1.5 });
          }
        } catch {
          // skip
        }
      }
    }

    iconsLoadedRef.current = true;
  }, []);

  // Init map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: MILITARY_MAP_STYLE,
      center: [DEFAULT_VIEW_STATE.longitude, DEFAULT_VIEW_STATE.latitude],
      zoom: DEFAULT_VIEW_STATE.zoom,
      pitch: DEFAULT_VIEW_STATE.pitch,
      bearing: DEFAULT_VIEW_STATE.bearing,
      maxPitch: 60,
      maxBounds: [
        [42.5, 46.5],
        [46.5, 50.5],
      ],
    });

    map.addControl(
      new maplibregl.NavigationControl({ visualizePitch: true }),
      'top-left'
    );
    map.addControl(
      new maplibregl.ScaleControl({ maxWidth: 200, unit: 'metric' }),
      'bottom-left'
    );

    map.on('load', async () => {
      await loadIcons(map);

      // GeoJSON source for unit positions
      map.addSource(UNIT_SOURCE, {
        type: 'geojson',
        data: { type: 'FeatureCollection', features: [] },
      });

      // Symbol layer: unit icons — rendered as part of the map tile pipeline
      // so they zoom/pan with the map (no sliding!)
      map.addLayer({
        id: UNIT_LAYER,
        type: 'symbol',
        source: UNIT_SOURCE,
        layout: {
          'icon-image': [
            'case',
            ['get', 'highlighted'],
            ['concat', 'emblem-', ['get', 'emblemSeed'], '-hl'],
            ['concat', 'emblem-', ['get', 'emblemSeed']],
          ],
          'icon-size': ['case', ['get', 'highlighted'], 1.1, 0.85],
          'icon-allow-overlap': true,
          'icon-ignore-placement': true,
          'icon-anchor': 'center',
          'icon-pitch-alignment': 'map',
          'icon-rotation-alignment': 'map',
        },
        paint: {
          'icon-opacity': 1,
        },
      });

      // Labels at higher zoom
      map.addLayer({
        id: UNIT_LABEL_LAYER,
        type: 'symbol',
        source: UNIT_SOURCE,
        minzoom: 10,
        layout: {
          'text-field': ['get', 'shortLabel'],
          'text-font': ['Open Sans Bold'],
          'text-size': 10,
          'text-offset': [0, 2.2],
          'text-anchor': 'top',
          'text-allow-overlap': false,
          'text-pitch-alignment': 'map',
          'text-rotation-alignment': 'map',
        },
        paint: {
          'text-color': [
            'case',
            ['==', ['get', 'side'], 'Axis'],
            '#5a1818',
            '#1a2a5a',
          ],
          'text-halo-color': 'rgba(212, 197, 160, 0.9)',
          'text-halo-width': 1.5,
        },
      });

      setMapReady(true);
    });

    // Hover interaction
    map.on('mouseenter', UNIT_LAYER, () => {
      map.getCanvas().style.cursor = 'pointer';
    });
    map.on('mouseleave', UNIT_LAYER, () => {
      map.getCanvas().style.cursor = '';
      onHoverUnit(null);
    });
    map.on('mousemove', UNIT_LAYER, (e) => {
      if (e.features && e.features.length > 0) {
        const unitId = e.features[0].properties?.unitId;
        if (unitId) onHoverUnit(unitId);
      }
    });

    // Click unit
    map.on('click', UNIT_LAYER, (e) => {
      if (e.features && e.features.length > 0) {
        const unitId = e.features[0].properties?.unitId;
        if (unitId) {
          onSelectUnit(unitId);
          e.originalEvent.stopPropagation();
        }
      }
    });

    // Click empty: deselect
    map.on('click', (e) => {
      const features = map.queryRenderedFeatures(e.point, {
        layers: [UNIT_LAYER],
      });
      if (!features || features.length === 0) {
        onSelectUnit(null);
      }
    });

    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Update GeoJSON when data changes — native layer, no DOM jank
  useEffect(() => {
    if (!mapRef.current || !mapReady) return;
    const source = mapRef.current.getSource(UNIT_SOURCE) as
      | maplibregl.GeoJSONSource
      | undefined;
    if (source) {
      source.setData(buildGeoJSON(positions, hoveredUnitId, selectedUnitId));
    }
  }, [positions, hoveredUnitId, selectedUnitId, mapReady]);

  // Popup for selected unit (vintage parchment style)
  useEffect(() => {
    if (!mapRef.current || !mapReady) return;
    if (popupRef.current) {
      popupRef.current.remove();
      popupRef.current = null;
    }
    if (selectedUnitId) {
      const pos = positions.find((p) => p.unit_id === selectedUnitId);
      const unit = units.find((u) => u.id === selectedUnitId);
      if (pos && unit) {
        const sideClass = unit.side === 'Axis' ? 'popup-axis' : 'popup-soviet';
        const popup = new maplibregl.Popup({
          closeOnClick: false,
          className: 'unit-popup',
          offset: 24,
        })
          .setLngLat([pos.lon, pos.lat])
          .setHTML(
            `<div class="vintage-popup ${sideClass}">
              <div class="popup-title">${unit.name}</div>
              <div class="popup-row"><span class="popup-label">TYPE</span> ${unit.unit_type}</div>
              <div class="popup-row"><span class="popup-label">SIDE</span> ${unit.side}</div>
              ${unit.notes ? `<div class="popup-row"><span class="popup-label">CMDR</span> ${unit.notes}</div>` : ''}
              <div class="popup-confidence ${pos.confidence}">CONFIDENCE: ${pos.confidence.toUpperCase()}</div>
            </div>`
          )
          .addTo(mapRef.current!);
        popupRef.current = popup;
      }
    }
  }, [selectedUnitId, positions, mapReady]);

  // Fly to selected
  useEffect(() => {
    if (!mapRef.current || !selectedUnitId || !mapReady) return;
    const pos = positions.find((p) => p.unit_id === selectedUnitId);
    if (pos) {
      mapRef.current.flyTo({
        center: [pos.lon, pos.lat],
        zoom: Math.max(mapRef.current.getZoom(), 11),
        duration: 800,
      });
    }
  }, [selectedUnitId, mapReady]);

  return (
    <div
      ref={mapContainerRef}
      style={{ width: '100%', height: '100%', position: 'relative' }}
    />
  );
}
