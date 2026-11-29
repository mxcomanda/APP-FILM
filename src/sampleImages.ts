import { SampleImage } from './types';

/**
 * Imágenes de ejemplo generadas como SVG (data URLs), para probar los
 * filtros sin subir foto propia. Escenas con variedad de color: paisaje,
 * ciudad y retrato.
 */

function svgDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const PAISAJE = `
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2b1a4d"/>
      <stop offset="45%" stop-color="#c94b6d"/>
      <stop offset="75%" stop-color="#f2a65a"/>
      <stop offset="100%" stop-color="#f7d08a"/>
    </linearGradient>
    <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f2a65a"/>
      <stop offset="100%" stop-color="#3b2a63"/>
    </linearGradient>
    <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#fff3c4"/>
      <stop offset="60%" stop-color="#ffd166"/>
      <stop offset="100%" stop-color="#ffd166" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="900" height="600" fill="url(#sky)"/>
  <circle cx="620" cy="330" r="120" fill="url(#sun)"/>
  <circle cx="620" cy="330" r="52" fill="#fff7d6"/>
  <polygon points="0,420 180,240 340,420" fill="#4a2c6d"/>
  <polygon points="220,420 430,190 640,420" fill="#3a2358"/>
  <polygon points="480,420 700,260 900,420" fill="#2c1a45"/>
  <polygon points="180,240 230,300 130,300" fill="#f7d08a" opacity="0.85"/>
  <polygon points="430,190 480,255 380,255" fill="#ffe9a8" opacity="0.9"/>
  <rect y="420" width="900" height="180" fill="url(#lake)"/>
  <rect x="560" y="420" width="120" height="180" fill="#ffd166" opacity="0.35"/>
  <polygon points="0,600 120,470 240,600" fill="#1d1033"/>
  <polygon points="660,600 800,480 900,600" fill="#1d1033"/>
  <circle cx="120" cy="120" r="2" fill="#fff" opacity="0.8"/>
  <circle cx="240" cy="80" r="1.6" fill="#fff" opacity="0.7"/>
  <circle cx="380" cy="150" r="2" fill="#fff" opacity="0.8"/>
  <circle cx="760" cy="90" r="1.8" fill="#fff" opacity="0.7"/>
  <circle cx="840" cy="170" r="2.2" fill="#fff" opacity="0.8"/>
</svg>`;

const CIUDAD = `
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600">
  <defs>
    <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1e2a5a"/>
      <stop offset="55%" stop-color="#7a4a8a"/>
      <stop offset="100%" stop-color="#e8734a"/>
    </linearGradient>
  </defs>
  <rect width="900" height="600" fill="url(#dusk)"/>
  <circle cx="450" cy="430" r="70" fill="#ffcf7d"/>
  <circle cx="450" cy="430" r="46" fill="#ffe9a8"/>
  <g fill="#141c33">
    <rect x="0" y="260" width="120" height="340"/>
    <rect x="140" y="180" width="110" height="420"/>
    <rect x="270" y="300" width="130" height="300"/>
    <rect x="420" y="140" width="120" height="460"/>
    <rect x="560" y="230" width="110" height="370"/>
    <rect x="690" y="320" width="90" height="280"/>
    <rect x="800" y="200" width="100" height="400"/>
  </g>
  <g fill="#ffd166">
    <rect x="20" y="290" width="18" height="24"/><rect x="60" y="290" width="18" height="24"/>
    <rect x="20" y="340" width="18" height="24"/><rect x="80" y="390" width="18" height="24"/>
    <rect x="160" y="210" width="16" height="22"/><rect x="200" y="260" width="16" height="22"/>
    <rect x="160" y="320" width="16" height="22"/><rect x="210" y="380" width="16" height="22"/>
    <rect x="290" y="330" width="18" height="24"/><rect x="340" y="380" width="18" height="24"/>
    <rect x="440" y="170" width="16" height="22"/><rect x="480" y="230" width="16" height="22"/>
    <rect x="440" y="300" width="16" height="22"/><rect x="500" y="360" width="16" height="22"/>
    <rect x="580" y="260" width="16" height="22"/><rect x="620" y="320" width="16" height="22"/>
    <rect x="710" y="350" width="16" height="22"/><rect x="820" y="230" width="16" height="22"/>
    <rect x="860" y="300" width="16" height="22"/><rect x="820" y="380" width="16" height="22"/>
  </g>
  <g fill="#9be7ff" opacity="0.9">
    <rect x="40" y="440" width="18" height="24"/><rect x="180" y="440" width="16" height="22"/>
    <rect x="460" y="430" width="16" height="22"/><rect x="600" y="400" width="16" height="22"/>
  </g>
  <rect y="540" width="900" height="60" fill="#0c1020"/>
  <rect x="0" y="540" width="900" height="4" fill="#e8734a" opacity="0.6"/>
  <g fill="#ffd166"><circle cx="150" cy="570" r="4"/><circle cx="450" cy="570" r="4"/><circle cx="750" cy="570" r="4"/></g>
</svg>`;

