import React from 'react';
import { Presentation, Download, Printer, ArrowUp, CheckCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface DownloadSectionProps {
  onEnterPresentation: () => void;
  onDownloadPptx: () => void;
  onPrint: () => void;
  isDownloadingPptx?: boolean;
}

export const DownloadSection: React.FC<DownloadSectionProps> = ({
  onEnterPresentation,
  onDownloadPptx,
  onPrint,
  isDownloadingPptx = false,
}) => {
  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.85 },
      colors: ['#FFC400', '#FFD84D', '#FFFFFF', '#171717'],
    });
  };

  const handleDownload = () => {
    triggerConfetti();
    onDownloadPptx();
  };

  return (
    <section id="downloads" className="py-20 bg-surface/50 border-t border-border-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="rounded-3xl bg-surface border border-yellow-brand/30 p-8 sm:p-12 relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Info */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-brand/10 border border-yellow-brand/30 text-yellow-brand text-xs font-mono font-bold uppercase tracking-widest mb-4">
                <span>PRESENTATION &amp; EXPORT</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-offwhite uppercase tracking-tight mb-3">
                Downloads &amp; Slide Deck
              </h2>
              <p className="text-muted text-sm leading-relaxed mb-6">
                Access the presentation in full-screen interactive mode or export the official 7-slide 16:9 PowerPoint deck with all telemetry, links, and high-contrast styling.
              </p>

              <div className="space-y-2 text-xs text-muted">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-yellow-brand" />
                  <span>16:9 Widescreen Presentation Ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-yellow-brand" />
                  <span>Includes Clickable Telemetry &amp; Location Links</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-yellow-brand" />
                  <span>Optimized for PDF Printing / Archiving</span>
                </div>
              </div>
            </div>

            {/* Right Action Buttons */}
            <div className="lg:col-span-6 flex flex-col sm:flex-row flex-wrap gap-4 justify-end">
              
              <button
                onClick={onEnterPresentation}
                className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-yellow-brand hover:bg-yellow-warm text-black font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-glow-yellow transition-all duration-300 flex items-center justify-center gap-2.5 hover:-translate-y-0.5"
              >
                <Presentation className="w-4 h-4" />
                <span>Launch Presentation</span>
              </button>

              <button
                onClick={handleDownload}
                disabled={isDownloadingPptx}
                className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-charcoal hover:bg-surface-elevated border border-yellow-brand/40 text-offwhite font-bold text-xs sm:text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2.5 hover:-translate-y-0.5 disabled:opacity-50"
              >
                <Download className={`w-4 h-4 text-yellow-brand ${isDownloadingPptx ? 'animate-bounce' : ''}`} />
                <span>{isDownloadingPptx ? 'Generating .pptx...' : 'Download PowerPoint'}</span>
              </button>

              <button
                onClick={onPrint}
                className="w-full sm:w-auto px-5 py-4 rounded-2xl bg-surface border border-border-dark hover:border-yellow-brand/40 text-muted hover:text-offwhite font-bold text-xs sm:text-sm tracking-wider uppercase transition-colors flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4" />
                <span>Print / PDF</span>
              </button>

              <a
                href="#top"
                className="w-full sm:w-auto px-5 py-4 rounded-2xl bg-surface border border-border-dark hover:border-yellow-brand/40 text-muted hover:text-offwhite font-bold text-xs sm:text-sm tracking-wider uppercase transition-colors flex items-center justify-center gap-2"
              >
                <ArrowUp className="w-4 h-4 text-yellow-brand" />
                <span>Return to Top</span>
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

