# Stalingrad Battle Map Visualization

An interactive, map-first visualization of the Battle of Stalingrad (Nov 1942 – Feb 1943),
inspired by Hearts of Iron's visual style but using entirely original assets.

## Features

- **Interactive Map** — MapLibre GL JS with dark military-style basemap, unit markers with procedural SVG emblems
- **Day-by-Day Playback** — Timeline slider, play/pause, speed control (1x/2x/4x/8x)
- **Dense Unit Table** — HOI-style sortable/filterable table with strength, morale, supply, and loss bars
- **Map–Table Sync** — Hover a table row to highlight on map; click to fly-to and show detail popup
- **Weather Overlay** — Animated precipitation (snow/rain/sleet), fog, day/night shading driven by per-day weather data
- **Procedural Emblems** — Deterministic SVG generation based on unit type, side, and seed string (NATO-style symbols)
- **Admin Import** — `/admin` page for importing units, positions, frontlines (JSON/CSV/GeoJSON) with validation and preview

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173 — the map loads immediately at the Stalingrad battle area.

## Tech Stack

- React + TypeScript + Vite
- MapLibre GL JS (dark military map style)
- Canvas-based weather overlays
- All data seeded in-memory (Supabase-ready schema)

## Project Structure

```
src/
├── components/
│   ├── map/          # BattleMap, BattlePage, WeatherOverlay
│   ├── panel/        # RightPanel, UnitTable
│   ├── timeline/     # TimelineControls
│   └── admin/        # AdminPage (data import)
├── data/             # Seed data (battles, days, units, positions, events, weather, status)
├── hooks/            # useBattleState (central state management)
├── lib/              # Map style configuration
├── types/            # TypeScript interfaces
└── utils/            # Emblem generator
```

## Data Import (GeoJSON / CSV / JSON)

### Via Admin UI

Navigate to `/admin` to use the built-in import tool:
1. Select import type (Units, Positions, Frontlines, Emblems)
2. Upload your file (JSON, CSV, or GeoJSON)
3. Review the preview and validation results
4. Click "Import" to load the data

### Data Formats

**Units (JSON)**
```json
[
  {
    "id": "axis_6a",
    "battle_id": "stalingrad_1942",
    "name": "German 6th Army",
    "side": "Axis",
    "unit_type": "Army",
    "parent": null,
    "emblem_seed": "AXIS-6A",
    "notes": "Paulus"
  }
]
```

**Positions (JSON)**
```json
[
  {
    "unit_id": "axis_6a",
    "day_id": "stalingrad_1942_day_0",
    "lon": 44.52,
    "lat": 48.70,
    "heading_deg": 180,
    "label": "6th Army HQ",
    "confidence": "high"
  }
]
```

**Frontlines (GeoJSON)**
```json
{
  "type": "FeatureCollection",
  "features": [{
    "type": "Feature",
    "properties": { "battle_id": "stalingrad_1942", "day_id": "stalingrad_1942_day_0" },
    "geometry": { "type": "LineString", "coordinates": [[44.5, 48.7], [44.6, 48.8]] }
  }]
}
```

### High-Precision Digitization Pipeline

For production-quality positions and frontlines:

1. Load reference maps (West Point DHC campaign atlas) into QGIS
2. Georeference rasters to WGS84 using known control points (Volga bends, rail stations)
3. Digitize:
   - `frontlines_by_day` (LineString per day)
   - `controlled_areas_by_day` (Polygon per day)
   - Unit HQ/division positions (Point) with confidence scores
4. Export as GeoJSON/CSV, import via `/admin`

## Database Schema (Supabase-Ready)

The in-memory data models match this Supabase schema:

| Table | Description |
|---|---|
| `battles` | Battle metadata, date range, bounding box |
| `days` | Daily rows (auto-generated from date range) |
| `units` | OOB with hierarchy (parent references) |
| `unit_status_by_day` | Strength, morale, supply, losses per unit per day |
| `unit_positions_by_day` | Lon/lat coordinates with confidence score |
| `frontlines_by_day` | GeoJSON LineString per day |
| `controlled_areas_by_day` | GeoJSON Polygon per day |
| `weather_by_day` | Temperature, precipitation, fog, wind, visibility |

## Seed Data

The MVP includes:
- **77 units** (Axis: German 6th Army, Romanian 3rd/4th Armies; Soviet: Stalingrad Front with 62nd, 64th, 57th, 28th, 51st Armies)
- **77 days** of battle (Nov 18, 1942 – Feb 2, 1943)
- **6 key events** (Uranus, Encirclement, Winter Storm, Ring, Surrender)
- **Synthetic positions** for ~40 units with low-confidence markers
- **Synthetic weather** data (temperature, precipitation, fog, visibility)
- **Synthetic unit status** (strength/morale/supply degradation curves)

## License

All code is original. No copyrighted game assets are used.
Map tiles: OpenStreetMap contributors (ODbL).
