# Coding Agent Prompt: Wellness Journal Website and Presentation

## Role

You are a senior frontend engineer and UI/UX designer. Build a polished, production-ready personal wellness journal website that also functions as an interactive presentation.

## Project identity

- **Name:** Benedict Neil D. Bacud
- **Section:** BSIT 4B
- **Project title:** A Day of Reset
- **Subtitle:** Four Habits for Better System Performance
- **Purpose:** Present evidence and reflections for four wellness activities:
  1. Sleeping
  2. Healthy Eating
  3. Physical Exercise
  4. Music and Mindfulness

The project must be deployable as a static website through GitHub Pages.

## Required stack

Use:

- React
- TypeScript
- Vite
- CSS Modules, Tailwind CSS, or well-structured vanilla CSS
- Lucide React for interface icons
- PptxGenJS for generating the downloadable `.pptx` presentation
- GitHub Actions for automatic GitHub Pages deployment

Do not add a backend, database, authentication, tracking, analytics, or paid services.

## Core concept

Create one responsive website with two complementary modes:

1. A normal scrolling portfolio/journal experience
2. A full-screen presentation mode with slide navigation

Include prominent controls for:

- Enter Presentation Mode
- Download PowerPoint
- Print / Save as PDF
- View Activity Sections

The downloadable presentation must contain the same core content and visual identity as the website.

## Design direction

Use the attached design reference as visual inspiration, without copying its content or branding.

Visual language:

- High-contrast black and yellow theme
- Primary background: near-black
- Accent: vivid golden yellow
- Secondary surfaces: charcoal and warm off-white
- Large editorial headings
- Strong geometric blocks
- Rounded image frames
- Thin white decorative outlines
- Small circles, dots, and abstract shapes
- Clean, modern, cinematic layout
- Subtle shadows and restrained animation
- Generous whitespace
- Professional presentation aesthetic

Suggested colors:

```text
Black:       #090909
Charcoal:    #171717
Yellow:      #FFC400
Warm yellow: #FFD84D
White:       #F8F8F5
Muted text:  #A8A8A8
```

Use a modern sans-serif font such as Inter, Poppins, or Manrope. Fonts must load safely with appropriate fallbacks.

Avoid:

- Excessive animations
- Generic dashboard styling
- Glassmorphism
- Tiny text
- Crowded cards
- Large unbroken paragraphs
- Copyrighted Spotify or Strava artwork unless supplied by the user
- Inventing personal activity data

## Website structure

### 1. Hero / Cover

Display:

- “A Day of Reset”
- “Four Habits for Better System Performance”
- Benedict Neil D. Bacud
- BSIT 4B
- A short introduction explaining that the journal documents sleep, nutrition, jogging, music, and mindfulness

Include:

- Presentation Mode button
- Download Presentation button
- Scroll to Journal button
- One large replaceable cover-image placeholder

### 2. Overview

Present the four activities as an elegant navigation grid:

- Sleep — System Restart
- Healthy Eating — Proper Fuel
- Jogging — Performance Maintenance
- Music and Mindfulness — Mental Reset

Each item should navigate to its corresponding section.

### 3. Sleep — System Restart

Include:

- One large replaceable image
- Bedtime placeholder
- Wake-up time placeholder
- Total sleep duration placeholder
- Short reflection placeholder
- “Open Sleep Tracker” button

Use this initial placeholder content:

```text
Bedtime: [Replace with bedtime]
Wake-up: [Replace with wake-up time]
Duration: [Replace with total hours]
Reflection: [Write a short reflection about energy, focus, and mood after waking.]
Tracker URL: https://example.com/sleep-tracker
```

Clearly mark editable placeholder values without making the final design look unfinished.

### 4. Healthy Eating — Proper Fuel

Create three meal cards:

- Breakfast
- Lunch
- Dinner

Each card must contain:

- Replaceable meal image
- Meal name
- Main ingredients
- Short nutritional note
- Location label
- Button with a map-pin icon that opens a replaceable map URL in a new tab

Initial placeholder content:

```text
Meal: [Replace with meal name]
Ingredients: [Replace with main ingredients]
Nutrition: [Explain why this meal was a healthy choice.]
Location: [Replace with restaurant or location]
Map URL: https://maps.google.com/?q=0,0
```

Use three distinct image placeholders, one per meal.

### 5. Physical Exercise — Performance Maintenance

The primary activity is jogging.

Include:

- Three replaceable jogging image placeholders
- Date placeholder
- Distance placeholder
- Duration placeholder
- Pace placeholder
- Route or location placeholder
- Short exercise reflection
- “View Strava Profile” button

Initial profile URL:

```text
https://www.strava.com/athletes/REPLACE_ME
```

The URL must be stored in the central content configuration so it can be replaced easily.

Do not fabricate performance statistics.

### 6. Music and Mindfulness — Mental Reset

Include:

- At least two replaceable images
- Spotify profile or album area
- Album, playlist, or track placeholder
- Listening duration placeholder
- Mood-before placeholder
- Mood-after placeholder
- Short mindfulness reflection
- “Open Spotify” button

Initial Spotify URL:

```text
https://open.spotify.com/user/REPLACE_ME
```

If Spotify embed support is added, it must fail gracefully and have a normal link fallback. Do not require an API key.

### 7. Final Reflection

Provide an editable conclusion describing how the four habits support physical and mental wellness.

Initial placeholder:

```text
Completing these four activities showed me that recovery does not require complicated changes. Sufficient sleep, nutritious food, regular movement, and intentional listening can improve how I function physically and mentally.
```

