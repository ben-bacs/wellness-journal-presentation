# A Day of Reset — Wellness Journal & Presentation

A personal wellness journal and interactive presentation website built for **Benedict Neil D. Bacud (BSIT 4B)** documenting evidence and reflections for four key lifestyle habits:

1. **Sleep** — *System Restart*
2. **Healthy Eating** — *Proper Fuel*
3. **Physical Exercise (Jogging)** — *Performance Maintenance*
4. **Music and Mindfulness** — *Mental Reset*

> Designed with a high-contrast black & golden yellow geometric theme inspired by high-end editorial slide decks.

---

## ✨ Features

- 🌓 **Dual Modes**:
  - **Editorial Scrolling Journal**: Full-page responsive wellness portfolio.
  - **Interactive 16:9 Slide Presentation**: Full-screen slide deck with keyboard arrows (`←`/`→`), swipe support, progress indicators, and fullscreen API toggle.
- 📊 **PowerPoint (.pptx) Generator**: Client-side generation of a 7-slide 16:9 PowerPoint deck with matching black/yellow styling and clickable links (`benedict-bacud-wellness-journal.pptx`).
- 🖨️ **Print & PDF Export**: Custom `@media print` stylesheet formatted with clean page breaks for PDF export or paper printing.
- ⚙️ **Centralized Configuration**: All personal credentials, metrics, reflection logs, and external links are configured in a single file: `src/data/wellness.ts`.
- 🖼️ **Offline & Resilient Assets**: High-resolution local SVG fallback graphics ensure the website looks complete and polished even before custom photos are added.
- 🚀 **GitHub Pages Ready**: Configured with relative base paths (`base: './'`), `.nojekyll`, and an automated GitHub Actions deployment workflow.

---

## 🛠️ Technology Stack

- **Framework**: React 18 + TypeScript
- **Bundler**: Vite 6 (Configured for relative static asset paths)
- **Styling**: Tailwind CSS + Custom Animations + Print Styles
- **Icons**: Lucide React
- **Presentation Export**: PptxGenJS (16:9 Widescreen)
- **Effects**: Canvas Confetti

---

## 🚀 Quick Start (Local Development)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

### 3. Type Checking & Linting
```bash
npm run typecheck
```

### 4. Build for Production
```bash
npm run build
```

### 5. Preview Production Build
```bash
npm run preview
```

---

## ✏️ How to Customize Data & Links

All personal data, reflections, and external URLs are located in:
👉 `src/data/wellness.ts`

### 1. Personal Identity
```typescript
personalInfo: {
  name: "Benedict Neil D. Bacud",
  section: "BSIT 4B",
  projectTitle: "A Day of Reset",
  subtitle: "Four Habits for Better System Performance",
}
```

### 2. External Links
- **Sleep Tracker**: Update `sleep.trackerUrl` in `src/data/wellness.ts`.
- **Meal Map Locations**: Update `nutrition.meals[i].mapUrl` for Breakfast, Lunch, and Dinner.
- **Strava Profile**: Update `exercise.stravaUrl`.
- **Spotify Profile / Playlist**: Update `musicMindfulness.spotifyUrl`.

---

## 📸 How to Replace Photos

Place your photos inside the corresponding folders under `public/images/`:

```
public/images/
├── cover/       -> my-cover.jpg
├── sleep/       -> my-sleep.jpg
├── meals/       -> breakfast.jpg, lunch.jpg, dinner.jpg
├── exercise/    -> jog-1.jpg, jog-2.jpg, jog-3.jpg
└── music/       -> music-1.jpg, music-2.jpg
```

Then update the paths in `src/data/wellness.ts`:
```typescript
coverImagePath: "./images/cover/my-cover.jpg",
```

---

## 📊 PowerPoint & PDF Export

- **PowerPoint (.pptx)**: Click the **"Download PPT"** or **"Download PowerPoint"** button anywhere on the page. PptxGenJS will generate `benedict-bacud-wellness-journal.pptx` in 16:9 format.
- **Print / PDF**: Click the **Printer icon** or press `Ctrl + P` / `Cmd + P`. The print stylesheet will format each section cleanly onto individual pages.

---

## 🌐 GitHub Pages Deployment Guide

### Recommended Repository Name
```text
wellness-journal-presentation
```

### Step-by-Step Deployment:
1. Initialize a Git repository and push this code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: A Day of Reset wellness journal & presentation"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/wellness-journal-presentation.git
   git push -u origin main
   ```
2. In your GitHub repository:
   - Go to **Settings** > **Pages**.
   - Under **Build and deployment** > **Source**, select **GitHub Actions**.
3. The included workflow `.github/workflows/deploy.yml` will automatically build the project and deploy it to:
   `https://YOUR_USERNAME.github.io/wellness-journal-presentation/`

---

## 👨‍💻 Student Author

- **Name:** Benedict Neil D. Bacud
- **Section:** BSIT 4B
- **Project:** A Day of Reset: Four Habits for Better System Performance
- **License:** MIT

