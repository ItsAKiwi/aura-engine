import { Bell, Settings, LogOut } from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import { useAuth } from '../../hooks/useAuth';
import { GradientText, NotificationBadge } from '../primitives';

export function TopBar() {
  const { state } = useApp();
  const { logout } = useAuth();
  const unreadCount = state.activities.length > 3 ? 3 : state.activities.length;

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06] bg-[rgba(0,0,0,0.10)]">
      <div>
        <GradientText as="h1" className="text-xl font-extrabold tracking-tight">
          Digital Aura Engine
        </GradientText>
        <p className="text-[11px] text-[#8F90A6] tracking-wide">Track your main character arc</p>
      </div>

      <div className="flex items-center gap-3">
        <NotificationBadge count={unreadCount}>
          <button className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-[#8F90A6] hover:text-white hover:border-[#4C6EF5]/20 transition-colors cursor-pointer">
            <Bell size={16} />
          </button>
        </NotificationBadge>

        <button className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-[#8F90A6] hover:text-white hover:border-[#4C6EF5]/20 transition-colors cursor-pointer">
          <Settings size={16} />
        </button>

        {state.currentUser && (
          <button
            onClick={logout}
            className="flex items-center gap-2 ml-2 px-3 py-2 rounded-xl text-[#8F90A6] hover:text-white hover:bg-white/[0.04] transition-colors cursor-pointer"
          >
            <span className="text-lg">{state.currentUser.avatar}</span>
            <LogOut size={14} />
          </button>
        )}
      </div>
    </header>
  );
}
