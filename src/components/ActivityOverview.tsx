import React from 'react';
import { Moon, Utensils, Activity, Headphones, ArrowUpRight } from 'lucide-react';
import { ActivityOverviewItem } from '../types';

interface ActivityOverviewProps {
  items: ActivityOverviewItem[];
}

export const ActivityOverview: React.FC<ActivityOverviewProps> = ({ items }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Moon':
        return <Moon className="w-6 h-6 text-black" />;
      case 'Utensils':
        return <Utensils className="w-6 h-6 text-black" />;
      case 'Activity':
        return <Activity className="w-6 h-6 text-black" />;
      case 'Headphones':
        return <Headphones className="w-6 h-6 text-black" />;
      default:
        return <Activity className="w-6 h-6 text-black" />;
    }
  };

  return (
    <section id="overview" className="py-20 bg-charcoal/40 border-y border-border-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-yellow-brand uppercase tracking-widest mb-2">
              <span>00 / SYSTEM PROTOCOL</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-offwhite uppercase tracking-tight">
              Habits Overview
            </h2>
          </div>
          <p className="text-muted text-sm sm:text-base max-w-md">
            Click any habit card below to jump directly to its evidence log, reflections, and tracking telemetry.
          </p>
        </div>

        {/* 4 Cards Asymmetrical Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.targetSection}`}
              className="group relative rounded-3xl bg-surface border border-border-dark p-7 flex flex-col justify-between transition-all duration-300 hover:border-yellow-brand/70 hover:shadow-glow-yellow-sm hover:-translate-y-1 overflow-hidden"
            >
              {/* Subtle top yellow accent bar on hover */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-yellow-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div>
                {/* Number & Icon Row */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-mono font-bold text-yellow-brand bg-yellow-brand/10 border border-yellow-brand/20 px-2.5 py-1 rounded-full">
                    HABIT {item.number}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-yellow-brand flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    {getIcon(item.iconName)}
                  </div>
                </div>

                {/* Habit Title & Subtitle */}
                <h3 className="text-xl font-black text-offwhite mb-1 group-hover:text-yellow-brand transition-colors">
                  {item.title}
                </h3>
                <div className="text-xs font-bold text-yellow-warm tracking-wider uppercase mb-3">
                  {item.tagline}
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-muted leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              {/* Jump Link Footer */}
              <div className="pt-4 border-t border-border-dark flex items-center justify-between text-xs font-bold text-offwhite group-hover:text-yellow-brand transition-colors">
                <span>View Evidence &amp; Logs</span>
                <ArrowUpRight className="w-4 h-4 text-yellow-brand transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};

