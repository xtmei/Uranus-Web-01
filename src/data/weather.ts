import type { WeatherByDay } from '../types';
import { stalingradDays } from './days';

// Synthetic weather data for the Stalingrad campaign period
// Nov 1942 - Feb 1943: extremely cold, heavy snow, poor visibility
function generateSyntheticWeather(): WeatherByDay[] {
  const weather: WeatherByDay[] = [];

  for (const day of stalingradDays) {
    const idx = day.day_index;
    const totalDays = stalingradDays.length;

    // Temperature: starts around -5C in mid-Nov, drops to -30C by Jan, slight rise in Feb
    const progress = idx / totalDays;
    const baseTemp = -5 - 25 * Math.sin(progress * Math.PI * 0.8);
    const tempNoise = Math.sin(idx * 1.3) * 5;
    const temperature = Math.round(baseTemp + tempNoise);

    // Cloud cover: generally high (overcast steppe winter)
    const cloud = Math.min(1, Math.max(0, 0.6 + Math.sin(idx * 0.5) * 0.3));

    // Precipitation: frequent snow
    const precipRoll = Math.sin(idx * 0.8 + 2);
    let precipitation: WeatherByDay['precipitation'] = 'none';
    if (precipRoll > 0.2) precipitation = 'snow';
    else if (precipRoll > 0 && temperature > -2) precipitation = 'sleet';

    // Fog: occasional, more common near river
    const fog = Math.max(0, Math.sin(idx * 0.6) * 0.4);

    // Visibility: poor in winter
    const visibility = Math.max(0.5, 8 - cloud * 4 - fog * 5 + Math.sin(idx * 0.4) * 2);

    // Wind: steppe winds, variable
    const wind = Math.max(5, 20 + Math.sin(idx * 0.9) * 15);

    // Sun intensity: low in winter, affected by cloud
    const sunIntensity = Math.max(0, (1 - cloud) * 0.4 * (0.3 + 0.2 * Math.cos(progress * Math.PI)));

    let note = '';
    if (temperature < -25) note = 'Severe cold; frostbite risk extreme';
    else if (temperature < -15) note = 'Harsh winter conditions';
    else if (precipitation === 'snow' && wind > 25) note = 'Blizzard conditions';

    weather.push({
      id: `weather_${idx}`,
      battle_id: 'stalingrad_1942',
      day_id: day.id,
      cloud: Math.round(cloud * 100) / 100,
      precipitation,
      wind: Math.round(wind),
      temperature_c: temperature,
      fog: Math.round(fog * 100) / 100,
      visibility_km: Math.round(visibility * 10) / 10,
      sun_intensity: Math.round(sunIntensity * 100) / 100,
      note,
    });
  }

  return weather;
}

let _cached: WeatherByDay[] | null = null;

export function getAllWeather(): WeatherByDay[] {
  if (!_cached) _cached = generateSyntheticWeather();
  return _cached;
}

export function getWeatherForDay(dayId: string): WeatherByDay | undefined {
  return getAllWeather().find((w) => w.day_id === dayId);
}
