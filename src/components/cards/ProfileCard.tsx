import { useApp } from '../../hooks/useApp';

export function ProfileCard() {
  const { state } = useApp();
  const user = state.currentUser;
  if (!user) return null;

  return (
    <div className="rounded-3xl bg-[rgba(0,0,0,0.30)] backdrop-blur-[24px] saturate-[1.4] border border-white/[0.08] p-6 flex flex-col items-center justify-center"
      style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }}
    >
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#7E3AF2]/20 to-[#4C6EF5]/20 flex items-center justify-center text-3xl mb-3">
        {user.avatar}
      </div>
      <p className="text-sm font-semibold text-white">{user.displayName}</p>
      <p className="text-xs text-[#8F90A6]">{user.username}</p>
      <div className="flex items-center gap-1.5 mt-2">
        <div className="w-2 h-2 rounded-full bg-emerald-400" />
        <span className="text-xs text-emerald-400">Online</span>
      </div>
    </div>
  );
}
