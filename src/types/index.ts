export interface PersonalInfo {
  name: string;
  section: string;
  projectTitle: string;
  subtitle: string;
  institution?: string;
  date?: string;
}

export interface ActivityOverviewItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  targetSection: string;
}

export interface SleepData {
  title: string;
  subtitle: string;
  bedtime: string;
  wakeupTime: string;
  duration: string;
  qualityRating?: string;
  reflection: string;
  trackerUrl: string;
  imagePath: string;
  metrics: {
    label: string;
    value: string;
    description: string;
  }[];
}

export interface MealItem {
  id: 'breakfast' | 'lunch' | 'dinner';
  mealType: string;
  number: string;
  name: string;
  time?: string;
  ingredients: string[];
  nutritionNote: string;
  locationName: string;
  mapUrl: string;
  imagePath: string;
  tags?: string[];
}

export interface NutritionData {
  title: string;
  subtitle: string;
  intro: string;
  meals: MealItem[];
}

export interface ExerciseData {
  title: string;
  subtitle: string;
  activityType: string;
  date: string;
  distance: string;
  duration: string;
  avgPace: string;
  routeLocation: string;
  reflection: string;
  stravaUrl: string;
  imagePaths: string[];
  metrics: {
    label: string;
    value: string;
    unit?: string;
  }[];
}

export interface MusicMindfulnessData {
  title: string;
  subtitle: string;
  playlistOrAlbum: string;
  artistOrGenre: string;
  duration: string;
  moodBefore: string;
  moodAfter: string;
  reflection: string;
  spotifyUrl: string;
  imagePaths: string[];
  focusPillars: string[];
}

export interface FinalReflectionData {
  title: string;
  subtitle: string;
  mainReflection: string;
  keyTakeaways: {
    habit: string;
    benefit: string;
  }[];
  concludingThought: string;
}

export interface WellnessContent {
  personalInfo: PersonalInfo;
  hero: {
    badge: string;
    intro: string;
    coverImagePath: string;
    quickStats: { label: string; value: string }[];
  };
  overview: ActivityOverviewItem[];
  sleep: SleepData;
  nutrition: NutritionData;
  exercise: ExerciseData;
  musicMindfulness: MusicMindfulnessData;
  finalReflection: FinalReflectionData;
}

