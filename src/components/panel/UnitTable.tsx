import { useState, useMemo } from 'react';
import type { UnitPositionByDay, UnitStatusByDay } from '../../types';
import { units as allUnits, getUnitById } from '../../data';
import { generateEmblemSvg } from '../../utils/emblemGenerator';
import './UnitTable.css';

interface UnitTableProps {
  positions: UnitPositionByDay[];
  statuses: UnitStatusByDay[];
  hoveredUnitId: string | null;
  selectedUnitId: string | null;
  onHoverUnit: (id: string | null) => void;
  onSelectUnit: (id: string | null) => void;
}

type SortKey =
  | 'side'
  | 'name'
  | 'unit_type'
  | 'parent'
  | 'strength'
  | 'morale'
  | 'supply'
  | 'losses'
  | 'status';
type SortDir = 'asc' | 'desc';

function getParentName(parentId: string | null): string {
  if (!parentId) return '—';
  const parent = getUnitById(parentId);
  return parent ? parent.name : parentId;
}

function StatBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="stat-bar">
      <div
        className="stat-bar-fill"
        style={{
          width: `${value}%`,
          backgroundColor: color,
        }}
      />
      <span className="stat-bar-text">{value}</span>
    </div>
  );
}

export default function UnitTable({
  positions,
  statuses,
  hoveredUnitId,
  selectedUnitId,
  onHoverUnit,
  onSelectUnit,
}: UnitTableProps) {
  const [sideFilter, setSideFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('side');
  const [sortDir, setSortDir] = useState<SortDir>('asc');

  // Build lookup maps
  const posMap = useMemo(() => {
    const m = new Map<string, UnitPositionByDay>();
    for (const p of positions) m.set(p.unit_id, p);
    return m;
  }, [positions]);

  const statusMap = useMemo(() => {
    const m = new Map<string, UnitStatusByDay>();
    for (const s of statuses) m.set(s.unit_id, s);
    return m;
  }, [statuses]);

  // Filter and sort
  const filteredUnits = useMemo(() => {
    let result = allUnits.filter((u) => {
      if (sideFilter !== 'all' && u.side !== sideFilter) return false;
      if (typeFilter !== 'all' && u.unit_type !== typeFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        if (
          !u.name.toLowerCase().includes(q) &&
          !u.id.toLowerCase().includes(q) &&
          !(u.notes && u.notes.toLowerCase().includes(q))
        )
          return false;
      }
      return true;
    });

    result.sort((a, b) => {
      let aVal: string | number = '';
      let bVal: string | number = '';

      switch (sortKey) {
        case 'side':
          aVal = a.side;
          bVal = b.side;
          break;
        case 'name':
          aVal = a.name;
          bVal = b.name;
          break;
        case 'unit_type':
          aVal = a.unit_type;
          bVal = b.unit_type;
          break;
        case 'parent':
          aVal = getParentName(a.parent);
          bVal = getParentName(b.parent);
          break;
        case 'strength':
          aVal = statusMap.get(a.id)?.strength ?? 0;
          bVal = statusMap.get(b.id)?.strength ?? 0;
          break;
        case 'morale':
          aVal = statusMap.get(a.id)?.morale ?? 0;
          bVal = statusMap.get(b.id)?.morale ?? 0;
          break;
        case 'supply':
          aVal = statusMap.get(a.id)?.supply ?? 0;
          bVal = statusMap.get(b.id)?.supply ?? 0;
          break;
        case 'losses':
          aVal = statusMap.get(a.id)?.losses ?? 0;
          bVal = statusMap.get(b.id)?.losses ?? 0;
          break;
        case 'status':
          aVal = statusMap.get(a.id)?.status_text ?? '';
          bVal = statusMap.get(b.id)?.status_text ?? '';
          break;
      }

      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
      }
      const cmp = String(aVal).localeCompare(String(bVal));
      return sortDir === 'asc' ? cmp : -cmp;
    });

    return result;
  }, [sideFilter, typeFilter, search, sortKey, sortDir, statusMap]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const sortIndicator = (key: SortKey) => {
    if (sortKey !== key) return '';
    return sortDir === 'asc' ? ' \u25B2' : ' \u25BC';
  };

  const unitTypes = Array.from(new Set(allUnits.map((u) => u.unit_type))).sort();

  return (
    <div className="unit-table-container">
      <div className="unit-table-filters">
        <select
          className="table-filter"
          value={sideFilter}
          onChange={(e) => setSideFilter(e.target.value)}
        >
          <option value="all">All Sides</option>
          <option value="Axis">Axis</option>
          <option value="Soviet">Soviet</option>
        </select>
        <select
          className="table-filter"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="all">All Types</option>
          {unitTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <input
          type="text"
          className="table-search"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span className="unit-count">{filteredUnits.length} units</span>
      </div>

      <div className="unit-table-scroll">
        <table className="unit-table">
          <thead>
            <tr>
              <th className="th-emblem"></th>
              <th className="th-side" onClick={() => handleSort('side')}>
                Side{sortIndicator('side')}
              </th>
              <th className="th-name" onClick={() => handleSort('name')}>
                Unit{sortIndicator('name')}
              </th>
              <th className="th-type" onClick={() => handleSort('unit_type')}>
                Type{sortIndicator('unit_type')}
              </th>
              <th className="th-parent" onClick={() => handleSort('parent')}>
                Parent{sortIndicator('parent')}
              </th>
              <th
                className="th-stat"
                onClick={() => handleSort('strength')}
              >
                STR{sortIndicator('strength')}
              </th>
              <th className="th-stat" onClick={() => handleSort('morale')}>
                MOR{sortIndicator('morale')}
              </th>
              <th className="th-stat" onClick={() => handleSort('supply')}>
                SUP{sortIndicator('supply')}
              </th>
              <th className="th-stat" onClick={() => handleSort('losses')}>
                LOSS{sortIndicator('losses')}
              </th>
              <th
                className="th-status"
                onClick={() => handleSort('status')}
              >
                Status{sortIndicator('status')}
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredUnits.map((unit) => {
              const status = statusMap.get(unit.id);
              const isHovered = unit.id === hoveredUnitId;
              const isSelected = unit.id === selectedUnitId;
              const hasPosition = posMap.has(unit.id);

              return (
                <tr
                  key={unit.id}
                  className={`unit-row ${isHovered ? 'hovered' : ''} ${isSelected ? 'selected' : ''} side-${unit.side.toLowerCase()}`}
                  onMouseEnter={() => onHoverUnit(unit.id)}
                  onMouseLeave={() => onHoverUnit(null)}
                  onClick={() => onSelectUnit(unit.id)}
                >
                  <td className="td-emblem">
                    <div
                      className="emblem-cell"
                      dangerouslySetInnerHTML={{
                        __html: generateEmblemSvg(
                          unit.emblem_seed,
                          unit.side,
                          unit.unit_type,
                          { size: 22, highlighted: isHovered || isSelected }
                        ),
                      }}
                    />
                  </td>
                  <td className={`td-side side-${unit.side.toLowerCase()}`}>
                    {unit.side}
                  </td>
                  <td className="td-name">
                    <span className="unit-name">{unit.name}</span>
                    {!hasPosition && (
                      <span className="no-pos-badge" title="No position data">
                        ?
                      </span>
                    )}
                  </td>
                  <td className="td-type">{unit.unit_type}</td>
                  <td className="td-parent">{getParentName(unit.parent)}</td>
                  <td className="td-stat">
                    {status && (
                      <StatBar
                        value={status.strength}
                        color={
                          status.strength > 60
                            ? '#4a8'
                            : status.strength > 30
                              ? '#ca4'
                              : '#c44'
                        }
                      />
                    )}
                  </td>
                  <td className="td-stat">
                    {status && (
                      <StatBar
                        value={status.morale}
                        color={
                          status.morale > 60
                            ? '#48a'
                            : status.morale > 30
                              ? '#a84'
                              : '#a44'
                        }
                      />
                    )}
                  </td>
                  <td className="td-stat">
                    {status && (
                      <StatBar
                        value={status.supply}
                        color={
                          status.supply > 60
                            ? '#4a4'
                            : status.supply > 30
                              ? '#aa4'
                              : '#a44'
                        }
                      />
                    )}
                  </td>
                  <td className="td-stat">
                    {status && (
                      <StatBar
                        value={status.losses}
                        color={
                          status.losses < 20
                            ? '#666'
                            : status.losses < 50
                              ? '#a84'
                              : '#c44'
                        }
                      />
                    )}
                  </td>
                  <td className="td-status">
                    {status?.status_text ?? '—'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
