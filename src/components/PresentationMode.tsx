import { useState, useEffect, useCallback, useRef } from 'react';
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
      <div className="h-14 px-4 sm:px-8 bg-charcoal/90 border-b border-border-dark flex items-center justify-between z-50">
        
        {/* Left: Project Title & Slide Counter */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-yellow-brand text-black flex items-center justify-center font-black text-sm">
            R
          </div>
          <div className="hidden sm:block">
            <span className="text-xs font-extrabold text-offwhite uppercase tracking-wider">
              {data.personalInfo.projectTitle}
            </span>
            <span className="text-xs text-muted ml-2">
              by {data.personalInfo.name} ({data.personalInfo.section})
            </span>
          </div>
        </div>

        {/* Center: Slide Indicators */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              title={`Slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentSlide === idx
                  ? 'w-7 sm:w-10 bg-yellow-brand'
                  : 'w-2 sm:w-2.5 bg-border-dark hover:bg-muted'
              }`}
            />
          ))}
          <span className="text-xs font-mono font-bold text-yellow-brand ml-2">
            {currentSlide + 1} / {TOTAL_SLIDES}
          </span>
        </div>

        {/* Right: Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={onDownloadPptx}
            disabled={isDownloadingPptx}
            title="Download PPTX Deck"
            className="p-2 rounded-lg bg-surface border border-border-dark text-muted hover:text-yellow-brand hover:border-yellow-brand/50 transition-colors hidden sm:flex items-center gap-1.5 text-xs font-bold"
          >
            <Download className="w-4 h-4" />
            <span className="hidden md:inline">Export .PPTX</span>
          </button>

          <button
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
            className="p-2 rounded-lg bg-surface border border-border-dark text-muted hover:text-offwhite hover:border-yellow-brand/50 transition-colors"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          <button
            onClick={onClose}
            title="Exit Presentation (Esc)"
            className="p-2 rounded-lg bg-surface hover:bg-red-950/40 border border-border-dark hover:border-red-500/50 text-muted hover:text-red-400 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main 16:9 Slide Canvas */}
      <div className="flex-1 flex items-center justify-center p-3 sm:p-6 md:p-8 overflow-y-auto">
        <div className="w-full max-w-6xl aspect-[16/10] sm:aspect-[16/9] bg-charcoal rounded-3xl border-2 border-border-dark relative shadow-2xl overflow-hidden p-6 sm:p-10 flex flex-col justify-between">
          
          {/* Subtle Corner Yellow Triangle / Badge */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-brand/10 rounded-bl-[100px] pointer-events-none -z-0" />

          {/* ================================================================ */}
          {/* SLIDE 1: COVER                                                   */}
          {/* ================================================================ */}
          {currentSlide === 0 && (
            <div className="h-full flex flex-col justify-between animate-fadeIn z-10">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-brand text-black font-extrabold text-xs tracking-widest uppercase mb-4">
                  <span>BSIT 4B • WELLNESS JOURNAL</span>
                </div>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-offwhite uppercase tracking-tight leading-none mb-3">
                  A Day of <span className="text-yellow-brand">Reset</span>
                </h1>
                <p className="text-base sm:text-2xl font-bold text-yellow-warm mb-6">
                  {data.personalInfo.subtitle}
                </p>
                <p className="text-xs sm:text-sm text-muted max-w-2xl leading-relaxed">
                  {data.hero.intro}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-border-dark">
                <div className="p-3 rounded-xl bg-surface border border-border-dark">
                  <span className="text-[10px] text-muted font-bold block uppercase">Author</span>
                  <span className="text-xs sm:text-sm font-extrabold text-offwhite">{data.personalInfo.name}</span>
                </div>
                <div className="p-3 rounded-xl bg-surface border border-border-dark">
                  <span className="text-[10px] text-muted font-bold block uppercase">Section</span>
                  <span className="text-xs sm:text-sm font-extrabold text-yellow-brand">{data.personalInfo.section}</span>
                </div>
                <div className="p-3 rounded-xl bg-surface border border-border-dark">
                  <span className="text-[10px] text-muted font-bold block uppercase">Protocol</span>
                  <span className="text-xs sm:text-sm font-extrabold text-offwhite">4 Interventions</span>
                </div>
                <div className="p-3 rounded-xl bg-surface border border-border-dark">
                  <span className="text-[10px] text-muted font-bold block uppercase">Target</span>
                  <span className="text-xs sm:text-sm font-extrabold text-yellow-brand">Cognitive Reset</span>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* SLIDE 2: FOUR HABITS OVERVIEW                                    */}
          {/* ================================================================ */}
          {currentSlide === 1 && (
            <div className="h-full flex flex-col justify-between animate-fadeIn z-10">
              <div>
                <span className="text-xs font-mono font-bold text-yellow-brand tracking-widest uppercase block mb-1">
                  00 / SYSTEM PROTOCOL
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-offwhite uppercase">
                  Four Habits Overview
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-auto">
                {data.overview.map((item) => (
                  <div key={item.id} className="p-4 sm:p-5 rounded-2xl bg-surface border border-border-dark flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-yellow-brand flex items-center justify-center text-black font-black shrink-0">
                      {item.number}
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-extrabold text-offwhite">{item.title}</h3>
                      <div className="text-xs font-bold text-yellow-brand uppercase mb-1">{item.tagline}</div>
                      <p className="text-xs text-muted leading-relaxed line-clamp-2">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-[11px] text-muted flex items-center justify-between pt-3 border-t border-border-dark">
                <span>Systemic 24-Hour Circadian Intervention</span>
                <span className="text-yellow-brand font-bold">Use Arrow Keys or Buttons to Navigate</span>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* SLIDE 3: SLEEP                                                   */}
          {/* ================================================================ */}
          {currentSlide === 2 && (
            <div className="h-full flex flex-col justify-between animate-fadeIn z-10">
              <div>
                <span className="text-xs font-mono font-bold text-yellow-brand tracking-widest uppercase block mb-1">
                  HABIT 01 / RECOVERY
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-offwhite uppercase">
                  Sleep — <span className="text-yellow-brand">{data.sleep.subtitle}</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 my-auto items-center">
                <div className="md:col-span-5 space-y-3">
                  <div className="p-3.5 rounded-2xl bg-surface border border-border-dark flex items-center justify-between">
                    <span className="text-xs text-muted font-bold">BEDTIME</span>
                    <span className="text-sm font-extrabold text-offwhite">{data.sleep.bedtime}</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-surface border border-border-dark flex items-center justify-between">
                    <span className="text-xs text-muted font-bold">WAKE-UP TIME</span>
                    <span className="text-sm font-extrabold text-offwhite">{data.sleep.wakeupTime}</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-surface border border-yellow-brand/40 bg-yellow-brand/5 flex items-center justify-between">
                    <span className="text-xs text-yellow-brand font-bold">TOTAL DURATION</span>
                    <span className="text-base font-black text-yellow-brand">{data.sleep.duration}</span>
                  </div>
                </div>

                <div className="md:col-span-7 p-5 rounded-2xl bg-surface border border-yellow-brand/30 flex flex-col justify-between h-full">
                  <div>
                    <span className="text-xs font-bold text-yellow-brand uppercase tracking-wider block mb-2">
                      Cognitive Reflection
                    </span>
                    <p className="text-xs sm:text-sm text-offwhite/90 leading-relaxed italic mb-4">
                      "{data.sleep.reflection}"
                    </p>
                  </div>
                  <a
                    href={data.sleep.trackerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold text-yellow-brand hover:underline"
                  >
                    <span>Open External Sleep Tracker</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="text-[11px] text-muted pt-3 border-t border-border-dark">
                Circadian alignment enables brain glymphatic clearance and sharp memory consolidation.
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* SLIDE 4: HEALTHY EATING                                          */}
          {/* ================================================================ */}
          {currentSlide === 3 && (
            <div className="h-full flex flex-col justify-between animate-fadeIn z-10">
              <div>
                <span className="text-xs font-mono font-bold text-yellow-brand tracking-widest uppercase block mb-1">
                  HABIT 02 / NUTRITION
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-offwhite uppercase">
                  Healthy Eating — <span className="text-yellow-brand">{data.nutrition.subtitle}</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-auto">
                {data.nutrition.meals.map((meal) => (
                  <div key={meal.id} className="p-4 rounded-2xl bg-surface border border-border-dark flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono font-bold text-yellow-brand px-2 py-0.5 rounded bg-yellow-brand/10 border border-yellow-brand/20">
                          {meal.mealType}
                        </span>
                        <span className="text-[10px] text-muted">{meal.time}</span>
                      </div>
                      <h3 className="text-xs sm:text-sm font-extrabold text-offwhite mb-2 line-clamp-2">
                        {meal.name}
                      </h3>
                      <p className="text-[11px] text-muted leading-relaxed mb-3 line-clamp-3">
                        {meal.nutritionNote}
                      </p>
                    </div>

                    <a
                      href={meal.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pt-2 border-t border-border-dark flex items-center justify-between text-[10px] font-bold text-yellow-brand hover:underline"
                    >
                      <span className="truncate">{meal.locationName}</span>
                      <MapPin className="w-3 h-3 shrink-0" />
                    </a>
                  </div>
                ))}
              </div>

              <div className="text-[11px] text-muted pt-3 border-t border-border-dark">
                Balanced low-glycemic meals prevent afternoon energy crashes and support cellular synthesis.
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* SLIDE 5: PHYSICAL EXERCISE                                       */}
          {/* ================================================================ */}
          {currentSlide === 4 && (
            <div className="h-full flex flex-col justify-between animate-fadeIn z-10">
              <div>
                <span className="text-xs font-mono font-bold text-yellow-brand tracking-widest uppercase block mb-1">
                  HABIT 03 / EXERCISE
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-offwhite uppercase">
                  Physical Exercise — <span className="text-yellow-brand">{data.exercise.subtitle}</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 my-auto items-center">
                <div className="md:col-span-5 grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl bg-surface border border-border-dark">
                    <span className="text-[10px] font-bold text-muted uppercase block">Distance</span>
                    <span className="text-base sm:text-lg font-black text-yellow-brand">{data.exercise.distance}</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-surface border border-border-dark">
                    <span className="text-[10px] font-bold text-muted uppercase block">Duration</span>
                    <span className="text-base sm:text-lg font-black text-offwhite">{data.exercise.duration}</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-surface border border-border-dark">
                    <span className="text-[10px] font-bold text-muted uppercase block">Avg Pace</span>
                    <span className="text-base sm:text-lg font-black text-yellow-brand">{data.exercise.avgPace}</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-surface border border-border-dark">
                    <span className="text-[10px] font-bold text-muted uppercase block">Activity</span>
                    <span className="text-xs font-extrabold text-offwhite truncate">Jogging</span>
                  </div>
                </div>

                <div className="md:col-span-7 p-5 rounded-2xl bg-surface border border-yellow-brand/30 flex flex-col justify-between h-full">
                  <div>
                    <span className="text-xs font-bold text-yellow-brand uppercase tracking-wider block mb-1">
                      Route &amp; Exercise Reflection
                    </span>
                    <p className="text-xs text-muted mb-2 font-semibold">
                      📍 {data.exercise.routeLocation}
                    </p>
                    <p className="text-xs sm:text-sm text-offwhite/90 leading-relaxed italic mb-4">
                      "{data.exercise.reflection}"
                    </p>
                  </div>
                  <a
                    href={data.exercise.stravaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold text-yellow-brand hover:underline"
                  >
                    <span>View Strava Athlete Profile &amp; GPS Telemetry</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="text-[11px] text-muted pt-3 border-t border-border-dark">
                Aerobic heart rate exertion boosts cerebral blood flow and stimulates BDNF for neuroplasticity.
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* SLIDE 6: MUSIC AND MINDFULNESS                                   */}
          {/* ================================================================ */}
          {currentSlide === 5 && (
            <div className="h-full flex flex-col justify-between animate-fadeIn z-10">
              <div>
                <span className="text-xs font-mono font-bold text-yellow-brand tracking-widest uppercase block mb-1">
                  HABIT 04 / MINDFULNESS
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-offwhite uppercase">
                  Music &amp; Mindfulness — <span className="text-yellow-brand">{data.musicMindfulness.subtitle}</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 my-auto items-center">
                <div className="md:col-span-6 space-y-3">
                  <div className="p-4 rounded-2xl bg-surface border border-border-dark">
                    <span className="text-[10px] font-bold text-yellow-brand uppercase block mb-1">Auditory Selection</span>
                    <div className="text-sm font-extrabold text-offwhite">{data.musicMindfulness.playlistOrAlbum}</div>
                    <div className="text-xs text-muted">{data.musicMindfulness.artistOrGenre} • {data.musicMindfulness.duration}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-3 rounded-xl bg-red-950/20 border border-red-500/30">
                      <span className="text-[10px] font-bold text-red-400 block uppercase">Before</span>
                      <span className="text-xs text-offwhite/90">{data.musicMindfulness.moodBefore}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-yellow-brand/10 border border-yellow-brand/40">
                      <span className="text-[10px] font-bold text-yellow-brand block uppercase">After (Reset)</span>
                      <span className="text-xs text-offwhite font-bold">{data.musicMindfulness.moodAfter}</span>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-6 p-5 rounded-2xl bg-surface border border-yellow-brand/30 flex flex-col justify-between h-full">
                  <div>
                    <span className="text-xs font-bold text-yellow-brand uppercase tracking-wider block mb-2">
                      Mindfulness Reflection
                    </span>
                    <p className="text-xs sm:text-sm text-offwhite/90 leading-relaxed italic mb-4">
                      "{data.musicMindfulness.reflection}"
                    </p>
                  </div>
                  <a
                    href={data.musicMindfulness.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold text-yellow-brand hover:underline"
                  >
                    <span>Open Spotify Profile / Album Session</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="text-[11px] text-muted pt-3 border-t border-border-dark">
                Auditory decompression downregulates sympathetic nervous tension into relaxed clarity.
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* SLIDE 7: FINAL REFLECTION & CONCLUSION                           */}
          {/* ================================================================ */}
          {currentSlide === 6 && (
            <div className="h-full flex flex-col justify-between animate-fadeIn z-10">
              <div>
                <span className="text-xs font-mono font-bold text-yellow-brand tracking-widest uppercase block mb-1">
                  05 / CONCLUSION
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-offwhite uppercase">
                  Final Reflection &amp; <span className="text-yellow-brand">Synthesis</span>
                </h2>
              </div>

              <div className="my-auto space-y-4">
                <div className="p-5 rounded-2xl bg-surface border-2 border-yellow-brand/40 text-center">
                  <p className="text-xs sm:text-base font-bold text-offwhite italic leading-relaxed mb-3">
                    "{data.finalReflection.mainReflection}"
                  </p>
                  <span className="text-xs font-bold text-yellow-brand">
                    — {data.personalInfo.name} ({data.personalInfo.section})
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {data.finalReflection.keyTakeaways.map((item, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-surface border border-border-dark">
                      <span className="text-[10px] font-extrabold text-yellow-brand block mb-1 uppercase">{item.habit}</span>
                      <span className="text-[11px] text-muted line-clamp-2">{item.benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-muted pt-3 border-t border-border-dark">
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
      <div className="h-16 px-4 sm:px-8 bg-charcoal/90 border-t border-border-dark flex items-center justify-between z-50">
        
        {/* Previous Button */}
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="px-4 py-2 rounded-xl bg-surface hover:bg-surface-elevated border border-border-dark text-offwhite text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-colors disabled:opacity-30 disabled:pointer-events-none"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Slide</span>
        </button>

        {/* Navigation Helper Key Hint */}
        <div className="hidden md:flex items-center gap-3 text-xs text-muted">
          <span>Navigate with <kbd className="px-2 py-1 bg-surface border border-border-dark rounded text-[10px] text-yellow-brand font-mono">←</kbd> <kbd className="px-2 py-1 bg-surface border border-border-dark rounded text-[10px] text-yellow-brand font-mono">→</kbd> keys</span>
          <span>•</span>
          <span>Exit with <kbd className="px-2 py-1 bg-surface border border-border-dark rounded text-[10px] text-yellow-brand font-mono">ESC</kbd></span>
        </div>

        {/* Next / Close Button */}
        {currentSlide < TOTAL_SLIDES - 1 ? (
          <button
            onClick={nextSlide}
            className="px-5 py-2 rounded-xl bg-yellow-brand hover:bg-yellow-warm text-black text-xs sm:text-sm font-black flex items-center gap-1.5 shadow-glow-yellow-sm transition-all hover:scale-105"
          >
            <span>Next Slide</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-yellow-brand hover:bg-yellow-warm text-black text-xs sm:text-sm font-black flex items-center gap-1.5 shadow-glow-yellow-sm transition-all hover:scale-105"
          >
            <span>Finish &amp; Return</span>
          </button>
        )}
      </div>

    </div>
  );
};

