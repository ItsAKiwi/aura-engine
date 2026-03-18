import { useApp } from '../../hooks/useApp';
import { ProgressRing } from '../primitives';

export function StatsCard() {
  const { state } = useApp();
  const totalMemories = state.memories.length;
  const completedQuests = state.quests.filter((q) => q.completed).length;
  const totalQuests = state.quests.length;
  const completionPct = totalQuests > 0 ? Math.round((completedQuests / totalQuests) * 100) : 0;

  return (
    <div className="rounded-3xl bg-[rgba(0,0,0,0.30)] backdrop-blur-[24px] saturate-[1.4] border border-white/[0.08] p-6 flex flex-col items-center justify-center"
      style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }}
    >
      <ProgressRing progress={completionPct} size={64} strokeWidth={5} />
      <p className="mt-3 text-2xl font-bold text-white">{totalMemories}</p>
      <p className="text-xs text-[#8F90A6]">Canon Events</p>
      <p className="mt-2 text-xs text-[#8F90A6]">{completedQuests}/{totalQuests} Quests</p>
    </div>
  );
}
