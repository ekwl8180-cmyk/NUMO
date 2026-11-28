export type TopicId = 'arithmetic' | 'fractions' | 'percentages' | 'equations' | 'geometry' | 'logic';
export type Difficulty = 1 | 2 | 3;

export interface Profile {
  levelChoice: 'beginner' | 'confident' | 'challenge';
  goal: 'daily' | 'topic' | 'challenge';
}

export interface TopicStats {
  solved: number;
  correct: number;
}

export interface DayStats {
  solved: number;
  correct: number;
}

export interface ProgressData {
  profile: Profile | null;
  settings: { vibration: boolean; sound: boolean };
  solved: number;
  correct: number;
  correctRun: number;
  xp: number;
  streak: number;
  lastActiveDate: string | null;
  days: Record<string, DayStats>;
  topics: Record<TopicId, TopicStats>;
}

export interface Question {
  topic: TopicId;
  difficulty: Difficulty;
  prompt: string;
  answer: string;
  options: string[];
  explanation: string[];
}

export interface SessionResult {
  solved: number;
  correct: number;
  seconds: number;
  xp: number;
}
