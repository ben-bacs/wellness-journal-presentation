import React from 'react';
import { Presentation, Download, ArrowDown, Sparkles, ShieldCheck } from 'lucide-react';
import { WellnessContent } from '../types';
import { ImagePlaceholder } from './ImagePlaceholder';

interface HeroProps {
  data: WellnessContent;
  onEnterPresentation: () => void;
  onDownloadPptx: () => void;
  isDownloadingPptx?: boolean;
}

export const Hero: React.FC<HeroProps> = ({
  data,
  onEnterPresentation,
  onDownloadPptx,
  isDownloadingPptx = false,
}) => {
  return (
    <section id="top" className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden">
      {/* Ambient background glow accents */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-yellow-brand/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-yellow-brand/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Headline & Identity */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-yellow-brand/40 text-yellow-brand text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-yellow-brand" />
              <span>{data.hero.badge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight text-offwhite leading-[1.05] uppercase mb-4">
              A Day of <span className="text-yellow-brand underline decoration-yellow-brand/30 underline-offset-8">Reset</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-2xl font-bold text-yellow-warm tracking-wide mb-6">
              {data.personalInfo.subtitle}
            </p>

            {/* Student & Course Tag Card */}
            <div className="flex flex-wrap items-center gap-3 p-3 px-4 rounded-2xl bg-surface border border-border-dark mb-6">
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted font-medium">Author:</span>
                <span className="text-sm font-extrabold text-offwhite">{data.personalInfo.name}</span>
              </div>
              <span className="text-border-dark">•</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted font-medium">Section:</span>
                <span className="text-sm font-extrabold text-yellow-brand">{data.personalInfo.section}</span>
              </div>
              <span className="text-border-dark">•</span>
              <div className="flex items-center gap-1.5 text-xs text-muted">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Verified Protocol</span>
              </div>
            </div>

            {/* Introduction Paragraph */}
            <p className="text-muted text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
              {data.hero.intro}
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <button
                onClick={onEnterPresentation}
                className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-yellow-brand hover:bg-yellow-warm text-black font-extrabold text-sm tracking-wider uppercase shadow-glow-yellow transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2.5"
              >
                <Presentation className="w-5 h-5" />
                <span>Presentation Mode</span>
              </button>

              <button
                onClick={onDownloadPptx}
                disabled={isDownloadingPptx}
                className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-surface hover:bg-surface-elevated border border-border-dark hover:border-yellow-brand/50 text-offwhite font-bold text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2.5 disabled:opacity-50"
              >
                <Download className={`w-4 h-4 text-yellow-brand ${isDownloadingPptx ? 'animate-bounce' : ''}`} />
                <span>{isDownloadingPptx ? 'Generating PowerPoint...' : 'Download PPTX'}</span>
              </button>

              <a
                href="#overview"
                className="w-full sm:w-auto px-5 py-4 rounded-2xl text-muted hover:text-offwhite font-semibold text-xs tracking-wider uppercase transition-colors flex items-center justify-center gap-2"
              >
                <span>Scroll to Journal</span>
                <ArrowDown className="w-4 h-4 text-yellow-brand animate-bounce" />
              </a>
            </div>

            {/* Quick Stats Strip */}
            <div className="grid grid-cols-3 gap-4 w-full mt-10 pt-8 border-t border-border-dark">
              {data.hero.quickStats.map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="text-[11px] font-bold text-muted uppercase tracking-wider mb-1">
                    {stat.label}
                  </span>
                  <span className="text-sm sm:text-base font-extrabold text-offwhite">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Hero Visual Container in Asymmetric Gold Frame */}
          <div className="lg:col-span-5 relative">
            {/* Gold Geometric Backdrop Offset (matching reference slide aesthetic) */}
            <div className="absolute -top-4 -right-4 w-full h-full rounded-3xl bg-yellow-brand/20 -z-10 translate-x-2 translate-y-2 hidden sm:block border border-yellow-brand/30" />
            
            <div className="relative">
              <ImagePlaceholder
                src={data.hero.coverImagePath}
                alt="A Day of Reset - Cover Photo"
                aspectRatio="square"
                badge="Cover Photo"
                caption="Benedict Neil D. Bacud (BSIT 4B) • System Performance Protocol"
                priority={true}
                className="shadow-2xl border-2 border-border-dark hover:border-yellow-brand transition-colors duration-500"
              />

              {/* Floating Asymmetric Pill Badge Over Image */}
              <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-charcoal/95 backdrop-blur-md p-4 rounded-2xl border border-yellow-brand/40 shadow-card-dark flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-yellow-brand flex items-center justify-center text-black font-black">
                  4
                </div>
                <div>
                  <div className="text-xs font-bold text-offwhite uppercase tracking-wider">Lifestyle Pillars</div>
                  <div className="text-[11px] text-yellow-brand font-medium">Sleep • Eat • Run • Listen</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

