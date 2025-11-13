// Screen types for navigation
export enum Screen {
  Home = 'Home',
  Journal = 'Journal', 
  Journey = 'Journey',
  Chat = 'Chat',
  Meditation = 'Meditation',
  Growth = 'Growth',
  Music = 'Music',
  Profile = 'Profile'
}

export const screenOrder = [
  Screen.Home,
  Screen.Journal,
  Screen.Journey,
  Screen.Music,
  Screen.Meditation,
  Screen.Growth,
  Screen.Chat,
  Screen.Profile
];

// Journal entry types
export interface JournalEntry {
  id: string;
  text: string;
  timestamp: Date;
  reflection: string;
  mood?: string;
  imageUrl?: string | null;
  imageCaption?: string;
}

// Goal tracking types
export interface Goal {
  goalName: string;
  description: string;
  type: 'daily' | 'single';
  status: 'Active' | 'Completed';
  creationDate: Date;
  currentStreak: number;
  longestStreak: number;
  lastCompleted?: string;
  reminderTime?: string;
  reminderShownForDate?: string;
  isPinned: boolean;
}

// Chat message types
export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'buddy';
  timestamp: Date;
}

// Music types
export interface Track {
  title: string;
  artist: string;
  audioSrc: string;
  videoSrc: string;
}

export interface Album {
  title: string;
  coverArt: string;
  tracks: Track[];
}

// Affirmation types
export interface Affirmation {
  id: string;
  text: string;
  timestamp: Date;
}

// Analytics types
export interface AnalyticsEvent {
  id: string;
  eventName: string;
  timestamp: Date;
  details: Record<string, any>;
}