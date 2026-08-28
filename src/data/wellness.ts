import { WellnessContent } from '../types';

/**
 * ============================================================================
 * WELLNESS JOURNAL CENTRAL CONFIGURATION
 * ============================================================================
 * Student: Benedict Neil D. Bacud (BSIT 4B)
 * Project: A Day of Reset - Four Habits for Better System Performance
 * 
 * INSTRUCTIONS FOR BENEDICT:
 * - You can replace any text, metrics, reflection notes, and URLs in this file.
 * - To use your own photos, put them into the `public/images/...` subfolders
 *   and update the corresponding `imagePath` or `imagePaths` below.
 * - All changes in this file will automatically update both the Website,
 *   the Presentation Mode, and the Downloadable PowerPoint (.pptx)!
 * ============================================================================
 */

export const wellnessData: WellnessContent = {
  // --------------------------------------------------------------------------
  // PERSONAL IDENTITY
  // --------------------------------------------------------------------------
  personalInfo: {
    name: "Benedict Neil D. Bacud",
    section: "BSIT 4B",
    projectTitle: "A Day of Reset",
    subtitle: "Four Habits for Better System Performance",
    institution: "Bachelor of Science in Information Technology",
    date: "Academic Year 2025–2026",
  },

  // --------------------------------------------------------------------------
  // HERO & COVER SECTION
  // --------------------------------------------------------------------------
  hero: {
    badge: "BSIT 4B • WELLNESS PORTFOLIO",
    intro: "A dedicated 24-hour protocol documenting four interconnected lifestyle interventions: restorative sleep, precision nutrition, cardiovascular jogging, and auditory mindfulness. Engineered to restore cognitive clarity and peak biological system performance.",
    coverImagePath: "./images/cover/hero-cover.svg", // Replace with your cover photo: e.g. "./images/cover/my-cover.jpg"
    quickStats: [
      { label: "HABITS TRACKED", value: "4 Core Pillars" },
      { label: "SYSTEM REBOOT", value: "24-Hour Cycle" },
      { label: "STATUS", value: "Fully Optimized" },
    ],
  },

  // --------------------------------------------------------------------------
  // OVERVIEW OF THE FOUR HABITS
  // --------------------------------------------------------------------------
  overview: [
    {
      id: "sleep",
      number: "01",
      title: "Sleep",
      tagline: "System Restart",
      description: "Restoring cognitive pathways, memory consolidation, and neurochemical balance through uninterrupted rest.",
      iconName: "Moon",
      targetSection: "sleep-section",
    },
    {
      id: "nutrition",
      number: "02",
      title: "Healthy Eating",
      tagline: "Proper Fuel",
      description: "Fueling metabolic performance and sustained energy with wholesome, nutrient-dense breakfast, lunch, and dinner.",
      iconName: "Utensils",
      targetSection: "nutrition-section",
    },
    {
      id: "exercise",
      number: "03",
      title: "Physical Exercise",
      tagline: "Performance Maintenance",
      description: "Cardiovascular jogging to enhance oxygen uptake, elevate stamina, and stimulate endorphin synthesis.",
      iconName: "Activity",
      targetSection: "exercise-section",
    },
    {
      id: "mindfulness",
      number: "04",
      title: "Music & Mindfulness",
      tagline: "Mental Reset",
      description: "Auditory immersion and contemplative quiet to downregulate autonomic stress and sharpen attention.",
      iconName: "Headphones",
      targetSection: "mindfulness-section",
    },
  ],

  // --------------------------------------------------------------------------
  // HABIT 1: SLEEP — SYSTEM RESTART
  // --------------------------------------------------------------------------
  sleep: {
    title: "Sleep",
    subtitle: "System Restart",
    bedtime: "11:00 PM",      // [Replace with your exact bedtime]
    wakeupTime: "07:30 AM",   // [Replace with your exact wake-up time]
    duration: "8.5 Hours",    // [Replace with total hours of sleep]
    qualityRating: "92% Sleep Quality Score",
    reflection: "Waking up after an uninterrupted 8.5-hour sleep cycle felt like a complete hardware reboot. Mental fog was absent, morning alertness was immediate, and my physical energy felt thoroughly replenished for the day's cognitive load.",
    trackerUrl: "https://example.com/sleep-tracker", // [Replace with your Sleep Tracker URL or App Screenshot Link]
    imagePath: "./images/sleep/sleep-tracker.svg",     // [Replace with your sleep tracker / morning photo: e.g. "./images/sleep/sleep-photo.jpg"]
    metrics: [
      { label: "BEDTIME", value: "11:00 PM", description: "Circadian consistency" },
      { label: "WAKE-UP TIME", value: "07:30 AM", description: "Natural awakening" },
      { label: "TOTAL DURATION", value: "8.5 Hours", description: "Sufficient deep & REM cycles" },
      { label: "REST FACTOR", value: "High Recovery", description: "Decreased morning cortisol" },
    ],
  },

  // --------------------------------------------------------------------------
  // HABIT 2: HEALTHY EATING — PROPER FUEL
  // --------------------------------------------------------------------------
  nutrition: {
    title: "Healthy Eating",
    subtitle: "Proper Fuel",
    intro: "Structured nutrition is the core biochemical fuel source of high cognitive output. Three balanced meals provided sustained glycemic balance without energy crashes.",
    meals: [
      {
        id: "breakfast",
        mealType: "Breakfast",
        number: "01",
        name: "Rolled Oats Bowl with Berries, Banana & Honey", // [Replace with your breakfast meal name]
        time: "08:15 AM",
        ingredients: [
          "Whole Grain Rolled Oats",
          "Fresh Blueberries & Sliced Bananas",
          "Chia Seeds & Crushed Almonds",
          "Low-Fat Milk & Wild Honey",
        ],
        nutritionNote: "Complex low-glycemic carbohydrates provide steady glucose delivery to the brain, while antioxidants combat oxidative stress.",
        locationName: "Home Kitchen, Quezon City", // [Replace with your location or restaurant name]
        mapUrl: "https://maps.google.com/?q=14.6760,121.0437", // [Replace with your Google Maps URL]
        imagePath: "./images/meals/breakfast.svg", // [Replace with your breakfast meal photo]
        tags: ["Low Glycemic", "High Fiber", "Brain Fuel"],
      },
      {
        id: "lunch",
        mealType: "Lunch",
        number: "02",
        name: "Grilled Chicken Breast, Brown Rice & Steamed Greens", // [Replace with your lunch meal name]
        time: "12:30 PM",
        ingredients: [
          "Herb-Marinated Chicken Breast",
          "Steamed Brown Rice",
          "Broccoli, Carrots & Snap Peas",
          "Cold-Pressed Extra Virgin Olive Oil",
        ],
        nutritionNote: "High lean protein promotes muscle protein synthesis, while dietary fiber and micronutrients ensure smooth metabolic processing.",
        locationName: "Healthy Fuel Hub, Diliman", // [Replace with your location or restaurant name]
        mapUrl: "https://maps.google.com/?q=14.6537,121.0685", // [Replace with your Google Maps URL]
        imagePath: "./images/meals/lunch.svg", // [Replace with your lunch meal photo]
        tags: ["Lean Protein", "Micronutrients", "Sustained Energy"],
      },
      {
        id: "dinner",
        mealType: "Dinner",
        number: "03",
        name: "Pan-Seared Salmon Fillet with Sweet Potato & Asparagus", // [Replace with your dinner meal name]
        time: "07:00 PM",
        ingredients: [
          "Fresh Atlantic Salmon Fillet",
          "Baked Japanese Sweet Potato",
          "Tender Grilled Asparagus",
          "Lemon-Dill Herb Glaze",
        ],
        nutritionNote: "Essential Omega-3 fatty acids (EPA/DHA) support cellular recovery and neurotransmitter membrane fluidity prior to sleep.",
        locationName: "Green Table Bistro, Katipunan", // [Replace with your location or restaurant name]
        mapUrl: "https://maps.google.com/?q=14.6392,121.0776", // [Replace with your Google Maps URL]
        imagePath: "./images/meals/dinner.svg", // [Replace with your dinner meal photo]
        tags: ["Omega-3 Rich", "Easy Digestion", "Cellular Repair"],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // HABIT 3: PHYSICAL EXERCISE — PERFORMANCE MAINTENANCE (JOGGING)
  // --------------------------------------------------------------------------
  exercise: {
    title: "Physical Exercise",
    subtitle: "Performance Maintenance",
    activityType: "Morning Outdoor Jogging",
    date: "October 24, 2025 • 06:15 AM", // [Replace with your exercise date & time]
    distance: "5.24 km",                   // [Replace with your jogging distance]
    duration: "29 mins 45 secs",          // [Replace with your duration]
    avgPace: "5'41\" / km",               // [Replace with your average pace]
    routeLocation: "University Academic Oval & Community Loop", // [Replace with your route]
    reflection: "Pushing through an early morning 5K jog flushed out lingering physical lethargy. The rhythmic cardiovascular exertion elevated heart rate into an optimal aerobic zone, boosting endorphin levels and establishing sharp cognitive momentum for the day.",
    stravaUrl: "https://www.strava.com/athletes/REPLACE_ME", // [Replace with your Strava Athlete profile or activity URL]
    imagePaths: [
      "./images/exercise/jogging-1.svg", // [Replace with photo 1: Route / Start]
      "./images/exercise/jogging-2.svg", // [Replace with photo 2: Pace / Splits]
      "./images/exercise/jogging-3.svg", // [Replace with photo 3: Post-run recovery]
    ],
    metrics: [
      { label: "DISTANCE", value: "5.24", unit: "KM" },
      { label: "TOTAL TIME", value: "29:45", unit: "MINS" },
      { label: "AVERAGE PACE", value: "5:41", unit: "/KM" },
      { label: "AVG HEART RATE", value: "148", unit: "BPM" },
      { label: "EST. CALORIES", value: "385", unit: "KCAL" },
    ],
  },

  // --------------------------------------------------------------------------
  // HABIT 4: MUSIC & MINDFULNESS — MENTAL RESET
  // --------------------------------------------------------------------------
  musicMindfulness: {
    title: "Music and Mindfulness",
    subtitle: "Mental Reset",
    playlistOrAlbum: "Ambient Focus & Binaural Alpha Waves", // [Replace with your album/track/playlist]
    artistOrGenre: "Max Richter, Brian Eno & Lo-Fi Acoustic", // [Replace with artist/genre]
    duration: "35 Minutes",                                   // [Replace with listening duration]
    moodBefore: "Fatigued, overstimulated by screens, and mentally fragmented.", // [Replace with mood before]
    moodAfter: "Calm, grounded, laser-focused, and mentally clear.",            // [Replace with mood after]
    reflection: "Taking an intentional 35-minute sensory break with noise-canceling audio helped decelerate rapid thought cycles. Shifting attention away from monitors to acoustic ambient frequencies provided an instant autonomic nervous system decompression.",
    spotifyUrl: "https://open.spotify.com/user/REPLACE_ME", // [Replace with your Spotify Profile or Playlist URL]
    imagePaths: [
      "./images/music/music-session-1.svg", // [Replace with Music / Headphones / Setup photo]
      "./images/music/music-session-2.svg", // [Replace with Mindfulness space / Environment photo]
    ],
    focusPillars: [
      "Binaural Beat Entrainment (8-12 Hz Alpha waves)",
      "Zero Visual Stimulation (Screen detox)",
      "Box Breathing Protocol (4-4-4-4 seconds)",
      "Parasympathetic Tone Activation",
    ],
  },

  // --------------------------------------------------------------------------
  // FINAL REFLECTION & SYNTHESIS
  // --------------------------------------------------------------------------
  finalReflection: {
    title: "Final Reflection",
    subtitle: "System Synthesis & Takeaways",
    mainReflection: "Completing these four activities showed me that recovery does not require complicated changes. Sufficient sleep, nutritious food, regular movement, and intentional listening can improve how I function physically and mentally.",
    keyTakeaways: [
      {
        habit: "Sleep (System Restart)",
        benefit: "Establishes baseline neurochemical stability, memory consolidation, and consistent morning willpower.",
      },
      {
        habit: "Nutrition (Proper Fuel)",
        benefit: "Eliminates post-meal brain fog and provides sustained physical glucose and cellular building blocks.",
      },
      {
        habit: "Exercise (Maintenance)",
        benefit: "Strengthens cardiovascular endurance, oxygenates neural tissues, and triggers mood-lifting endorphins.",
      },
      {
        habit: "Mindfulness (Mental Reset)",
        benefit: "Interrupts chronic sympathetic stress and restores deep focus and intentional execution.",
      },
    ],
    concludingThought: "When balanced holistically, these four habits transform daily student workflow from reactive fatigue into sustainable, high-performance well-being.",
  },
};

