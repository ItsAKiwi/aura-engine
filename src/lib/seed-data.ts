import { generateId } from './id';
import { xpForLevel } from './xp';
import type { User, Memory, Quest, Activity } from '../types';

export function createSeedData() {
  const now = new Date().toISOString();
  const userId = generateId();

  const defaultUser: User = {
    id: userId,
    username: '@AuraKing',
    displayName: 'Aura King',
    avatar: '✨',
    password: 'aura123',
    level: 47,
    xp: 7420,
    xpToNextLevel: xpForLevel(47),
    streak: 14,
    points: 2800,
    badges: [
      { id: generateId(), name: 'Early Adopter', icon: '🌟', description: 'Joined during launch', earnedAt: now },
      { id: generateId(), name: 'Streak Master', icon: '🔥', description: '7-day streak', earnedAt: now },
      { id: generateId(), name: 'Lore Keeper', icon: '📜', description: 'Posted 50 memories', earnedAt: now },
    ],
    createdAt: now,
  };

  const users: User[] = [
    defaultUser,
    {
      id: generateId(),
      username: '@NeonDrifter',
      displayName: 'Neon Drifter',
      avatar: '🌙',
      password: 'neon123',
      level: 23,
      xp: 3200,
      xpToNextLevel: xpForLevel(23),
      streak: 7,
      points: 1400,
      badges: [],
      createdAt: now,
    },
    {
      id: generateId(),
      username: '@VoidWalker',
      displayName: 'Void Walker',
      avatar: '🖤',
      password: 'void123',
      level: 31,
      xp: 5100,
      xpToNextLevel: xpForLevel(31),
      streak: 21,
      points: 2100,
      badges: [],
      createdAt: now,
    },
  ];

  const memories: Memory[] = [
    {
      id: generateId(),
      authorId: userId,
      emoji: '🌅',
      text: 'Watched the sunrise from the rooftop. The city looked like it was waking up just for me.',
      likes: 24,
      likedBy: [users[1].id, users[2].id],
      replies: [
        { id: generateId(), authorId: users[1].id, type: 'text', content: 'Main character energy fr 🔥', createdAt: now },
      ],
      tags: ['sunrise', 'rooftop'],
      createdAt: new Date(Date.now() - 2 * 3600000).toISOString(),
      xpAwarded: 100,
    },
    {
      id: generateId(),
      authorId: users[1].id,
      emoji: '🎸',
      text: 'Finally learned that guitar riff I\'ve been struggling with for weeks. Small wins matter.',
      likes: 18,
      likedBy: [userId],
      replies: [],
      tags: ['music', 'progress'],
      createdAt: new Date(Date.now() - 5 * 3600000).toISOString(),
      xpAwarded: 100,
    },
    {
      id: generateId(),
      authorId: users[2].id,
      emoji: '💻',
      text: 'Shipped my first open source contribution today. The PR got merged on the first review.',
      likes: 42,
      likedBy: [userId, users[1].id],
      replies: [
        { id: generateId(), authorId: userId, type: 'text', content: 'Let\'s gooo! W developer moment', createdAt: now },
      ],
      tags: ['coding', 'opensource'],
      createdAt: new Date(Date.now() - 24 * 3600000).toISOString(),
      xpAwarded: 100,
    },
    {
      id: generateId(),
      authorId: userId,
      emoji: '🏃',
      text: 'Morning run in the rain. 5K without stopping. The cold air hits different when you\'re in the zone.',
      likes: 15,
      likedBy: [users[2].id],
      replies: [],
      tags: ['fitness', 'running'],
      createdAt: new Date(Date.now() - 48 * 3600000).toISOString(),
      xpAwarded: 100,
    },
    {
      id: generateId(),
      authorId: users[1].id,
      emoji: '📚',
      text: 'Finished reading "The Midnight Library". Changed how I think about parallel lives and choices.',
      likes: 31,
      likedBy: [userId, users[2].id],
      replies: [],
      tags: ['books', 'reflection'],
      createdAt: new Date(Date.now() - 72 * 3600000).toISOString(),
      xpAwarded: 100,
    },
  ];

  const quests: Quest[] = [
    {
      id: generateId(),
      title: 'First Solo Trip',
      description: 'Plan and take a solo adventure somewhere new',
      xpReward: 500,
      icon: 'Plane',
      completed: false,
      completedAt: null,
      category: 'epic',
    },
    {
      id: generateId(),
      title: '3AM Gym Session',
      description: 'Hit the gym before the sun rises',
      xpReward: 200,
      icon: 'Dumbbell',
      completed: false,
      completedAt: null,
      category: 'daily',
    },
    {
      id: generateId(),
      title: 'Learn a New Skill',
      description: 'Spend 2 hours learning something completely new',
      xpReward: 300,
      icon: 'BookOpen',
      completed: false,
      completedAt: null,
      category: 'weekly',
    },
    {
      id: generateId(),
      title: 'Digital Detox',
      description: 'Go 24 hours without social media',
      xpReward: 400,
      icon: 'Smartphone',
      completed: false,
      completedAt: null,
      category: 'weekly',
    },
    {
      id: generateId(),
      title: 'Cook a New Recipe',
      description: 'Try making a dish you\'ve never cooked before',
      xpReward: 200,
      icon: 'ChefHat',
      completed: true,
      completedAt: new Date(Date.now() - 24 * 3600000).toISOString(),
      category: 'daily',
    },
  ];

  const activities: Activity[] = [
    {
      id: generateId(),
      userId: users[1].id,
      action: 'liked your memory',
      targetId: memories[0].id,
      avatar: '🌙',
      createdAt: new Date(Date.now() - 120000).toISOString(),
    },
    {
      id: generateId(),
      userId: users[2].id,
      action: 'replied to your memory',
      targetId: memories[0].id,
      avatar: '🖤',
      createdAt: new Date(Date.now() - 300000).toISOString(),
    },
    {
      id: generateId(),
      userId: users[1].id,
      action: 'completed a quest',
      targetId: null,
      avatar: '🌙',
      createdAt: new Date(Date.now() - 600000).toISOString(),
    },
    {
      id: generateId(),
      userId: users[2].id,
      action: 'posted a new memory',
      targetId: memories[2].id,
      avatar: '🖤',
      createdAt: new Date(Date.now() - 3600000).toISOString(),
    },
  ];

  return { users, memories, quests, activities };
}