Include a compact visual summary of all four activities.

### 8. Presentation and Downloads

Provide a dedicated section containing:

- Enter Full-screen Presentation
- Download PowerPoint
- Print / Save as PDF
- Return to top

The PowerPoint should contain approximately seven slides:

1. Cover
2. Wellness overview
3. Sleep
4. Healthy eating
5. Physical exercise
6. Music and mindfulness
7. Final reflection

The PowerPoint must:

- Use a 16:9 layout
- Reuse the website’s black/yellow theme
- Include all supplied images when available
- Preserve readable typography
- Use concise presentation text
- Contain clickable sleep-tracker, map, Strava, and Spotify links
- Display placeholders when custom information is missing
- Be downloadable as `benedict-bacud-wellness-journal.pptx`

If direct browser-side PPTX generation is unreliable, generate the `.pptx` during the build process and place it in the public downloads directory.

## Presentation mode

Implement a full-screen presentation route or modal with:

- Previous and next buttons
- Keyboard navigation using left/right arrow keys
- Escape key to exit
- Current slide indicator
- Touch/swipe support where practical
- Full-screen API support with graceful fallback
- Reduced-motion support

Presentation mode must work when hosted under a GitHub Pages repository subpath.

## Content architecture

Keep all editable content in one clearly documented file, for example:

```text
src/data/wellness.ts
```

This file must contain:

- Personal information
- Introduction
- Activity metrics
- Reflections
- Image paths
- Sleep tracker URL
- Three map locations and URLs
- Strava profile URL
- Spotify profile or album URL
- Final reflection

Do not scatter personal content throughout components.

Use descriptive constants and TypeScript interfaces. Add comments showing exactly what Benedict should replace.

Store images under a predictable structure:

```text
public/images/
  cover/
  sleep/
  meals/
  exercise/
  music/
```

Provide visually consistent local placeholder graphics so the site does not depend on temporary external image URLs.

## Component structure

Use reusable components such as:

```text
App
├── Header
├── Hero
├── ActivityOverview
├── ActivitySection
├── ImagePlaceholder
├── MetricCard
├── ExternalLink
├── PresentationMode
├── DownloadSection
└── Footer
```

The exact architecture may differ when justified, but avoid a monolithic component.

## Responsive behavior

Support:

- Mobile: 320px and above
- Tablet
- Laptop
- Large desktop
- 16:9 presentation screens

Requirements:

- No horizontal overflow
- Touch-friendly controls
- Responsive typography using `clamp()`
- Image containers with stable aspect ratios
- Cards must stack cleanly on smaller screens
- Presentation mode must remain usable on mobile

## Accessibility and security

Implement:

- Semantic HTML landmarks
- Logical heading hierarchy
- Keyboard-accessible controls
- Visible focus states
- Meaningful `alt` text
- WCAG AA color contrast
- `prefers-reduced-motion`
- Lazy loading for noncritical images
- Explicit dimensions or aspect ratios to reduce layout shift
- `rel="noopener noreferrer"` for external links
- Safe URL handling
- No unsanitized HTML
- No secrets or API keys in the repository

External links must open in a new tab and be clearly identified.

## GitHub Pages deployment

Configure the application for GitHub Pages.

Requirements:

- Correct Vite `base` behavior for a repository subpath
- GitHub Actions workflow under `.github/workflows/`
- Build on pushes to `main`
- Deploy the generated `dist` directory
- No hardcoded root-relative routes that break on GitHub Pages
- Avoid client-side routing problems, or use hash routing if routes are necessary
- Include a `.nojekyll` file if required

Document these commands:

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
npm run typecheck
```

Add clear publishing instructions to `README.md`, including the GitHub repository settings required to select GitHub Actions as the Pages source.

## Documentation

Create a professional `README.md` containing:

- Project overview
- Feature list
- Technology stack
- Local development
- How to replace text and links
- How to replace each image
- How to regenerate the PowerPoint
- How to print or save the website as PDF
- GitHub Pages deployment instructions
- Troubleshooting for incorrect Vite base paths
- Suggested repository name

Suggested repository name:

```text
wellness-journal-presentation
```

## Quality requirements

Before finishing:

1. Inspect the existing repository and preserve relevant files.
2. Implement the complete project rather than only producing a plan.
3. Run dependency installation.
4. Run linting.
5. Run TypeScript checking.
6. Run the production build.
7. Preview or inspect the production build.
8. Verify all internal assets work under a GitHub Pages subpath.
9. Verify every external link has a clear placeholder.
10. Verify the PowerPoint downloads successfully.
11. Verify printing produces a clean PDF layout.
12. Report the files created, commands run, and any remaining manual replacement steps.

## Acceptance criteria

The work is complete when:

- The site has all four required wellness sections.
- Sleep has one image and a replaceable tracker link.
- Healthy eating has three meals, three images, and three replaceable map locations.
- Exercise has three jogging images and a replaceable Strava link.
- Music and mindfulness has at least two images and a replaceable Spotify link.
- Benedict Neil D. Bacud and BSIT 4B appear correctly.
- Presentation mode works.
- A PowerPoint can be downloaded from the website.
- The website can be printed or saved as PDF.
- All personal data and URLs can be edited from one configuration file.
- The production build passes.
- GitHub Pages deployment is fully configured.
- The result visually reflects the supplied black/yellow reference while remaining original.

## Final instruction

Before starting implementation, inspect the repository and the attached inspiration image. Then implement the complete application, validate the build, and provide a concise completion report. Do not stop after generating a plan or mockup.
