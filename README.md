# A Day of Reset: Four Habits for Better System Performance

> **A Personal Wellness Journal & Interactive Presentation Web Application**  
> **Author:** Benedict Neil D. Bacud  
> **Academic Section:** BSIT 4B  
> **Program:** Bachelor of Science in Information Technology (BSIT)  
> **Live Site:** [https://ben-bacs.github.io/wellness-journal-presentation/](https://ben-bacs.github.io/wellness-journal-presentation/)

---

## 🌟 Project Overview

**"A Day of Reset"** is a dedicated 24-hour lifestyle and wellness protocol developed to document, analyze, and present four essential recovery interventions that restore cognitive clarity and peak biological system performance for IT students and professionals:

1. 🌙 **Sleep (System Restart)** — Restoring circadian rhythm, memory consolidation, and neurochemical stability through tracked sleep telemetry.
2. 🥗 **Healthy Eating (Proper Fuel)** — Metabolic fuel delivery across three balanced meals in Iloilo City with mapped GPS coordinates.
3. 🏃‍♂️ **Physical Exercise (Performance Maintenance)** — Evening cardiovascular jogging along Mandurriao & Megaworld Boulevard logged via Strava.
4. 🎧 **Music & Mindfulness (Mental Reset)** — Auditory immersion with Chase Atlantic discography and mindful meditation to decelerate stress and reset attention.

The application functions both as an **editorial scrolling journal** and as a **full-screen 16:9 interactive presentation deck** with built-in client-side **PowerPoint (.pptx) export** and **PDF print** stylesheets.

---

## 🎨 Visual Identity & Design System

The visual language is built around a high-contrast editorial aesthetic:
- **Pitch Black (`#090909`) & Surface Charcoal (`#141414`)**: Clean dark background minimizing visual fatigue.
- **Golden Yellow Accent (`#FFC400`) & Warm Amber (`#FFD84D`)**: Highlighting key metrics, activity badges, and interactive elements.
- **Off-White (`#F8F8F5`) & Muted Gray (`#A8A8A8`)**: High-contrast, readable typography adhering to WCAG AA guidelines.
- **Geometric Squircles & Asymmetric Split Panels**: Modern slide deck cards with subtle ambient glow effects.

---

## 🚀 Key Features

### 1. Dual-Mode Experience
- **Journal Mode**: Interactive multi-section responsive portfolio covering evidence photos, nutritional breakdowns, GPS routes, and reflections.
- **Presentation Mode**: Full-screen 16:9 slide deck with:
  - 7 custom slide layouts.
  - Keyboard navigation (`←`, `→`, `Space`, `Esc`).
  - Mobile swipe gestures and slide progress indicators.
  - Fullscreen API toggle with graceful browser fallback.

### 2. Live Telemetry & Evidence Integration
- **Sleep Session**: Verified with `6h 09m` sleep time, `92/100` sleep rating, and active link to [Benedict's Sleep Tracker](https://ben-bacs.github.io/Sleep-Tracker/).
- **Nutrition Grid**: 3 meal cards (Breakfast, Lunch, Dinner) with ingredients, nutritional impacts, and direct Google Maps pins in Jaro and KALANPH.
- **Jogging Session**: `3.60 km` at `6:26 /km` pace along Megaworld Blvd verified with Strava telemetry and link to [Benedict's Strava Profile](https://strava.app.link/TiQ27CvxY5b).
- **Mindfulness Session**: 45-minute meditation with over-ear audio and direct link to [Chase Atlantic's Spotify Album](https://open.spotify.com/album/6rcnUgf07ihw83jjuaCXfR?si=_UNXfs_gR1ebqHv15rz0Zw).

### 3. PowerPoint (.pptx) Generator
- Client-side slide deck generator using `pptxgenjs` in `src/utils/pptxExport.ts`.
- Downloads `benedict-bacud-wellness-journal.pptx` in 16:9 widescreen layout with dark gold styling and clickable hyperlinks.

### 4. Print / PDF Export
- `@media print` optimized CSS in `src/index.css` formatting each section with clean page breaks for PDF generation (`Ctrl + P` / `Cmd + P`).

---

## 🛠️ Technology Stack

| Technology | Purpose |
| :--- | :--- |
| **React 18** | UI component architecture and state management |
| **TypeScript** | Type-safe data models and interface definitions |
| **Vite 6** | Modern bundler configured with relative paths (`base: './'`) |
| **Tailwind CSS** | Custom styling, color tokens, and responsive layouts |
| **Lucide React** | Consistent, clean iconography |
| **PptxGenJS** | Client-side 16:9 PowerPoint (.pptx) presentation export |
| **Canvas Confetti** | Subtle interactive feedback on export actions |
| **GitHub Actions** | Automated CI/CD pipeline for GitHub Pages deployment |

---

## 📁 Project Architecture

```text
├── .github/
│   └── workflows/
│       └── deploy.yml              # GitHub Actions CI/CD deployment workflow
├── public/
│   ├── .nojekyll                   # Prevents Jekyll asset filtering
│   ├── favicon.svg                 # Custom gold reset icon
│   └── images/
│       ├── cover/
│       │   └── cover-photo.jpg     # Hero cover photo
│       ├── sleep/
│       │   └── sleep-tracker.png   # Sleep session screenshot
│       ├── meals/
│       │   ├── meal-1.jpg          # Breakfast (Afritada & Laswa)
│       │   ├── meal-2.jpg          # Lunch (Menudo & Togue Soup)
│       │   └── meal-3.jpg          # Dinner (KALANPH Burger & Chicken)
│       ├── exercise/
│       │   ├── jog-selfie.jpg      # Jogging photo
│       │   ├── jog-stats-1.jpg     # Strava Route Map
│       │   └── jog-stats-2.jpg     # Strava Dashboard Telemetry
│       └── music/
│           ├── chase-atlantic-album.png # Spotify album art
│           └── meditation-photo.jpg     # Mindful meditation photo
├── src/
│   ├── components/
│   │   ├── Header.tsx              # Sticky navigation header
│   │   ├── Hero.tsx                # Hero/Cover showcase
│   │   ├── ActivityOverview.tsx    # 4-card navigation grid
│   │   ├── SleepSection.tsx        # Habit 01: Sleep
│   │   ├── NutritionSection.tsx    # Habit 02: Healthy Eating
│   │   ├── ExerciseSection.tsx     # Habit 03: Physical Exercise
│   │   ├── MusicSection.tsx        # Habit 04: Music & Mindfulness
│   │   ├── FinalReflection.tsx     # Synthesis & key takeaways
│   │   ├── DownloadSection.tsx     # Presentation launcher & PPTX export
│   │   ├── PresentationMode.tsx    # Full-screen 16:9 interactive slide deck
│   │   ├── ImagePlaceholder.tsx    # Aspect ratio image loader with fallback
│   │   └── Footer.tsx              # Academic credentials footer
│   ├── data/
│   │   └── wellness.ts             # Central source of truth for all content & links
│   ├── types/
│   │   └── index.ts                # TypeScript interface contracts
│   ├── utils/
│   │   └── pptxExport.ts           # 16:9 PowerPoint generator
│   ├── App.tsx                     # Root component
│   ├── index.css                   # Global Tailwind and print styles
│   └── main.tsx                    # React application entrypoint
├── index.html                      # HTML entrypoint with custom tab title
├── package.json                    # Project dependencies & scripts
├── tsconfig.json                   # TypeScript configuration
└── vite.config.ts                  # Vite config with relative base path
```

---

## ⚡ Getting Started (Local Development)

### 1. Clone Repository
```bash
git clone https://github.com/ben-bacs/wellness-journal-presentation.git
cd wellness-journal-presentation
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 4. Run Type Check
```bash
npm run typecheck
```

### 5. Build for Production
```bash
npm run build
```

### 6. Preview Production Build
```bash
npm run preview
```

---

## ⚙️ Content Customization Guide

All personal information, metrics, reflections, and external URLs are located in a single configuration file:
👉 `src/data/wellness.ts`

```typescript
export const wellnessData: WellnessContent = {
  personalInfo: {
    name: "Benedict Neil D. Bacud",
    section: "BSIT 4B",
    projectTitle: "A Day of Reset",
    subtitle: "Four Habits for Better System Performance",
  },
  // Update sleep, meals, exercise, and music records here...
};
```

---

## 🚀 GitHub Pages Deployment

The repository includes an automated GitHub Actions workflow (`.github/workflows/deploy.yml`).

### Setup Instructions:
1. Push your repository to GitHub:
   ```bash
   git add .
   git commit -m "feat: complete wellness journal & presentation"
   git push origin main
   ```
2. Navigate to your repository on GitHub.
3. Go to **Settings** > **Pages**.
4. Under **Build and deployment** > **Source**, select **GitHub Actions**.
5. The site will automatically build and publish to:
   `https://ben-bacs.github.io/wellness-journal-presentation/`

---

## 👤 Author & Academic Information

- **Student Name:** Benedict Neil D. Bacud
- **Section:** BSIT 4B
- **Program:** Bachelor of Science in Information Technology
- **Coursework:** Personal Wellness Portfolio & System Reset Protocol
- **License:** MIT
