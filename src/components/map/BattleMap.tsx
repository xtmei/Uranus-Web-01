import { useRef, useEffect, useState } from 'react';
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

export default function BattleMap({
  positions,
  hoveredUnitId,
  selectedUnitId,
  onHoverUnit,
  onSelectUnit,
}: BattleMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<Map<string, maplibregl.Marker>>(new Map());
  const popupRef = useRef<maplibregl.Popup | null>(null);
  const [mapReady, setMapReady] = useState(false);

  // Initialize map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: MILITARY_MAP_STYLE,
      center: [DEFAULT_VIEW_STATE.longitude, DEFAULT_VIEW_STATE.latitude],
      zoom: DEFAULT_VIEW_STATE.zoom,
      pitch: DEFAULT_VIEW_STATE.pitch,
      bearing: DEFAULT_VIEW_STATE.bearing,
      maxBounds: [
        [42.5, 46.5],
        [46.5, 50.5],
      ],
    });

    map.addControl(new maplibregl.NavigationControl(), 'top-left');
    map.addControl(
      new maplibregl.ScaleControl({ maxWidth: 200, unit: 'metric' }),
      'bottom-left'
    );

    map.on('load', () => {
      setMapReady(true);
    });

    map.on('click', () => {
      onSelectUnit(null);
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Manage unit markers
  useEffect(() => {
    if (!mapRef.current || !mapReady) return;

    const map = mapRef.current;
    const currentMarkers = markersRef.current;
    const positionedUnitIds = new Set(positions.map((p) => p.unit_id));

    // Remove markers for units no longer in positions
    for (const [unitId, marker] of currentMarkers) {
      if (!positionedUnitIds.has(unitId)) {
        marker.remove();
        currentMarkers.delete(unitId);
      }
    }

    // Update or create markers
    for (const pos of positions) {
      const unit = units.find((u) => u.id === pos.unit_id);
      if (!unit) continue;

      const isHovered = pos.unit_id === hoveredUnitId;
      const isSelected = pos.unit_id === selectedUnitId;
      const highlighted = isHovered || isSelected;

      let marker = currentMarkers.get(pos.unit_id);

      if (marker) {
        // Update position
        marker.setLngLat([pos.lon, pos.lat]);
        // Update element style for highlight
        const el = marker.getElement();
        el.style.transform = `${el.style.transform} scale(${highlighted ? 1.3 : 1})`;
        el.style.zIndex = highlighted ? '100' : '1';
        el.style.filter = highlighted ? 'brightness(1.4)' : 'none';
      } else {
        // Create new marker element
        const el = document.createElement('div');
        el.className = 'unit-marker';
        el.style.width = '28px';
        el.style.height = '32px';
        el.style.cursor = 'pointer';
        el.style.transition = 'transform 0.15s, filter 0.15s';

        const svgStr = generateEmblemSvg(unit.emblem_seed, unit.side, unit.unit_type, {
          size: 28,
        });
        el.innerHTML = svgStr;

        // Confidence badge
        if (pos.confidence === 'low') {
          const badge = document.createElement('div');
          badge.style.cssText = `
            position: absolute; top: -4px; right: -4px;
            width: 8px; height: 8px; border-radius: 50%;
            background: #f90; border: 1px solid #000;
            font-size: 0;
          `;
          badge.title = 'Low confidence position';
          el.appendChild(badge);
        }

        el.addEventListener('mouseenter', () => onHoverUnit(pos.unit_id));
        el.addEventListener('mouseleave', () => onHoverUnit(null));
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          onSelectUnit(pos.unit_id);
        });

        marker = new maplibregl.Marker({ element: el })
          .setLngLat([pos.lon, pos.lat])
          .addTo(map);

        currentMarkers.set(pos.unit_id, marker);
      }
    }
  }, [positions, hoveredUnitId, selectedUnitId, mapReady]);

  // Show popup for selected unit
  useEffect(() => {
    if (!mapRef.current || !mapReady) return;

    // Remove existing popup
    if (popupRef.current) {
      popupRef.current.remove();
      popupRef.current = null;
    }

    if (selectedUnitId) {
      const pos = positions.find((p) => p.unit_id === selectedUnitId);
      const unit = units.find((u) => u.id === selectedUnitId);
      if (pos && unit) {
        const popup = new maplibregl.Popup({
          closeOnClick: false,
          className: 'unit-popup',
          offset: 20,
        })
          .setLngLat([pos.lon, pos.lat])
          .setHTML(
            `<div style="font-family:monospace;font-size:11px;color:#c8c8c8;background:#1a1f2a;padding:6px 8px;border:1px solid ${unit.side === 'Axis' ? '#8a3030' : '#2a4a7a'};border-radius:3px">
              <div style="font-weight:bold;color:${unit.side === 'Axis' ? '#e8a0a0' : '#a0b8e8'};margin-bottom:3px">${unit.name}</div>
              <div>Type: ${unit.unit_type}</div>
              <div>Side: ${unit.side}</div>
              ${unit.notes ? `<div>Notes: ${unit.notes}</div>` : ''}
              <div style="color:#f90;font-size:10px;margin-top:3px">Confidence: ${pos.confidence}</div>
            </div>`
          )
          .addTo(mapRef.current!);

        popupRef.current = popup;
      }
    }
  }, [selectedUnitId, positions, mapReady]);

  // Fly to selected unit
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
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
      }}
    />
  );
}
