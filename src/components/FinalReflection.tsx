import React from 'react';
import { Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';
import { FinalReflectionData, PersonalInfo } from '../types';

interface FinalReflectionProps {
  data: FinalReflectionData;
  personalInfo: PersonalInfo;
}

export const FinalReflection: React.FC<FinalReflectionProps> = ({ data, personalInfo }) => {
  return (
    <section id="reflection-section" className="py-24 border-t border-border-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-brand/10 border border-yellow-brand/30 text-yellow-brand text-xs font-mono font-bold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SYNTHESIS &amp; CONCLUSION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-offwhite uppercase tracking-tight mb-4">
            System <span className="text-yellow-brand">Synthesis</span>
          </h2>
          <p className="text-muted text-sm sm:text-base">
            Holistic integration of the four wellness interventions for sustained academic and personal performance.
          </p>
        </div>

        {/* Big Quote / Editorial Banner */}
        <div className="rounded-3xl bg-surface border-2 border-yellow-brand/40 p-8 sm:p-12 mb-12 relative overflow-hidden shadow-glow-yellow-sm">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-yellow-brand/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <p className="text-lg sm:text-2xl font-bold text-offwhite leading-relaxed italic mb-6">
              "{data.mainReflection}"
            </p>
            
            <div className="inline-flex items-center gap-3 p-2 px-4 rounded-full bg-charcoal border border-border-dark">
              <span className="w-2 h-2 rounded-full bg-yellow-brand" />
              <span className="text-xs font-bold text-yellow-warm">{personalInfo.name}</span>
              <span className="text-muted text-xs">•</span>
              <span className="text-xs text-muted">{personalInfo.section}</span>
            </div>
          </div>
        </div>

        {/* 4 Pillars Summary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {data.keyTakeaways.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-surface border border-border-dark p-6 flex flex-col justify-between hover:border-yellow-brand/40 transition-colors"
            >
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle2 className="w-4 h-4 text-yellow-brand" />
                  <h3 className="text-sm font-extrabold text-offwhite uppercase">
                    {item.habit}
                  </h3>
                </div>
                <p className="text-xs text-muted leading-relaxed">
                  {item.benefit}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Final Takeaway Callout */}
        <div className="p-6 rounded-2xl bg-charcoal border border-border-dark flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-yellow-brand/20 border border-yellow-brand/30 flex items-center justify-center text-yellow-brand shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-extrabold text-offwhite uppercase tracking-wider block">
                Conclusion Principle
              </span>
              <p className="text-xs text-muted">
                {data.concludingThought}
              </p>
            </div>
          </div>
          <span className="text-xs font-mono font-bold text-yellow-brand px-3 py-1.5 rounded-lg bg-surface border border-border-dark shrink-0">
            100% RECOVERY ACHIEVED
          </span>
        </div>

      </div>
    </section>
  );
};

