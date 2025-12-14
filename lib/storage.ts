import { UserProgress, QuizHistory } from '@/types';

const STORAGE_KEY = 'daihoi-x-progress';

// Default user progress
const defaultProgress: UserProgress = {
  user: {
    achievements: [],
    totalQuizzes: 0,
    totalCorrect: 0,
    totalQuestions: 0,
    accuracy: 0,
  },
  progress: {
    completedQuizzes: 0,
    totalCorrectAnswers: 0,
    targetAccuracy: 80,
  },
  quizHistory: [],
};

// Get user progress from localStorage
export const getUserProgress = (): UserProgress => {
  if (typeof window === 'undefined') return defaultProgress;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaultProgress;
    return JSON.parse(stored);
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return defaultProgress;
  }
};

// Save user progress to localStorage
export const saveUserProgress = (progress: UserProgress): void => {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

// Add quiz result
export const addQuizResult = (result: QuizHistory): void => {
  const progress = getUserProgress();

  progress.quizHistory.unshift(result);
  progress.user.totalQuizzes += 1;
  progress.user.totalCorrect += result.score;
  progress.user.totalQuestions += result.total;
  progress.user.accuracy = (progress.user.totalCorrect / progress.user.totalQuestions) * 100;
  progress.progress.completedQuizzes += 1;
  progress.progress.totalCorrectAnswers += result.score;

  // Check for achievements
  checkAchievements(progress);

  saveUserProgress(progress);
};

// Check and unlock achievements
const checkAchievements = (progress: UserProgress): void => {
  const achievements = progress.user.achievements;

  // Người mới bắt đầu - complete first quiz
  if (progress.user.totalQuizzes === 1 && !achievements.includes('nguoi_moi_bat_dau')) {
    achievements.push('nguoi_moi_bat_dau');
  }

  // Hoàn thành 5 quiz
  if (progress.user.totalQuizzes >= 5 && !achievements.includes('hoan_thanh_5_quiz')) {
    achievements.push('hoan_thanh_5_quiz');
  }

  // Trả lời đúng 20 câu
  if (progress.user.totalCorrect >= 20 && !achievements.includes('tra_loi_dung_20_cau')) {
    achievements.push('tra_loi_dung_20_cau');
  }

  // Đạt độ chính xác 80%
  if (progress.user.accuracy >= 80 && !achievements.includes('dat_chinh_xac_80')) {
    achievements.push('dat_chinh_xac_80');
  }
};

// Reset progress
export const resetProgress = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
};

// Get progress percentage for specific goals
export const getProgressPercentage = (goal: string): number => {
  const progress = getUserProgress();

  switch (goal) {
    case 'completedQuizzes':
      return Math.min((progress.user.totalQuizzes / 5) * 100, 100);
    case 'totalCorrectAnswers':
      return Math.min((progress.user.totalCorrect / 20) * 100, 100);
    case 'targetAccuracy':
      return Math.min((progress.user.accuracy / 80) * 100, 100);
    default:
      return 0;
  }
};
