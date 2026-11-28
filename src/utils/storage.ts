import type { ProgressData, TopicId } from '../types';
import { localDateKey } from './date';

const STORAGE_KEY = 'numo-progress-v1';
const emptyTopics = (): ProgressData['topics'] => ({
  arithmetic: { solved: 0, correct: 0 }, fractions: { solved: 0, correct: 0 },
  percentages: { solved: 0, correct: 0 }, equations: { solved: 0, correct: 0 },
  geometry: { solved: 0, correct: 0 }, logic: { solved: 0, correct: 0 },
});

export const emptyProgress = (): ProgressData => ({
  profile: null, settings: { vibration: true, sound: false }, solved: 0,
  correct: 0, correctRun: 0, xp: 0, streak: 0, lastActiveDate: null, days: {}, topics: emptyTopics(),
});

export function loadProgress(): ProgressData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress();
    const saved = JSON.parse(raw) as Partial<ProgressData>;
    return { ...emptyProgress(), ...saved, topics: { ...emptyTopics(), ...saved.topics }, settings: { vibration: true, sound: false, ...saved.settings } };
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(progress: ProgressData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function updateAnswer(progress: ProgressData, topic: TopicId, isCorrect: boolean): ProgressData {
  const today = localDateKey();
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = localDateKey(yesterdayDate);
  const day = progress.days[today] ?? { solved: 0, correct: 0 };
  const topicStats = progress.topics[topic] ?? { solved: 0, correct: 0 };
  const next = {
    ...progress,
    solved: progress.solved + 1,
    correct: progress.correct + (isCorrect ? 1 : 0),
    correctRun: isCorrect ? progress.correctRun + 1 : 0,
    xp: progress.xp + (isCorrect ? 10 : 3),
    streak: progress.lastActiveDate === today ? progress.streak : progress.lastActiveDate === yesterday ? progress.streak + 1 : 1,
    lastActiveDate: today,
    days: { ...progress.days, [today]: { solved: day.solved + 1, correct: day.correct + (isCorrect ? 1 : 0) } },
    topics: { ...progress.topics, [topic]: { solved: topicStats.solved + 1, correct: topicStats.correct + (isCorrect ? 1 : 0) } },
  };
  return next;
}
