import { FilterPreset, ImageAdjustments } from './types';

/** Lado más largo máximo del lienzo (rendimiento del loop por píxel). */
const MAX_SIDE = 1600;

/**
 * Renderiza la imagen con el preset + ajustes en el canvas.
 *
 * splitPos (0..100): porcentaje del ancho que muestra la versión filtrada;
 * el resto muestra la imagen original. 100 = filtro completo.
 */
export function renderFilterToCanvas(
  image: HTMLImageElement,
  canvas: HTMLCanvasElement,
  preset: FilterPreset,
  adjustments: ImageAdjustments,
  splitPos: number
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // --- Dimensiones (con límite de rendimiento) ---
  const scale = Math.min(1, MAX_SIDE / Math.max(image.naturalWidth, image.naturalHeight));
  const photoW = Math.max(1, Math.round(image.naturalWidth * scale));
  const photoH = Math.max(1, Math.round(image.naturalHeight * scale));

  const isPolaroid = preset.frameBorder === 'polaroid';
  const border = isPolaroid ? Math.round(photoW * 0.06) : 0;
  const bottomBorder = isPolaroid ? Math.round(photoW * 0.18) : 0;

  canvas.width = photoW + border * 2;
  canvas.height = photoH + border + bottomBorder;

  // --- Imagen original a un lienzo offscreen ---
  const off = document.createElement('canvas');
  off.width = photoW;
  off.height = photoH;
  const offCtx = off.getContext('2d', { willReadFrequently: true });
  if (!offCtx) return;
  offCtx.drawImage(image, 0, 0, photoW, photoH);
  const src = offCtx.getImageData(0, 0, photoW, photoH);
  const srcData = src.data;

  const out = ctx.createImageData(photoW, photoH);
  const outData = out.data;

  // --- Parámetros combinados (preset + ajustes del usuario) ---
  const exposure = preset.exposure + adjustments.exposure;
  const contrast = preset.contrast + adjustments.contrast;
  const saturation = Math.max(0, preset.saturation + adjustments.saturation / 100);
  const temperature = preset.temperature + adjustments.temperature;
  const tint = preset.tint + adjustments.tint;
  const highlights = preset.highlights + adjustments.highlights;
  const shadows = preset.shadows + adjustments.shadows;
  const fade = Math.min(50, Math.max(0, preset.fade + adjustments.fade));
  const grain = Math.min(100, Math.max(0, preset.grainAmount + adjustments.grainAmount));
  const vignette = Math.min(100, Math.max(0, preset.vignette + adjustments.vignette));
  const halation = Math.min(100, Math.max(0, preset.halation + adjustments.halation));
  const intensity = Math.min(100, Math.max(0, adjustments.intensity)) / 100;

  const evFactor = Math.pow(2, (exposure / 50) * 1.5);
  const contrastFactor = 1 + (contrast / 50) * 0.6;
  const tempR = (temperature / 50) * 0.10;
  const tempB = -(temperature / 50) * 0.10;
  const tintG = (tint / 50) * 0.08;
  const fadeF = fade / 100;
  const grainAmp = (grain / 100) * 28;
  const halF = halation / 100;
  const m = preset.matrix;

  const splitX = Math.round((photoW * Math.min(100, Math.max(0, splitPos))) / 100);
  const cx = photoW / 2;
  const cy = photoH / 2;
  const maxDist = Math.sqrt(cx * cx + cy * cy);

  for (let y = 0; y < photoH; y++) {
    for (let x = 0; x < photoW; x++) {
      const i = (y * photoW + x) * 4;
      let r = srcData[i] / 255;
      let g = srcData[i + 1] / 255;
      let b = srcData[i + 2] / 255;
      const or = r;
      const og = g;
      const ob = b;

      if (x < splitX) {
        // 1) Exposición
        r *= evFactor;
        g *= evFactor;
        b *= evFactor;

        // 2) Temperatura / matiz
        r += tempR;
        g += tintG;
        b += tempB;

        // 3) Matriz de color del preset
        const mr = m[0][0] * r + m[0][1] * g + m[0][2] * b;
        const mg = m[1][0] * r + m[1][1] * g + m[1][2] * b;
        const mb = m[2][0] * r + m[2][1] * g + m[2][2] * b;
        r = mr;
        g = mg;
        b = mb;

        // 4) Monocromo (luminancia Rec.709)
        if (preset.type === 'monochrome') {
          const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
          r = lum;
          g = lum;
          b = lum;
        }

        // 5) Saturación
        const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        r = lum + (r - lum) * saturation;
        g = lum + (g - lum) * saturation;
        b = lum + (b - lum) * saturation;

        // 6) Contraste (pivote 0.5)
        r = (r - 0.5) * contrastFactor + 0.5;
        g = (g - 0.5) * contrastFactor + 0.5;
        b = (b - 0.5) * contrastFactor + 0.5;

        // 7) Luces / sombras según luminancia
        const l2 = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        const hiW = smoothstep(0.5, 0.9, l2) * (highlights / 50) * 0.35;
        const shW = (1 - smoothstep(0.1, 0.5, l2)) * (shadows / 50) * 0.35;
        r += hiW + shW;
        g += hiW + shW;
        b += hiW + shW;

        // 8) Fade mate: acerca hacia gris medio
        r = r * (1 - fadeF) + 0.42 * fadeF;
        g = g * (1 - fadeF) + 0.42 * fadeF;
        b = b * (1 - fadeF) + 0.42 * fadeF;

        // 8b) Split-toning: tinte de sombras y de luces por separado
        const l4 = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        const shMask = 1 - smoothstep(0.08, 0.45, l4);
        const hiMask = smoothstep(0.55, 0.92, l4);
        r += preset.shadowTint[0] * shMask + preset.highlightTint[0] * hiMask;
        g += preset.shadowTint[1] * shMask + preset.highlightTint[1] * hiMask;
        b += preset.shadowTint[2] * shMask + preset.highlightTint[2] * hiMask;

        // 9) Intensidad: mezcla con el original
        r = or + (r - or) * intensity;
        g = og + (g - og) * intensity;
        b = ob + (b - ob) * intensity;

        // 10) Halación roja en luces (estilo CineStill)
        if (halF > 0) {
          const l3 = 0.2126 * r + 0.7152 * g + 0.0722 * b;
          const glow = Math.max(0, l3 - 0.62) * halF * 0.9;
          r = Math.min(1, r + glow);
          g = Math.max(0, g - glow * 0.25);
          b = Math.max(0, b - glow * 0.35);
        }

        // 11) Grano analógico
        if (grainAmp > 0) {
          const n = (Math.random() - 0.5) * 2 * (grainAmp / 255);
          r += n;
          g += n;
          b += n;
        }

        // 12) Viñeteado
        if (vignette > 0) {
          const dx = (x - cx) / maxDist;
          const dy = (y - cy) / maxDist;
          const d = Math.sqrt(dx * dx + dy * dy);
          const v = 1 - (vignette / 100) * 0.55 * Math.pow(d, 2.2);
          r *= v;
          g *= v;
          b *= v;
        }
      }

      outData[i] = clamp255(r);
      outData[i + 1] = clamp255(g);
      outData[i + 2] = clamp255(b);
      outData[i + 3] = 255;
    }
  }

  // --- Composición final (con marco Polaroid si aplica) ---
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.putImageData(out, border, border);
}

function clamp255(v: number): number {
  if (v <= 0) return 0;
  if (v >= 1) return 255;
  return Math.round(v * 255);
}

function smoothstep(a: number, b: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}
