# Film Craft Studio

Simulador de carretes de cine en el navegador: aplica a tus fotos el color de
Fujifilm, Leica, Hasselblad, Kodak, CineStill, Polaroid e Ilford, con ajustes
analógicos en tiempo real (exposición, contraste, temperatura, grano,
halación, viñeteado, split-toning) y comparación antes/después.

## Presets

44 simulaciones documentadas (ver `investigacion-filtros.md` en el workspace):

- **Fujifilm (17):** Classic Chrome, Classic Neg, Velvia, Provia, Eterna,
  Eterna Bleach Bypass, Reala Ace, Nostalgic Neg, Astia, Pro Neg Std/Hi,
  Acros, Acros +Ye/R/G, Monochrome, Sepia.
- **Leica (11):** Classic, Contemporary, M9 CCD, Monochrom, Monochrome HC,
  Standard, Vivid, Natural, Brass, Teal, Greg Williams.
- **Análogos (16):** Portra 160/400/800, Gold 200, Tri-X 400, Kodachrome 64,
  Ektar, Superia 400, Pro 400H, CineStill 800T/400D/50D, Polaroid 600,
  Ilford HP5, Agfa Vista, HNCS.

Los presets son **aproximaciones cualitativas basadas en documentación
pública** (ni Fujifilm ni Leica publican curvas ni valores numéricos), no
mediciones de laboratorio.

## Uso

- Sube tu foto, tómala con la cámara o prueba con las imágenes de ejemplo.
- Elige marca y carrete; ajusta intensidad, grano, halación y viñeteado.
- Arrastra sobre la foto para comparar antes/después.
- Descarga el JPG con el botón **Descargar Foto**.

## Desarrollo

```bash
npm install
npm run dev      # desarrollo
npm run build    # producción (dist/)
npm run preview  # sirve dist/
```

React + TypeScript + Vite + Tailwind. El motor de color
(`src/canvasEngine.ts`) procesa cada píxel en canvas: matriz de color,
temperatura/matiz, saturación, contraste, luces/sombras, fade, split-toning
(sombras/luces por separado), grano, viñeteado y halación roja.

## AI Studio

La pestaña AI Studio (re-renderizado con Nano Banana) está preparada pero
sin conectar: necesita una clave de Gemini. Sin ella, el botón explica cómo
activarla.

## Origen

App generada originalmente en Google Flow (oct 2026) como `Film Craft
Studio`. El `App.tsx` se recuperó del HTML exportado de Flow; los módulos
`types.ts`, `presets.ts`, `canvasEngine.ts` y `sampleImages.ts` se
reconstruyeron, y el SDK de Flow se reemplazó por APIs web estándar.
