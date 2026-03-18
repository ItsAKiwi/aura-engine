import { useApp } from '../../hooks/useApp';
import { ProgressRing } from '../primitives';

export function HeroCard() {
  const { state } = useApp();
  const user = state.currentUser;
  if (!user) return null;

  const progress = (user.xp / user.xpToNextLevel) * 100;

  return (
    <div className="relative rounded-3xl bg-[rgba(0,0,0,0.30)] backdrop-blur-[24px] saturate-[1.4] border border-white/[0.08] p-8 overflow-hidden flex flex-col items-center justify-center min-h-[280px]"
      style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }}
    >
      {/* Aura Core blob */}
      <div className="relative mb-6">
        <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#7E3AF2] to-[#4C6EF5] opacity-60 blur-xl absolute inset-0 animate-[breathe_3s_ease-in-out_infinite]" />
        <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-[#7E3AF2] to-[#4C6EF5] flex items-center justify-center animate-[morph_8s_ease-in-out_infinite]"
          style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }}
        >
          <ProgressRing progress={progress} size={96} strokeWidth={4} className="absolute" />
          <span className="text-3xl font-extrabold text-white">{user.level}</span>
        </div>
        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-[#4C6EF5]/60 animate-[float_3s_ease-in-out_infinite]"
            style={{
              left: `${20 + Math.random() * 60}%`,
              top: `${20 + Math.random() * 60}%`,
              animationDelay: `${i * 0.4}s`,
            }}
          />
        ))}
      </div>

      {/* Level info */}
      <h3 className="text-lg font-bold text-white mb-1">Main Character Energy</h3>
      <p className="text-sm text-[#8F90A6] mb-4">Level {user.level}</p>

      {/* XP Bar */}
      <div className="w-full max-w-[240px]">
        <div className="flex justify-between text-xs text-[#8F90A6] mb-1.5">
          <span>{user.xp.toLocaleString()} XP</span>
          <span>{user.xpToNextLevel.toLocaleString()} XP</span>
        </div>
        <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#7E3AF2] to-[#4C6EF5] transition-all duration-700"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
