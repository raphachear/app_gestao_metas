
export interface User {
  name: string;
  email: string;
  avatar: string;
  points: number;
  badges: Badge[];
}

export interface Habit {
  id: string;
  name: string;
  icon: string;
  frequency: 'daily' | 'weekly';
  completedDates: string[]; // ISO date strings
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  progress: number; // 0 to 100
  dueDate: string; // ISO date string
  journalEntries: JournalEntry[];
}

export interface JournalEntry {
  id: string;
  date: string; // ISO date string
  content: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  durationDays: number;
  rewardPoints: number;
  isActive: boolean;
  progress: number; // 0 to 100
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  dateEarned: string; // ISO date string
}
