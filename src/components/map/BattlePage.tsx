import { useState, useRef, useEffect } from 'react';
import BattleMap from './BattleMap';
import WeatherOverlay from './WeatherOverlay';
import RightPanel from '../panel/RightPanel';
import { useBattleState } from '../../hooks/useBattleState';
import './BattlePage.css';

export default function BattlePage() {
  const state = useBattleState();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [mapSize, setMapSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setMapSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="battle-page">
      <div className="map-area" ref={mapContainerRef}>
        <BattleMap
          positions={state.positions}
          hoveredUnitId={state.hoveredUnitId}
          selectedUnitId={state.selectedUnitId}
          onHoverUnit={state.setHoveredUnit}
          onSelectUnit={state.setSelectedUnit}
        />
        <WeatherOverlay
          weather={state.weather}
          width={mapSize.width}
          height={mapSize.height}
        />
        {/* Map legend overlay */}
        <div className="map-legend">
          <div className="legend-item">
            <span className="legend-dot axis" />
            <span>Axis</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot soviet" />
            <span>Soviet</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot confidence" />
            <span>Low confidence</span>
          </div>
        </div>
        {/* Map info bar */}
        <div className="map-info-bar">
          <span>Stalingrad Sector · {state.currentDate}</span>
          {state.weather && (
            <span className="map-temp">{state.weather.temperature_c}°C</span>
          )}
        </div>
      </div>
      <RightPanel state={state} />
    </div>
  );
}
