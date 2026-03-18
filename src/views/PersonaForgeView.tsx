import { useState } from 'react';
import { useApp } from '../hooks/useApp';
import { RippleButton } from '../components/primitives';
import { generateId } from '../lib/id';
import { xpForLevel } from '../lib/xp';
import type { User, Memory, Quest } from '../types';

const randomNames = ['@ShadowPulse', '@NeonFlux', '@VoidEcho', '@StarForge', '@CyberNova', '@GhostArc', '@PhantomEdge', '@QuantumDrift'];
const randomAvatars = ['🌙', '🖤', '🔥', '💜', '⚡', '🌊', '🎭', '🦋'];
const randomEmojis = ['🌅', '🎸', '💻', '🏃', '📚', '🎨', '✈️', '🎯'];
const randomTexts = [
  'Just had the most insane realization during my morning meditation.',
  'Pulled an all-nighter to finish this project. The grind never stops.',
  'Met a stranger at a coffee shop who changed my entire perspective on life.',
  'Ran 10K for the first time. My legs hate me but my soul is free.',
  'Finally told them how I feel. No regrets, just growth.',
  'The sunset today looked like a painting. Some things you can\'t plan.',
  'Built something from scratch today. There\'s no feeling like creating.',
  'Read a book that made me question everything I thought I knew.',
];
const questTitles = ['Night Run Challenge', 'Cook for Someone', 'Write a Letter', 'Cold Shower Week', '24h Phone Detox', 'Talk to a Stranger', 'Create Something New', 'Meditate 30 Days'];
const questIcons = ['Plane', 'Dumbbell', 'BookOpen', 'Smartphone', 'ChefHat', 'Camera', 'Music', 'Mountain'];

