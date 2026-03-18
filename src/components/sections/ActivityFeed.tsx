import { useApp } from '../../hooks/useApp';
import { ActivityItem } from '../cards';

export function ActivityFeed() {
  const { state } = useApp();
  const recent = state.activities.slice(0, 5);

  return (
    <div className="rounded-3xl bg-[rgba(0,0,0,0.30)] backdrop-blur-[24px] saturate-[1.4] border border-white/[0.08] p-5"
      style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }}
    >
      <h3 className="text-sm font-semibold text-white mb-3">Activity</h3>
      <div className="divide-y divide-white/[0.04]">
        {recent.map((a, i) => (
          <ActivityItem key={a.id} activity={a} delay={i * 0.06} />
        ))}
        {recent.length === 0 && (
          <p className="text-sm text-[#8F90A6] py-4">No activity yet.</p>
        )}
      </div>
    </div>
  );
}
