import { useApp } from '../../hooks/useApp';
import { useXP } from '../../hooks/useXP';
import { QuestCard } from '../cards';
import { NotificationBadge } from '../primitives';

export function QuestBoard() {
  const { state, dispatch } = useApp();
  const { awardXP } = useXP();
  const incompleteCount = state.quests.filter((q) => !q.completed).length;

  const handleToggle = (questId: string) => {
    const quest = state.quests.find((q) => q.id === questId);
    if (!quest) return;
    dispatch({ type: 'TOGGLE_QUEST', payload: questId });
    if (!quest.completed) {
      awardXP(quest.xpReward, `Quest completed: ${quest.title}`);
      dispatch({
        type: 'ADD_ACTIVITY',
        payload: {
          userId: state.currentUser?.id ?? '',
          action: `completed "${quest.title}"`,
          targetId: questId,
          avatar: state.currentUser?.avatar ?? '✨',
        },
      });
    }
  };

  return (
    <div className="rounded-3xl bg-[rgba(0,0,0,0.30)] backdrop-blur-[24px] saturate-[1.4] border border-white/[0.08] p-5"
      style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }}
    >
      <div className="flex items-center justify-between mb-4">
        <NotificationBadge count={incompleteCount}>
          <h3 className="text-sm font-semibold text-white pr-2">Active Bounties</h3>
        </NotificationBadge>
      </div>
      <div className="flex flex-col gap-2">
        {state.quests.map((q, i) => (
          <QuestCard key={q.id} quest={q} onToggle={() => handleToggle(q.id)} delay={i * 0.05} />
        ))}
        {state.quests.length === 0 && (
          <p className="text-sm text-[#8F90A6] py-4 text-center">No bounties yet.</p>
        )}
      </div>
    </div>
  );
}
