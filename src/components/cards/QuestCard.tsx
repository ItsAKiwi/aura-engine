import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import type { Quest } from '../../types';
import { Icon } from '../primitives';

interface QuestCardProps {
  quest: Quest;
  onToggle: () => void;
  delay?: number;
}

export function QuestCard({ quest, onToggle, delay = 0 }: QuestCardProps) {
  const categoryColors = {
    daily: 'text-emerald-400 bg-emerald-400/10',
    weekly: 'text-[#4C6EF5] bg-[#4C6EF5]/10',
    epic: 'text-[#7E3AF2] bg-[#7E3AF2]/10',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      onClick={onToggle}
      className={`flex items-center gap-4 rounded-xl p-4 cursor-pointer transition-all border ${
        quest.completed
          ? 'bg-emerald-500/5 border-emerald-500/20'
          : 'bg-white/[0.02] border-white/[0.05] hover:bg-white/[0.04] hover:border-[#4C6EF5]/15'
      }`}
    >
      {/* Checkbox */}
      <div
        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
          quest.completed ? 'bg-emerald-500 border-emerald-500' : 'border-white/20'
        }`}
      >
        {quest.completed && <Check size={14} className="text-white" />}
      </div>

      {/* Icon */}
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${quest.completed ? 'text-emerald-400 bg-emerald-400/10' : 'text-[#8F90A6] bg-white/[0.04]'}`}>
        <Icon name={quest.icon} size={18} />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium ${quest.completed ? 'line-through text-[#8F90A6]' : 'text-white'}`}>
          {quest.title}
        </p>
        <p className="text-[11px] text-[#8F90A6] truncate">{quest.description}</p>
      </div>

      {/* XP + Category */}
      <div className="flex flex-col items-end gap-1 shrink-0">
        <span className="text-xs font-semibold text-[#4C6EF5]">+{quest.xpReward} XP</span>
        <span className={`text-[9px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${categoryColors[quest.category]}`}>
          {quest.category}
        </span>
      </div>
    </motion.div>
  );
}
