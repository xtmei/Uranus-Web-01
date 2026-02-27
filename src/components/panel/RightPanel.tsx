import TimelineControls from '../timeline/TimelineControls';
import UnitTable from './UnitTable';
import type { BattleState } from '../../hooks/useBattleState';
import './RightPanel.css';

interface RightPanelProps {
  state: BattleState;
}

export default function RightPanel({ state }: RightPanelProps) {
  return (
    <div className="right-panel">
      <div className="panel-header">
        <span className="panel-title">BATTLE OF STALINGRAD</span>
        <span className="panel-subtitle">Operation Uranus / Winter Storm / Ring</span>
      </div>

      <TimelineControls
        currentDayIndex={state.timeline.currentDayIndex}
        totalDays={state.totalDays}
        currentDate={state.currentDate}
        isPlaying={state.timeline.isPlaying}
        speed={state.timeline.speed}
        events={state.events}
        weather={state.weather}
        onSetDay={state.setDayIndex}
        onTogglePlay={state.togglePlay}
        onSetSpeed={state.setSpeed}
      />

      <UnitTable
        positions={state.positions}
        statuses={state.statuses}
        hoveredUnitId={state.hoveredUnitId}
        selectedUnitId={state.selectedUnitId}
        onHoverUnit={state.setHoveredUnit}
        onSelectUnit={state.setSelectedUnit}
      />
    </div>
  );
}
