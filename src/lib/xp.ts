import type { User } from '../types';

export function xpForLevel(level: number): number {
  return Math.floor(1000 * Math.pow(1.15, level - 1));
}

export function addXP(user: User, amount: number): { user: User; leveledUp: boolean } {
  let { xp, level, xpToNextLevel } = user;
  let leveledUp = false;
  xp += amount;

  while (xp >= xpToNextLevel) {
    xp -= xpToNextLevel;
    level++;
    xpToNextLevel = xpForLevel(level);
    leveledUp = true;
  }

  return {
    user: { ...user, xp, level, xpToNextLevel, points: user.points + amount },
    leveledUp,
  };
}
