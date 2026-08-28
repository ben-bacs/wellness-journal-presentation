import React from 'react';
import { PersonalInfo } from '../types';
import { ShieldCheck, Sparkles } from 'lucide-react';

interface FooterProps {
  personalInfo: PersonalInfo;
  onEnterPresentation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ personalInfo, onEnterPresentation }) => {
  return (
    <footer className="bg-charcoal border-t border-border-dark py-16 text-muted relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-border-dark items-start">
          
          {/* Col 1: Brand & Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-yellow-brand text-black flex items-center justify-center font-black text-lg shadow-glow-yellow-sm">
                R
              </div>
              <div>
                <h3 className="font-extrabold text-offwhite text-base tracking-tight">
                  {personalInfo.projectTitle}
                </h3>
                <p className="text-xs text-yellow-warm font-semibold">
                  {personalInfo.subtitle}
                </p>
              </div>
            </div>

            <p className="text-xs text-muted leading-relaxed max-w-sm mb-4">
              A personal wellness portfolio and interactive presentation tracking four essential recovery habits for peak academic and cognitive stamina.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border-dark text-[11px] text-offwhite">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Static GitHub Pages Ready Deployment</span>
            </div>
          </div>

          {/* Col 2: Student Information */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold text-yellow-brand uppercase tracking-widest mb-4">
              Student Credentials
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-surface border border-border-dark">
                <span className="text-muted">Student Name:</span>
                <span className="font-extrabold text-offwhite">{personalInfo.name}</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-surface border border-border-dark">
                <span className="text-muted">Course &amp; Section:</span>
                <span className="font-extrabold text-yellow-brand">{personalInfo.section}</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-surface border border-border-dark">
                <span className="text-muted">Academic Program:</span>
                <span className="font-medium text-offwhite text-[11px]">{personalInfo.institution}</span>
              </div>
            </div>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold text-yellow-brand uppercase tracking-widest mb-4">
              Sections &amp; Modes
            </h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <a href="#overview" className="hover:text-yellow-brand transition-colors flex items-center gap-1.5">
                  <span>→ Habits Overview</span>
                </a>
              </li>
              <li>
                <a href="#sleep-section" className="hover:text-yellow-brand transition-colors flex items-center gap-1.5">
                  <span>→ 01. Sleep: System Restart</span>
                </a>
              </li>
              <li>
                <a href="#nutrition-section" className="hover:text-yellow-brand transition-colors flex items-center gap-1.5">
                  <span>→ 02. Nutrition: Proper Fuel</span>
                </a>
              </li>
              <li>
                <a href="#exercise-section" className="hover:text-yellow-brand transition-colors flex items-center gap-1.5">
                  <span>→ 03. Jogging: Maintenance</span>
                </a>
              </li>
              <li>
                <a href="#mindfulness-section" className="hover:text-yellow-brand transition-colors flex items-center gap-1.5">
                  <span>→ 04. Music &amp; Mindfulness</span>
                </a>
              </li>
              <li>
                <button
                  onClick={onEnterPresentation}
                  className="text-yellow-brand hover:underline font-bold flex items-center gap-1.5 mt-2"
                >
                  <Sparkles className="w-3.5 h-3.5 text-yellow-brand" />
                  <span>Launch 16:9 Slide Presentation</span>
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright & Central Data Note */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <div>
            © {new Date().getFullYear()} {personalInfo.name} ({personalInfo.section}). All rights reserved.
          </div>
          <div className="text-[11px] text-muted flex items-center gap-1.5">
            <span>Configured via</span>
            <code className="text-yellow-brand bg-surface px-2 py-0.5 rounded text-[11px] font-mono">
              src/data/wellness.ts
            </code>
          </div>
        </div>

      </div>
    </footer>
  );
};

