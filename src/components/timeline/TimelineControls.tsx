import type { BattleEvent, WeatherByDay } from '../../types';
import './TimelineControls.css';

interface TimelineControlsProps {
  currentDayIndex: number;
  totalDays: number;
  currentDate: string;
  isPlaying: boolean;
  speed: number;
  events: BattleEvent[];
  weather: WeatherByDay | undefined;
  onSetDay: (idx: number) => void;
  onTogglePlay: () => void;
  onSetSpeed: (speed: number) => void;
}

const SPEEDS = [1, 2, 4, 8];

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function getWeatherIcon(weather: WeatherByDay | undefined): string {
  if (!weather) return '';
  if (weather.precipitation === 'snow') return '\u2744'; // snowflake
  if (weather.precipitation === 'rain') return '\u2602'; // umbrella
  if (weather.precipitation === 'sleet') return '\u2603'; // snowman
  if (weather.fog > 0.3) return '\u2601'; // cloud
  return '\u2600'; // sun
}

export default function TimelineControls({
  currentDayIndex,
  totalDays,
  currentDate,
  isPlaying,
  speed,
  events,
  weather,
  onSetDay,
  onTogglePlay,
  onSetSpeed,
}: TimelineControlsProps) {
  return (
    <div className="timeline-controls">
      <div className="timeline-header">
        <div className="timeline-date">{formatDate(currentDate)}</div>
        <div className="timeline-day-counter">
          Day {currentDayIndex + 1} / {totalDays}
        </div>
      </div>

      {weather && (
        <div className="timeline-weather">
          <span className="weather-icon">{getWeatherIcon(weather)}</span>
          <span className="weather-temp">{weather.temperature_c}°C</span>
          <span className="weather-detail">
            Wind {weather.wind}km/h · Vis {weather.visibility_km}km
          </span>
        </div>
      )}

      {events.length > 0 && (
        <div className="timeline-events">
          {events.map((evt, i) => (
            <div key={i} className="timeline-event">
              <span className="event-marker">!</span>
              <span className="event-title">{evt.title}</span>
            </div>
          ))}
        </div>
      )}

      <div className="timeline-slider-row">
        <input
          type="range"
          className="timeline-slider"
          min={0}
          max={totalDays - 1}
          value={currentDayIndex}
          onChange={(e) => onSetDay(parseInt(e.target.value, 10))}
        />
      </div>

      <div className="timeline-buttons">
        <button
          className="timeline-btn play-btn"
          onClick={onTogglePlay}
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? '\u275A\u275A' : '\u25B6'}
        </button>

        <div className="speed-buttons">
          {SPEEDS.map((s) => (
            <button
              key={s}
              className={`timeline-btn speed-btn ${speed === s ? 'active' : ''}`}
              onClick={() => onSetSpeed(s)}
            >
              {s}x
            </button>
          ))}
        </div>

        <button
          className="timeline-btn"
          onClick={() => onSetDay(0)}
          title="Reset to start"
        >
          |&laquo;
        </button>
        <button
          className="timeline-btn"
          onClick={() => onSetDay(Math.max(0, currentDayIndex - 1))}
          title="Previous day"
        >
          &laquo;
        </button>
        <button
          className="timeline-btn"
          onClick={() =>
            onSetDay(Math.min(totalDays - 1, currentDayIndex + 1))
          }
          title="Next day"
        >
          &raquo;
        </button>
        <button
          className="timeline-btn"
          onClick={() => onSetDay(totalDays - 1)}
          title="Jump to end"
        >
          &raquo;|
        </button>
      </div>
    </div>
  );
}
