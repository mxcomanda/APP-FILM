import { FilterPreset } from './types';

/**
 * Base de presets de película — versión 1.
 * Los valores de color son aproximaciones al carácter de cada emulsión /
 * simulación (matriz de color, saturación, contraste, temperatura, fade,
 * grano, halación). Se afinan con la investigación exhaustiva de
 * Fuji / Leica / análogos en investigacion-filtros.md.
 */

const IDENTITY = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];

type EngineParams = Partial<
  Pick<
    FilterPreset,
    | 'matrix'
    | 'saturation'
    | 'contrast'
    | 'temperature'
    | 'tint'
    | 'fade'
    | 'highlights'
    | 'shadows'
    | 'vignette'
    | 'exposure'
    | 'halation'
    | 'grainAmount'
    | 'frameBorder'
    | 'shadowTint'
    | 'highlightTint'
  >
>;

function preset(
  id: FilterPreset['id'],
  brand: FilterPreset['brand'],
  brandDisplayName: string,
  accentColor: string,
  type: FilterPreset['type'],
  p: { name: string; subtitle: string; description: string } & EngineParams
): FilterPreset {
  return {
    id,
    brand,
    brandDisplayName,
    accentColor,
    type,
    halation: p.halation ?? 0,
    grainAmount: p.grainAmount ?? 12,
    frameBorder: p.frameBorder ?? 'none',
    matrix: p.matrix ?? IDENTITY,
    saturation: p.saturation ?? 1,
    contrast: p.contrast ?? 0,
    temperature: p.temperature ?? 0,
    tint: p.tint ?? 0,
    fade: p.fade ?? 0,
    highlights: p.highlights ?? 0,
    shadows: p.shadows ?? 0,
    vignette: p.vignette ?? 0,
    exposure: p.exposure ?? 0,
    shadowTint: p.shadowTint ?? [0, 0, 0],
    highlightTint: p.highlightTint ?? [0, 0, 0],
    name: p.name,
    subtitle: p.subtitle,
    description: p.description,
  };
}

