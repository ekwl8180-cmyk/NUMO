import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Difficulty, ProgressData, Profile, TopicId } from '../types';
import { loadProgress, saveProgress, updateAnswer } from '../utils/storage';

interface ProgressApi {
  data: ProgressData;
  setProfile: (profile: Profile) => void;
  updateSettings: (key: 'sound' | 'vibration', value: boolean) => void;
  recordAnswer: (topic: TopicId, difficulty: Difficulty, correct: boolean) => void;
  reset: () => void;
}
const Context = createContext<ProgressApi | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState(loadProgress);
  useEffect(() => saveProgress(data), [data]);
  const api = useMemo<ProgressApi>(() => ({
    data,
    setProfile: (profile) => setData((current) => ({ ...current, profile })),
    updateSettings: (key, value) => setData((current) => ({ ...current, settings: { ...current.settings, [key]: value } })),
    recordAnswer: (topic, _difficulty, correct) => setData((current) => updateAnswer(current, topic, correct)),
    reset: () => setData(loadProgressReset()),
  }), [data]);
  return <Context.Provider value={api}>{children}</Context.Provider>;
}

function loadProgressReset(): ProgressData {
  return {
    profile: null, settings: { vibration: true, sound: false }, solved: 0, correct: 0, correctRun: 0, xp: 0,
    streak: 0, lastActiveDate: null, days: {},
    topics: { arithmetic: { solved: 0, correct: 0 }, fractions: { solved: 0, correct: 0 }, percentages: { solved: 0, correct: 0 }, equations: { solved: 0, correct: 0 }, geometry: { solved: 0, correct: 0 }, logic: { solved: 0, correct: 0 } },
  };
}

export function useProgress() {
  const context = useContext(Context);
  if (!context) throw new Error('useProgress должен вызываться внутри ProgressProvider');
  return context;
}
