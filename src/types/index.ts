export type SectionId =
  | 'beranda'
  | 'tentang'
  | 'belajar'
  | 'video'
  | 'bermain'
  | 'kuis'
  | 'aksi'
  | 'inspirasi'
  | 'profil';

export type CharacterId = 'alya' | 'raka' | 'nisa' | 'dito';

export type PastelTone = 'green' | 'blue' | 'yellow' | 'pink' | 'purple';

export type GradeLevel = '' | 'VII' | 'VIII' | 'IX';

export interface CharacterTheme {
  surface: string;
  surfaceSoft: string;
  border: string;
  accent: string;
  accentText: string;
  buttonBg: string;
  buttonHover: string;
}

export interface CharacterProfile {
  id: CharacterId;
  name: string;
  tagline: string;
  role: string;
  personality: string;
  uniformDetail: string;
  quote: string;
  favoriteSections: SectionId[];
  tone: PastelTone;
  imageSrc: string;
  imageAlt: string;
  theme: CharacterTheme;
}

export interface PlannedModuleItem {
  title: string;
  description: string;
  format: string;
}

export interface SectionQuickCheck {
  prompt: string;
  options: {
    label: string;
    feedback: string;
    isRecommended: boolean;
  }[];
}

export interface NavigationSection {
  id: SectionId;
  order: number;
  title: string;
  navLabel: string;
  summary: string;
  purpose: string;
  guideId: CharacterId;
  guideGreeting: string;
  tone: PastelTone;
  plannedModules: PlannedModuleItem[];
  quickCheck?: SectionQuickCheck;
}

export interface SchoolPillar {
  id: string;
  title: string;
  description: string;
  exampleAction: string;
  tone: PastelTone;
  iconName: 'shield' | 'heart' | 'users' | 'sparkles';
}

export interface InspirationQuote {
  id: string;
  text: string;
  speakerId: CharacterId;
  topic: string;
}

export type LearningIconName =
  | 'school'
  | 'shield-ban'
  | 'users'
  | 'hand-heart'
  | 'message-circle-heart'
  | 'scale';

export interface LearningTopic {
  id: string;
  order: number;
  title: string;
  description: string;
  keyTakeaway: string;
  guideId: CharacterId;
  tone: PastelTone;
  iconName: LearningIconName;
}

export interface FunActivityCard {
  id: SectionId;
  title: string;
  description: string;
  ctaLabel: string;
  guideId: CharacterId;
  tone: PastelTone;
  imageSrc: string;
  imageAlt: string;
}

export interface LocalProgress {
  companionId: CharacterId;
  studentName: string;
  grade: GradeLevel;
  visitedSections: SectionId[];
  checkedReflections: Record<string, number>;
  visitedMaterials: string[];
  reflectionNotes: Record<string, string>;
}
