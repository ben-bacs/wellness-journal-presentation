import pptxgen from 'pptxgenjs';
import { WellnessContent } from '../types';

/**
 * Converts an image path / URL to a base64 Data URL so PptxGenJS can reliably embed it in the slides.
 */
async function toDataUrl(url: string): Promise<string> {
  try {
    const response = await fetch(url);
    if (!response.ok) return '';
    const blob = await response.blob();
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = () => resolve('');
      reader.readAsDataURL(blob);
    });
  } catch (err) {
    console.warn('Could not convert image for PPTX embedding:', url, err);
    return '';
  }
}

/**
 * Generates a polished 16:9 widescreen PowerPoint presentation for Benedict Neil D. Bacud (BSIT 4B)
 * with embedded real evidence photos, Strava metrics, Sleep Tracker telemetry, meal images, and links.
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
  const COLOR_CARD_LIGHT = '242424';
  const COLOR_YELLOW = 'FFC400';
  const COLOR_YELLOW_WARM = 'FFD84D';
  const COLOR_WHITE = 'F8F8F5';
  const COLOR_MUTED = 'A8A8A8';
  const COLOR_BORDER = '2B2B2B';

  // Pre-load all evidence images as base64
  const [
    coverImg,
    sleepImg,
    meal1Img,
    meal2Img,
    meal3Img,
    jogSelfieImg,
    jogStats1Img,
    meditationImg,
    albumImg,
  ] = await Promise.all([
    toDataUrl(data.hero.coverImagePath),
    toDataUrl(data.sleep.imagePath),
    toDataUrl(data.nutrition.meals[0].imagePath),
    toDataUrl(data.nutrition.meals[1].imagePath),
    toDataUrl(data.nutrition.meals[2].imagePath),
    toDataUrl(data.exercise.imagePaths[0]),
    toDataUrl(data.exercise.imagePaths[1]),
    toDataUrl(data.musicMindfulness.imagePaths[0]),
    toDataUrl(data.musicMindfulness.imagePaths[1]),
  ]);

  // Helper to add standard slide footer
  const addSlideFooter = (slide: pptxgen.Slide, slideNum: number, totalSlides = 7) => {
    slide.addShape(pptx.ShapeType.line, {
      x: 0.8,
      y: 6.95,
      w: 11.7,
      h: 0,
      line: { color: COLOR_BORDER, width: 1 },
    });

    slide.addText(`${data.personalInfo.projectTitle} • ${data.personalInfo.name} (${data.personalInfo.section})`, {
      x: 0.8,
      y: 7.02,
      w: 8.0,
      h: 0.35,
      fontSize: 10,
      fontFace: 'Arial',
      color: COLOR_MUTED,
    });

    slide.addText(`${slideNum} / ${totalSlides}`, {
      x: 11.0,
      y: 7.02,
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

    // Pill Badge on Left
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.8,
      y: 0.8,
      w: 3.6,
      h: 0.45,
      rectRadius: 0.22,
      fill: { color: COLOR_YELLOW },
    });

    slide.addText('BSIT 4B • WELLNESS JOURNAL', {
      x: 0.8,
      y: 0.8,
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
      y: 1.5,
      w: 7.0,
      h: 1.1,
      fontSize: 42,
      fontFace: 'Arial Black',
      color: COLOR_WHITE,
      bold: true,
      margin: 0,
    });

    // Subtitle
    slide.addText(data.personalInfo.subtitle, {
      x: 0.8,
      y: 2.7,
      w: 7.0,
      h: 0.45,
      fontSize: 18,
      fontFace: 'Arial',
      color: COLOR_YELLOW,
      bold: true,
      margin: 0,
    });

    // Author and Intro
    slide.addText(
      [
        { text: `Author: ${data.personalInfo.name} | Section: ${data.personalInfo.section}\n\n`, options: { color: COLOR_WHITE, bold: true, fontSize: 13 } },
        { text: data.hero.intro, options: { color: COLOR_MUTED, fontSize: 12 } },
      ],
      {
        x: 0.8,
        y: 3.3,
        w: 7.0,
        h: 2.2,
        fontFace: 'Arial',
        lineSpacingMultiple: 1.2,
      }
    );

    // Quick Stats Bar
    const stats = [
      { l: 'HABITS TRACKED', v: '4 Core Pillars' },
      { l: 'RESET PROTOCOL', v: '24-Hour Cycle' },
      { l: 'RECOVERY STATUS', v: 'Fully Optimized' },
    ];
    stats.forEach((st, idx) => {
      const xPos = 0.8 + idx * 2.35;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos,
        y: 5.65,
        w: 2.2,
        h: 0.9,
        rectRadius: 0.12,
        fill: { color: COLOR_CARD },
        line: { color: COLOR_BORDER, width: 1 },
      });
      slide.addText(
        [
          { text: `${st.l}\n`, options: { color: COLOR_MUTED, fontSize: 9, bold: true } },
          { text: st.v, options: { color: COLOR_YELLOW, fontSize: 11.5, bold: true } },
        ],
        {
          x: xPos + 0.15,
          y: 5.75,
          w: 1.9,
          h: 0.7,
          fontFace: 'Arial',
        }
      );
    });

    // Right Column: Embedded Cover Photo
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 8.2,
      y: 0.8,
      w: 4.3,
      h: 5.8,
      rectRadius: 0.25,
      fill: { color: COLOR_CARD },
      line: { color: COLOR_YELLOW, width: 2 },
    });

    if (coverImg) {
      slide.addImage({
        data: coverImg,
        x: 8.4,
        y: 1.0,
        w: 3.9,
        h: 4.8,
        rounding: true,
      });
    }

    slide.addText('STUDENT AUTHOR & SYSTEM RESET PROTOCOL', {
      x: 8.4,
      y: 5.95,
      w: 3.9,
      h: 0.45,
      fontSize: 9.5,
      fontFace: 'Arial',
      color: COLOR_YELLOW,
      bold: true,
      align: 'center',
    });

    addSlideFooter(slide, 1);
  }

  // ==========================================================================
  // SLIDE 2: WELLNESS OVERVIEW
  // ==========================================================================
  {
    const slide = pptx.addSlide();
    slide.background = { color: COLOR_BG };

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

    const cards = [
      { num: '01', title: 'Sleep', sub: 'System Restart', desc: data.overview[0].description, x: 0.8, y: 1.7 },
      { num: '02', title: 'Healthy Eating', sub: 'Proper Fuel', desc: data.overview[1].description, x: 6.8, y: 1.7 },
      { num: '03', title: 'Jogging Exercise', sub: 'Performance Maintenance', desc: data.overview[2].description, x: 0.8, y: 4.3 },
      { num: '04', title: 'Music & Mindfulness', sub: 'Mental Reset', desc: data.overview[3].description, x: 6.8, y: 4.3 },
    ];

    cards.forEach((card) => {
      slide.addShape(pptx.ShapeType.roundRect, {
        x: card.x,
        y: card.y,
        w: 5.7,
        h: 2.3,
        rectRadius: 0.2,
        fill: { color: COLOR_CARD },
        line: { color: COLOR_BORDER, width: 1.5 },
      });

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
  // SLIDE 3: SLEEP — SYSTEM RESTART (WITH REAL SLEEP TRACKER EVIDENCE)
  // ==========================================================================
  {
    const slide = pptx.addSlide();
    slide.background = { color: COLOR_BG };

    slide.addText('01 / SYSTEM RESTART', {
      x: 0.8,
      y: 0.5,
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
      y: 0.8,
      w: 11.5,
      h: 0.5,
      fontSize: 26,
      fontFace: 'Arial Black',
      color: COLOR_WHITE,
      bold: true,
    });

    // Left: Embedded Real Sleep Tracker Photo Evidence
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.8,
      y: 1.45,
      w: 4.6,
      h: 5.2,
      rectRadius: 0.2,
      fill: { color: COLOR_CARD },
      line: { color: COLOR_YELLOW, width: 1.5 },
    });

    if (sleepImg) {
      slide.addImage({
        data: sleepImg,
        x: 1.0,
        y: 1.6,
        w: 4.2,
        h: 4.4,
        rounding: true,
      });
    }

    slide.addText('EVIDENCE: SLEEP TRACKER TELEMETRY', {
      x: 1.0,
      y: 6.1,
      w: 4.2,
      h: 0.35,
      fontSize: 9.5,
      fontFace: 'Arial',
      color: COLOR_YELLOW,
      bold: true,
      align: 'center',
    });

    // Right: Telemetry Metrics & Reflection
    const sleepMetrics = [
      { label: 'BEDTIME', val: data.sleep.bedtime, sub: 'Consistent sleep onset' },
      { label: 'WAKE-UP TIME', val: data.sleep.wakeupTime, sub: 'Natural morning rising' },
      { label: 'TIME ASLEEP', val: data.sleep.duration, sub: 'Deep & Still cycles' },
      { label: 'SLEEP RATING', val: data.sleep.qualityRating || '92 / 100', sub: 'Resting HR avg 64 bpm' },
    ];

    sleepMetrics.forEach((m, idx) => {
      const yPos = 1.45 + idx * 1.0;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 5.7,
        y: yPos,
        w: 6.8,
        h: 0.88,
        rectRadius: 0.12,
        fill: { color: COLOR_CARD },
        line: { color: COLOR_BORDER, width: 1 },
      });

      slide.addText(
        [
          { text: `${m.label}: `, options: { color: COLOR_MUTED, fontSize: 10, bold: true } },
          { text: `${m.val}   `, options: { color: COLOR_YELLOW, fontSize: 14, bold: true } },
          { text: `(${m.sub})`, options: { color: COLOR_WHITE, fontSize: 10.5 } },
        ],
        {
          x: 5.9,
          y: yPos + 0.15,
          w: 6.4,
          h: 0.6,
          fontFace: 'Arial',
        }
      );
    });

    // Reflection Box
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 5.7,
      y: 5.65,
      w: 6.8,
      h: 1.0,
      rectRadius: 0.12,
      fill: { color: COLOR_CARD_LIGHT },
      line: { color: COLOR_BORDER, width: 1 },
    });

    slide.addText(`"${data.sleep.reflection}"`, {
      x: 5.9,
      y: 5.7,
      w: 6.4,
      h: 0.9,
      fontSize: 10.5,
      fontFace: 'Arial',
      color: COLOR_WHITE,
      italic: true,
    });

    // Sleep Tracker Link Button
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 5.7,
      y: 4.85,
      w: 6.8,
      h: 0.65,
      rectRadius: 0.12,
      fill: { color: COLOR_YELLOW },
    });

    slide.addText('OPEN SLEEP TRACKER APP ↗', {
      x: 5.7,
      y: 4.85,
      w: 6.8,
      h: 0.65,
      fontSize: 11,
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
  // SLIDE 4: HEALTHY EATING — PROPER FUEL (WITH REAL 3 MEAL PHOTOS)
  // ==========================================================================
  {
    const slide = pptx.addSlide();
    slide.background = { color: COLOR_BG };

    slide.addText('02 / PROPER FUEL', {
      x: 0.8,
      y: 0.5,
      w: 5.0,
      h: 0.3,
      fontSize: 12,
      fontFace: 'Arial',
      color: COLOR_YELLOW,
      bold: true,
      charSpacing: 2,
    });

    slide.addText('Healthy Eating — Nutrition Across Iloilo City', {
      x: 0.8,
      y: 0.8,
      w: 11.5,
      h: 0.5,
      fontSize: 26,
      fontFace: 'Arial Black',
      color: COLOR_WHITE,
      bold: true,
    });

    const mealImgs = [meal1Img, meal2Img, meal3Img];

    data.nutrition.meals.forEach((meal, idx) => {
      const xPos = 0.8 + idx * 3.95;

      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos,
        y: 1.45,
        w: 3.75,
        h: 5.2,
        rectRadius: 0.18,
        fill: { color: COLOR_CARD },
        line: { color: COLOR_BORDER, width: 1.5 },
      });

      // Meal Photo
      if (mealImgs[idx]) {
        slide.addImage({
          data: mealImgs[idx],
          x: xPos + 0.15,
          y: 1.6,
          w: 3.45,
          h: 2.1,
          rounding: true,
        });
      }

      // Header Tag
      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos + 0.2,
        y: 3.8,
        w: 3.35,
        h: 0.35,
        rectRadius: 0.08,
        fill: { color: COLOR_YELLOW },
      });

      slide.addText(`${meal.number} / ${meal.mealType.toUpperCase()}`, {
        x: xPos + 0.2,
        y: 3.8,
        w: 3.35,
        h: 0.35,
        fontSize: 10,
        fontFace: 'Arial Black',
        color: COLOR_BG,
        bold: true,
        align: 'center',
        valign: 'middle',
      });

      // Meal Details
      slide.addText(
        [
          { text: `${meal.name}\n`, options: { color: COLOR_WHITE, bold: true, fontSize: 10.5 } },
          { text: `${meal.nutritionNote}\n`, options: { color: COLOR_MUTED, fontSize: 9 } },
          { text: `📍 ${meal.locationName}`, options: { color: COLOR_YELLOW_WARM, fontSize: 9 } },
        ],
        {
          x: xPos + 0.2,
          y: 4.25,
          w: 3.35,
          h: 1.7,
          fontFace: 'Arial',
        }
      );

      // Map Link Button
      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos + 0.2,
        y: 6.05,
        w: 3.35,
        h: 0.42,
        rectRadius: 0.08,
        fill: { color: COLOR_CARD_LIGHT },
        line: { color: COLOR_YELLOW, width: 1 },
      });

      slide.addText('VIEW GOOGLE MAPS PIN 📍', {
        x: xPos + 0.2,
        y: 6.05,
        w: 3.35,
        h: 0.42,
        fontSize: 9,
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
  // SLIDE 5: PHYSICAL EXERCISE — JOGGING (WITH SELFIE & STRAVA ROUTE)
  // ==========================================================================
  {
    const slide = pptx.addSlide();
    slide.background = { color: COLOR_BG };

    slide.addText('03 / PERFORMANCE MAINTENANCE', {
      x: 0.8,
      y: 0.5,
      w: 5.0,
      h: 0.3,
      fontSize: 12,
      fontFace: 'Arial',
      color: COLOR_YELLOW,
      bold: true,
      charSpacing: 2,
    });

    slide.addText('Physical Exercise — Mandurriao Sunset Jogging', {
      x: 0.8,
      y: 0.8,
      w: 11.5,
      h: 0.5,
      fontSize: 26,
      fontFace: 'Arial Black',
      color: COLOR_WHITE,
      bold: true,
    });

    // Left Column: 2 Embedded Photos (Selfie & Strava Route)
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.8,
      y: 1.45,
      w: 5.6,
      h: 5.2,
      rectRadius: 0.2,
      fill: { color: COLOR_CARD },
      line: { color: COLOR_BORDER, width: 1.5 },
    });

    if (jogSelfieImg) {
      slide.addImage({
        data: jogSelfieImg,
        x: 1.0,
        y: 1.6,
        w: 2.5,
        h: 4.4,
        rounding: true,
      });
    }

    if (jogStats1Img) {
      slide.addImage({
        data: jogStats1Img,
        x: 3.7,
        y: 1.6,
        w: 2.5,
        h: 4.4,
        rounding: true,
      });
    }

    slide.addText('EVIDENCE: JOGGING SELFIE & STRAVA GPS ROUTE', {
      x: 1.0,
      y: 6.1,
      w: 5.2,
      h: 0.35,
      fontSize: 9.5,
      fontFace: 'Arial',
      color: COLOR_YELLOW,
      bold: true,
      align: 'center',
    });

    // Right Column: Telemetry & Reflection
    const runStats = [
      { label: 'DISTANCE', val: data.exercise.distance },
      { label: 'TOTAL TIME', val: data.exercise.duration },
      { label: 'AVG PACE', val: data.exercise.avgPace },
      { label: 'LOCATION', val: 'Megaworld Blvd, Iloilo' },
    ];

    runStats.forEach((st, idx) => {
      const xOffset = 6.7 + (idx % 2) * 2.95;
      const yOffset = 1.45 + Math.floor(idx / 2) * 1.05;

      slide.addShape(pptx.ShapeType.roundRect, {
        x: xOffset,
        y: yOffset,
        w: 2.8,
        h: 0.9,
        rectRadius: 0.12,
        fill: { color: COLOR_CARD },
        line: { color: COLOR_BORDER, width: 1 },
      });

      slide.addText(
        [
          { text: `${st.label}\n`, options: { color: COLOR_MUTED, fontSize: 9.5, bold: true } },
          { text: st.val, options: { color: COLOR_YELLOW, fontSize: 13.5, bold: true } },
        ],
        {
          x: xOffset + 0.15,
          y: yOffset + 0.12,
          w: 2.5,
          h: 0.7,
          fontFace: 'Arial',
        }
      );
    });

    // Reflection Box
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 6.7,
      y: 3.7,
      w: 5.8,
      h: 2.0,
      rectRadius: 0.15,
      fill: { color: COLOR_CARD },
      line: { color: COLOR_BORDER, width: 1 },
    });

    slide.addText(
      [
        { text: 'CARDIOVASCULAR REFLECTION:\n', options: { color: COLOR_YELLOW, bold: true, fontSize: 10.5 } },
        { text: `"${data.exercise.reflection}"`, options: { color: COLOR_WHITE, italic: true, fontSize: 11 } },
      ],
      {
        x: 6.9,
        y: 3.85,
        w: 5.4,
        h: 1.7,
        fontFace: 'Arial',
      }
    );

    // Strava Button
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 6.7,
      y: 5.95,
      w: 5.8,
      h: 0.7,
      rectRadius: 0.15,
      fill: { color: COLOR_YELLOW },
    });

    slide.addText('VIEW BENEDICT ON STRAVA ↗', {
      x: 6.7,
      y: 5.95,
      w: 5.8,
      h: 0.7,
      fontSize: 11,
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
  // SLIDE 6: MUSIC AND MINDFULNESS (WITH MEDITATION PHOTO & SPOTIFY ART)
  // ==========================================================================
  {
    const slide = pptx.addSlide();
    slide.background = { color: COLOR_BG };

    slide.addText('04 / MENTAL RESET', {
      x: 0.8,
      y: 0.5,
      w: 5.0,
      h: 0.3,
      fontSize: 12,
      fontFace: 'Arial',
      color: COLOR_YELLOW,
      bold: true,
      charSpacing: 2,
    });

    slide.addText('Music & Mindfulness — Chase Atlantic Meditation', {
      x: 0.8,
      y: 0.8,
      w: 11.5,
      h: 0.5,
      fontSize: 26,
      fontFace: 'Arial Black',
      color: COLOR_WHITE,
      bold: true,
    });

    // Left Column: 2 Embedded Photos (Meditation & Album Art)
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.8,
      y: 1.45,
      w: 5.6,
      h: 5.2,
      rectRadius: 0.2,
      fill: { color: COLOR_CARD },
      line: { color: COLOR_BORDER, width: 1.5 },
    });

    if (meditationImg) {
      slide.addImage({
        data: meditationImg,
        x: 1.0,
        y: 1.6,
        w: 2.5,
        h: 4.4,
        rounding: true,
      });
    }

    if (albumImg) {
      slide.addImage({
        data: albumImg,
        x: 3.7,
        y: 1.6,
        w: 2.5,
        h: 4.4,
        rounding: true,
      });
    }

    slide.addText('EVIDENCE: MINDFUL MEDITATION & SPOTIFY ALBUM', {
      x: 1.0,
      y: 6.1,
      w: 5.2,
      h: 0.35,
      fontSize: 9.5,
      fontFace: 'Arial',
      color: COLOR_YELLOW,
      bold: true,
      align: 'center',
    });

    // Right Column: Music Info, Mood Shift & Reflection
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 6.7,
      y: 1.45,
      w: 5.8,
      h: 4.25,
      rectRadius: 0.18,
      fill: { color: COLOR_CARD },
      line: { color: COLOR_BORDER, width: 1 },
    });

    slide.addText(
      [
        { text: 'AUDITORY SELECTION:\n', options: { color: COLOR_YELLOW, bold: true, fontSize: 10 } },
        { text: `${data.musicMindfulness.playlistOrAlbum}\n`, options: { color: COLOR_WHITE, bold: true, fontSize: 12.5 } },
        { text: `Artist: ${data.musicMindfulness.artistOrGenre} • ${data.musicMindfulness.duration}\n\n`, options: { color: COLOR_MUTED, fontSize: 10 } },
        { text: 'STATE BEFORE SESSION:\n', options: { color: 'E57373', bold: true, fontSize: 10 } },
        { text: `❌ ${data.musicMindfulness.moodBefore}\n\n`, options: { color: COLOR_WHITE, fontSize: 10.5 } },
        { text: 'STATE AFTER SESSION (RESET):\n', options: { color: COLOR_YELLOW_WARM, bold: true, fontSize: 10 } },
        { text: `✓ ${data.musicMindfulness.moodAfter}\n\n`, options: { color: COLOR_YELLOW, bold: true, fontSize: 10.5 } },
        { text: `"${data.musicMindfulness.reflection}"`, options: { color: COLOR_MUTED, italic: true, fontSize: 10 } },
      ],
      {
        x: 6.9,
        y: 1.6,
        w: 5.4,
        h: 3.9,
        fontFace: 'Arial',
      }
    );

    // Spotify Button
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 6.7,
      y: 5.95,
      w: 5.8,
      h: 0.7,
      rectRadius: 0.15,
      fill: { color: COLOR_YELLOW },
    });

    slide.addText('OPEN CHASE ATLANTIC ON SPOTIFY 🎧', {
      x: 6.7,
      y: 5.95,
      w: 5.8,
      h: 0.7,
      fontSize: 11,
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
      y: 0.5,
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
      y: 0.8,
      w: 11.5,
      h: 0.5,
      fontSize: 26,
      fontFace: 'Arial Black',
      color: COLOR_WHITE,
      bold: true,
    });

    // Main takeaway block
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.8,
      y: 1.45,
      w: 11.7,
      h: 2.1,
      rectRadius: 0.2,
      fill: { color: COLOR_CARD },
      line: { color: COLOR_YELLOW, width: 1.5 },
    });

    slide.addText(
      [
        { text: `"${data.finalReflection.mainReflection}"\n\n`, options: { color: COLOR_WHITE, italic: true, fontSize: 13.5 } },
        { text: `— ${data.personalInfo.name} (${data.personalInfo.section}) • Bachelor of Science in Information Technology`, options: { color: COLOR_YELLOW, bold: true, fontSize: 11.5 } },
      ],
      {
        x: 1.2,
        y: 1.65,
        w: 10.9,
        h: 1.7,
        fontFace: 'Arial',
      }
    );

    // 4 Synthesis Pillars
    data.finalReflection.keyTakeaways.forEach((item, idx) => {
      const xPos = 0.8 + idx * 2.95;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos,
        y: 3.8,
        w: 2.8,
        h: 2.8,
        rectRadius: 0.15,
        fill: { color: COLOR_CARD },
        line: { color: COLOR_BORDER, width: 1 },
      });

      slide.addText(
        [
          { text: `${item.habit}\n\n`, options: { color: COLOR_YELLOW, bold: true, fontSize: 11.5 } },
          { text: item.benefit, options: { color: COLOR_MUTED, fontSize: 10.5 } },
        ],
        {
          x: xPos + 0.18,
          y: 3.98,
          w: 2.44,
          h: 2.45,
          fontFace: 'Arial',
        }
      );
    });

    addSlideFooter(slide, 7);
  }

  // Save the presentation as benedict-bacud-wellness-journal.pptx
  await pptx.writeFile({ fileName: 'benedict-bacud-wellness-journal.pptx' });
}
