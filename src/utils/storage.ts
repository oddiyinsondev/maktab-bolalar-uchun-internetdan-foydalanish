import { StudentProgress } from '../types';

const STORAGE_KEY = 'smart_class_progress_v2';

export const DEFAULT_PROGRESS: StudentProgress = {
  totalPoints: 0,
  completedModules: [],
  correctAnswers: 0,
  wrongAnswers: 0,
  gamesCompleted: [],
  lastTestCorrect: null,
  lastTestTotal: null,
};

export function loadProgress(): StudentProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    return {
      totalPoints: typeof parsed.totalPoints === 'number' ? parsed.totalPoints : 0,
      completedModules: Array.isArray(parsed.completedModules)
        ? parsed.completedModules.filter((n): n is number => typeof n === 'number')
        : [],
      correctAnswers: typeof parsed.correctAnswers === 'number' ? parsed.correctAnswers : 0,
      wrongAnswers: typeof parsed.wrongAnswers === 'number' ? parsed.wrongAnswers : 0,
      gamesCompleted: Array.isArray(parsed.gamesCompleted)
        ? parsed.gamesCompleted.filter((s): s is string => typeof s === 'string')
        : [],
      lastTestCorrect: typeof parsed.lastTestCorrect === 'number' ? parsed.lastTestCorrect : null,
      lastTestTotal: typeof parsed.lastTestTotal === 'number' ? parsed.lastTestTotal : null,
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress: StudentProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private mode failures gracefully
  }
}

export function resetProgressStorage(): StudentProgress {
  const fresh = { ...DEFAULT_PROGRESS };
  saveProgress(fresh);
  return fresh;
}
