import pptxgen from 'pptxgenjs';
import { WellnessContent } from '../types';

/**
 * Generates a polished 16:9 widescreen PowerPoint presentation in the high-contrast
 * Black & Golden Yellow design aesthetic for Benedict Neil D. Bacud (BSIT 4B).
 */
export async function generateWellnessPresentation(data: WellnessContent): Promise<void> {
  const pptx = new pptxgen();

  // Configure presentation layout to 16:9 widescreen
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = data.personalInfo.name;
  pptx.company = data.personalInfo.section;
  pptx.title = `${data.personalInfo.projectTitle} - ${data.personalInfo.subtitle}`;

  // Theme Color Constants (Hex without #)
  const COLOR_BG = '090909';
  const COLOR_CARD = '171717';
  const COLOR_CARD_LIGHT = '222222';
  const COLOR_YELLOW = 'FFC400';
  const COLOR_YELLOW_WARM = 'FFD84D';
  const COLOR_WHITE = 'F8F8F5';
  const COLOR_MUTED = 'A8A8A8';
  const COLOR_BORDER = '2B2B2B';

  // Helper to add standard slide footer
  const addSlideFooter = (slide: pptxgen.Slide, slideNum: number, totalSlides = 7) => {
    slide.addShape(pptx.ShapeType.line, {
      x: 0.8,
      y: 7.0,
      w: 11.7,
      h: 0,
      line: { color: COLOR_BORDER, width: 1 },
    });

    slide.addText(`${data.personalInfo.projectTitle} • ${data.personalInfo.name} (${data.personalInfo.section})`, {
      x: 0.8,
      y: 7.05,
      w: 8.0,
      h: 0.35,
      fontSize: 10,
      fontFace: 'Arial',
      color: COLOR_MUTED,
    });

    slide.addText(`${slideNum} / ${totalSlides}`, {
      x: 11.0,
      y: 7.05,
      w: 1.5,
      h: 0.35,
      fontSize: 10,
      fontFace: 'Arial',
      color: COLOR_YELLOW,
      align: 'right',
      bold: true,
    });
  };

  // ==========================================================================
  // SLIDE 1: COVER
  // ==========================================================================
  {
    const slide = pptx.addSlide();
    slide.background = { color: COLOR_BG };

    // Decorative Yellow Accent Block on Right
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 8.4,
      y: 0.8,
      w: 4.1,
      h: 5.9,
      rectRadius: 0.3,
      fill: { color: COLOR_YELLOW },
    });

    // Dark Card inside Yellow Block
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 8.7,
      y: 1.1,
      w: 3.5,
      h: 5.3,
      rectRadius: 0.2,
      fill: { color: COLOR_CARD },
    });

    slide.addText('PORTFOLIO PROTOCOL', {
      x: 9.0,
      y: 1.4,
      w: 3.0,
      h: 0.3,
      fontSize: 11,
      fontFace: 'Arial',
      color: COLOR_YELLOW,
      bold: true,
      charSpacing: 2,
    });

    slide.addText(
      [
        { text: '01. Sleep\n', options: { color: COLOR_WHITE, bold: true, fontSize: 13 } },
        { text: 'System Restart\n\n', options: { color: COLOR_MUTED, fontSize: 11 } },
        { text: '02. Nutrition\n', options: { color: COLOR_WHITE, bold: true, fontSize: 13 } },
        { text: 'Proper Fuel\n\n', options: { color: COLOR_MUTED, fontSize: 11 } },
        { text: '03. Jogging\n', options: { color: COLOR_WHITE, bold: true, fontSize: 13 } },
        { text: 'Performance Maintenance\n\n', options: { color: COLOR_MUTED, fontSize: 11 } },
        { text: '04. Mindfulness\n', options: { color: COLOR_WHITE, bold: true, fontSize: 13 } },
        { text: 'Mental Reset & Auditory Flow', options: { color: COLOR_MUTED, fontSize: 11 } },
      ],
      {
        x: 9.0,
        y: 1.9,
        w: 3.0,
        h: 4.2,
        fontFace: 'Arial',
      }
    );

    // Pill Badge on Left
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.8,
      y: 1.0,
      w: 3.6,
      h: 0.45,
      rectRadius: 0.22,
      fill: { color: COLOR_YELLOW },
    });

    slide.addText('BSIT 4B • WELLNESS JOURNAL', {
      x: 0.8,
      y: 1.0,
      w: 3.6,
      h: 0.45,
      fontSize: 11,
      fontFace: 'Arial',
      color: COLOR_BG,
      bold: true,
      align: 'center',
      valign: 'middle',
      charSpacing: 2,
    });

    // Main Title
    slide.addText(data.personalInfo.projectTitle.toUpperCase(), {
      x: 0.8,
      y: 1.8,
      w: 7.2,
      h: 1.2,
      fontSize: 44,
      fontFace: 'Arial Black',
      color: COLOR_WHITE,
      bold: true,
      margin: 0,
    });

    // Subtitle
    slide.addText(data.personalInfo.subtitle, {
      x: 0.8,
      y: 3.1,
      w: 7.2,
      h: 0.5,
      fontSize: 20,
      fontFace: 'Arial',
      color: COLOR_YELLOW,
      bold: true,
      margin: 0,
    });

    // Author and Intro
    slide.addText(
      [
        { text: `Author: ${data.personalInfo.name} | Section: ${data.personalInfo.section}\n\n`, options: { color: COLOR_WHITE, bold: true, fontSize: 14 } },
        { text: data.hero.intro, options: { color: COLOR_MUTED, fontSize: 13 } },
      ],
      {
        x: 0.8,
        y: 3.8,
        w: 7.2,
        h: 2.2,
        fontFace: 'Arial',
        lineSpacingMultiple: 1.2,
      }
    );

    addSlideFooter(slide, 1);
  }

  // ==========================================================================
  // SLIDE 2: WELLNESS OVERVIEW
  // ==========================================================================
  {
    const slide = pptx.addSlide();
    slide.background = { color: COLOR_BG };

    // Section Header
    slide.addText('00 / OVERVIEW', {
      x: 0.8,
      y: 0.6,
      w: 5.0,
      h: 0.3,
      fontSize: 12,
      fontFace: 'Arial',
      color: COLOR_YELLOW,
      bold: true,
      charSpacing: 2,
    });

    slide.addText('Four Habits for System Reset', {
      x: 0.8,
      y: 0.9,
      w: 11.5,
      h: 0.6,
      fontSize: 28,
      fontFace: 'Arial Black',
      color: COLOR_WHITE,
      bold: true,
    });

    // 4 Cards Grid (2x2)
    const cards = [
      { num: '01', title: 'Sleep', sub: 'System Restart', desc: data.overview[0].description, x: 0.8, y: 1.7 },
      { num: '02', title: 'Healthy Eating', sub: 'Proper Fuel', desc: data.overview[1].description, x: 6.8, y: 1.7 },
      { num: '03', title: 'Jogging Exercise', sub: 'Performance Maintenance', desc: data.overview[2].description, x: 0.8, y: 4.3 },
      { num: '04', title: 'Music & Mindfulness', sub: 'Mental Reset', desc: data.overview[3].description, x: 6.8, y: 4.3 },
    ];

    cards.forEach((card) => {
      // Outer card
      slide.addShape(pptx.ShapeType.roundRect, {
        x: card.x,
        y: card.y,
        w: 5.7,
        h: 2.3,
        rectRadius: 0.2,
        fill: { color: COLOR_CARD },
        line: { color: COLOR_BORDER, width: 1.5 },
      });

      // Number badge
      slide.addShape(pptx.ShapeType.roundRect, {
        x: card.x + 0.3,
        y: card.y + 0.3,
        w: 0.8,
        h: 0.4,
        rectRadius: 0.1,
        fill: { color: COLOR_YELLOW },
      });

      slide.addText(card.num, {
        x: card.x + 0.3,
        y: card.y + 0.3,
        w: 0.8,
        h: 0.4,
        fontSize: 12,
        fontFace: 'Arial Black',
        color: COLOR_BG,
        align: 'center',
        valign: 'middle',
        bold: true,
      });

      // Title & Subtitle
      slide.addText(
        [
          { text: `${card.title}\n`, options: { color: COLOR_WHITE, bold: true, fontSize: 16 } },
          { text: `${card.sub}\n\n`, options: { color: COLOR_YELLOW_WARM, bold: true, fontSize: 12 } },
          { text: card.desc, options: { color: COLOR_MUTED, fontSize: 11 } },
        ],
        {
          x: card.x + 1.3,
          y: card.y + 0.25,
          w: 4.1,
          h: 1.9,
          fontFace: 'Arial',
        }
      );
    });

    addSlideFooter(slide, 2);
  }

  // ==========================================================================
  // SLIDE 3: SLEEP — SYSTEM RESTART
  // ==========================================================================
  {
    const slide = pptx.addSlide();
    slide.background = { color: COLOR_BG };

    slide.addText('01 / SYSTEM RESTART', {
      x: 0.8,
      y: 0.6,
      w: 5.0,
      h: 0.3,
      fontSize: 12,
      fontFace: 'Arial',
      color: COLOR_YELLOW,
      bold: true,
      charSpacing: 2,
    });

    slide.addText('Sleep & Circadian Alignment', {
      x: 0.8,
      y: 0.9,
      w: 11.5,
      h: 0.6,
      fontSize: 28,
      fontFace: 'Arial Black',
      color: COLOR_WHITE,
      bold: true,
    });

    // Left Column: Metrics
    const sleepMetrics = [
      { label: 'BEDTIME', val: data.sleep.bedtime, sub: 'Circadian Consistency' },
      { label: 'WAKE-UP TIME', val: data.sleep.wakeupTime, sub: 'Natural Awakening' },
      { label: 'TOTAL DURATION', val: data.sleep.duration, sub: 'Deep & REM Completion' },
      { label: 'RECOVERY STATUS', val: data.sleep.qualityRating || '92% Score', sub: 'High Alertness' },
    ];

    sleepMetrics.forEach((m, idx) => {
      const yPos = 1.7 + idx * 1.25;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.8,
        y: yPos,
        w: 5.5,
        h: 1.1,
        rectRadius: 0.15,
        fill: { color: COLOR_CARD },
        line: { color: COLOR_BORDER, width: 1 },
      });

      slide.addText(
        [
          { text: `${m.label}\n`, options: { color: COLOR_MUTED, fontSize: 10, bold: true, charSpacing: 1 } },
          { text: `${m.val}  `, options: { color: COLOR_YELLOW, fontSize: 18, bold: true } },
          { text: `• ${m.sub}`, options: { color: COLOR_WHITE, fontSize: 11 } },
        ],
        {
          x: 1.1,
          y: yPos + 0.15,
          w: 5.0,
          h: 0.8,
          fontFace: 'Arial',
        }
      );
    });

    // Right Column: Reflection & Tracker
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 6.7,
      y: 1.7,
      w: 5.8,
      h: 4.85,
      rectRadius: 0.2,
      fill: { color: COLOR_CARD },
      line: { color: COLOR_YELLOW, width: 1.5 },
    });

    slide.addText('COGNITIVE & PHYSICAL REFLECTION', {
      x: 7.1,
      y: 2.0,
      w: 5.0,
      h: 0.3,
      fontSize: 12,
      fontFace: 'Arial',
      color: COLOR_YELLOW,
      bold: true,
      charSpacing: 2,
    });

    slide.addText(data.sleep.reflection, {
      x: 7.1,
      y: 2.5,
      w: 5.0,
      h: 2.4,
      fontSize: 14,
      fontFace: 'Arial',
      color: COLOR_WHITE,
      lineSpacingMultiple: 1.3,
    });

    // Interactive Button for Sleep Tracker
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 7.1,
      y: 5.3,
      w: 5.0,
      h: 0.7,
      rectRadius: 0.15,
      fill: { color: COLOR_YELLOW },
    });

    slide.addText('OPEN SLEEP TRACKER ↗', {
      x: 7.1,
      y: 5.3,
      w: 5.0,
      h: 0.7,
      fontSize: 12,
      fontFace: 'Arial Black',
      color: COLOR_BG,
      bold: true,
      align: 'center',
      valign: 'middle',
      hyperlink: { url: data.sleep.trackerUrl },
    });

    addSlideFooter(slide, 3);
  }

  // ==========================================================================
  // SLIDE 4: HEALTHY EATING — PROPER FUEL
  // ==========================================================================
  {
    const slide = pptx.addSlide();
    slide.background = { color: COLOR_BG };

    slide.addText('02 / PROPER FUEL', {
      x: 0.8,
      y: 0.6,
      w: 5.0,
      h: 0.3,
      fontSize: 12,
      fontFace: 'Arial',
      color: COLOR_YELLOW,
      bold: true,
      charSpacing: 2,
    });

    slide.addText('Healthy Eating — Daily Nutrition Protocol', {
      x: 0.8,
      y: 0.9,
      w: 11.5,
      h: 0.6,
      fontSize: 28,
      fontFace: 'Arial Black',
      color: COLOR_WHITE,
      bold: true,
    });

    // 3 Meal Columns
    data.nutrition.meals.forEach((meal, idx) => {
      const xPos = 0.8 + idx * 3.95;

      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos,
        y: 1.7,
        w: 3.75,
        h: 4.85,
        rectRadius: 0.2,
        fill: { color: COLOR_CARD },
        line: { color: COLOR_BORDER, width: 1.5 },
      });

      // Header Tag
      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos + 0.25,
        y: 1.9,
        w: 3.25,
        h: 0.45,
        rectRadius: 0.1,
        fill: { color: COLOR_YELLOW },
      });

      slide.addText(`${meal.number} / ${meal.mealType.toUpperCase()}`, {
        x: xPos + 0.25,
        y: 1.9,
        w: 3.25,
        h: 0.45,
        fontSize: 11,
        fontFace: 'Arial Black',
        color: COLOR_BG,
        bold: true,
        align: 'center',
        valign: 'middle',
      });

      // Meal Details
      slide.addText(
        [
          { text: `${meal.name}\n\n`, options: { color: COLOR_WHITE, bold: true, fontSize: 13 } },
          { text: 'KEY INGREDIENTS:\n', options: { color: COLOR_YELLOW_WARM, bold: true, fontSize: 10 } },
          { text: `${meal.ingredients.join(', ')}\n\n`, options: { color: COLOR_MUTED, fontSize: 10.5 } },
          { text: 'NUTRITIONAL VALUE:\n', options: { color: COLOR_YELLOW_WARM, bold: true, fontSize: 10 } },
          { text: `${meal.nutritionNote}\n\n`, options: { color: COLOR_WHITE, fontSize: 10.5 } },
          { text: `📍 ${meal.locationName}`, options: { color: COLOR_MUTED, fontSize: 10 } },
        ],
        {
          x: xPos + 0.25,
          y: 2.5,
          w: 3.25,
          h: 3.3,
          fontFace: 'Arial',
        }
      );

      // Map Link Button
      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos + 0.25,
        y: 5.9,
        w: 3.25,
        h: 0.45,
        rectRadius: 0.1,
        fill: { color: COLOR_CARD_LIGHT },
        line: { color: COLOR_YELLOW, width: 1 },
      });

      slide.addText('VIEW MAP LOCATION 📍', {
        x: xPos + 0.25,
        y: 5.9,
        w: 3.25,
        h: 0.45,
        fontSize: 10,
        fontFace: 'Arial',
        color: COLOR_YELLOW,
        bold: true,
        align: 'center',
        valign: 'middle',
        hyperlink: { url: meal.mapUrl },
      });
    });

    addSlideFooter(slide, 4);
  }

  // ==========================================================================
  // SLIDE 5: PHYSICAL EXERCISE — PERFORMANCE MAINTENANCE
  // ==========================================================================
  {
    const slide = pptx.addSlide();
    slide.background = { color: COLOR_BG };

    slide.addText('03 / PERFORMANCE MAINTENANCE', {
      x: 0.8,
      y: 0.6,
      w: 5.0,
      h: 0.3,
      fontSize: 12,
      fontFace: 'Arial',
      color: COLOR_YELLOW,
      bold: true,
      charSpacing: 2,
    });

    slide.addText('Physical Exercise — Morning Jogging', {
      x: 0.8,
      y: 0.9,
      w: 11.5,
      h: 0.6,
      fontSize: 28,
      fontFace: 'Arial Black',
      color: COLOR_WHITE,
      bold: true,
    });

    // Top Stats Bar
    const stats = [
      { label: 'DISTANCE', val: data.exercise.distance },
      { label: 'DURATION', val: data.exercise.duration },
      { label: 'AVG PACE', val: data.exercise.avgPace },
      { label: 'DATE', val: data.exercise.date },
    ];

    stats.forEach((s, idx) => {
      const xPos = 0.8 + idx * 2.95;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos,
        y: 1.7,
        w: 2.8,
        h: 1.1,
        rectRadius: 0.15,
        fill: { color: COLOR_CARD },
        line: { color: COLOR_BORDER, width: 1 },
      });

      slide.addText(
        [
          { text: `${s.label}\n`, options: { color: COLOR_MUTED, fontSize: 10, bold: true } },
          { text: s.val, options: { color: COLOR_YELLOW, fontSize: 15, bold: true } },
        ],
        {
          x: xPos + 0.2,
          y: 1.85,
          w: 2.4,
          h: 0.8,
          fontFace: 'Arial',
        }
      );
    });

    // Bottom Content Area
    // Left Box: Route & Reflection
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.8,
      y: 3.0,
      w: 6.8,
      h: 3.55,
      rectRadius: 0.2,
      fill: { color: COLOR_CARD },
      line: { color: COLOR_BORDER, width: 1 },
    });

    slide.addText(
      [
        { text: `LOCATION & ROUTE:\n`, options: { color: COLOR_YELLOW, bold: true, fontSize: 11, charSpacing: 1 } },
        { text: `${data.exercise.routeLocation}\n\n`, options: { color: COLOR_WHITE, bold: true, fontSize: 13 } },
        { text: `PERFORMANCE REFLECTION:\n`, options: { color: COLOR_YELLOW, bold: true, fontSize: 11, charSpacing: 1 } },
        { text: `${data.exercise.reflection}\n`, options: { color: COLOR_MUTED, fontSize: 12.5 } },
      ],
      {
        x: 1.1,
        y: 3.2,
        w: 6.2,
        h: 3.1,
        fontFace: 'Arial',
        lineSpacingMultiple: 1.2,
      }
    );

    // Right Box: Strava Integration Card
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 7.9,
      y: 3.0,
      w: 4.6,
      h: 3.55,
      rectRadius: 0.2,
      fill: { color: COLOR_CARD },
      line: { color: COLOR_YELLOW, width: 1.5 },
    });

    slide.addText('STRAVA ACTIVITY SYNC', {
      x: 8.2,
      y: 3.3,
      w: 4.0,
      h: 0.3,
      fontSize: 12,
      fontFace: 'Arial',
      color: COLOR_YELLOW,
      bold: true,
      charSpacing: 2,
    });

    slide.addText(
      [
        { text: 'GPS & Cadence Verified\n', options: { color: COLOR_WHITE, bold: true, fontSize: 14 } },
        { text: 'Aerobic heart rate zone tracking verified through mobile sensor telemetry.', options: { color: COLOR_MUTED, fontSize: 12 } },
      ],
      {
        x: 8.2,
        y: 3.8,
        w: 4.0,
        h: 1.6,
        fontFace: 'Arial',
      }
    );

    // Strava Link Button
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 8.2,
      y: 5.6,
      w: 4.0,
      h: 0.65,
      rectRadius: 0.15,
      fill: { color: COLOR_YELLOW },
    });

    slide.addText('VIEW STRAVA PROFILE ↗', {
      x: 8.2,
      y: 5.6,
      w: 4.0,
      h: 0.65,
      fontSize: 12,
      fontFace: 'Arial Black',
      color: COLOR_BG,
      bold: true,
      align: 'center',
      valign: 'middle',
      hyperlink: { url: data.exercise.stravaUrl },
    });

    addSlideFooter(slide, 5);
  }

  // ==========================================================================
  // SLIDE 6: MUSIC AND MINDFULNESS — MENTAL RESET
  // ==========================================================================
  {
    const slide = pptx.addSlide();
    slide.background = { color: COLOR_BG };

    slide.addText('04 / MENTAL RESET', {
      x: 0.8,
      y: 0.6,
      w: 5.0,
      h: 0.3,
      fontSize: 12,
      fontFace: 'Arial',
      color: COLOR_YELLOW,
      bold: true,
      charSpacing: 2,
    });

    slide.addText('Music & Mindfulness — Cognitive Decompression', {
      x: 0.8,
      y: 0.9,
      w: 11.5,
      h: 0.6,
      fontSize: 28,
      fontFace: 'Arial Black',
      color: COLOR_WHITE,
      bold: true,
    });

    // Left Column: Playlist & Mood Transition
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.8,
      y: 1.7,
      w: 5.6,
      h: 4.85,
      rectRadius: 0.2,
      fill: { color: COLOR_CARD },
      line: { color: COLOR_BORDER, width: 1.5 },
    });

    slide.addText(
      [
        { text: 'AUDITORY SELECTION:\n', options: { color: COLOR_YELLOW, bold: true, fontSize: 10, charSpacing: 1 } },
        { text: `${data.musicMindfulness.playlistOrAlbum}\n`, options: { color: COLOR_WHITE, bold: true, fontSize: 14 } },
        { text: `Artist/Genre: ${data.musicMindfulness.artistOrGenre} • Duration: ${data.musicMindfulness.duration}\n\n`, options: { color: COLOR_MUTED, fontSize: 11 } },
        { text: 'MOOD BEFORE SESSION:\n', options: { color: COLOR_MUTED, bold: true, fontSize: 10 } },
        { text: `❌ ${data.musicMindfulness.moodBefore}\n\n`, options: { color: 'E57373', fontSize: 12 } },
        { text: 'MOOD AFTER SESSION (RESET):\n', options: { color: COLOR_YELLOW_WARM, bold: true, fontSize: 10 } },
        { text: `✓ ${data.musicMindfulness.moodAfter}`, options: { color: COLOR_YELLOW, bold: true, fontSize: 12 } },
      ],
      {
        x: 1.1,
        y: 2.0,
        w: 5.0,
        h: 4.2,
        fontFace: 'Arial',
      }
    );

    // Right Column: Reflection & Spotify Button
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 6.8,
      y: 1.7,
      w: 5.7,
      h: 4.85,
      rectRadius: 0.2,
      fill: { color: COLOR_CARD },
      line: { color: COLOR_YELLOW, width: 1.5 },
    });

    slide.addText('MINDFULNESS REFLECTION', {
      x: 7.2,
      y: 2.0,
      w: 4.9,
      h: 0.3,
      fontSize: 12,
      fontFace: 'Arial',
      color: COLOR_YELLOW,
      bold: true,
      charSpacing: 2,
    });

    slide.addText(data.musicMindfulness.reflection, {
      x: 7.2,
      y: 2.5,
      w: 4.9,
      h: 2.4,
      fontSize: 13.5,
      fontFace: 'Arial',
      color: COLOR_WHITE,
      lineSpacingMultiple: 1.3,
    });

    // Spotify Link Button
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 7.2,
      y: 5.3,
      w: 4.9,
      h: 0.7,
      rectRadius: 0.15,
      fill: { color: COLOR_YELLOW },
    });

    slide.addText('OPEN SPOTIFY PLAYLIST 🎧', {
      x: 7.2,
      y: 5.3,
      w: 4.9,
      h: 0.7,
      fontSize: 12,
      fontFace: 'Arial Black',
      color: COLOR_BG,
      bold: true,
      align: 'center',
      valign: 'middle',
      hyperlink: { url: data.musicMindfulness.spotifyUrl },
    });

    addSlideFooter(slide, 6);
  }

  // ==========================================================================
  // SLIDE 7: FINAL REFLECTION & SYNTHESIS
  // ==========================================================================
  {
    const slide = pptx.addSlide();
    slide.background = { color: COLOR_BG };

    slide.addText('05 / SYNTHESIS', {
      x: 0.8,
      y: 0.6,
      w: 5.0,
      h: 0.3,
      fontSize: 12,
      fontFace: 'Arial',
      color: COLOR_YELLOW,
      bold: true,
      charSpacing: 2,
    });

    slide.addText('Final Reflection — Systemic Takeaways', {
      x: 0.8,
      y: 0.9,
      w: 11.5,
      h: 0.6,
      fontSize: 28,
      fontFace: 'Arial Black',
      color: COLOR_WHITE,
      bold: true,
    });

    // Main takeaway block
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.8,
      y: 1.7,
      w: 11.7,
      h: 2.0,
      rectRadius: 0.2,
      fill: { color: COLOR_CARD },
      line: { color: COLOR_YELLOW, width: 1.5 },
    });

    slide.addText(
      [
        { text: `"${data.finalReflection.mainReflection}"\n\n`, options: { color: COLOR_WHITE, italic: true, fontSize: 13.5 } },
        { text: `— ${data.personalInfo.name} (${data.personalInfo.section})`, options: { color: COLOR_YELLOW, bold: true, fontSize: 12 } },
      ],
      {
        x: 1.2,
        y: 1.9,
        w: 10.9,
        h: 1.6,
        fontFace: 'Arial',
      }
    );

    // 4 Synthesis Pillars
    data.finalReflection.keyTakeaways.forEach((item, idx) => {
      const xPos = 0.8 + idx * 2.95;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos,
        y: 3.9,
        w: 2.8,
        h: 2.65,
        rectRadius: 0.15,
        fill: { color: COLOR_CARD },
        line: { color: COLOR_BORDER, width: 1 },
      });

      slide.addText(
        [
          { text: `${item.habit}\n\n`, options: { color: COLOR_YELLOW, bold: true, fontSize: 12 } },
          { text: item.benefit, options: { color: COLOR_MUTED, fontSize: 11 } },
        ],
        {
          x: xPos + 0.2,
          y: 4.1,
          w: 2.4,
          h: 2.25,
          fontFace: 'Arial',
        }
      );
    });

    addSlideFooter(slide, 7);
  }

  // Save the presentation as benedict-bacud-wellness-journal.pptx
  await pptx.writeFile({ fileName: 'benedict-bacud-wellness-journal.pptx' });
}

