import type { Side, UnitType } from '../types';

// Deterministic hash from string
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

// Extract short code from emblem seed (e.g., "AXIS-6A" -> "6A", "SOV-62A" -> "62A")
function getShortCode(emblemSeed: string): string {
  const parts = emblemSeed.split('-');
  return parts[parts.length - 1];
}

// NATO-style unit type symbol paths
function getUnitTypeSymbol(unitType: UnitType): string {
  switch (unitType) {
    case 'Division':
      // X symbol (division)
      return `<line x1="14" y1="4" x2="22" y2="12" stroke="currentColor" stroke-width="1.5"/>
              <line x1="22" y1="4" x2="14" y2="12" stroke="currentColor" stroke-width="1.5"/>`;
    case 'Corps':
      // XX symbol (corps)
      return `<line x1="10" y1="4" x2="16" y2="12" stroke="currentColor" stroke-width="1.5"/>
              <line x1="16" y1="4" x2="10" y2="12" stroke="currentColor" stroke-width="1.5"/>
              <line x1="20" y1="4" x2="26" y2="12" stroke="currentColor" stroke-width="1.5"/>
              <line x1="26" y1="4" x2="20" y2="12" stroke="currentColor" stroke-width="1.5"/>`;
    case 'Army':
    case 'Front':
      // XXX symbol (army)
      return `<line x1="7" y1="4" x2="12" y2="12" stroke="currentColor" stroke-width="1.5"/>
              <line x1="12" y1="4" x2="7" y2="12" stroke="currentColor" stroke-width="1.5"/>
              <line x1="15" y1="4" x2="20" y2="12" stroke="currentColor" stroke-width="1.5"/>
              <line x1="20" y1="4" x2="15" y2="12" stroke="currentColor" stroke-width="1.5"/>
              <line x1="23" y1="4" x2="28" y2="12" stroke="currentColor" stroke-width="1.5"/>
              <line x1="28" y1="4" x2="23" y2="12" stroke="currentColor" stroke-width="1.5"/>`;
    case 'Brigade':
      // Single dot (brigade)
      return `<circle cx="18" cy="8" r="2.5" fill="currentColor"/>`;
    case 'Regiment':
      // III symbol
      return `<line x1="12" y1="4" x2="12" y2="12" stroke="currentColor" stroke-width="1.5"/>
              <line x1="18" y1="4" x2="18" y2="12" stroke="currentColor" stroke-width="1.5"/>
              <line x1="24" y1="4" x2="24" y2="12" stroke="currentColor" stroke-width="1.5"/>`;
    case 'Air':
      // Wing symbol
      return `<path d="M10 8 L18 4 L26 8 L18 6 Z" fill="currentColor"/>`;
    case 'Flak':
      // AA symbol
      return `<path d="M14 12 L18 4 L22 12" stroke="currentColor" stroke-width="1.5" fill="none"/>
              <line x1="15" y1="9" x2="21" y2="9" stroke="currentColor" stroke-width="1"/>`;
    default:
      return '';
  }
}

// Inner unit-function symbol (infantry, armor, etc.)
function getInnerSymbol(emblemSeed: string, unitType: UnitType): string {
  const seed = emblemSeed.toUpperCase();
  const y = 24;

  if (seed.includes('PZ') || seed.includes('TB')) {
    // Armor: oval/diamond
    return `<ellipse cx="18" cy="${y}" rx="8" ry="5" stroke="currentColor" stroke-width="1.2" fill="none"/>
            <line x1="10" y1="${y}" x2="26" y2="${y}" stroke="currentColor" stroke-width="0.8"/>`;
  }
  if (seed.includes('MOT')) {
    // Motorized: infantry with wheel
    return `<line x1="12" y1="${y - 4}" x2="24" y2="${y + 4}" stroke="currentColor" stroke-width="1.2"/>
            <line x1="24" y1="${y - 4}" x2="12" y2="${y + 4}" stroke="currentColor" stroke-width="1.2"/>
            <circle cx="18" cy="${y + 7}" r="2" stroke="currentColor" stroke-width="0.8" fill="none"/>`;
  }
  if (seed.includes('CAV')) {
    // Cavalry: diagonal line
    return `<line x1="10" y1="${y + 5}" x2="26" y2="${y - 5}" stroke="currentColor" stroke-width="1.5"/>`;
  }
  if (seed.includes('NAV')) {
    // Naval: anchor-like
    return `<line x1="18" y1="${y - 5}" x2="18" y2="${y + 5}" stroke="currentColor" stroke-width="1.2"/>
            <path d="M12 ${y + 3} Q18 ${y + 7} 24 ${y + 3}" stroke="currentColor" stroke-width="1" fill="none"/>
            <line x1="14" y1="${y - 3}" x2="22" y2="${y - 3}" stroke="currentColor" stroke-width="1"/>`;
  }
  if (seed.includes('JG') || seed.includes('JAGER')) {
    // Jäger/light infantry: diagonal cross, thinner
    return `<line x1="12" y1="${y - 4}" x2="24" y2="${y + 4}" stroke="currentColor" stroke-width="1"/>
            <line x1="24" y1="${y - 4}" x2="12" y2="${y + 4}" stroke="currentColor" stroke-width="1"/>
            <circle cx="18" cy="${y}" r="1.5" fill="currentColor"/>`;
  }
  if (unitType === 'Air') {
    return `<path d="M10 ${y} Q18 ${y - 6} 26 ${y}" stroke="currentColor" stroke-width="1.2" fill="none"/>
            <path d="M10 ${y} Q18 ${y + 6} 26 ${y}" stroke="currentColor" stroke-width="1.2" fill="none"/>`;
  }
  if (unitType === 'Flak') {
    return `<line x1="18" y1="${y - 5}" x2="18" y2="${y + 5}" stroke="currentColor" stroke-width="1.2"/>
            <line x1="13" y1="${y}" x2="23" y2="${y}" stroke="currentColor" stroke-width="1.2"/>
            <circle cx="18" cy="${y - 5}" r="1.5" fill="currentColor"/>`;
  }

  // Default: infantry crossed lines
  return `<line x1="12" y1="${y - 4}" x2="24" y2="${y + 4}" stroke="currentColor" stroke-width="1.2"/>
          <line x1="24" y1="${y - 4}" x2="12" y2="${y + 4}" stroke="currentColor" stroke-width="1.2"/>`;
}

