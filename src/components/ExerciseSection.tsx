import React from 'react';
import { Activity, Compass, Calendar, Timer, Gauge, Heart, ExternalLink, Sparkles, Footprints } from 'lucide-react';
import { ExerciseData } from '../types';
import { ImagePlaceholder } from './ImagePlaceholder';

interface ExerciseSectionProps {
  data: ExerciseData;
}

export const ExerciseSection: React.FC<ExerciseSectionProps> = ({ data }) => {
  return (
    <section id="exercise-section" className="py-24 border-t border-border-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-brand/10 border border-yellow-brand/30 text-yellow-brand text-xs font-mono font-bold uppercase tracking-widest mb-3">
            <Activity className="w-3.5 h-3.5" />
            <span>HABIT 03 / FOUR HABITS PROTOCOL</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-offwhite uppercase tracking-tight mb-2">
            Physical Exercise — <span className="text-yellow-brand">{data.subtitle}</span>
          </h2>
          <p className="text-yellow-warm font-bold text-base">
            {data.activityType}
          </p>
        </div>

        {/* 3 Jogging Images Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {data.imagePaths.map((path, idx) => {
            const labels = [
              'Route & Start Position',
              'Pace & Split Progression',
              'Post-Run Aerobic Recovery',
            ];
            return (
              <ImagePlaceholder
                key={idx}
                src={path}
                alt={`Jogging Session Evidence ${idx + 1}`}
                aspectRatio="video"
                badge={`Photo 0${idx + 1}`}
                caption={labels[idx] || `Session Visual ${idx + 1}`}
                className="shadow-lg hover:border-yellow-brand/70"
              />
            );
          })}
        </div>

        {/* Performance Telemetry Grid & Reflection */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Key Metrics Grid */}
          <div className="lg:col-span-7 rounded-3xl bg-surface border border-border-dark p-7">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-border-dark">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-yellow-brand/20 border border-yellow-brand/30 flex items-center justify-center text-yellow-brand">
                  <Gauge className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-offwhite uppercase">Session Metrics</h3>
                  <p className="text-xs text-muted flex items-center gap-1.5 mt-0.5">
                    <Calendar className="w-3.5 h-3.5 text-yellow-brand" />
                    <span>{data.date}</span>
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono font-bold text-yellow-brand bg-yellow-brand/10 border border-yellow-brand/30 px-3 py-1 rounded-full">
                {data.distance}
              </span>
            </div>

            {/* Metrics Cards 2x2 */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
              <div className="p-4 rounded-2xl bg-charcoal border border-border-dark">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-muted uppercase tracking-wider mb-1">
                  <Footprints className="w-3.5 h-3.5 text-yellow-brand" />
                  <span>Distance</span>
                </div>
                <div className="text-xl font-black text-offwhite">{data.distance}</div>
              </div>

              <div className="p-4 rounded-2xl bg-charcoal border border-border-dark">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-muted uppercase tracking-wider mb-1">
                  <Timer className="w-3.5 h-3.5 text-yellow-brand" />
                  <span>Duration</span>
                </div>
                <div className="text-xl font-black text-offwhite">{data.duration}</div>
              </div>

              <div className="p-4 rounded-2xl bg-charcoal border border-yellow-brand/40 bg-yellow-brand/5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-yellow-brand uppercase tracking-wider mb-1">
                  <Gauge className="w-3.5 h-3.5 text-yellow-brand" />
                  <span>Avg Pace</span>
                </div>
                <div className="text-xl font-black text-yellow-brand">{data.avgPace}</div>
              </div>
            </div>

            {/* Route Box */}
            <div className="p-4 rounded-2xl bg-charcoal/90 border border-border-dark flex items-center gap-3">
              <Compass className="w-5 h-5 text-yellow-brand shrink-0" />
              <div>
                <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">Verified Location / Route</span>
                <span className="text-xs sm:text-sm font-bold text-offwhite">{data.routeLocation}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Reflection & Strava Profile Action */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            <div className="rounded-3xl bg-surface border border-yellow-brand/30 p-7 relative overflow-hidden">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-yellow-brand" />
                <h4 className="text-xs font-extrabold text-yellow-brand uppercase tracking-wider">
                  Exercise Reflection
                </h4>
              </div>
              <p className="text-sm text-offwhite/90 leading-relaxed italic mb-6">
                "{data.reflection}"
              </p>

              {/* Strava Button */}
              <a
                href={data.stravaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 rounded-2xl bg-yellow-brand hover:bg-yellow-warm text-black font-extrabold text-xs tracking-wider uppercase shadow-glow-yellow-sm transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5"
              >
                <span>View Strava Profile</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="p-5 rounded-2xl bg-surface border border-border-dark flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-yellow-brand/10 border border-yellow-brand/20 flex items-center justify-center text-yellow-brand shrink-0">
                <Heart className="w-5 h-5" />
              </div>
              <p className="text-xs text-muted leading-relaxed">
                Cardiovascular movement enhances systemic circulation, elevates mitochondrial biogenesis, and promotes acute neuroplasticity.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