export const FILM_PRESETS: FilterPreset[] = [
  // ---------------- FUJIFILM ----------------
  preset('fuji-classic-chrome', 'fujifilm', 'Fujifilm', '#10b981', 'color', {
    name: 'Classic Chrome',
    subtitle: 'Fujifilm · Documental apagado',
    description:
      'Tonos apagados y elegantes con sombras profundas. El favorito documental: colores contenidos, contraste contenido y una frialdad sutil.',
    saturation: 0.82,
    contrast: 8,
    temperature: -4,
    fade: 8,
    grainAmount: 16,
    matrix: [
      [1.02, 0.01, -0.02],
      [-0.01, 1.0, 0.0],
      [0.0, 0.02, 1.03],
    ],
  }),
  preset('fuji-classic-neg', 'fujifilm', 'Fujifilm', '#10b981', 'color', {
    name: 'Classic Neg',
    subtitle: 'Fujifilm · Negativo de los 80',
    description:
      'Luces cálidas y sombras con un toque verdoso, como el negativo de todos los días. Suave, nostálgico y muy fotogénico en retrato.',
    saturation: 0.95,
    contrast: -2,
    temperature: 8,
    tint: -4,
    fade: 10,
    grainAmount: 20,
    // Hipótesis principal (disputada entre fuentes): sombras frías
    // cian-verdosas + luces cálidas. Ver investigacion-filtros.md §6.
    shadowTint: [-0.01, 0.02, 0.01],
    highlightTint: [0.03, 0, 0.01],
    matrix: [
      [1.04, 0.0, -0.01],
      [0.01, 1.01, -0.02],
      [-0.02, 0.01, 0.98],
    ],
  }),
  preset('fuji-velvia', 'fujifilm', 'Fujifilm', '#10b981', 'color', {
    name: 'Velvia 50',
    subtitle: 'Fujifilm · Diapositiva vívida',
    description:
      'La diapositiva de paisaje por excelencia: saturación explosiva, verdes y rojos profundos, contraste alto. Naturaleza en su versión más intensa.',
    saturation: 1.38,
    contrast: 16,
    temperature: 2,
    grainAmount: 8,
    matrix: [
      [1.06, -0.02, -0.02],
      [-0.03, 1.08, -0.03],
      [-0.02, -0.02, 1.05],
    ],
  }),
  preset('fuji-provia', 'fujifilm', 'Fujifilm', '#10b981', 'color', {
    name: 'Provia 100F',
    subtitle: 'Fujifilm · Diapositiva neutra',
    description:
      'Color fiel y limpio, el estándar de la diapositiva profesional. Nítido, equilibrado y sin sorpresas: lo que ves es lo que es.',
    saturation: 1.06,
    contrast: 6,
    grainAmount: 6,
  }),
  preset('fuji-eterna', 'fujifilm', 'Fujifilm', '#10b981', 'color', {
    name: 'Eterna',
    subtitle: 'Fujifilm · Cine apagado',
    description:
      'El look cinematográfico de Fujifilm: saturación baja, negros suaves y pieles delicadas. Pensado para video, hermoso también en foto.',
    saturation: 0.78,
    contrast: -10,
    temperature: 2,
    fade: 14,
    grainAmount: 22,
  }),
  preset('fuji-reala-ace', 'fujifilm', 'Fujifilm', '#10b981', 'color', {
    name: 'Reala Ace',
    subtitle: 'Fujifilm · El nuevo estándar',
    description:
      'El default seguro de Fuji desde 2023: fiel, equilibrado y con carácter en púrpuras y verdes. Uso general, familia y luz mixta.',
    saturation: 1.02,
    contrast: 10,
    highlights: -6,
    shadows: 4,
    grainAmount: 10,
  }),
  preset('fuji-nostalgic-neg', 'fujifilm', 'Fujifilm', '#10b981', 'color', {
    name: 'Nostalgic Neg',
    subtitle: 'Fujifilm · Ámbar de los 70',
    description:
      'La foto impresa de los 70 envejecida: ámbar cálido en sombras y luces, suave y con detalle. Hora dorada, retrato cálido y vida familiar.',
    saturation: 0.9,
    contrast: -4,
    temperature: 12,
    fade: 10,
    grainAmount: 14,
    shadowTint: [0.06, 0.02, -0.03],
    highlightTint: [0.05, 0.01, -0.03],
  }),
  preset('fuji-eterna-bleach', 'fujifilm', 'Fujifilm', '#10b981', 'color', {
    name: 'Eterna Bleach Bypass',
    subtitle: 'Fujifilm · Cine duro desaturado',
    description:
      'Bleach bypass: saturación colapsada, contraste extremo y grano metálico. El look de Salvar al soldado Ryan. Documental industrial y calle dura.',
    saturation: 0.45,
    contrast: 28,
    temperature: -8,
    shadows: -10,
    grainAmount: 30,
  }),
  preset('fuji-astia', 'fujifilm', 'Fujifilm', '#10b981', 'color', {
    name: 'Astia / Soft',
    subtitle: 'Fujifilm · Retrato suave',
    description:
      'La diapositiva de retrato: suave, cálida y con luces protegidas. Piel fiel sin dominante rosa, lo opuesto a Velvia. Bodas, moda y editorial.',
    saturation: 1.05,
    contrast: -6,
    temperature: 5,
    highlights: 6,
    fade: 6,
    grainAmount: 10,
  }),
  preset('fuji-proneg-std', 'fujifilm', 'Fujifilm', '#10b981', 'color', {
    name: 'Pro Neg. Std',
    subtitle: 'Fujifilm · Retrato de estudio',
    description:
      'El retrato profesional de Fuji: paleta suave, rango tonal amplio y la piel más fiel del catálogo. Base plana ideal para graduar.',
    saturation: 0.85,
    contrast: -14,
    shadows: 10,
    fade: 10,
    grainAmount: 12,
  }),
  preset('fuji-proneg-hi', 'fujifilm', 'Fujifilm', '#10b981', 'color', {
    name: 'Pro Neg. Hi',
    subtitle: 'Fujifilm · Retrato con mordiente',
    description:
      'La misma paleta suave de Pro Neg. con más mordiente. Retrato en exterior con luz no controlada, moda y acción.',
    saturation: 0.95,
    contrast: 2,
    shadows: 4,
    grainAmount: 12,
  }),
  preset('fuji-acros-ye', 'fujifilm', 'Fujifilm', '#10b981', 'monochrome', {
    name: 'Acros + Ye',
    subtitle: 'Fujifilm · B&W filtro amarillo',
    description:
      'Acros con filtro amarillo: cielos ligeramente oscurecidos, nubes con separación y piel natural. El B&W todoterreno por defecto.',
    saturation: 0,
    contrast: 14,
    fade: 4,
    grainAmount: 12,
    matrix: [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 0.85],
    ],
  }),
  preset('fuji-acros-r', 'fujifilm', 'Fujifilm', '#10b981', 'monochrome', {
    name: 'Acros + R',
    subtitle: 'Fujifilm · B&W filtro rojo',
    description:
      'Acros con filtro rojo: cielos casi negros y nubes muy marcadas. El look dramático de Ansel Adams. Paisaje B&W y arquitectura.',
    saturation: 0,
    contrast: 18,
    fade: 4,
    grainAmount: 12,
    matrix: [
      [1, 0, 0],
      [0, 0.75, 0],
      [0, 0, 0.45],
    ],
  }),
  preset('fuji-acros-g', 'fujifilm', 'Fujifilm', '#10b981', 'monochrome', {
    name: 'Acros + G',
    subtitle: 'Fujifilm · B&W filtro verde',
    description:
      'Acros con filtro verde: piel más suave y follaje aclarado. Retrato B&W y naturaleza con follaje.',
    saturation: 0,
    contrast: 12,
    fade: 4,
    grainAmount: 12,
    matrix: [
      [0.8, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ],
  }),
  preset('fuji-monochrome', 'fujifilm', 'Fujifilm', '#10b981', 'monochrome', {
    name: 'Monochrome',
    subtitle: 'Fujifilm · B&W neutro',
    description:
      'Una Provia despojada de color: tonalidad directa y clínica, base neutra para recetas B&W.',
    saturation: 0,
    contrast: 6,
    grainAmount: 14,
  }),
  preset('fuji-sepia', 'fujifilm', 'Fujifilm', '#10b981', 'monochrome', {
    name: 'Sepia',
    subtitle: 'Fujifilm · Virado clásico',
    description:
      'El virado a sepia de la plata: marrón rojizo en toda la imagen. Retrato de archivo y vintage.',
    saturation: 0,
    contrast: 6,
    grainAmount: 14,
    shadowTint: [0.09, 0.03, -0.05],
    highlightTint: [0.09, 0.03, -0.05],
  }),
  preset('fuji-acros', 'fujifilm', 'Fujifilm', '#10b981', 'monochrome', {
    name: 'Acros',
    subtitle: 'Fujifilm · B&W de grano fino',
    description:
      'Blanco y negro de grano finísimo y gradación rica. Negros profundos sin empastar y luces con detalle: el B&W más elegante de Fuji.',
    saturation: 0,
    contrast: 12,
    fade: 4,
    grainAmount: 12,
  }),

  // ---------------- LEICA ----------------
  preset('leica-classic', 'leica', 'Leica', '#ef4444', 'color', {
    name: 'Leica Classic',
    subtitle: 'Leica · Analógico y cinematográfico',
    description:
      'El look analógico de Leica: saturación suave, contraste alto y colores cálidos ligeramente lavados. Cine clásico en una foto. Calle, documental y travel.',
    saturation: 0.88,
    contrast: 12,
    temperature: 10,
    fade: 12,
    grainAmount: 14,
    shadowTint: [0, 0.02, -0.01],
  }),
  preset('leica-contemporary', 'leica', 'Leica', '#ef4444', 'color', {
    name: 'Leica Contemporary',
    subtitle: 'Leica · Piel natural',
    description:
      'El mejor Leica para piel natural: colores naturales, sombras claras y transiciones suaves de medios tonos a luces. Retrato, familia y boda.',
    saturation: 1.0,
    contrast: -4,
    tint: 3,
    shadows: 8,
    grainAmount: 10,
  }),
  preset('leica-m9-ccd', 'leica', 'Leica', '#ef4444', 'color', {
    name: 'Leica M9 CCD',
    subtitle: 'Leica · El Kodachrome digital',
    description:
      'El carácter del sensor CCD de la M9: cálido, con rojos con punch y una profundidad casi de diapositiva. El color Leica más buscado.',
    saturation: 1.15,
    contrast: 8,
    temperature: 8,
    grainAmount: 10,
    matrix: [
      [1.06, -0.01, -0.02],
      [0, 1.02, -0.01],
      [-0.02, 0, 1.0],
    ],
  }),
  preset('leica-monochrom-sensor', 'leica', 'Leica', '#ef4444', 'monochrome', {
    name: 'Leica Monochrom',
    subtitle: 'Leica · B&W de sensor dedicado',
    description:
      'El B&W del sensor Monochrom: microdetalle, gradación larga y grano fílmico que crece con el ISO. El blanco y negro más puro de Leica.',
    saturation: 0,
    contrast: 10,
    grainAmount: 20,
  }),
  preset('leica-standard', 'leica', 'Leica', '#ef4444', 'color', {
    name: 'Leica Standard',
    subtitle: 'Leica · Referencia equilibrada',
    description:
      'El perfil de referencia de Leica: equilibrado, fiel y con piel natural. El punto de partida para todo.',
    saturation: 1.0,
    contrast: 2,
    grainAmount: 6,
  }),
  preset('leica-vivid', 'leica', 'Leica', '#ef4444', 'color', {
    name: 'Leica Vivid',
    subtitle: 'Leica · Color vivo',
    description:
      'Colores vivos sin llegar a lo chillón. Viaje, calle y paisaje con luz dura, con impacto directo del JPEG.',
    saturation: 1.25,
    contrast: 8,
    grainAmount: 6,
  }),
  preset('leica-natural', 'leica', 'Leica', '#ef4444', 'color', {
    name: 'Leica Natural',
    subtitle: 'Leica · Suave y fiel',
    description:
      'El más apagado y fiel de los Core: sombras abiertas y luces suaves. Ideal como base para retocar después.',
    saturation: 0.9,
    contrast: -6,
    shadows: 6,
    grainAmount: 6,
  }),
  preset('leica-brass', 'leica', 'Leica', '#ef4444', 'color', {
    name: 'Leica Brass',
    subtitle: 'Leica · Hora dorada',
    description:
      'Baña la imagen en el brillo cálido de la hora dorada, con énfasis en medios tonos y luces. Golden hour, retrato cálido e interiores.',
    saturation: 1.1,
    contrast: 4,
    temperature: 14,
    grainAmount: 12,
    highlightTint: [0.05, 0.01, -0.03],
  }),
  preset('leica-teal', 'leica', 'Leica', '#ef4444', 'color', {
    name: 'Leica Teal',
    subtitle: 'Leica · Teal and orange',
    description:
      'Estética teal-and-orange cinematográfica: sombras azul-verdosas y luces cálidas en contraste. Ciudad de noche, paisaje y moda nocturna.',
    saturation: 1.05,
    contrast: 6,
    temperature: -10,
    grainAmount: 10,
    shadowTint: [-0.04, 0.02, 0.05],
    highlightTint: [0.04, 0, -0.02],
  }),
  preset('leica-greg-williams', 'leica', 'Leica', '#ef4444', 'monochrome', {
    name: 'Greg Williams',
    subtitle: 'Leica · B&W Tri-X cálido',
    description:
      'El Artist Look de Greg Williams: B&W cálido con grano estilo Tri-X, como los escaneos de su M6 de los 90. Retrato íntimo y documental.',
    saturation: 0,
    contrast: 12,
    grainAmount: 35,
    shadowTint: [0.05, 0.02, -0.03],
    highlightTint: [0.03, 0.01, -0.02],
  }),
  preset('leica-monochrom', 'leica', 'Leica', '#ef4444', 'monochrome', {
    name: 'Leica Monochrome HC',
    subtitle: 'Leica · B&W de alto contraste',
    description:
      'Blanco y negro de alto contraste con negros absolutos. Dramático, gráfico y sin concesiones: el carácter Monochrom.',
    saturation: 0,
    contrast: 22,
    grainAmount: 18,
  }),

  // ---------------- HASSELBLAD ----------------
  preset('hasselblad-hncs', 'hasselblad', 'Hasselblad', '#f59e0b', 'color', {
    name: 'HNCS Natural',
    subtitle: 'Hasselblad · Color natural',
    description:
      'El color natural de Hasselblad: fiel, limpio y sereno. Sin exageraciones, con una fidelidad que deja respirar a la imagen.',
    saturation: 1.0,
    contrast: 2,
    grainAmount: 5,
  }),

  // ---------------- KODAK ----------------
  preset('kodak-portra160', 'kodak', 'Kodak', '#eab308', 'color', {
    name: 'Portra 160',
    subtitle: 'Kodak · La más fiel en piel',
    description:
      'La Portra más fiel en piel: suave, cremosa y con el grano más fino de la familia. Retrato de estudio y luz controlada.',
    saturation: 0.9,
    contrast: -6,
    temperature: 8,
    fade: 14,
    grainAmount: 18,
  }),
  preset('kodak-portra800', 'kodak', 'Kodak', '#eab308', 'color', {
    name: 'Portra 800',
    subtitle: 'Kodak · Portra de poca luz',
    description:
      'La Portra de poca luz: cálida y suave, con grano visible que le da carácter. Interiores, atardecer y reportaje nocturno.',
    saturation: 0.95,
    contrast: -2,
    temperature: 8,
    fade: 10,
    grainAmount: 30,
  }),
  preset('kodak-portra400', 'kodak', 'Kodak', '#eab308', 'color', {
    name: 'Portra 400',
    subtitle: 'Kodak · Retrato cálido',
    description:
      'El retrato por excelencia: pieles cálidas y cremosas, contraste suave y colores pastel. La emulsión favorita de los fotógrafos de boda.',
    saturation: 0.95,
    contrast: -4,
    temperature: 10,
    fade: 12,
    grainAmount: 24,
    shadowTint: [0.02, 0, -0.02],
    highlightTint: [0.03, 0.01, -0.02],
    matrix: [
      [1.04, 0.0, -0.02],
      [0.01, 1.0, -0.01],
      [-0.02, 0.01, 0.97],
    ],
  }),
  preset('fuji-superia400', 'fujifilm', 'Fujifilm', '#10b981', 'color', {
    name: 'Superia 400',
    subtitle: 'Fujifilm · Frío con crossover',
    description:
      'El negativo de consumo de Fuji: frío, con crossover cian-verde en sombras. Es la base real de Classic Neg. Calle y álbum familiar de los 90.',
    saturation: 1.1,
    contrast: 6,
    temperature: -6,
    grainAmount: 25,
    shadowTint: [-0.02, 0.03, 0.02],
  }),
  preset('fuji-pro400h', 'fujifilm', 'Fujifilm', '#10b981', 'color', {
    name: 'Pro 400H',
    subtitle: 'Fujifilm · Boda pastel',
    description:
      'La boda pastel de Fuji (descatalogada): cian-verde suave, luces aireadas y piel luminosa. Bodas y retrato luminoso.',
    saturation: 0.9,
    contrast: -8,
    temperature: -2,
    highlights: 8,
    fade: 12,
    grainAmount: 18,
    shadowTint: [-0.02, 0.03, 0.01],
  }),
  preset('kodak-gold200', 'kodak', 'Kodak', '#eab308', 'color', {
    name: 'Gold 200',
    subtitle: 'Kodak · Dorado veraniego',
    description:
      'Amarillos dorados y cálidos de verano americano. Saturado, soleado y un poco nostálgico: la foto familiar de los 90.',
    saturation: 1.15,
    contrast: 5,
    temperature: 12,
    grainAmount: 22,
    matrix: [
      [1.05, 0.0, -0.03],
      [0.0, 1.02, -0.02],
      [-0.03, 0.0, 0.96],
    ],
  }),
  preset('kodak-trix400', 'kodak', 'Kodak', '#eab308', 'monochrome', {
    name: 'Tri-X 400',
    subtitle: 'Kodak · B&W con grano',
    description:
      'El blanco y negro del fotoperiodismo: grano visible y marcado, contraste con carácter y una textura inconfundible.',
    saturation: 0,
    contrast: 15,
    grainAmount: 35,
  }),
  preset('kodak-kodachrome', 'kodak', 'Kodak', '#eab308', 'color', {
    name: 'Kodachrome 64',
    subtitle: 'Kodak · Rojos legendarios',
    description:
      'Rojos y amarillos profundos, saturación rica y un contraste con firma. La diapositiva que definió el color del siglo XX.',
    saturation: 1.25,
    contrast: 10,
    temperature: 5,
    grainAmount: 10,
    matrix: [
      [1.08, -0.02, -0.03],
      [-0.02, 1.03, -0.02],
      [-0.03, -0.01, 1.02],
    ],
  }),
  preset('kodak-ektar', 'kodak', 'Kodak', '#eab308', 'color', {
    name: 'Ektar 100',
    subtitle: 'Kodak · El más vívido',
    description:
      'El negativo en color más saturado de Kodak con grano finísimo. Colores que saltan de la foto, nítidos y limpios.',
    saturation: 1.3,
    contrast: 12,
    grainAmount: 6,
    matrix: [
      [1.05, -0.01, -0.02],
      [-0.02, 1.06, -0.02],
      [-0.01, -0.02, 1.04],
    ],
  }),

  // ---------------- CINESTILL ----------------
  preset('cinestill-800t', 'cinestill', 'CineStill', '#f472b6', 'color', {
    name: 'CineStill 800T',
    subtitle: 'CineStill · Tungsteno nocturno',
    description:
      'Película de cine para tungsteno: sombras azuladas, luces cálidas y la famosa halación roja en las luces nocturnas.',
    saturation: 1.1,
    contrast: 6,
    temperature: -16,
    tint: 6,
    halation: 60,
    grainAmount: 30,
    shadows: 6,
  }),

  // ---------------- POLAROID ----------------
  preset('cinestill-400d', 'cinestill', 'CineStill', '#f472b6', 'color', {
    name: 'CineStill 400D',
    subtitle: 'CineStill · El más versátil',
    description:
      'El CineStill de luz de día más versátil: cálido, con halación suave y grano presente. Calle, retrato y luz mixta.',
    saturation: 1.05,
    contrast: 4,
    temperature: -4,
    halation: 25,
    grainAmount: 22,
  }),
  preset('cinestill-50d', 'cinestill', 'CineStill', '#f472b6', 'color', {
    name: 'CineStill 50D',
    subtitle: 'CineStill · El más fino',
    description:
      'El CineStill más fino y limpio: color de cine con grano casi invisible y halación leve. Paisaje y luz de día cuidada.',
    saturation: 1.1,
    contrast: 8,
    halation: 10,
    grainAmount: 6,
  }),
  preset('polaroid-600', 'polaroid', 'Polaroid', '#a78bfa', 'color', {
    name: 'Polaroid 600',
    subtitle: 'Polaroid · Instantánea suave',
    description:
      'Suave, lavado y cálido, con el marco blanco instantáneo. La foto que se revela en la mano y huele a química.',
    saturation: 0.9,
    contrast: -10,
    temperature: 6,
    fade: 20,
    grainAmount: 25,
    frameBorder: 'polaroid',
  }),

  // ---------------- ILFORD & AGFA ----------------
  preset('ilford-hp5', 'ilford_others', 'Ilford & Agfa', '#e2e8f0', 'monochrome', {
    name: 'Ilford HP5 Plus',
    subtitle: 'Ilford · B&W de grano fuerte',
    description:
      'Blanco y negro clásico de grano generoso y contraste con nervio. El caballo de batalla del cuarto oscuro.',
    saturation: 0,
    contrast: 10,
    grainAmount: 40,
  }),
  preset('agfa-vista', 'ilford_others', 'Ilford & Agfa', '#e2e8f0', 'color', {
    name: 'Agfa Vista 200',
    subtitle: 'Agfa · Frío y saturado',
    description:
      'Color frío y saturado, con azules intensos y un contraste directo. El negativo europeo de todos los días.',
    saturation: 1.2,
    contrast: 8,
    temperature: -8,
    grainAmount: 20,
    matrix: [
      [0.98, 0.0, 0.02],
      [-0.01, 1.02, 0.0],
      [0.02, 0.0, 1.05],
    ],
  }),
];
