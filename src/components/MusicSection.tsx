import React from 'react';
import { Headphones, Music, ExternalLink, Sparkles, Radio, Smile, Frown, Waves } from 'lucide-react';
import { MusicMindfulnessData } from '../types';
import { ImagePlaceholder } from './ImagePlaceholder';

interface MusicSectionProps {
  data: MusicMindfulnessData;
}

export const MusicSection: React.FC<MusicSectionProps> = ({ data }) => {
  return (
    <section id="mindfulness-section" className="py-24 bg-charcoal/30 border-t border-border-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-brand/10 border border-yellow-brand/30 text-yellow-brand text-xs font-mono font-bold uppercase tracking-widest mb-3">
            <Headphones className="w-3.5 h-3.5" />
            <span>HABIT 04 / FOUR HABITS PROTOCOL</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-offwhite uppercase tracking-tight mb-2">
            Music &amp; Mindfulness — <span className="text-yellow-brand">{data.subtitle}</span>
          </h2>
          <p className="text-muted text-sm sm:text-base max-w-2xl">
            Intentional auditory conditioning to downregulate autonomic arousal and restore deep attention.
          </p>
        </div>

        {/* 2 Replaceable Images Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <ImagePlaceholder
            src={data.imagePaths[0]}
            alt="Auditory Immersion Session"
            aspectRatio="video"
            badge="Audio Environment"
            caption="Evidence: Headphone Setup & Acoustic Alpha Wave Immersion"
            className="shadow-xl hover:border-yellow-brand/70"
          />
          <ImagePlaceholder
            src={data.imagePaths[1]}
            alt="Mindfulness & Cognitive Reset"
            aspectRatio="video"
            badge="Mindfulness State"
            caption="Evidence: Screen-free Contemplation & Heart-Rate Deceleration"
            className="shadow-xl hover:border-yellow-brand/70"
          />
        </div>

        {/* Detailed Spotify, Mood Shift & Reflection Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Spotify Track & Playlist Card */}
          <div className="lg:col-span-6 rounded-3xl bg-surface border border-border-dark p-7">
            
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-border-dark">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-yellow-brand flex items-center justify-center text-black">
                  <Music className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-offwhite uppercase">Auditory Session</h3>
                  <p className="text-xs text-muted">Acoustic &amp; Neurological Alignment</p>
                </div>
              </div>
              <span className="text-xs font-mono font-bold text-yellow-brand bg-yellow-brand/10 border border-yellow-brand/30 px-3 py-1 rounded-full flex items-center gap-1.5">
                <Radio className="w-3 h-3 text-yellow-brand animate-pulse" />
                <span>{data.duration}</span>
              </span>
            </div>

            {/* Track Info Box */}
            <div className="p-4 rounded-2xl bg-charcoal border border-border-dark mb-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-surface-elevated border border-yellow-brand/30 flex items-center justify-center text-yellow-brand shrink-0">
                <Waves className="w-6 h-6" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-yellow-brand uppercase tracking-wider mb-0.5">
                  Playlist / Album
                </div>
                <div className="text-sm font-extrabold text-offwhite truncate">
                  {data.playlistOrAlbum}
                </div>
                <div className="text-xs text-muted truncate">
                  {data.artistOrGenre}
                </div>
              </div>
            </div>

            {/* Before vs After Mood Shift Comparison */}
            <div className="mb-6">
              <span className="text-[11px] font-bold text-muted uppercase tracking-wider block mb-3">
                Mood Shift State Transition
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Mood Before */}
                <div className="p-4 rounded-2xl bg-red-950/20 border border-red-500/30">
                  <div className="flex items-center gap-2 text-red-400 text-xs font-bold uppercase mb-1">
                    <Frown className="w-4 h-4" />
                    <span>State Before</span>
                  </div>
                  <p className="text-xs text-offwhite/90 leading-relaxed font-medium">
                    {data.moodBefore}
                  </p>
                </div>

                {/* Mood After */}
                <div className="p-4 rounded-2xl bg-yellow-brand/10 border border-yellow-brand/40">
                  <div className="flex items-center gap-2 text-yellow-brand text-xs font-bold uppercase mb-1">
                    <Smile className="w-4 h-4" />
                    <span>State After (Reset)</span>
                  </div>
                  <p className="text-xs text-offwhite font-bold leading-relaxed">
                    {data.moodAfter}
                  </p>
                </div>
              </div>
            </div>

            {/* Spotify Button */}
            <a
              href={data.spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 rounded-xl bg-charcoal hover:bg-yellow-brand text-muted hover:text-black border border-border-dark hover:border-yellow-brand text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 group/btn"
            >
              <Headphones className="w-4 h-4 text-yellow-brand group-hover/btn:text-black transition-colors" />
              <span>Open Spotify Profile / Playlist</span>
              <ExternalLink className="w-3.5 h-3.5 ml-auto opacity-60 group-hover/btn:opacity-100" />
            </a>

          </div>

          {/* Right: Mindfulness Reflection & Protocol Pillars */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            
            <div className="rounded-3xl bg-surface border border-yellow-brand/30 p-7 relative overflow-hidden">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-yellow-brand" />
                <h4 className="text-xs font-extrabold text-yellow-brand uppercase tracking-wider">
                  Mindfulness Reflection
                </h4>
              </div>
              <p className="text-sm text-offwhite/90 leading-relaxed italic mb-6">
                "{data.reflection}"
              </p>

              {/* Protocol Focus Pillars */}
              <div className="pt-4 border-t border-border-dark">
                <span className="text-[10px] font-bold text-muted uppercase tracking-wider block mb-3">
                  Applied Mindfulness Protocols
                </span>
                <div className="space-y-2">
                  {data.focusPillars.map((pillar, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs text-offwhite">
                      <div className="w-1.5 h-1.5 rounded-full bg-yellow-brand" />
                      <span>{pillar}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-surface border border-border-dark flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-yellow-brand/10 border border-yellow-brand/20 flex items-center justify-center text-yellow-brand shrink-0">
                <Waves className="w-5 h-5" />
              </div>
              <p className="text-xs text-muted leading-relaxed">
                Intentional auditory meditation resets cognitive fatigue, clearing working memory for enhanced executive function.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