// Decorative pattern based on hash
function getDecoPattern(hash: number): string {
  const patternIdx = hash % 4;
  switch (patternIdx) {
    case 0:
      // Corner marks
      return `<line x1="1" y1="1" x2="5" y2="1" stroke="currentColor" stroke-width="0.5" opacity="0.3"/>
              <line x1="1" y1="1" x2="1" y2="5" stroke="currentColor" stroke-width="0.5" opacity="0.3"/>
              <line x1="35" y1="1" x2="31" y2="1" stroke="currentColor" stroke-width="0.5" opacity="0.3"/>
              <line x1="35" y1="1" x2="35" y2="5" stroke="currentColor" stroke-width="0.5" opacity="0.3"/>`;
    case 1:
      // Horizontal stripes
      return `<line x1="2" y1="35" x2="34" y2="35" stroke="currentColor" stroke-width="0.5" opacity="0.2"/>
              <line x1="2" y1="37" x2="34" y2="37" stroke="currentColor" stroke-width="0.5" opacity="0.15"/>`;
    case 2:
      // Dots in corners
      return `<circle cx="3" cy="3" r="1" fill="currentColor" opacity="0.2"/>
              <circle cx="33" cy="3" r="1" fill="currentColor" opacity="0.2"/>`;
    default:
      return '';
  }
}

export interface EmblemOptions {
  size?: number;
  highlighted?: boolean;
}

export function generateEmblemSvg(
  emblemSeed: string,
  side: Side,
  unitType: UnitType,
  options: EmblemOptions = {}
): string {
  const { size = 36, highlighted = false } = options;
  const hash = hashString(emblemSeed);

  // Side colors — vintage parchment-compatible palette
  const sideColors = {
    Axis: {
      bg: highlighted ? '#5a2020' : '#3a1a1a',
      border: highlighted ? '#a83030' : '#6a2020',
      text: '#e8d0c8',
      accent: '#8a3030',
    },
    Soviet: {
      bg: highlighted ? '#1a2a4a' : '#141e32',
      border: highlighted ? '#3a5a8a' : '#1a3060',
      text: '#d0d8e8',
      accent: '#2a4a7a',
    },
  };

  const colors = sideColors[side];
  const shortCode = getShortCode(emblemSeed);
  const typeSymbol = getUnitTypeSymbol(unitType);
  const innerSymbol = getInnerSymbol(emblemSeed, unitType);
  const decoPattern = getDecoPattern(hash);

  // Font size based on code length
  const fontSize = shortCode.length > 4 ? 6 : shortCode.length > 3 ? 7 : 8;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 36 40">
  <defs>
    <filter id="glow-${hash}">
      <feGaussianBlur stdDeviation="1" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <!-- Background -->
  <rect x="0.5" y="0.5" width="35" height="39" rx="2" ry="2"
        fill="${colors.bg}" stroke="${colors.border}" stroke-width="${highlighted ? 2 : 1}"/>
  <!-- Side stripe -->
  <rect x="0.5" y="0.5" width="3" height="39" rx="1" fill="${colors.accent}" opacity="0.4"/>
  <!-- Unit type indicator (top) -->
  <g color="${colors.text}" opacity="0.85">
    ${typeSymbol}
  </g>
  <!-- Separator line -->
  <line x1="4" y1="14" x2="32" y2="14" stroke="${colors.border}" stroke-width="0.5"/>
  <!-- Inner symbol -->
  <g color="${colors.text}" opacity="0.7">
    ${innerSymbol}
  </g>
  <!-- Short code label -->
  <text x="18" y="38" text-anchor="middle" font-family="monospace" font-size="${fontSize}"
        font-weight="bold" fill="${colors.text}" ${highlighted ? `filter="url(#glow-${hash})"` : ''}>
    ${shortCode}
  </text>
  <!-- Decorative pattern -->
  <g color="${colors.accent}">
    ${decoPattern}
  </g>
</svg>`;
}

// Convert SVG string to data URL for use in deck.gl icons
const emblemCache = new Map<string, string>();

export function getEmblemDataUrl(
  emblemSeed: string,
  side: Side,
  unitType: UnitType,
  highlighted = false
): string {
  const key = `${emblemSeed}-${highlighted}`;
  if (emblemCache.has(key)) {
    return emblemCache.get(key)!;
  }

  const svg = generateEmblemSvg(emblemSeed, side, unitType, { highlighted });
  const encoded = btoa(unescape(encodeURIComponent(svg)));
  const url = `data:image/svg+xml;base64,${encoded}`;
  emblemCache.set(key, url);
  return url;
}

// Create an Image element for deck.gl IconLayer
export function createEmblemImage(
  emblemSeed: string,
  side: Side,
  unitType: UnitType,
  highlighted = false
): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = getEmblemDataUrl(emblemSeed, side, unitType, highlighted);
  });
}
