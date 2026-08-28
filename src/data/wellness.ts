import { WellnessContent } from '../types';

/**
 * ============================================================================
 * WELLNESS JOURNAL CENTRAL CONFIGURATION
 * ============================================================================
 * Student: Benedict Neil D. Bacud (BSIT 4B)
 * Project: A Day of Reset - Four Habits for Better System Performance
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
    intro: "A dedicated 24-hour reset protocol documenting four interconnected lifestyle interventions: circadian sleep recovery, precision nutrition in Iloilo City, sunset jogging along Mandurriao, and a Chase Atlantic mindfulness meditation session. Engineered to restore cognitive clarity and peak biological system performance.",
    coverImagePath: "./images/cover/cover-photo.jpg",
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
      description: "Fueling metabolic performance and sustained energy with wholesome, nutrient-dense breakfast, lunch, and dinner across Iloilo City.",
      iconName: "Utensils",
      targetSection: "nutrition-section",
    },
    {
      id: "exercise",
      number: "03",
      title: "Physical Exercise",
      tagline: "Performance Maintenance",
      description: "Cardiovascular jogging along Megaworld Blvd & Mandurriao to elevate stamina, oxygen uptake, and endorphins.",
      iconName: "Activity",
      targetSection: "exercise-section",
    },
    {
      id: "mindfulness",
      number: "04",
      title: "Music & Mindfulness",
      tagline: "Mental Reset",
      description: "Auditory immersion with Chase Atlantic and contemplative meditation to downregulate stress and sharpen attention.",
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
    bedtime: "11:28 PM",
    wakeupTime: "06:51 AM",
    duration: "6h 09m (7h 23m in bed)",
    qualityRating: "92 / 100 Sleep Rating",
    reflection: "Tracking my sleep session showed a 92 rating with solid deep and still cycles throughout the night (resting heart rate averaging 64 bpm). Waking up at 6:51 AM allowed my mind to reset cleanly without morning grogginess.",
    trackerUrl: "https://ben-bacs.github.io/Sleep-Tracker/",
    imagePath: "./images/sleep/sleep-tracker.png",
    metrics: [
      { label: "BEDTIME", value: "11:28 PM", description: "Consistent sleep onset" },
      { label: "WAKE-UP TIME", value: "06:51 AM", description: "Natural morning rising" },
      { label: "TIME ASLEEP", value: "6h 09m", description: "Deep & Still sleep logged" },
      { label: "SLEEP RATING", value: "92 / 100", description: "Resting HR avg 64 bpm" },
    ],
  },

  // --------------------------------------------------------------------------
  // HABIT 2: HEALTHY EATING — PROPER FUEL
  // --------------------------------------------------------------------------
  nutrition: {
    title: "Healthy Eating",
    subtitle: "Proper Fuel",
    intro: "Structured nutrition is the biochemical fuel source for cognitive output. Three balanced meals provided sustained metabolic energy without afternoon crashes.",
    meals: [
      {
        id: "breakfast",
        mealType: "Breakfast",
        number: "01",
        name: "Steamed White Rice, Savory Chicken Afritada & Fresh Laswa Soup",
        time: "08:30 AM",
        ingredients: [
          "Steamed White Rice",
          "Tender Chicken in Tomato Afritada Stew",
          "Fresh Squash & Okra Vegetable Soup (Laswa)",
          "Pure Mineral Water",
        ],
        nutritionNote: "Wholesome combination of complex carbohydrates from rice, lean poultry protein, and fiber-rich local vegetables (squash, okra, greens) delivering essential vitamins and minerals for morning energy.",
        locationName: "Our Lady of Fatima, Jaro, Iloilo City",
        mapUrl: "https://www.google.com/maps/place/PH96%2BPP9,+Our+Lady+of+Fatima,+Jaro,+Iloilo+City,+Iloilo/@10.7191948,122.5615778,20.5z/data=!4m15!1m8!3m7!1s0x33aee56fe538d781:0xe8250cd6bc30a488!2sIloilo+City,+Iloilo!3b1!8m2!3d10.7301854!4d122.5591148!16zL20vMDR3ZGIx!3m5!1s0x33aee518588e8987:0x1df9b117fb7cc856!8m2!3d10.7192722!4d122.5618104!16s%2Fg%2F11v0__gf6g?entry=ttu&g_ep=EgoyMDI2MDgyNS4wIKXMDSoASAFQAw%3D%3D",
        imagePath: "./images/meals/meal-1.jpg",
        tags: ["High Protein", "Vitamins & Fiber", "Home Cooked"],
      },
      {
        id: "lunch",
        mealType: "Lunch",
        number: "02",
        name: "Hearty Chicken Menudo Stew with Squash & Mung Bean Sprouts (Togue) Soup",
        time: "12:45 PM",
        ingredients: [
          "Steamed White Rice",
          "Chicken & Sliced Sausage Menudo Stew",
          "Nutrient-Dense Squash & Bean Sprouts (Togue) Broth",
          "Diced Bell Peppers & Carrots",
        ],
        nutritionNote: "Savory high-protein lunch paired with bean sprouts and squash soup providing micronutrients, potassium, and sustained satiety through afternoon study sessions.",
        locationName: "Our Lady of Fatima, Jaro, Iloilo City",
        mapUrl: "https://www.google.com/maps/place/PH96%2BPP9,+Our+Lady+of+Fatima,+Jaro,+Iloilo+City,+Iloilo/@10.7191948,122.5615778,20.5z/data=!4m15!1m8!3m7!1s0x33aee56fe538d781:0xe8250cd6bc30a488!2sIloilo+City,+Iloilo!3b1!8m2!3d10.7301854!4d122.5591148!16zL20vMDR3ZGIx!3m5!1s0x33aee518588e8987:0x1df9b117fb7cc856!8m2!3d10.7192722!4d122.5618104!16s%2Fg%2F11v0__gf6g?entry=ttu&g_ep=EgoyMDI2MDgyNS4wIKXMDSoASAFQAw%3D%3D",
        imagePath: "./images/meals/meal-2.jpg",
        tags: ["Lean Protein", "Mineral Rich", "Sustained Energy"],
      },
      {
        id: "dinner",
        mealType: "Dinner",
        number: "03",
        name: "Artisanal Cheeseburger with Crispy Chicken Sandwich & Iced Ube Shake",
        time: "07:30 PM",
        ingredients: [
          "Toasted Sesame Brioche Bun",
          "Seasoned Beef Patty with Melted Cheese",
          "Crispy Fried Chicken Patty with Pickles & Sauce",
          "Signature Iced Ube Beverage",
        ],
        nutritionNote: "Post-exercise recovery dinner at KALANPH providing calorie replenishment, dietary fats, and protein restoration following an evening cardiovascular run.",
        locationName: "KALANPH, Jaro / Mandurriao, Iloilo City",
        mapUrl: "https://www.google.com/maps/place/KALANPH/@10.7188482,122.5635917,18.25z/data=!4m15!1m8!3m7!1s0x33aee56fe538d781:0xe8250cd6bc30a488!2sIloilo+City,+Iloilo!3b1!8m2!3d10.7301854!4d122.5591148!16zL20vMDR3ZGIx!3m5!1s0x33aee51daac6b825:0x63b7aa094106e486!8m2!3d10.7196828!4d122.5650322!16s%2Fg%2F11rc48myvg?entry=ttu&g_ep=EgoyMDI2MDgyNS4wIKXMDSoASAFQAw%3D%3D",
        imagePath: "./images/meals/meal-3.jpg",
        tags: ["Post-Workout Refuel", "KALANPH", "Hearty Dinner"],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // HABIT 3: PHYSICAL EXERCISE — PERFORMANCE MAINTENANCE (JOGGING)
  // --------------------------------------------------------------------------
  exercise: {
    title: "Physical Exercise",
    subtitle: "Performance Maintenance",
    activityType: "Evening Sunset Jogging Session",
    date: "Today at 5:50 PM • Strava App",
    distance: "3.60 km",
    duration: "23 mins 12 secs",
    avgPace: "6'26\" / km",
    routeLocation: "Mandurriao • Megaworld Boulevard & Iloilo City Bike Lane",
    reflection: "Running the 3.60 km Mandurriao & Megaworld Boulevard loop at a steady 6:26 /km pace with my jogging partner cleared away mental fatigue. Pushing through the evening route elevated my heart rate, boosted my stamina, and revitalized my mood.",
    stravaUrl: "https://www.strava.com/athletes/125211904",
    imagePaths: [
      "./images/exercise/jog-selfie.jpg",
      "./images/exercise/jog-stats-1.jpg",
      "./images/exercise/jog-stats-2.jpg",
    ],
    metrics: [
      { label: "DISTANCE", value: "3.60", unit: "KM" },
      { label: "TOTAL TIME", value: "23:12", unit: "MINS" },
      { label: "AVERAGE PACE", value: "6:26", unit: "/KM" },
      { label: "ROUTE", value: "Megaworld Blvd", unit: "ILOILO" },
      { label: "STRAVA LOG", value: "Ang Isang Utos", unit: "VERIFIED" },
    ],
  },

  // --------------------------------------------------------------------------
  // HABIT 4: MUSIC & MINDFULNESS — MENTAL RESET
  // --------------------------------------------------------------------------
  musicMindfulness: {
    title: "Music and Mindfulness",
    subtitle: "Mental Reset",
    playlistOrAlbum: "Chase Atlantic Discography & Melodic Tracks",
    artistOrGenre: "Chase Atlantic • Alt R&B / Dream Pop / Atmospheric",
    duration: "45 Minutes",
    moodBefore: "Mentally exhausted, overstimulated by screen time and daily tasks.",
    moodAfter: "Refreshed, centered, calm, and mentally clear.",
    reflection: "Putting on my headphones and tuning into Chase Atlantic during a 45-minute meditation and auditory reset session allowed my breathing to slow and my thoughts to settle. Stepping away from digital screens and resting in quiet contemplation brought deep mental clarity and renewed focus.",
    spotifyUrl: "https://open.spotify.com/album/6rcnUgf07ihw83jjuaCXfR?si=_UNXfs_gR1ebqHv15rz0Zw",
    imagePaths: [
      "./images/music/meditation-photo.jpg",
      "./images/music/chase-atlantic-album.png",
    ],
    focusPillars: [
      "Auditory Immersion with Over-Ear Headphones",
      "Screen Detox & Sensory Decompression",
      "Calm Breathing & Heart-Rate Stabilization",
      "Parasympathetic Tone & Mindful Reset",
    ],
  },

  // --------------------------------------------------------------------------
  // FINAL REFLECTION & SYNTHESIS
  // --------------------------------------------------------------------------
  finalReflection: {
    title: "Final Reflection",
    subtitle: "System Synthesis & Takeaways",
    mainReflection: "Completing these four activities showed me that recovery does not require complicated changes. Sufficient sleep, nutritious food, regular movement along Mandurriao, and intentional listening with meditation can improve how I function physically and mentally.",
    keyTakeaways: [
      {
        habit: "Sleep (System Restart)",
        benefit: "Recorded a 92 rating with 6h 09m of rest (64 bpm resting HR), establishing morning mental stability.",
      },
      {
        habit: "Nutrition (Proper Fuel)",
        benefit: "Balanced meals in Jaro and dinner at KALANPH sustained energy without afternoon brain fog.",
      },
      {
        habit: "Exercise (Maintenance)",
        benefit: "Completed 3.60 km at Megaworld Blvd at 6:26/km pace, invigorating circulation and endorphins.",
      },
      {
        habit: "Mindfulness (Mental Reset)",
        benefit: "A 45-minute Chase Atlantic meditation session calmed autonomic stress and restored laser focus.",
      },
    ],
    concludingThought: "When balanced holistically, these four habits transform daily student workflow from reactive fatigue into sustainable, high-performance well-being.",
  },
};
