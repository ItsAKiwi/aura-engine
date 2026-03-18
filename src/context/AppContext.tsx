import { createContext, useReducer, useEffect, type ReactNode } from 'react';
import type { AppState, Memory, Quest, Activity, Reply, User } from '../types';
import * as dm from '../lib/data-manager';
import { addXP } from '../lib/xp';
import { generateId } from '../lib/id';

export type AppAction =
  | { type: 'LOAD_FROM_STORAGE'; payload: { userId: string } }
  | { type: 'SET_USER'; payload: User }
  | { type: 'ADD_MEMORY'; payload: Omit<Memory, 'id' | 'likes' | 'likedBy' | 'replies' | 'createdAt'> }
  | { type: 'LIKE_MEMORY'; payload: { memoryId: string; userId: string } }
  | { type: 'ADD_REPLY'; payload: { memoryId: string; reply: Omit<Reply, 'id' | 'createdAt'> } }
  | { type: 'TOGGLE_QUEST'; payload: string }
  | { type: 'ADD_QUEST'; payload: Omit<Quest, 'id' | 'completed' | 'completedAt'> }
  | { type: 'ADD_ACTIVITY'; payload: Omit<Activity, 'id' | 'createdAt'> }
  | { type: 'ADD_XP'; payload: number }
  | { type: 'ADD_USER'; payload: User }
  | { type: 'RESET_DATA' };

export interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

export const AppContext = createContext<AppContextValue | null>(null);

const initialState: AppState = {
  currentUser: null,
  memories: [],
  quests: [],
  activities: [],
  allUsers: [],
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'LOAD_FROM_STORAGE': {
      dm.initializeIfEmpty();
      const allUsers = dm.getUsers();
      const currentUser = allUsers.find((u) => u.id === action.payload.userId) ?? null;
      return {
        currentUser,
        memories: dm.getMemories(),
        quests: dm.getQuests(),
        activities: dm.getActivities(),
        allUsers,
      };
    }

    case 'SET_USER': {
      const allUsers = state.allUsers.map((u) => (u.id === action.payload.id ? action.payload : u));
      return { ...state, currentUser: action.payload, allUsers };
    }

    case 'ADD_MEMORY': {
      const memory: Memory = {
        ...action.payload,
        id: generateId(),
        likes: 0,
        likedBy: [],
        replies: [],
        createdAt: new Date().toISOString(),
      };
      return { ...state, memories: [memory, ...state.memories] };
    }

    case 'LIKE_MEMORY': {
      const memories = state.memories.map((m) => {
        if (m.id !== action.payload.memoryId) return m;
        const alreadyLiked = m.likedBy.includes(action.payload.userId);
        return {
          ...m,
          likes: alreadyLiked ? m.likes - 1 : m.likes + 1,
          likedBy: alreadyLiked
            ? m.likedBy.filter((id) => id !== action.payload.userId)
            : [...m.likedBy, action.payload.userId],
        };
      });
      return { ...state, memories };
    }

    case 'ADD_REPLY': {
      const reply: Reply = {
        ...action.payload.reply,
        id: generateId(),
        createdAt: new Date().toISOString(),
      };
      const memories = state.memories.map((m) =>
        m.id === action.payload.memoryId ? { ...m, replies: [...m.replies, reply] } : m
      );
      return { ...state, memories };
    }

    case 'TOGGLE_QUEST': {
      const quests = state.quests.map((q) => {
        if (q.id !== action.payload) return q;
        return {
          ...q,
          completed: !q.completed,
          completedAt: !q.completed ? new Date().toISOString() : null,
        };
      });
      return { ...state, quests };
    }

    case 'ADD_QUEST': {
      const quest: Quest = {
        ...action.payload,
        id: generateId(),
        completed: false,
        completedAt: null,
      };
      return { ...state, quests: [...state.quests, quest] };
    }

    case 'ADD_ACTIVITY': {
      const activity: Activity = {
        ...action.payload,
        id: generateId(),
        createdAt: new Date().toISOString(),
      };
      return { ...state, activities: [activity, ...state.activities] };
    }

    case 'ADD_XP': {
      if (!state.currentUser) return state;
      const { user: updatedUser } = addXP(state.currentUser, action.payload);
      const allUsers = state.allUsers.map((u) => (u.id === updatedUser.id ? updatedUser : u));
      return { ...state, currentUser: updatedUser, allUsers };
    }

    case 'ADD_USER': {
      return { ...state, allUsers: [...state.allUsers, action.payload] };
    }

    case 'RESET_DATA': {
      localStorage.clear();
      dm.initializeIfEmpty();
      const allUsers = dm.getUsers();
      return {
        currentUser: allUsers[0] ?? null,
        memories: dm.getMemories(),
        quests: dm.getQuests(),
        activities: dm.getActivities(),
        allUsers,
      };
    }

    default:
      return state;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Persist to localStorage on every state change (skip initial empty state)
  useEffect(() => {
    if (!state.currentUser) return;
    dm.saveUsers(state.allUsers);
    dm.saveMemories(state.memories);
    dm.saveQuests(state.quests);
    dm.saveActivities(state.activities);
  }, [state.currentUser, state.allUsers, state.memories, state.quests, state.activities]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}
