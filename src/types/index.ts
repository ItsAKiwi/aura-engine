export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  earnedAt: string;
}

export interface User {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  password: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  streak: number;
  points: number;
  badges: Badge[];
  createdAt: string;
}

export interface Reply {
  id: string;
  authorId: string;
  type: 'text' | 'gif';
  content: string;
  createdAt: string;
}

export interface Memory {
  id: string;
  authorId: string;
  emoji: string;
  text: string;
  likes: number;
  likedBy: string[];
  replies: Reply[];
  tags: string[];
  createdAt: string;
  xpAwarded: number;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  icon: string;
  completed: boolean;
  completedAt: string | null;
  category: 'daily' | 'weekly' | 'epic';
}

export interface Activity {
  id: string;
  userId: string;
  action: string;
  targetId: string | null;
  avatar: string;
  createdAt: string;
}

export type ViewName =
  | 'login'
  | 'signup'
  | 'dashboard'
  | 'lore-vault'
  | 'bounty-board'
  | 'persona-forge';

export interface AuthState {
  isAuthenticated: boolean;
  currentUserId: string | null;
}

export interface AppState {
  currentUser: User | null;
  memories: Memory[];
  quests: Quest[];
  activities: Activity[];
  allUsers: User[];
}