export function PersonaForgeView() {
  const { state, dispatch } = useApp();
  const [userCount, setUserCount] = useState(3);
  const [memoryCount, setMemoryCount] = useState(5);
  const [questCount, setQuestCount] = useState(3);
  const [expanded, setExpanded] = useState<string | null>(null);

  const generateUsers = () => {
    for (let i = 0; i < userCount; i++) {
      const level = Math.floor(Math.random() * 50) + 1;
      const user: User = {
        id: generateId(),
        username: randomNames[Math.floor(Math.random() * randomNames.length)] + Math.floor(Math.random() * 100),
        displayName: randomNames[Math.floor(Math.random() * randomNames.length)].slice(1),
        avatar: randomAvatars[Math.floor(Math.random() * randomAvatars.length)],
        password: 'test123',
        level,
        xp: Math.floor(Math.random() * xpForLevel(level)),
        xpToNextLevel: xpForLevel(level),
        streak: Math.floor(Math.random() * 30),
        points: Math.floor(Math.random() * 5000),
        badges: [],
        createdAt: new Date().toISOString(),
      };
      dispatch({ type: 'ADD_USER', payload: user });
    }
  };

  const generateMemories = () => {
    const authors = state.allUsers;
    for (let i = 0; i < memoryCount; i++) {
      const author = authors[Math.floor(Math.random() * authors.length)];
      dispatch({
        type: 'ADD_MEMORY',
        payload: {
          authorId: author.id,
          emoji: randomEmojis[Math.floor(Math.random() * randomEmojis.length)],
          text: randomTexts[Math.floor(Math.random() * randomTexts.length)],
          tags: ['generated'],
          xpAwarded: 100,
        },
      });
    }
  };

  const generateQuests = () => {
    const categories: Quest['category'][] = ['daily', 'weekly', 'epic'];
    for (let i = 0; i < questCount; i++) {
      dispatch({
        type: 'ADD_QUEST',
        payload: {
          title: questTitles[Math.floor(Math.random() * questTitles.length)],
          description: 'Auto-generated quest from Persona Forge',
          xpReward: [100, 200, 300, 500][Math.floor(Math.random() * 4)],
          icon: questIcons[Math.floor(Math.random() * questIcons.length)],
          category: categories[Math.floor(Math.random() * categories.length)],
        },
      });
    }
  };

  const handleReset = () => {
    if (confirm('Reset all data? This will clear everything and re-seed defaults.')) {
      dispatch({ type: 'RESET_DATA' });
    }
  };

  const dataCollections = [
    { key: 'users', label: 'Users', data: state.allUsers, count: state.allUsers.length },
    { key: 'memories', label: 'Memories', data: state.memories, count: state.memories.length },
    { key: 'quests', label: 'Quests', data: state.quests, count: state.quests.length },
    { key: 'activities', label: 'Activities', data: state.activities, count: state.activities.length },
  ];

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white">Persona Forge</h2>
        <p className="text-xs text-[#8F90A6]">Dev tools — Generate fake data and inspect state</p>
      </div>

      {/* Generators */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="rounded-2xl bg-[rgba(0,0,0,0.30)] backdrop-blur-[24px] saturate-[1.4] border border-white/[0.08] p-5"
          style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }}>
          <h3 className="text-sm font-semibold text-white mb-3">Generate Users</h3>
          <label className="text-xs text-[#8F90A6] block mb-1">Count: {userCount}</label>
          <input type="range" min={1} max={10} value={userCount} onChange={(e) => setUserCount(Number(e.target.value))} className="w-full accent-[#7E3AF2] mb-3" />
          <RippleButton onClick={generateUsers} variant="secondary" className="w-full justify-center">Generate</RippleButton>
        </div>

        <div className="rounded-2xl bg-[rgba(0,0,0,0.30)] backdrop-blur-[24px] saturate-[1.4] border border-white/[0.08] p-5"
          style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }}>
          <h3 className="text-sm font-semibold text-white mb-3">Generate Memories</h3>
          <label className="text-xs text-[#8F90A6] block mb-1">Count: {memoryCount}</label>
          <input type="range" min={1} max={20} value={memoryCount} onChange={(e) => setMemoryCount(Number(e.target.value))} className="w-full accent-[#7E3AF2] mb-3" />
          <RippleButton onClick={generateMemories} variant="secondary" className="w-full justify-center">Generate</RippleButton>
        </div>

        <div className="rounded-2xl bg-[rgba(0,0,0,0.30)] backdrop-blur-[24px] saturate-[1.4] border border-white/[0.08] p-5"
          style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }}>
          <h3 className="text-sm font-semibold text-white mb-3">Generate Quests</h3>
          <label className="text-xs text-[#8F90A6] block mb-1">Count: {questCount}</label>
          <input type="range" min={1} max={10} value={questCount} onChange={(e) => setQuestCount(Number(e.target.value))} className="w-full accent-[#7E3AF2] mb-3" />
          <RippleButton onClick={generateQuests} variant="secondary" className="w-full justify-center">Generate</RippleButton>
        </div>
      </div>

      {/* Reset */}
      <div className="mb-6">
        <RippleButton onClick={handleReset} variant="ghost" className="text-red-400 hover:text-red-300">
          Reset All Data
        </RippleButton>
      </div>

      {/* Data Inspector */}
      <h3 className="text-sm font-semibold text-white mb-3">Data Inspector</h3>
      <div className="flex flex-col gap-3">
        {dataCollections.map(({ key, label, data, count }) => (
          <div key={key} className="rounded-2xl bg-[rgba(0,0,0,0.30)] backdrop-blur-[24px] saturate-[1.4] border border-white/[0.08] overflow-hidden"
            style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }}>
            <button
              onClick={() => setExpanded(expanded === key ? null : key)}
              className="w-full flex items-center justify-between p-4 text-left cursor-pointer hover:bg-white/[0.02] transition-colors"
            >
              <span className="text-sm font-medium text-white">{label}</span>
              <span className="text-xs text-[#8F90A6] bg-white/[0.06] px-2 py-0.5 rounded-full">{count}</span>
            </button>
            {expanded === key && (
              <div className="px-4 pb-4">
                <pre className="text-[11px] text-[#8F90A6] overflow-x-auto max-h-64 overflow-y-auto bg-black/20 rounded-xl p-3">
                  {JSON.stringify(data, null, 2)}
                </pre>
                <button
                  onClick={() => navigator.clipboard.writeText(JSON.stringify(data, null, 2))}
                  className="mt-2 text-[11px] text-[#4C6EF5] hover:underline cursor-pointer"
                >
                  Copy to clipboard
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
