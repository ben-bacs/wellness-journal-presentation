import { useState, useCallback } from 'react';
import { wellnessData } from './data/wellness';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ActivityOverview } from './components/ActivityOverview';
import { SleepSection } from './components/SleepSection';
import { NutritionSection } from './components/NutritionSection';
import { ExerciseSection } from './components/ExerciseSection';
import { MusicSection } from './components/MusicSection';
import { FinalReflection } from './components/FinalReflection';
import { DownloadSection } from './components/DownloadSection';
import { Footer } from './components/Footer';
import { PresentationMode } from './components/PresentationMode';
import { generateWellnessPresentation } from './utils/pptxExport';

export function App() {
  const [isPresentationOpen, setIsPresentationOpen] = useState(false);
  const [isDownloadingPptx, setIsDownloadingPptx] = useState(false);

  const handleEnterPresentation = useCallback(() => {
    setIsPresentationOpen(true);
  }, []);

  const handleClosePresentation = useCallback(() => {
    setIsPresentationOpen(false);
  }, []);

  const handleDownloadPptx = useCallback(async () => {
    try {
      setIsDownloadingPptx(true);
      await generateWellnessPresentation(wellnessData);
    } catch (error) {
      console.error('Failed to generate PowerPoint presentation:', error);
      alert('An error occurred while generating the PowerPoint presentation. Please check console.');
    } finally {
      setIsDownloadingPptx(false);
    }
  }, []);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  return (
    <div className="min-h-screen bg-background text-offwhite selection:bg-yellow-brand selection:text-black">
      {/* Top Sticky Header */}
      <Header
        personalInfo={wellnessData.personalInfo}
        onEnterPresentation={handleEnterPresentation}
        onDownloadPptx={handleDownloadPptx}
        onPrint={handlePrint}
        isDownloadingPptx={isDownloadingPptx}
      />

      {/* Main Journal Scrolling Content */}
      <main>
        {/* 1. Hero / Cover Section */}
        <Hero
          data={wellnessData}
          onEnterPresentation={handleEnterPresentation}
          onDownloadPptx={handleDownloadPptx}
          isDownloadingPptx={isDownloadingPptx}
        />

        {/* 2. Overview Grid */}
        <ActivityOverview items={wellnessData.overview} />

        {/* 3. Habit 01: Sleep — System Restart */}
        <SleepSection data={wellnessData.sleep} />

        {/* 4. Habit 02: Healthy Eating — Proper Fuel */}
        <NutritionSection data={wellnessData.nutrition} />

        {/* 5. Habit 03: Physical Exercise — Performance Maintenance */}
        <ExerciseSection data={wellnessData.exercise} />

        {/* 6. Habit 04: Music & Mindfulness — Mental Reset */}
        <MusicSection data={wellnessData.musicMindfulness} />

        {/* 7. Final Reflection & Synthesis */}
        <FinalReflection
          data={wellnessData.finalReflection}
          personalInfo={wellnessData.personalInfo}
        />

        {/* 8. Downloads & Presentation Jump Bar */}
        <DownloadSection
          onEnterPresentation={handleEnterPresentation}
          onDownloadPptx={handleDownloadPptx}
          onPrint={handlePrint}
          isDownloadingPptx={isDownloadingPptx}
        />
      </main>

      {/* Footer */}
      <Footer
        personalInfo={wellnessData.personalInfo}
        onEnterPresentation={handleEnterPresentation}
      />

      {/* Full-Screen Presentation Mode Modal */}
      {isPresentationOpen && (
        <PresentationMode
          data={wellnessData}
          onClose={handleClosePresentation}
          onDownloadPptx={handleDownloadPptx}
          isDownloadingPptx={isDownloadingPptx}
        />
      )}
    </div>
  );
}

export default App;

