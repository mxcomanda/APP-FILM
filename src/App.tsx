import React, { useState, useEffect, useRef } from 'react';
import {
  Camera,
  Upload,
  Sliders,
  Download,
  Save,
  Sparkles,
  RefreshCw,
  Eye,
  Layers,
  Info,
  X,
  Film,
  Aperture,
  Check,
  Zap,
  Maximize2,
  Minimize2,
  Image as ImageIcon
} from 'lucide-react';

import { BrandCategory, FilterPreset, ImageAdjustments } from './types';
import { FILM_PRESETS } from './presets';
import { renderFilterToCanvas } from './canvasEngine';
import { SAMPLE_IMAGES } from './sampleImages';

const BRANDS: { id: BrandCategory | 'all'; label: string; icon: string }[] = [
  { id: 'all', label: 'Todos los Carretes', icon: '📷' },
  { id: 'fujifilm', label: 'Fujifilm', icon: '🟢' },
  { id: 'leica', label: 'Leica', icon: '🔴' },
  { id: 'hasselblad', label: 'Hasselblad', icon: '👑' },
  { id: 'kodak', label: 'Kodak', icon: '🟡' },
  { id: 'cinestill', label: 'CineStill', icon: '✨' },
  { id: 'polaroid', label: 'Polaroid', icon: '🎞️' },
  { id: 'ilford_others', label: 'Ilford & Agfa', icon: '⚪' },
];

