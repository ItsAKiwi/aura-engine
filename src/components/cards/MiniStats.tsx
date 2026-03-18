import { useApp } from '../../hooks/useApp';
import { Flame, Star, Award } from 'lucide-react';

export function MiniStats() {
  const { state } = useApp();
  const user = state.currentUser;
  if (!user) return null;

  const stats = [
    { icon: <Flame size={16} className="text-orange-400" />, label: 'Streak', value: `${user.streak}d` },
    { icon: <Star size={16} className="text-yellow-400" />, label: 'Points', value: user.points >= 1000 ? `${(user.points / 1000).toFixed(1)}K` : String(user.points) },
    { icon: <Award size={16} className="text-[#4C6EF5]" />, label: 'Badges', value: String(user.badges.length) },
  ];

  return (
    <div className="rounded-3xl bg-[rgba(0,0,0,0.30)] backdrop-blur-[24px] saturate-[1.4] border border-white/[0.08] p-5 flex items-center justify-around"
      style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }}
    >
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col items-center gap-1">
          {s.icon}
          <span className="text-lg font-bold text-white">{s.value}</span>
          <span className="text-[10px] text-[#8F90A6] uppercase tracking-wider">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
