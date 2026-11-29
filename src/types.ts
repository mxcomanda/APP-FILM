export type BrandCategory =
  | 'fujifilm'
  | 'leica'
  | 'hasselblad'
  | 'kodak'
  | 'cinestill'
  | 'polaroid'
  | 'ilford_others';

export interface ImageAdjustments {
  /** EV en pasos de -50..50 (se mapea a ±1.5 EV) */
  exposure: number;
  /** -50..50 */
  contrast: number;
  /** -50..50, se suma a la saturación base del preset */
  saturation: number;
  /** -50..50 (frío / cálido) */
  temperature: number;
  /** -50..50 (verde / magenta) */
  tint: number;
  /** -50..50 */
  highlights: number;
  /** -50..50 */
  shadows: number;
  /** 0..50, lavado mate de sombras */
  fade: number;
  /** 0..100, grano analógico */
  grainAmount: number;
  /** 0..100, viñeteado óptico */
  vignette: number;
  /** 0..100, halación roja estilo CineStill */
  halation: number;
  /** 0..100, intensidad del filtro aplicado */
  intensity: number;
}

/**
 * Un preset de película: parámetros de color que el motor de canvas
 * (canvasEngine.ts) aplica por píxel, más metadatos para la UI.
 */
export interface FilterPreset {
  id: string;
  name: string;
  brand: BrandCategory;
  brandDisplayName: string;
  subtitle: string;
  description: string;
  /** Color de acento de la marca en la UI */
  accentColor: string;
  type: 'color' | 'monochrome';
  /** Halación roja por defecto (0..100) */
  halation: number;
  /** Grano por defecto (0..100) */
  grainAmount: number;
  /** Marco especial al exportar (p. ej. Polaroid) */
  frameBorder?: 'polaroid' | 'none';

  // --- Parámetros del motor de color ---
  /** Matriz de color 3x3 (filas R, G, B) aplicada sobre RGB normalizado */
  matrix: number[][];
  /** Multiplicador de saturación (1 = neutro) */
  saturation: number;
  /** -50..50 */
  contrast: number;
  /** -50..50 */
  temperature: number;
  /** -50..50 */
  tint: number;
  /** 0..50, lavado mate */
  fade: number;
  /** -50..50 */
  highlights: number;
  /** -50..50 */
  shadows: number;
  /** 0..100 */
  vignette: number;
  /** -50..50 */
  exposure: number;
  /**
   * Split-toning: tinte de sombras y de luces por separado, como [R, G, B]
   * en rango aprox. -0.15..0.15. Es el rasgo que define a Classic Neg.,
   * Superia, Portra, Teal, Bleach o Polaroid.
   */
  shadowTint: [number, number, number];
  highlightTint: [number, number, number];
}

export interface SampleImage {
  id: string;
  name: string;
  dataUrl: string;
}
