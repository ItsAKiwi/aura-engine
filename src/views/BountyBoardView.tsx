import { useState, useMemo } from 'react';
import { Plus } from 'lucide-react';
import { useApp } from '../hooks/useApp';
import { useXP } from '../hooks/useXP';
import { QuestCard } from '../components/cards';
import { RippleButton, ProgressRing } from '../components/primitives';
import { CreateQuestModal } from '../components/modals/CreateQuestModal';
import type { Quest } from '../types';

type CategoryFilter = 'all' | 'daily' | 'weekly' | 'epic' | 'completed';

export function BountyBoardView() {
  const { state, dispatch } = useApp();
  const { awardXP } = useXP();
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [showCreate, setShowCreate] = useState(false);

  const filtered = useMemo(() => {
    if (filter === 'completed') return state.quests.filter((q) => q.completed);
    if (filter === 'all') return state.quests;
    return state.quests.filter((q) => q.category === filter && !q.completed);
  }, [state.quests, filter]);

  const completedCount = state.quests.filter((q) => q.completed).length;
  const totalCount = state.quests.length;
  const completionPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const handleToggle = (quest: Quest) => {
    dispatch({ type: 'TOGGLE_QUEST', payload: quest.id });
    if (!quest.completed) {
      awardXP(quest.xpReward, `Quest completed: ${quest.title}`);
      dispatch({
        type: 'ADD_ACTIVITY',
        payload: {
          userId: state.currentUser?.id ?? '',
          action: `completed "${quest.title}"`,
          targetId: quest.id,
          avatar: state.currentUser?.avatar ?? '✨',
        },
      });
    }
  };

  const filters: { key: CategoryFilter; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'daily', label: 'Daily' },
    { key: 'weekly', label: 'Weekly' },
    { key: 'epic', label: 'Epic' },
    { key: 'completed', label: 'Completed' },
  ];

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white">Bounty Board</h2>
          <p className="text-xs text-[#8F90A6]">Your quests and challenges</p>
        </div>
        <RippleButton onClick={() => setShowCreate(true)}>
          <span className="flex items-center gap-2"><Plus size={16} /> Post Bounty</span>
        </RippleButton>
      </div>

      {/* Progress summary */}
      <div className="flex items-center gap-4 rounded-2xl bg-[rgba(0,0,0,0.30)] backdrop-blur-[24px] saturate-[1.4] border border-white/[0.08] p-5 mb-6"
        style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }}
      >
        <ProgressRing progress={completionPct} size={56} strokeWidth={5} />
        <div>
          <p className="text-sm font-semibold text-white">{completedCount}/{totalCount} Bounties Completed</p>
          <p className="text-xs text-[#8F90A6]">{completionPct}% completion rate</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              filter === f.key
                ? 'bg-[#7E3AF2]/15 text-white border border-[#7E3AF2]/30'
                : 'bg-white/[0.04] text-[#8F90A6] border border-white/[0.06] hover:text-white'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Quest list */}
      <div className="flex flex-col gap-3">
        {filtered.map((q, i) => (
          <QuestCard key={q.id} quest={q} onToggle={() => handleToggle(q)} delay={i * 0.04} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-sm text-[#8F90A6] text-center py-12">No bounties in this category.</p>
      )}

      <CreateQuestModal isOpen={showCreate} onClose={() => setShowCreate(false)} />
    </div>
  );
}
