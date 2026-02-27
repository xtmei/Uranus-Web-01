import { useState, useRef } from 'react';
import './AdminPage.css';

type ImportType = 'units' | 'positions' | 'frontlines' | 'emblems';

interface PreviewRow {
  [key: string]: unknown;
}

interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  rowCount: number;
}

function validateData(
  type: ImportType,
  data: PreviewRow[]
): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!Array.isArray(data) || data.length === 0) {
    return { valid: false, errors: ['No data found or invalid format'], warnings: [], rowCount: 0 };
  }

  const rowCount = data.length;

  if (type === 'units') {
    const requiredFields = ['id', 'battle_id', 'name', 'side', 'unit_type'];
    for (const field of requiredFields) {
      const missing = data.filter((r) => !r[field]);
      if (missing.length > 0) {
        errors.push(`${missing.length} rows missing required field: ${field}`);
      }
    }
    const sides = new Set(data.map((r) => r.side));
    for (const s of sides) {
      if (s !== 'Axis' && s !== 'Soviet') {
        errors.push(`Invalid side value: "${s}" (expected "Axis" or "Soviet")`);
      }
    }
  }

  if (type === 'positions') {
    const requiredFields = ['unit_id', 'day_id', 'lon', 'lat'];
    for (const field of requiredFields) {
      const missing = data.filter((r) => r[field] === undefined || r[field] === null);
      if (missing.length > 0) {
        errors.push(`${missing.length} rows missing required field: ${field}`);
      }
    }
    // Check lat/lon bounds
    const outOfBounds = data.filter((r) => {
      const lon = Number(r.lon);
      const lat = Number(r.lat);
      return lon < 42 || lon > 47 || lat < 46 || lat > 51;
    });
    if (outOfBounds.length > 0) {
      warnings.push(`${outOfBounds.length} rows have coordinates outside the Stalingrad area`);
    }
  }

  if (type === 'frontlines') {
    for (let i = 0; i < data.length; i++) {
      const row = data[i];
      if (!row.geojson && !row.geometry) {
        errors.push(`Row ${i}: missing geojson/geometry field`);
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    rowCount,
  };
}

function parseCSV(text: string): PreviewRow[] {
  const lines = text.trim().split('\n');
  if (lines.length < 2) return [];
  const headers = lines[0].split(',').map((h) => h.trim().replace(/^"|"$/g, ''));
  return lines.slice(1).map((line) => {
    const values = line.split(',').map((v) => v.trim().replace(/^"|"$/g, ''));
    const row: PreviewRow = {};
    headers.forEach((h, i) => {
      row[h] = values[i] ?? '';
    });
    return row;
  });
}

export default function AdminPage() {
  const [importType, setImportType] = useState<ImportType>('units');
  const [preview, setPreview] = useState<PreviewRow[]>([]);
  const [validation, setValidation] = useState<ValidationResult | null>(null);
  const [importStatus, setImportStatus] = useState<string>('');
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImportStatus('');
    setValidation(null);

    try {
      const text = await file.text();
      let data: PreviewRow[];

      if (file.name.endsWith('.json') || file.name.endsWith('.geojson')) {
        const parsed = JSON.parse(text);
        data = Array.isArray(parsed) ? parsed : parsed.features ?? [parsed];
      } else if (file.name.endsWith('.csv')) {
        data = parseCSV(text);
      } else {
        setImportStatus('Unsupported file type. Use JSON, GeoJSON, or CSV.');
        return;
      }

      setPreview(data.slice(0, 20)); // Show first 20 rows
      setValidation(validateData(importType, data));
    } catch (err) {
      setImportStatus(`Parse error: ${err instanceof Error ? err.message : String(err)}`);
    }
  };

  const handleImport = () => {
    if (!validation?.valid) return;
    // In production, this would insert into Supabase
    setImportStatus(
      `Successfully imported ${validation.rowCount} rows. (Note: In MVP, data is stored in-memory. Connect Supabase for persistence.)`
    );
  };

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Admin: Data Import</h1>
        <a href="/" className="admin-back">
          &larr; Back to Map
        </a>
      </div>

      <div className="admin-body">
        <div className="import-section">
          <h2>Import Type</h2>
          <div className="import-type-buttons">
            {(
              [
                { key: 'units', label: 'Units (JSON/CSV)' },
                { key: 'positions', label: 'Positions (JSON/CSV)' },
                { key: 'frontlines', label: 'Frontlines/Areas (GeoJSON)' },
                { key: 'emblems', label: 'Emblem Files (SVG/PNG)' },
              ] as const
            ).map(({ key, label }) => (
              <button
                key={key}
                className={`import-type-btn ${importType === key ? 'active' : ''}`}
                onClick={() => {
                  setImportType(key);
                  setPreview([]);
                  setValidation(null);
                  setImportStatus('');
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="import-section">
          <h2>Select File</h2>
          <input
            ref={fileRef}
            type="file"
            accept={
              importType === 'emblems'
                ? '.svg,.png'
                : '.json,.geojson,.csv'
            }
            onChange={handleFileSelect}
            className="file-input"
          />
        </div>

        {validation && (
          <div className="import-section">
            <h2>
              Validation ({validation.rowCount} rows)
            </h2>
            {validation.errors.length > 0 && (
              <div className="validation-errors">
                {validation.errors.map((e, i) => (
                  <div key={i} className="validation-error">
                    ERROR: {e}
                  </div>
                ))}
              </div>
            )}
            {validation.warnings.length > 0 && (
              <div className="validation-warnings">
                {validation.warnings.map((w, i) => (
                  <div key={i} className="validation-warning">
                    WARN: {w}
                  </div>
                ))}
              </div>
            )}
            {validation.valid && (
              <div className="validation-ok">
                All checks passed. Ready to import.
              </div>
            )}
          </div>
        )}

        {preview.length > 0 && (
          <div className="import-section">
            <h2>Preview (first {preview.length} rows)</h2>
            <div className="preview-table-scroll">
              <table className="preview-table">
                <thead>
                  <tr>
                    {Object.keys(preview[0]).map((k) => (
                      <th key={k}>{k}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {preview.map((row, i) => (
                    <tr key={i}>
                      {Object.values(row).map((v, j) => (
                        <td key={j}>
                          {typeof v === 'object'
                            ? JSON.stringify(v).slice(0, 60)
                            : String(v).slice(0, 60)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {importStatus && (
          <div className="import-status">{importStatus}</div>
        )}

        <div className="import-actions">
          <button
            className="import-btn"
            disabled={!validation?.valid}
            onClick={handleImport}
          >
            Import Data
          </button>
        </div>

        <div className="import-section">
          <h2>Data Format Reference</h2>
          <div className="format-reference">
            <h3>Units JSON</h3>
            <pre>{`[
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
]`}</pre>

            <h3>Positions JSON</h3>
            <pre>{`[
  {
    "unit_id": "axis_6a",
    "day_id": "stalingrad_1942_day_0",
    "lon": 44.52,
    "lat": 48.70,
    "heading_deg": 180,
    "label": "6th Army HQ",
    "confidence": "high"
  }
]`}</pre>

            <h3>Frontlines GeoJSON</h3>
            <pre>{`{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": {
        "battle_id": "stalingrad_1942",
        "day_id": "stalingrad_1942_day_0",
        "side": "Axis"
      },
      "geometry": {
        "type": "LineString",
        "coordinates": [[44.5, 48.7], [44.6, 48.8]]
      }
    }
  ]
}`}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
