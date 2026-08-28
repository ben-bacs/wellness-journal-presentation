import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  ExternalLink,
  MapPin,
  Download,
} from 'lucide-react';
import { WellnessContent } from '../types';

interface PresentationModeProps {
  data: WellnessContent;
  onClose: () => void;
  onDownloadPptx: () => void;
  isDownloadingPptx?: boolean;
}

export const PresentationMode: React.FC<PresentationModeProps> = ({
  data,
  onClose,
  onDownloadPptx,
  isDownloadingPptx = false,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const TOTAL_SLIDES = 7;

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev < TOTAL_SLIDES - 1 ? prev + 1 : prev));
  }, [TOTAL_SLIDES]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Escape') {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else {
          onClose();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide, onClose]);

  // Touch / Swipe Navigation
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 50) {
      nextSlide();
    } else if (diff < -50) {
      prevSlide();
    }
    touchStartX.current = null;
  };

  // Fullscreen API toggle
  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        if (containerRef.current?.requestFullscreen) {
          await containerRef.current.requestFullscreen();
          setIsFullscreen(true);
        }
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
          setIsFullscreen(false);
        }
      }
    } catch (err) {
      console.warn('Fullscreen request failed:', err);
    }
  };

  return (
    <div
      ref={containerRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-[100] bg-background text-offwhite flex flex-col justify-between select-none overflow-hidden"
    >
      {/* Top Bar Controls */}
      <div className="h-14 px-3 sm:px-8 bg-charcoal/90 border-b border-border-dark flex items-center justify-between z-50 shrink-0">
        
        {/* Left: Project Title & Slide Counter */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-yellow-brand text-black flex items-center justify-center font-black text-xs sm:text-sm">
            R
          </div>
          <div>
            <span className="text-[11px] sm:text-xs font-extrabold text-offwhite uppercase tracking-wider block sm:inline">
              {data.personalInfo.projectTitle}
            </span>
            <span className="text-[10px] sm:text-xs text-muted sm:ml-2 block sm:inline">
              {data.personalInfo.name} ({data.personalInfo.section})
            </span>
          </div>
        </div>

        {/* Center: Slide Indicators */}
        <div className="flex items-center gap-1 sm:gap-2">
          {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              title={`Slide ${idx + 1}`}
              className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
                currentSlide === idx
                  ? 'w-5 sm:w-10 bg-yellow-brand'
                  : 'w-1.5 sm:w-2.5 bg-border-dark hover:bg-muted'
              }`}
            />
          ))}
          <span className="text-[11px] sm:text-xs font-mono font-bold text-yellow-brand ml-1.5 sm:ml-2">
            {currentSlide + 1}/{TOTAL_SLIDES}
          </span>
        </div>

        {/* Right: Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={onDownloadPptx}
            disabled={isDownloadingPptx}
            title="Download PPTX Deck"
            className="p-1.5 sm:p-2 rounded-lg bg-surface border border-border-dark text-muted hover:text-yellow-brand hover:border-yellow-brand/50 transition-colors hidden sm:flex items-center gap-1.5 text-xs font-bold"
          >
            <Download className="w-4 h-4" />
            <span className="hidden md:inline">Export .PPTX</span>
          </button>

          <button
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
            className="p-1.5 sm:p-2 rounded-lg bg-surface border border-border-dark text-muted hover:text-offwhite hover:border-yellow-brand/50 transition-colors"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          <button
            onClick={onClose}
            title="Exit Presentation (Esc)"
            className="p-1.5 sm:p-2 rounded-lg bg-surface hover:bg-red-950/40 border border-border-dark hover:border-red-500/50 text-muted hover:text-red-400 transition-colors"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>

      {/* Main Slide Canvas Container (Scrollable on Mobile, 16:9 on Desktop) */}
      <div className="flex-1 flex items-center justify-center p-2 sm:p-6 md:p-8 overflow-y-auto">
        <div className="w-full max-w-6xl min-h-[calc(100vh-8.5rem)] sm:min-h-0 sm:aspect-[16/9] bg-charcoal rounded-2xl sm:rounded-3xl border-2 border-border-dark relative shadow-2xl overflow-y-auto sm:overflow-hidden p-4 sm:p-8 md:p-10 flex flex-col justify-between">
          
          {/* Subtle Corner Yellow Badge */}
          <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-yellow-brand/10 rounded-bl-[100px] pointer-events-none -z-0" />

          {/* ================================================================ */}
          {/* SLIDE 1: COVER                                                   */}
          {/* ================================================================ */}
          {currentSlide === 0 && (
            <div className="h-full flex flex-col justify-between animate-fadeIn z-10 gap-4">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center">
                <div className="md:col-span-7">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-brand text-black font-extrabold text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-4">
                    <span>BSIT 4B • WELLNESS JOURNAL</span>
                  </div>
                  <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-offwhite uppercase tracking-tight leading-tight mb-2 sm:mb-3">
                    A Day of <span className="text-yellow-brand">Reset</span>
                  </h1>
                  <p className="text-sm sm:text-xl font-bold text-yellow-warm mb-3 sm:mb-4">
                    {data.personalInfo.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed mb-4">
                    {data.hero.intro}
                  </p>
                </div>

                {/* Cover Photo Evidence */}
                <div className="md:col-span-5 flex flex-col items-center">
                  <div className="w-full max-w-xs sm:max-w-none aspect-[4/5] sm:aspect-square rounded-2xl overflow-hidden border-2 border-yellow-brand/70 shadow-xl bg-surface relative">
                    <img
                      src={data.hero.coverImagePath}
                      alt={data.personalInfo.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2 left-2 right-2 bg-charcoal/90 border border-border-dark px-2.5 py-1 rounded-lg text-center">
                      <span className="text-[10px] font-extrabold text-yellow-brand uppercase tracking-wider">
                        {data.personalInfo.name} • BSIT 4B
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 pt-3 sm:pt-4 border-t border-border-dark">
                <div className="p-2 sm:p-3 rounded-xl bg-surface border border-border-dark">
                  <span className="text-[9px] sm:text-[10px] text-muted font-bold block uppercase">Author</span>
                  <span className="text-xs sm:text-sm font-extrabold text-offwhite truncate block">{data.personalInfo.name}</span>
                </div>
                <div className="p-2 sm:p-3 rounded-xl bg-surface border border-border-dark">
                  <span className="text-[9px] sm:text-[10px] text-muted font-bold block uppercase">Section</span>
                  <span className="text-xs sm:text-sm font-extrabold text-yellow-brand">{data.personalInfo.section}</span>
                </div>
                <div className="p-2 sm:p-3 rounded-xl bg-surface border border-border-dark">
                  <span className="text-[9px] sm:text-[10px] text-muted font-bold block uppercase">Protocol</span>
                  <span className="text-xs sm:text-sm font-extrabold text-offwhite">4 Interventions</span>
                </div>
                <div className="p-2 sm:p-3 rounded-xl bg-surface border border-border-dark">
                  <span className="text-[9px] sm:text-[10px] text-muted font-bold block uppercase">Target</span>
                  <span className="text-xs sm:text-sm font-extrabold text-yellow-brand">Cognitive Reset</span>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* SLIDE 2: FOUR HABITS OVERVIEW                                    */}
          {/* ================================================================ */}
          {currentSlide === 1 && (
            <div className="h-full flex flex-col justify-between animate-fadeIn z-10 gap-4">
              <div>
                <span className="text-[10px] sm:text-xs font-mono font-bold text-yellow-brand tracking-widest uppercase block mb-1">
                  00 / SYSTEM PROTOCOL
                </span>
                <h2 className="text-xl sm:text-3xl lg:text-4xl font-black text-offwhite uppercase">
                  Four Habits Overview
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 my-auto">
                {data.overview.map((item) => (
                  <div key={item.id} className="p-3 sm:p-4 rounded-2xl bg-surface border border-border-dark flex items-start gap-3 sm:gap-4">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-yellow-brand flex items-center justify-center text-black font-black text-xs sm:text-sm shrink-0">
                      {item.number}
                    </div>
                    <div>
                      <h3 className="text-xs sm:text-base font-extrabold text-offwhite">{item.title}</h3>
                      <div className="text-[10px] sm:text-xs font-bold text-yellow-brand uppercase mb-0.5 sm:mb-1">{item.tagline}</div>
                      <p className="text-[11px] sm:text-xs text-muted leading-relaxed line-clamp-2">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-[10px] sm:text-[11px] text-muted flex items-center justify-between pt-2 sm:pt-3 border-t border-border-dark">
                <span>Systemic 24-Hour Circadian Intervention</span>
                <span className="text-yellow-brand font-bold">Use Arrow Keys or Swipe to Navigate</span>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* SLIDE 3: SLEEP (WITH REAL SLEEP TRACKER EVIDENCE)                 */}
          {/* ================================================================ */}
          {currentSlide === 2 && (
            <div className="h-full flex flex-col justify-between animate-fadeIn z-10 gap-3">
              <div>
                <span className="text-[10px] sm:text-xs font-mono font-bold text-yellow-brand tracking-widest uppercase block mb-0.5 sm:mb-1">
                  HABIT 01 / RECOVERY
                </span>
                <h2 className="text-xl sm:text-3xl font-black text-offwhite uppercase">
                  Sleep — <span className="text-yellow-brand">{data.sleep.subtitle}</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 my-auto items-center">
                {/* Embedded Sleep Tracker Image */}
                <div className="md:col-span-5 flex flex-col items-center">
                  <div className="w-full max-w-xs sm:max-w-none aspect-[4/5] sm:aspect-square rounded-2xl overflow-hidden border-2 border-yellow-brand/70 shadow-xl bg-surface relative">
                    <img
                      src={data.sleep.imagePath}
                      alt="Sleep Tracker Telemetry"
                      className="w-full h-full object-contain bg-charcoal p-1"
                    />
                    <div className="absolute bottom-2 left-2 right-2 bg-charcoal/90 border border-border-dark px-2 py-0.5 rounded text-center">
                      <span className="text-[9px] sm:text-[10px] font-extrabold text-yellow-brand uppercase">
                        Evidence: Sleep Tracker (92 Rating)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Sleep Metrics & Reflection */}
                <div className="md:col-span-7 space-y-2.5 sm:space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2.5 sm:p-3 rounded-xl bg-surface border border-border-dark">
                      <span className="text-[9px] sm:text-[10px] text-muted font-bold block">BEDTIME</span>
                      <span className="text-xs sm:text-sm font-extrabold text-offwhite">{data.sleep.bedtime}</span>
                    </div>
                    <div className="p-2.5 sm:p-3 rounded-xl bg-surface border border-border-dark">
                      <span className="text-[9px] sm:text-[10px] text-muted font-bold block">WAKE-UP TIME</span>
                      <span className="text-xs sm:text-sm font-extrabold text-offwhite">{data.sleep.wakeupTime}</span>
                    </div>
                  </div>

                  <div className="p-2.5 sm:p-3 rounded-xl bg-yellow-brand/10 border border-yellow-brand/40 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] sm:text-[10px] text-yellow-brand font-bold block">TOTAL ASLEEP & RATING</span>
                      <span className="text-xs sm:text-sm font-black text-offwhite">{data.sleep.duration}</span>
                    </div>
                    <span className="text-xs sm:text-sm font-black text-yellow-brand bg-black/40 px-2.5 py-1 rounded-lg border border-yellow-brand/30">
                      {data.sleep.qualityRating || '92 Score'}
                    </span>
                  </div>

                  <div className="p-3 sm:p-4 rounded-xl bg-surface border border-border-dark">
                    <span className="text-[10px] font-bold text-yellow-brand uppercase tracking-wider block mb-1">
                      Cognitive Reflection
                    </span>
                    <p className="text-xs sm:text-sm text-offwhite/90 leading-relaxed italic">
                      "{data.sleep.reflection}"
                    </p>
                  </div>

                  <a
                    href={data.sleep.trackerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-yellow-brand text-black font-extrabold text-xs hover:bg-yellow-warm transition-colors"
                  >
                    <span>Open Sleep Tracker App</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="text-[10px] sm:text-[11px] text-muted pt-2 border-t border-border-dark">
                Circadian alignment enables brain glymphatic clearance and sharp memory consolidation.
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* SLIDE 4: HEALTHY EATING (WITH REAL 3 MEAL PHOTOS)                */}
          {/* ================================================================ */}
          {currentSlide === 3 && (
            <div className="h-full flex flex-col justify-between animate-fadeIn z-10 gap-3">
              <div>
                <span className="text-[10px] sm:text-xs font-mono font-bold text-yellow-brand tracking-widest uppercase block mb-0.5 sm:mb-1">
                  HABIT 02 / NUTRITION
                </span>
                <h2 className="text-xl sm:text-3xl font-black text-offwhite uppercase">
                  Healthy Eating — <span className="text-yellow-brand">{data.nutrition.subtitle}</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-auto">
                {data.nutrition.meals.map((meal) => (
                  <div key={meal.id} className="p-3 rounded-2xl bg-surface border border-border-dark flex flex-col justify-between">
                    <div>
                      {/* Real Meal Photo */}
                      <div className="aspect-[16/10] rounded-xl overflow-hidden border border-border-dark mb-2.5 bg-charcoal relative">
                        <img
                          src={meal.imagePath}
                          alt={meal.name}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded text-[9px] font-black bg-yellow-brand text-black uppercase">
                          {meal.mealType}
                        </span>
                      </div>

                      <h3 className="text-xs sm:text-sm font-extrabold text-offwhite mb-1 line-clamp-2">
                        {meal.name}
                      </h3>
                      <p className="text-[11px] text-muted leading-relaxed mb-2 line-clamp-2">
                        {meal.nutritionNote}
                      </p>
                    </div>

                    <a
                      href={meal.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pt-2 border-t border-border-dark flex items-center justify-between text-[10px] font-bold text-yellow-brand hover:underline"
                    >
                      <span className="truncate max-w-[85%]">{meal.locationName}</span>
                      <MapPin className="w-3 h-3 shrink-0" />
                    </a>
                  </div>
                ))}
              </div>

              <div className="text-[10px] sm:text-[11px] text-muted pt-2 border-t border-border-dark">
                Balanced meals in Jaro and KALANPH prevent afternoon energy crashes and fuel physical activity.
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* SLIDE 5: PHYSICAL EXERCISE (WITH JOGGING SELFIE & STRAVA ROUTE)  */}
          {/* ================================================================ */}
          {currentSlide === 4 && (
            <div className="h-full flex flex-col justify-between animate-fadeIn z-10 gap-3">
              <div>
                <span className="text-[10px] sm:text-xs font-mono font-bold text-yellow-brand tracking-widest uppercase block mb-0.5 sm:mb-1">
                  HABIT 03 / EXERCISE
                </span>
                <h2 className="text-xl sm:text-3xl font-black text-offwhite uppercase">
                  Physical Exercise — <span className="text-yellow-brand">{data.exercise.subtitle}</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 my-auto items-center">
                {/* 2 Embedded Photos: Selfie & Strava Map */}
                <div className="md:col-span-6 grid grid-cols-2 gap-2">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-yellow-brand/50 shadow-md bg-surface relative">
                    <img
                      src={data.exercise.imagePaths[0]}
                      alt="Jogging Selfie"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-1.5 left-1.5 right-1.5 bg-black/80 px-2 py-0.5 rounded text-center">
                      <span className="text-[9px] font-extrabold text-yellow-brand uppercase">Jogging Selfie</span>
                    </div>
                  </div>
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-yellow-brand/50 shadow-md bg-surface relative">
                    <img
                      src={data.exercise.imagePaths[1]}
                      alt="Strava GPS Route"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-1.5 left-1.5 right-1.5 bg-black/80 px-2 py-0.5 rounded text-center">
                      <span className="text-[9px] font-extrabold text-yellow-brand uppercase">Strava GPS Map</span>
                    </div>
                  </div>
                </div>

                {/* Right: Telemetry & Reflection */}
                <div className="md:col-span-6 space-y-2.5 sm:space-y-3">
                  <div className="grid grid-cols-3 gap-2">
                    <div className="p-2 sm:p-3 rounded-xl bg-surface border border-border-dark text-center">
                      <span className="text-[9px] font-bold text-muted uppercase block">Distance</span>
                      <span className="text-xs sm:text-base font-black text-yellow-brand">{data.exercise.distance}</span>
                    </div>
                    <div className="p-2 sm:p-3 rounded-xl bg-surface border border-border-dark text-center">
                      <span className="text-[9px] font-bold text-muted uppercase block">Time</span>
                      <span className="text-xs sm:text-base font-black text-offwhite">{data.exercise.duration}</span>
                    </div>
                    <div className="p-2 sm:p-3 rounded-xl bg-surface border border-border-dark text-center">
                      <span className="text-[9px] font-bold text-muted uppercase block">Avg Pace</span>
                      <span className="text-xs sm:text-base font-black text-yellow-brand">{data.exercise.avgPace}</span>
                    </div>
                  </div>

                  <div className="p-3 sm:p-4 rounded-xl bg-surface border border-border-dark">
                    <span className="text-[10px] font-bold text-yellow-brand uppercase tracking-wider block mb-1">
                      Route &amp; Cardiovascular Reflection
                    </span>
                    <p className="text-[11px] text-muted mb-1 font-semibold">
                      📍 {data.exercise.routeLocation}
                    </p>
                    <p className="text-xs sm:text-sm text-offwhite/90 leading-relaxed italic">
                      "{data.exercise.reflection}"
                    </p>
                  </div>

                  <a
                    href={data.exercise.stravaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-yellow-brand text-black font-extrabold text-xs hover:bg-yellow-warm transition-colors"
                  >
                    <span>View Benedict on Strava</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="text-[10px] sm:text-[11px] text-muted pt-2 border-t border-border-dark">
                Aerobic exertion along Mandurriao elevates cerebral oxygenation and releases endorphins.
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* SLIDE 6: MUSIC AND MINDFULNESS (WITH MEDITATION & ALBUM ART)     */}
          {/* ================================================================ */}
          {currentSlide === 5 && (
            <div className="h-full flex flex-col justify-between animate-fadeIn z-10 gap-3">
              <div>
                <span className="text-[10px] sm:text-xs font-mono font-bold text-yellow-brand tracking-widest uppercase block mb-0.5 sm:mb-1">
                  HABIT 04 / MINDFULNESS
                </span>
                <h2 className="text-xl sm:text-3xl font-black text-offwhite uppercase">
                  Music &amp; Mindfulness — <span className="text-yellow-brand">{data.musicMindfulness.subtitle}</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 my-auto items-center">
                {/* 2 Embedded Photos: Meditation & Spotify Album */}
                <div className="md:col-span-6 grid grid-cols-2 gap-2">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-yellow-brand/50 shadow-md bg-surface relative">
                    <img
                      src={data.musicMindfulness.imagePaths[0]}
                      alt="Mindful Meditation Session"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-1.5 left-1.5 right-1.5 bg-black/80 px-2 py-0.5 rounded text-center">
                      <span className="text-[9px] font-extrabold text-yellow-brand uppercase">Meditation Photo</span>
                    </div>
                  </div>
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-yellow-brand/50 shadow-md bg-surface relative">
                    <img
                      src={data.musicMindfulness.imagePaths[1]}
                      alt="Chase Atlantic Discography"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-1.5 left-1.5 right-1.5 bg-black/80 px-2 py-0.5 rounded text-center">
                      <span className="text-[9px] font-extrabold text-yellow-brand uppercase">Chase Atlantic</span>
                    </div>
                  </div>
                </div>

                {/* Right: Music Info, Mood Shift & Reflection */}
                <div className="md:col-span-6 space-y-2.5 sm:space-y-3">
                  <div className="p-2.5 sm:p-3 rounded-xl bg-surface border border-border-dark">
                    <span className="text-[9px] sm:text-[10px] font-bold text-yellow-brand uppercase block">Auditory Selection</span>
                    <div className="text-xs sm:text-sm font-extrabold text-offwhite">{data.musicMindfulness.playlistOrAlbum}</div>
                    <div className="text-[10px] sm:text-xs text-muted">{data.musicMindfulness.artistOrGenre} • {data.musicMindfulness.duration}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 sm:p-2.5 rounded-xl bg-red-950/20 border border-red-500/30">
                      <span className="text-[9px] font-bold text-red-400 block uppercase">Before</span>
                      <span className="text-[11px] text-offwhite/90 line-clamp-2">{data.musicMindfulness.moodBefore}</span>
                    </div>
                    <div className="p-2 sm:p-2.5 rounded-xl bg-yellow-brand/10 border border-yellow-brand/40">
                      <span className="text-[9px] font-bold text-yellow-brand block uppercase">After (Reset)</span>
                      <span className="text-[11px] text-offwhite font-bold line-clamp-2">{data.musicMindfulness.moodAfter}</span>
                    </div>
                  </div>

                  <div className="p-2.5 sm:p-3 rounded-xl bg-surface border border-border-dark">
                    <p className="text-xs text-offwhite/90 leading-relaxed italic line-clamp-3">
                      "{data.musicMindfulness.reflection}"
                    </p>
                  </div>

                  <a
                    href={data.musicMindfulness.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-yellow-brand text-black font-extrabold text-xs hover:bg-yellow-warm transition-colors"
                  >
                    <span>Open Spotify Album Session</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="text-[10px] sm:text-[11px] text-muted pt-2 border-t border-border-dark">
                Auditory decompression downregulates sympathetic nervous tension into centered clarity.
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* SLIDE 7: FINAL REFLECTION & CONCLUSION                           */}
          {/* ================================================================ */}
          {currentSlide === 6 && (
            <div className="h-full flex flex-col justify-between animate-fadeIn z-10 gap-3">
              <div>
                <span className="text-[10px] sm:text-xs font-mono font-bold text-yellow-brand tracking-widest uppercase block mb-0.5 sm:mb-1">
                  05 / CONCLUSION
                </span>
                <h2 className="text-xl sm:text-3xl font-black text-offwhite uppercase">
                  Final Reflection &amp; <span className="text-yellow-brand">Synthesis</span>
                </h2>
              </div>

              <div className="my-auto space-y-3">
                <div className="p-3 sm:p-5 rounded-2xl bg-surface border-2 border-yellow-brand/40 text-center">
                  <p className="text-xs sm:text-base font-bold text-offwhite italic leading-relaxed mb-2">
                    "{data.finalReflection.mainReflection}"
                  </p>
                  <span className="text-xs font-bold text-yellow-brand">
                    — {data.personalInfo.name} ({data.personalInfo.section})
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {data.finalReflection.keyTakeaways.map((item, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-surface border border-border-dark">
                      <span className="text-[9px] sm:text-[10px] font-extrabold text-yellow-brand block mb-0.5 uppercase">{item.habit}</span>
                      <span className="text-[10px] sm:text-[11px] text-muted line-clamp-2">{item.benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-muted pt-2 border-t border-border-dark">
                <span>Benedict Neil D. Bacud • BSIT 4B</span>
                <button
                  onClick={onDownloadPptx}
                  disabled={isDownloadingPptx}
                  className="text-yellow-brand font-bold hover:underline flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .pptx Presentation</span>
                </button>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Bottom Bar: Slide Controls & Shortcuts */}
      <div className="h-14 sm:h-16 px-3 sm:px-8 bg-charcoal/90 border-t border-border-dark flex items-center justify-between z-50 shrink-0">
        
        {/* Previous Button */}
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-surface hover:bg-surface-elevated border border-border-dark text-offwhite text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-colors disabled:opacity-30 disabled:pointer-events-none"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Previous Slide</span>
          <span className="sm:hidden">Prev</span>
        </button>

        {/* Navigation Helper Key Hint */}
        <div className="hidden md:flex items-center gap-3 text-xs text-muted">
          <span>Navigate with <kbd className="px-2 py-1 bg-surface border border-border-dark rounded text-[10px] text-yellow-brand font-mono">←</kbd> <kbd className="px-2 py-1 bg-surface border border-border-dark rounded text-[10px] text-yellow-brand font-mono">→</kbd> keys or Swipe</span>
          <span>•</span>
          <span>Exit with <kbd className="px-2 py-1 bg-surface border border-border-dark rounded text-[10px] text-yellow-brand font-mono">ESC</kbd></span>
        </div>

        {/* Next / Close Button */}
        {currentSlide < TOTAL_SLIDES - 1 ? (
          <button
            onClick={nextSlide}
            className="px-4 sm:px-5 py-1.5 sm:py-2 rounded-xl bg-yellow-brand hover:bg-yellow-warm text-black text-xs sm:text-sm font-black flex items-center gap-1.5 shadow-glow-yellow-sm transition-all hover:scale-105"
          >
            <span className="hidden sm:inline">Next Slide</span>
            <span className="sm:hidden">Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={onClose}
            className="px-4 sm:px-5 py-1.5 sm:py-2 rounded-xl bg-yellow-brand hover:bg-yellow-warm text-black text-xs sm:text-sm font-black flex items-center gap-1.5 shadow-glow-yellow-sm transition-all hover:scale-105"
          >
            <span>Finish</span>
          </button>
        )}
      </div>

    </div>
  );
};
