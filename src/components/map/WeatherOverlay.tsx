import { useRef, useEffect } from 'react';
import type { WeatherByDay } from '../../types';

interface WeatherOverlayProps {
  weather: WeatherByDay | undefined;
  width: number;
  height: number;
}

interface Particle {
  x: number;
  y: number;
  speed: number;
  size: number;
  opacity: number;
  drift: number;
}

export default function WeatherOverlay({
  weather,
  width,
  height,
}: WeatherOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !weather) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = width;
    canvas.height = height;

    // Initialize particles for precipitation
    const precipType = weather.precipitation;
    const particleCount =
      precipType === 'snow'
        ? 200
        : precipType === 'rain'
          ? 300
          : precipType === 'sleet'
            ? 150
            : 0;

    if (particlesRef.current.length !== particleCount) {
      particlesRef.current = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        speed: precipType === 'snow'
          ? 0.3 + Math.random() * 0.7
          : 3 + Math.random() * 5,
        size: precipType === 'snow'
          ? 1.5 + Math.random() * 2.5
          : 1 + Math.random(),
        opacity: 0.3 + Math.random() * 0.5,
        drift: precipType === 'snow'
          ? (Math.random() - 0.5) * 0.8
          : weather.wind * 0.02,
      }));
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Fog overlay
      if (weather.fog > 0.05) {
        const fogGrad = ctx.createLinearGradient(0, 0, 0, height);
        fogGrad.addColorStop(0, `rgba(140, 150, 160, ${weather.fog * 0.3})`);
        fogGrad.addColorStop(0.5, `rgba(120, 130, 140, ${weather.fog * 0.4})`);
        fogGrad.addColorStop(1, `rgba(100, 110, 120, ${weather.fog * 0.25})`);
        ctx.fillStyle = fogGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // Day/night shading (winter: short days)
      const sunIntensity = weather.sun_intensity;
      if (sunIntensity < 0.3) {
        ctx.fillStyle = `rgba(5, 8, 20, ${(0.3 - sunIntensity) * 0.5})`;
        ctx.fillRect(0, 0, width, height);
      }

      // Precipitation particles
      for (const p of particlesRef.current) {
        ctx.globalAlpha = p.opacity;

        if (precipType === 'snow') {
          ctx.fillStyle = '#e8e8f0';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();

          p.y += p.speed;
          p.x += p.drift + Math.sin(p.y * 0.01) * 0.3;
        } else if (precipType === 'rain' || precipType === 'sleet') {
          ctx.strokeStyle = precipType === 'rain' ? '#8090b0' : '#a0a8b0';
          ctx.lineWidth = p.size * 0.5;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.drift * 2, p.y + p.speed * 2);
          ctx.stroke();

          p.y += p.speed;
          p.x += p.drift;
        }

        // Wrap around
        if (p.y > height) {
          p.y = -5;
          p.x = Math.random() * width;
        }
        if (p.x > width) p.x = 0;
        if (p.x < 0) p.x = width;
      }

      ctx.globalAlpha = 1;
      animFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [weather, width, height]);

  if (!weather || (weather.precipitation === 'none' && weather.fog < 0.05 && weather.sun_intensity > 0.3)) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 10,
      }}
    />
  );
}
