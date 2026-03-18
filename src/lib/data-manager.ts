import * as storage from './storage';
import { createSeedData } from './seed-data';
import type { AuthState, User, Memory, Quest, Activity } from '../types';

const KEYS = {
  AUTH: 'AURA_AUTH',
  USERS: 'AURA_USERS',
  MEMORIES: 'AURA_MEMORIES',
  QUESTS: 'AURA_QUESTS',
  ACTIVITIES: 'AURA_ACTIVITIES',
} as const;

// Auth
export function getAuth(): AuthState {
  return storage.get<AuthState>(KEYS.AUTH) ?? { isAuthenticated: false, currentUserId: null };
}
export function saveAuth(auth: AuthState): void {
  storage.set(KEYS.AUTH, auth);
}
export function clearAuth(): void {
  storage.remove(KEYS.AUTH);
}

// Users
export function getUsers(): User[] {
  return storage.get<User[]>(KEYS.USERS) ?? [];
}
export function saveUsers(users: User[]): void {
  storage.set(KEYS.USERS, users);
}

// Memories
export function getMemories(): Memory[] {
  return storage.get<Memory[]>(KEYS.MEMORIES) ?? [];
}
export function saveMemories(memories: Memory[]): void {
  storage.set(KEYS.MEMORIES, memories);
}

// Quests
export function getQuests(): Quest[] {
  return storage.get<Quest[]>(KEYS.QUESTS) ?? [];
}
export function saveQuests(quests: Quest[]): void {
  storage.set(KEYS.QUESTS, quests);
}

// Activities
export function getActivities(): Activity[] {
  return storage.get<Activity[]>(KEYS.ACTIVITIES) ?? [];
}
export function saveActivities(activities: Activity[]): void {
  storage.set(KEYS.ACTIVITIES, activities);
}

// Initialize on first load
export function initializeIfEmpty(): void {
  const users = getUsers();
  if (users.length === 0) {
    const seed = createSeedData();
    saveUsers(seed.users);
    saveMemories(seed.memories);
    saveQuests(seed.quests);
    saveActivities(seed.activities);
  }
}
