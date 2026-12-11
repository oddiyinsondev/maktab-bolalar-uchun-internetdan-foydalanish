export type PageId = 'home' | 'alphabet' | 'lessons' | 'games' | 'test';

export type RobotMood = 'happy' | 'talking' | 'celebrating' | 'encouraging';

export interface AlphabetLetter {
  order: number;
  upper: string;
  lower: string;
  pronunciation: string;
  word: string;
  emoji: string;
  hint: string;
  isUpdated?: boolean;
  oldForm?: string;
}

export type IllustrationId =
  | 'robot-hero'
  | 'internet-network'
  | 'search-info'
  | 'send-message'
  | 'watch-video'
  | 'ebook'
  | 'remote-learning'
  | 'tech-wifi'
  | 'tech-email'
  | 'tech-video'
  | 'tech-map'
  | 'tech-online-edu'
  | 'tech-cloud'
  | 'prof-teacher'
  | 'prof-doctor'
  | 'prof-farmer'
  | 'prof-builder'
  | 'prof-chef'
  | 'prof-seller'
  | 'benefit-knowledge'
  | 'benefit-fast'
  | 'benefit-chat'
  | 'benefit-map'
  | 'benefit-easy'
  | 'safe-password'
  | 'safe-privacy'
  | 'safe-links'
  | 'safe-adults'
  | 'safe-verify';

export interface LessonCardItem {
  id: string;
  title: string;
  description: string;
  illustration: IllustrationId;
  color: string;
}

export interface ProfessionItem {
  id: string;
  name: string;
  shortDesc: string;
  internetExample: string;
  illustration: IllustrationId;
  accentColor: string;
  badgeEmoji: string;
}

export interface LessonModule {
  id: number;
  title: string;
  shortTitle: string;
  intro: string;
  badgeColor: string;
  items?: LessonCardItem[];
  professions?: ProfessionItem[];
  teacherQuestion: string;
  teacherAnswer: string;
}

export interface GuessProfessionQuestion {
  id: number;
  illustration: IllustrationId;
  clue: string;
  options: string[];
  correctAnswer: string;
}

export interface MatchPair {
  id: string;
  profession: string;
  internetUse: string;
  illustration: IllustrationId;
}

export interface TrueFalseQuestion {
  id: number;
  statement: string;
  isTrue: boolean;
  explanation: string;
  illustration: IllustrationId;
}

export interface DetectiveQuestion {
  id: number;
  situation: string;
  options: {
    text: string;
    isSafe: boolean;
    feedback: string;
  }[];
  illustration: IllustrationId;
}

export interface RawTestQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  hint: string;
}

export interface ShuffledTestQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  hint: string;
}

export interface StudentProgress {
  totalPoints: number;
  completedModules: number[];
  correctAnswers: number;
  wrongAnswers: number;
  gamesCompleted: string[];
  lastTestCorrect: number | null;
  lastTestTotal: number | null;
}