const RETRATO = `
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600">
  <defs>
    <radialGradient id="halo" cx="0.5" cy="0.42" r="0.55">
      <stop offset="0%" stop-color="#ffe9a8"/>
      <stop offset="45%" stop-color="#f2a65a"/>
      <stop offset="100%" stop-color="#7a3b5e"/>
    </radialGradient>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3b2a63"/>
      <stop offset="100%" stop-color="#1d1033"/>
    </linearGradient>
  </defs>
  <rect width="900" height="600" fill="url(#bg)"/>
  <circle cx="450" cy="250" r="220" fill="url(#halo)"/>
  <circle cx="450" cy="250" r="150" fill="#ffd166" opacity="0.35"/>
  <g fill="#160b26">
    <ellipse cx="450" cy="225" rx="105" ry="125"/>
    <path d="M450 330 C 360 330 300 400 285 600 L 615 600 C 600 400 540 330 450 330 Z"/>
    <path d="M352 190 C 350 120 390 90 450 90 C 510 90 550 120 548 190 C 548 150 520 130 450 130 C 380 130 352 150 352 190 Z" fill="#160b26"/>
  </g>
  <g fill="#160b26" opacity="0.9">
    <circle cx="415" cy="215" r="7"/><circle cx="485" cy="215" r="7"/>
  </g>
  <path d="M420 285 Q 450 300 480 285" stroke="#160b26" stroke-width="5" fill="none" stroke-linecap="round"/>
  <g stroke="#2c8a6d" stroke-width="6" fill="none" stroke-linecap="round">
    <path d="M120 600 C 120 480 180 450 180 380"/>
    <path d="M180 470 C 150 440 130 430 110 430"/>
    <path d="M180 440 C 210 410 230 400 250 400"/>
  </g>
  <g stroke="#3aa981" stroke-width="6" fill="none" stroke-linecap="round">
    <path d="M780 600 C 780 500 730 470 730 400"/>
    <path d="M730 490 C 760 460 780 450 800 450"/>
    <path d="M730 460 C 700 430 680 420 660 420"/>
  </g>
  <circle cx="180" cy="380" r="14" fill="#e8734a"/>
  <circle cx="730" cy="400" r="14" fill="#f2a65a"/>
  <circle cx="120" cy="430" r="9" fill="#c94b6d"/>
  <circle cx="800" cy="450" r="9" fill="#c94b6d"/>
</svg>`;

export const SAMPLE_IMAGES: SampleImage[] = [
  { id: 'paisaje', name: 'Paisaje', dataUrl: svgDataUrl(PAISAJE) },
  { id: 'ciudad', name: 'Ciudad', dataUrl: svgDataUrl(CIUDAD) },
  { id: 'retrato', name: 'Retrato', dataUrl: svgDataUrl(RETRATO) },
];
