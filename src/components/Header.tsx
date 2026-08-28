import React, { useState, useEffect } from 'react';
import { Presentation, Download, Printer, Menu, X, Moon, Utensils, Activity, Headphones } from 'lucide-react';
import { PersonalInfo } from '../types';

interface HeaderProps {
  personalInfo: PersonalInfo;
  onEnterPresentation: () => void;
  onDownloadPptx: () => void;
  onPrint: () => void;
  isDownloadingPptx?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  personalInfo,
  onEnterPresentation,
  onDownloadPptx,
  onPrint,
  isDownloadingPptx = false,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Overview', href: '#overview' },
    { label: 'Sleep', href: '#sleep-section', icon: Moon },
    { label: 'Eating', href: '#nutrition-section', icon: Utensils },
    { label: 'Exercise', href: '#exercise-section', icon: Activity },
    { label: 'Mindfulness', href: '#mindfulness-section', icon: Headphones },
    { label: 'Synthesis', href: '#reflection-section' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md border-b border-border-dark py-3 shadow-lg'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand / Name Tag */}
        <a href="#top" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-yellow-brand text-black flex items-center justify-center font-black text-lg shadow-glow-yellow-sm transition-transform duration-300 group-hover:scale-105">
            R
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold tracking-tight text-offwhite text-sm sm:text-base group-hover:text-yellow-brand transition-colors">
                {personalInfo.name}
              </span>
              <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-yellow-brand/20 text-yellow-brand border border-yellow-brand/30">
                {personalInfo.section}
              </span>
            </div>
            <p className="text-[11px] text-muted tracking-wider uppercase hidden sm:block">
              {personalInfo.projectTitle}
            </p>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs uppercase tracking-wider font-semibold text-muted hover:text-yellow-brand transition-colors flex items-center gap-1.5"
            >
              {item.icon && <item.icon className="w-3.5 h-3.5" />}
              {item.label}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center gap-2.5">
          <button
            onClick={onPrint}
            title="Print or Save as PDF"
            className="p-2 rounded-xl bg-surface border border-border-dark text-muted hover:text-offwhite hover:border-yellow-brand/50 transition-colors"
          >
            <Printer className="w-4 h-4" />
          </button>

          <button
            onClick={onDownloadPptx}
            disabled={isDownloadingPptx}
            title="Download PowerPoint Presentation (.pptx)"
            className="px-3 py-2 rounded-xl bg-surface border border-border-dark text-offwhite text-xs font-bold tracking-wide hover:border-yellow-brand/50 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            <Download className={`w-3.5 h-3.5 text-yellow-brand ${isDownloadingPptx ? 'animate-bounce' : ''}`} />
            <span>{isDownloadingPptx ? 'Generating...' : 'Download PPT'}</span>
          </button>

          <button
            onClick={onEnterPresentation}
            className="px-4 py-2 rounded-xl bg-yellow-brand hover:bg-yellow-warm text-black font-extrabold text-xs tracking-wider uppercase shadow-glow-yellow-sm transition-all duration-300 hover:shadow-glow-yellow flex items-center gap-2 active:scale-95"
          >
            <Presentation className="w-4 h-4" />
            <span>Present Mode</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={onEnterPresentation}
            className="p-2 rounded-lg bg-yellow-brand text-black font-bold"
            title="Present"
          >
            <Presentation className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-surface border border-border-dark text-offwhite"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-surface-elevated/98 border-b border-border-dark px-4 py-6 mt-2 shadow-2xl backdrop-blur-xl animate-fadeIn">
          <nav className="flex flex-col gap-4">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-offwhite hover:text-yellow-brand py-2 border-b border-border-dark/50 flex items-center gap-3"
              >
                {item.icon && <item.icon className="w-4 h-4 text-yellow-brand" />}
                {item.label}
              </a>
            ))}

            <div className="pt-4 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onDownloadPptx();
                }}
                disabled={isDownloadingPptx}
                className="w-full py-3 rounded-xl bg-surface border border-border-dark text-offwhite text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4 text-yellow-brand" />
                <span>{isDownloadingPptx ? 'Generating PowerPoint...' : 'Download PowerPoint (.pptx)'}</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onPrint();
                }}
                className="w-full py-3 rounded-xl bg-surface border border-border-dark text-muted text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save as PDF</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