export default function App() {
  const [selectedBrand, setSelectedBrand] = useState<BrandCategory | 'all'>('all');
  const [activePreset, setActivePreset] = useState<FilterPreset>(FILM_PRESETS[0]);
  const [currentImageSrc, setCurrentImageSrc] = useState<string>(SAMPLE_IMAGES[0].dataUrl);
  
  // Interactive split view before/after slider (0-100%)
  const [splitPos, setSplitPos] = useState<number>(50);
  const [showSplit, setShowSplit] = useState<boolean>(true);
  
  // Custom Fine-Tuning Adjustments
  const [adjustments, setAdjustments] = useState<ImageAdjustments>({
    exposure: 0,
    contrast: 0,
    saturation: 0,
    temperature: 0,
    tint: 0,
    highlights: 0,
    shadows: 0,
    fade: 0,
    grainAmount: 0,
    vignette: 0,
    halation: 0,
    intensity: 100,
  });

  const [activeTab, setActiveTab] = useState<'presets' | 'adjustments' | 'ai'>('presets');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [showIntroModal, setShowIntroModal] = useState<boolean>(true);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  // AI Re-imagining state
  const [aiPrompt, setAiPrompt] = useState<string>('');
  const [isAiGenerating, setIsAiGenerating] = useState<boolean>(false);

  // References
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const loadedImageRef = useRef<HTMLImageElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Camera (navegador)
  const [showCamera, setShowCamera] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string>('');
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setShowCamera(false);
  };

  // Descarga del canvas como JPG (se usa para Guardar y Descargar)
  const downloadCanvasAsJpeg = (filename: string, quality = 0.95) => {
    if (!canvasRef.current) return;
    canvasRef.current.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    }, 'image/jpeg', quality);
  };

  // Load Source Image
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      loadedImageRef.current = img;
      renderCurrentPreset();
    };
    img.src = currentImageSrc;
  }, [currentImageSrc]);

  // Re-render when preset or adjustments change
  useEffect(() => {
    renderCurrentPreset();
  }, [activePreset, adjustments, splitPos, showSplit]);

  const renderCurrentPreset = () => {
    if (!loadedImageRef.current || !canvasRef.current) return;
    renderFilterToCanvas(
      loadedImageRef.current,
      canvasRef.current,
      activePreset,
      adjustments,
      showSplit ? splitPos : 100
    );
  };

  // Reset adjustments to preset default
  const handleResetAdjustments = () => {
    setAdjustments({
      exposure: 0,
      contrast: 0,
      saturation: 0,
      temperature: 0,
      tint: 0,
      highlights: 0,
      shadows: 0,
      fade: 0,
      grainAmount: 0,
      vignette: 0,
      halation: 0,
      intensity: 100,
    });
  };

  // Upload Local Image
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCurrentImageSrc(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Select from device gallery (file picker)
  const handlePickFromGallery = async () => {
    fileInputRef.current?.click();
  };

  // Capture Live Photo with the browser camera
  const handleCaptureCamera = async () => {
    try {
      setCameraError('');
      setIsProcessing(true);
      setStatusMessage('Iniciando cámara...');
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      streamRef.current = stream;
      setShowCamera(true);
      // El video se conecta en el efecto del modal
      setTimeout(() => {
        if (videoRef.current) videoRef.current.srcObject = stream;
      }, 50);
    } catch (err) {
      console.error('Camera error:', err);
      setCameraError('No se pudo abrir la cámara. Revisa el permiso del navegador o sube una foto con el botón Subir Foto.');
      setShowCamera(true);
    } finally {
      setIsProcessing(false);
      setStatusMessage('');
    }
  };

  // Capture the current video frame as the source image
  const handleTakePhoto = () => {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0) return;
    const c = document.createElement('canvas');
    c.width = video.videoWidth;
    c.height = video.videoHeight;
    const cctx = c.getContext('2d');
    if (!cctx) return;
    cctx.drawImage(video, 0, 0, c.width, c.height);
    setCurrentImageSrc(c.toDataURL('image/jpeg', 0.92));
    stopCamera();
  };

  // Save to device (downloads the JPG)
  const handleSaveToGallery = async () => {
    if (!canvasRef.current) return;
    try {
      setSaveStatus('saving');
      downloadCanvasAsJpeg(`FilmCraft_${activePreset.id}_${Date.now()}.jpg`, 0.92);
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 3000);
    } catch (err) {
      console.error('Error saving image:', err);
      setSaveStatus('error');
      setTimeout(() => setSaveStatus('idle'), 3000);
    }
  };

  // Download directly to device
  const handleDownload = async () => {
    downloadCanvasAsJpeg(`FilmCraft_${activePreset.id}.jpg`, 0.95);
  };

  // AI Re-imagining: la generación con Nano Banana necesita una clave de
  // Gemini. En esta versión web el botón explica cómo activarla.
  const handleGenerateAI = async () => {
    setStatusMessage(
      'La generación AI (Nano Banana) aún no está conectada en esta versión web: necesita una clave de Gemini. Pídele a César que la active.'
    );
  };

  // Filter Presets list based on selected Brand
  const filteredPresets = FILM_PRESETS.filter(
    p => selectedBrand === 'all' || p.brand === selectedBrand
  );

  return (
    <div className="flex flex-col h-screen w-full bg-[#0a0c10] text-slate-100 font-sans overflow-hidden select-none">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;1,400&family=Plus+Jakarta+Sans:wght@400;600;700&family=Space+Mono&display=swap" />

      {/* Top Controls Toolbar */}
      <header className="shrink-0 h-14 bg-[#12161f] border-b border-slate-800 px-4 flex items-center justify-between z-20">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-rose-600 flex items-center justify-center text-white shadow-md">
            <Aperture className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
              <span className="font-['Playfair_Display',serif] italic text-amber-400 text-base">Film Craft</span> Studio
            </h1>
            <p className="text-[10px] text-slate-400 hidden sm:block">Simulador de Fujifilm, Leica, Hasselblad, Kodak, CineStill & Polaroid</p>
          </div>
        </div>

        {/* Top Action Bar */}
        <div className="flex items-center space-x-2">
          {/* Preset / Sample Image Picker */}
          <div className="hidden md:flex items-center space-x-1 bg-slate-900/80 p-1 rounded-lg border border-slate-800">
            {SAMPLE_IMAGES.map((sample) => (
              <button
                key={sample.id}
                onClick={() => setCurrentImageSrc(sample.dataUrl)}
                className={`px-2.5 py-1 text-xs rounded-md transition-all ${
                  currentImageSrc === sample.dataUrl
                    ? 'bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {sample.name}
              </button>
            ))}
          </div>

          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg border border-slate-700 flex items-center space-x-1.5 transition-all"
            title="Subir foto propia"
          >
            <Upload className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Subir Foto</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />

          <button
            onClick={handlePickFromGallery}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg border border-slate-700 flex items-center space-x-1.5 transition-all"
            title="Elegir foto de tu dispositivo"
          >
            <ImageIcon className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden sm:inline">Galería</span>
          </button>

          <button
            onClick={handleCaptureCamera}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg border border-slate-700 flex items-center space-x-1.5 transition-all"
            title="Tomar Foto con Cámara"
          >
            <Camera className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">Cámara</span>
          </button>

          <button
            onClick={() => setShowIntroModal(true)}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-all"
            title="Acerca del Estudio"
          >
            <Info className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Workspace split layout */}
      <div className="flex-1 flex flex-col md:flex-row h-full min-h-0 overflow-hidden relative">
        
        {/* Left Viewport Area */}
        <main className="order-1 shrink-0 min-h-[260px] max-h-[46vh] md:max-h-none md:min-h-0 md:flex-1 bg-[#05070a] flex flex-col items-center justify-center p-3 relative overflow-hidden">
          
          {/* Top Canvas Toolbar / Split Switcher */}
          <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-auto">
            <div className="bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-800 flex items-center space-x-2 shadow-lg">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: activePreset.accentColor }} />
              <span className="text-xs font-bold text-white tracking-wide">{activePreset.brandDisplayName}</span>
              <span className="text-xs text-slate-400">• {activePreset.name}</span>
            </div>

            <div className="flex items-center space-x-2 bg-slate-900/90 backdrop-blur-md p-1 rounded-full border border-slate-800 shadow-lg">
              <button
                onClick={() => setShowSplit(!showSplit)}
                className={`px-2.5 py-1 text-xs rounded-full flex items-center space-x-1 transition-all ${
                  showSplit ? 'bg-amber-500/20 text-amber-300 font-semibold' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Eye className="w-3 h-3" />
                <span>Antes / Después</span>
              </button>
            </div>
          </div>

          {/* Main Canvas Container */}
          <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
            <canvas
              ref={canvasRef}
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl transition-all duration-75 border border-slate-800/60"
            />

            {/* Split Slider Interactive Handle Overlay */}
            {showSplit && (
              <input
                type="range"
                min="0"
                max="100"
                value={splitPos}
                onChange={(e) => setSplitPos(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20 touch-none"
              />
            )}
          </div>

          {/* Canvas Bottom Quick Info Bar */}
          <div className="mt-2 flex items-center justify-between w-full max-w-lg px-2 text-[11px] text-slate-400 font-mono">
            <span>{activePreset.subtitle}</span>
            <span className="text-slate-500">
              {showSplit ? `Comparación Split: ${splitPos}%` : 'Vista Filtro Completo'}
            </span>
          </div>
        </main>

        {/* Right Controls & Film Selector Sidebar */}
        <aside className="order-2 flex-1 min-h-0 overflow-y-auto w-full md:w-96 md:flex-none md:shrink-0 md:h-full bg-[#0d1017] border-t md:border-t-0 md:border-l border-slate-800 flex flex-col">
          
          {/* Brand Tabs Header */}
          <div className="p-3 border-b border-slate-800 bg-[#121620] sticky top-0 z-10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5 text-amber-400" /> Marca & Tipo de Película
              </span>
              <span className="text-[10px] bg-slate-800 text-amber-400 px-2 py-0.5 rounded-full font-mono">
                {filteredPresets.length} carretes
              </span>
            </div>

            {/* Horizontal Brand Scroll Chips */}
            <div className="flex space-x-1.5 overflow-x-auto no-scrollbar pb-1">
              {BRANDS.map((brand) => (
                <button
                  key={brand.id}
                  onClick={() => setSelectedBrand(brand.id)}
                  className={`shrink-0 px-2.5 py-1 text-xs rounded-lg flex items-center space-x-1 transition-all ${
                    selectedBrand === brand.id
                      ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  <span>{brand.icon}</span>
                  <span>{brand.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Section Navigation Tabs (Presets / Tuning / AI) */}
          <div className="flex border-b border-slate-800 bg-[#0a0c12]">
            <button
              onClick={() => setActiveTab('presets')}
              className={`flex-1 py-2.5 text-xs font-semibold text-center border-b-2 transition-all flex items-center justify-center space-x-1.5 ${
                activeTab === 'presets'
                  ? 'border-amber-500 text-amber-400 bg-amber-500/5'
                  : 'border-transparent text-slate-400 hover:text-slate-300'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Simulaciones ({filteredPresets.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('adjustments')}
              className={`flex-1 py-2.5 text-xs font-semibold text-center border-b-2 transition-all flex items-center justify-center space-x-1.5 ${
                activeTab === 'adjustments'
                  ? 'border-amber-500 text-amber-400 bg-amber-500/5'
                  : 'border-transparent text-slate-400 hover:text-slate-300'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Ajustes Analógicos</span>
            </button>

            <button
              onClick={() => setActiveTab('ai')}
              className={`flex-1 py-2.5 text-xs font-semibold text-center border-b-2 transition-all flex items-center justify-center space-x-1.5 ${
                activeTab === 'ai'
                  ? 'border-indigo-500 text-indigo-400 bg-indigo-500/5'
                  : 'border-transparent text-slate-400 hover:text-slate-300'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>AI Studio</span>
            </button>
          </div>

          {/* Tab Content 1: Film Presets Cards */}
          {activeTab === 'presets' && (
            <div className="p-3 flex-1 overflow-y-auto space-y-2.5">
              {filteredPresets.map((preset) => {
                const isSelected = activePreset.id === preset.id;
                return (
                  <div
                    key={preset.id}
                    onClick={() => setActivePreset(preset)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer relative overflow-hidden group ${
                      isSelected
                        ? 'bg-gradient-to-r from-slate-900 to-[#181d28] border-amber-500/80 shadow-lg ring-1 ring-amber-500/50'
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                    }`}
                  >
                    {/* Brand Color Bar */}
                    <div
                      className="absolute left-0 top-0 bottom-0 w-1.5"
                      style={{ backgroundColor: preset.accentColor }}
                    />

                    <div className="pl-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-bold text-white tracking-wide">{preset.name}</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                            {preset.brandDisplayName}
                          </span>
                        </div>
                        {isSelected && (
                          <span className="w-4 h-4 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                        )}
                      </div>

                      <p className="text-[11px] font-mono text-amber-400/90 mt-0.5">{preset.subtitle}</p>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">{preset.description}</p>

                      {/* Technical Badges */}
                      <div className="mt-2.5 flex flex-wrap gap-1.5 text-[10px] font-mono text-slate-400">
                        {preset.type === 'monochrome' ? (
                          <span className="bg-slate-800/90 px-2 py-0.5 rounded text-slate-300">B&W Monocromo</span>
                        ) : (
                          <span className="bg-slate-800/90 px-2 py-0.5 rounded text-amber-300/80">Color Negativo/Slide</span>
                        )}
                        {preset.halation > 0 && (
                          <span className="bg-rose-950/80 text-rose-300 px-2 py-0.5 rounded border border-rose-800/40">Halación Red Glow</span>
                        )}
                        {preset.grainAmount > 25 && (
                          <span className="bg-slate-800/90 px-2 py-0.5 rounded text-slate-300">Grano Pronunciado</span>
                        )}
                        {preset.frameBorder === 'polaroid' && (
                          <span className="bg-purple-950/80 text-purple-300 px-2 py-0.5 rounded">Marco Instantáneo</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Tab Content 2: Fine-Tuning Adjustments */}
          {activeTab === 'adjustments' && (
            <div className="p-4 flex-1 overflow-y-auto space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Ajustes Finos de Revelado</span>
                <button
                  onClick={handleResetAdjustments}
                  className="text-xs text-amber-400 hover:text-amber-300 flex items-center space-x-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Restablecer</span>
                </button>
              </div>

              {/* Intensity Slider */}
              <div className="space-y-1 bg-slate-900/80 p-3 rounded-lg border border-slate-800">
                <div className="flex justify-between text-xs font-medium text-slate-200">
                  <span>Intensidad del Filtro</span>
                  <span className="font-mono text-amber-400">{adjustments.intensity}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={adjustments.intensity}
                  onChange={(e) => setAdjustments({ ...adjustments, intensity: Number(e.target.value) })}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              {/* CineStill Halation Glow */}
              <div className="space-y-1 bg-rose-950/20 p-3 rounded-lg border border-rose-900/30">
                <div className="flex justify-between text-xs font-medium text-rose-300">
                  <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-rose-400" /> Halación CineStill (Brillo Rojo)</span>
                  <span className="font-mono text-rose-400">{adjustments.halation}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={adjustments.halation}
                  onChange={(e) => setAdjustments({ ...adjustments, halation: Number(e.target.value) })}
                  className="w-full accent-rose-500 cursor-pointer"
                />
                <p className="text-[10px] text-slate-400 italic">Efecto característico de película de cine 800T en luces nocturnas.</p>
              </div>

              {/* Film Grain Amount */}
              <div className="space-y-1 bg-slate-900/80 p-3 rounded-lg border border-slate-800">
                <div className="flex justify-between text-xs font-medium text-slate-200">
                  <span>Grano Analógico (Textura)</span>
                  <span className="font-mono text-amber-400">{adjustments.grainAmount}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={adjustments.grainAmount}
                  onChange={(e) => setAdjustments({ ...adjustments, grainAmount: Number(e.target.value) })}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              {/* Vignette */}
              <div className="space-y-1 bg-slate-900/80 p-3 rounded-lg border border-slate-800">
                <div className="flex justify-between text-xs font-medium text-slate-200">
                  <span>Viñeteado Óptico</span>
                  <span className="font-mono text-amber-400">{adjustments.vignette}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={adjustments.vignette}
                  onChange={(e) => setAdjustments({ ...adjustments, vignette: Number(e.target.value) })}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              {/* Exposure */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Exposición</span>
                  <span className="font-mono text-slate-400">{adjustments.exposure}</span>
                </div>
                <input
                  type="range"
                  min="-50"
                  max="50"
                  value={adjustments.exposure}
                  onChange={(e) => setAdjustments({ ...adjustments, exposure: Number(e.target.value) })}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              {/* Contrast */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Contraste</span>
                  <span className="font-mono text-slate-400">{adjustments.contrast}</span>
                </div>
                <input
                  type="range"
                  min="-50"
                  max="50"
                  value={adjustments.contrast}
                  onChange={(e) => setAdjustments({ ...adjustments, contrast: Number(e.target.value) })}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              {/* Temperature */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Temperatura (Frío / Cálido)</span>
                  <span className="font-mono text-slate-400">{adjustments.temperature}</span>
                </div>
                <input
                  type="range"
                  min="-50"
                  max="50"
                  value={adjustments.temperature}
                  onChange={(e) => setAdjustments({ ...adjustments, temperature: Number(e.target.value) })}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              {/* Tint */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Matiz (Verde / Magenta)</span>
                  <span className="font-mono text-slate-400">{adjustments.tint}</span>
                </div>
                <input
                  type="range"
                  min="-50"
                  max="50"
                  value={adjustments.tint}
                  onChange={(e) => setAdjustments({ ...adjustments, tint: Number(e.target.value) })}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              {/* Fade Matte */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Lavado de Sombras (Mate)</span>
                  <span className="font-mono text-slate-400">{adjustments.fade}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={adjustments.fade}
                  onChange={(e) => setAdjustments({ ...adjustments, fade: Number(e.target.value) })}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>
            </div>
          )}

          {/* Tab Content 3: AI Studio Enhancer */}
          {activeTab === 'ai' && (
            <div className="p-4 flex-1 overflow-y-auto space-y-4">
              <div className="bg-gradient-to-br from-indigo-950/60 to-purple-950/40 p-3.5 rounded-xl border border-indigo-800/40 space-y-2">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">Re-renderizado Fotográfico AI</h3>
                </div>
                <p className="text-xs text-indigo-200/80 leading-relaxed">
                  Genera una versión fotográfica fotorrealista de ultra alta definición potenciada por <span className="text-amber-300 font-semibold">🍌 Nano Banana 2.1</span> manteniendo el estilo exacto de <span className="text-white font-semibold">{activePreset.name}</span>.
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-300 block">Detalles opcionales de la escena:</label>
                <textarea
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Ej: Iluminación dramática de atardecer, profundidad de campo con lente f/1.4..."
                  className="w-full h-24 p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <button
                onClick={handleGenerateAI}
                disabled={isAiGenerating}
                className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center space-x-2 transition-all"
              >
                {isAiGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Generando con Nano Banana 2.1...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Re-generar Fotografía con AI</span>
                  </>
                )}
              </button>

              {statusMessage && (
                <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-center text-xs text-amber-300 font-mono">
                  {statusMessage}
                </div>
              )}
            </div>
          )}

          {/* Sticky Bottom Actions Bar */}
          <div className="p-3 bg-[#121620] border-t border-slate-800 flex items-center gap-2 shrink-0">
            <button
              onClick={handleSaveToGallery}
              className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 transition-all ${
                saveStatus === 'saved'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700'
              }`}
            >
              <Save className="w-4 h-4 text-emerald-400" />
              <span>{saveStatus === 'saving' ? 'Guardando...' : saveStatus === 'saved' ? '¡Guardado!' : 'Guardar JPG'}</span>
            </button>

            <button
              onClick={handleDownload}
              className="flex-1 py-2.5 px-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg flex items-center justify-center space-x-1.5 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Descargar Foto</span>
            </button>
          </div>
        </aside>
      </div>

      {/* Camera Modal */}
      {showCamera && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#121622] border border-slate-800 rounded-2xl max-w-lg w-full p-4 shadow-2xl relative space-y-3">
            <button
              onClick={stopCamera}
              className="absolute top-3 right-3 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 z-10"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Camera className="w-4 h-4 text-emerald-400" /> Tomar foto
            </h2>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full rounded-xl bg-black aspect-[4/3] object-cover"
            />
            {cameraError && (
              <p className="text-xs text-rose-300 bg-rose-950/50 border border-rose-900/50 rounded-lg p-2.5">
                {cameraError}
              </p>
            )}
            <button
              onClick={handleTakePhoto}
              className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Camera className="w-4 h-4" />
              <span>Capturar foto</span>
            </button>
          </div>
        </div>
      )}

      {/* Intro Modal */}
      {showIntroModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#121622] border border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setShowIntroModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-rose-600 flex items-center justify-center text-white shadow-lg">
                <Aperture className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Film Craft Studio</h2>
                <p className="text-xs text-amber-400 font-mono">Simulación Completa de Cámaras & Carretes</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Explora y aplica los perfiles de color más célebres de la historia de la fotografía con representación precisa en tiempo real: <span className="text-amber-300 font-semibold">44 simulaciones</span> de Fujifilm, Leica y los grandes carretes analógicos. Los presets son aproximaciones basadas en documentación pública, no mediciones de laboratorio.
            </p>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
                <span className="font-bold text-emerald-400 block mb-0.5">🟢 Fujifilm</span>
                <span className="text-[11px] text-slate-400">Classic Chrome, Classic Neg, Velvia, Provia, Eterna, Reala Ace, Nostalgic Neg, Acros (+Ye/R/G), Pro Neg, Astia, Sepia.</span>
              </div>
              <div className="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
                <span className="font-bold text-rose-400 block mb-0.5">🔴 Leica</span>
                <span className="text-[11px] text-slate-400">Leica Classic, Contemporary, M9 CCD, Monochrom, Monochrome HC, Standard, Vivid, Natural, Brass, Teal, Greg Williams.</span>
              </div>
              <div className="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
                <span className="font-bold text-amber-400 block mb-0.5">🟡 Kodak & Fuji</span>
                <span className="text-[11px] text-slate-400">Portra 160/400/800, Gold 200, Tri-X 400, Kodachrome 64, Ektar, Superia 400, Pro 400H.</span>
              </div>
              <div className="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
                <span className="font-bold text-cyan-400 block mb-0.5">✨ CineStill & Otros</span>
                <span className="text-[11px] text-slate-400">CineStill 800T/400D/50D (Halación Roja), Polaroid 600, Hasselblad HNCS, Ilford HP5.</span>
              </div>
            </div>

            <button
              onClick={() => setShowIntroModal(false)}
              className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-all"
            >
              Iniciar Estudio de Revelado
            </button>
          </div>
        </div>
      )}
    </div>
  );
}