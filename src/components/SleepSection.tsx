import React from 'react';
import { Moon, Clock, ExternalLink, Sparkles, CheckCircle2 } from 'lucide-react';
import { SleepData } from '../types';
import { ImagePlaceholder } from './ImagePlaceholder';

interface SleepSectionProps {
  data: SleepData;
}

export const SleepSection: React.FC<SleepSectionProps> = ({ data }) => {
  return (
    <section id="sleep-section" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Number Tag */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-brand/10 border border-yellow-brand/30 text-yellow-brand text-xs font-mono font-bold uppercase tracking-widest mb-3">
            <Moon className="w-3.5 h-3.5" />
            <span>HABIT 01 / FOUR HABITS PROTOCOL</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-offwhite uppercase tracking-tight">
            Sleep — <span className="text-yellow-brand">{data.subtitle}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Image & Photo Frame */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <ImagePlaceholder
              src={data.imagePath}
              alt="Sleep Tracker and Morning State"
              aspectRatio="video"
              badge="Sleep Telemetry"
              caption="Habit 01 Evidence: Circadian Sleep Analysis & Morning Reset"
              className="shadow-xl"
            />

            {/* Quick Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {data.metrics.map((m, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-surface border border-border-dark flex flex-col">
                  <span className="text-[10px] font-bold text-muted uppercase tracking-wider mb-1">{m.label}</span>
                  <span className="text-sm font-extrabold text-yellow-brand">{m.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Detailed Telemetry, Reflection & Tracker Action */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            
            {/* Primary Sleep Schedule Card */}
            <div className="rounded-3xl bg-surface border border-border-dark p-7 relative overflow-hidden">
              <div className="flex items-center justify-between pb-5 mb-5 border-b border-border-dark">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-yellow-brand/20 border border-yellow-brand/30 flex items-center justify-center text-yellow-brand">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-offwhite uppercase">Circadian Schedule</h3>
                    <p className="text-xs text-muted">Documented sleep and awakening telemetry</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-yellow-brand bg-yellow-brand/10 border border-yellow-brand/30 px-3 py-1 rounded-full">
                  {data.qualityRating || '92% Quality'}
                </span>
              </div>

              {/* Schedule Metric Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="p-4 rounded-2xl bg-charcoal border border-border-dark">
                  <span className="text-[11px] font-bold text-muted uppercase tracking-wider block mb-1">Bedtime</span>
                  <span className="text-lg font-black text-offwhite">{data.bedtime}</span>
                </div>
                <div className="p-4 rounded-2xl bg-charcoal border border-border-dark">
                  <span className="text-[11px] font-bold text-muted uppercase tracking-wider block mb-1">Wake-up Time</span>
                  <span className="text-lg font-black text-offwhite">{data.wakeupTime}</span>
                </div>
                <div className="p-4 rounded-2xl bg-charcoal border border-yellow-brand/40 bg-yellow-brand/5">
                  <span className="text-[11px] font-bold text-yellow-brand uppercase tracking-wider block mb-1">Duration</span>
                  <span className="text-lg font-black text-yellow-brand">{data.duration}</span>
                </div>
              </div>

              {/* Reflection Callout */}
              <div className="p-5 rounded-2xl bg-charcoal/80 border border-border-dark mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-yellow-brand" />
                  <span className="text-xs font-bold text-offwhite uppercase tracking-wider">Cognitive Reflection</span>
                </div>
                <p className="text-sm text-offwhite/90 leading-relaxed italic">
                  "{data.reflection}"
                </p>
              </div>

              {/* Sleep Tracker Button */}
              <a
                href={data.trackerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 rounded-2xl bg-yellow-brand hover:bg-yellow-warm text-black font-extrabold text-xs tracking-wider uppercase shadow-glow-yellow-sm transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5"
              >
                <span>Open Sleep Tracker</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Neuro-Recovery Takeaway Card */}
            <div className="p-5 rounded-2xl bg-surface/60 border border-border-dark flex items-start gap-4">
              <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 mt-0.5">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-extrabold text-offwhite uppercase tracking-wider mb-1">
                  System Restart Benchmark
                </h4>
                <p className="text-xs text-muted leading-relaxed">
                  Completing four full 90-minute sleep cycles enables maximal glymphatic brain clearance, memory consolidation, and immediate morning neuro-focus.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

