import { LayoutDashboard, BookOpen, Target, Wand2 } from 'lucide-react';
import type { ViewName } from '../../types';

interface SidebarProps {
  activeView: ViewName;
  onNavigate: (view: ViewName) => void;
}

const navItems: { view: ViewName; icon: typeof LayoutDashboard; label: string; dev?: boolean }[] = [
  { view: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { view: 'lore-vault', icon: BookOpen, label: 'Lore Vault' },
  { view: 'bounty-board', icon: Target, label: 'Bounty Board' },
  { view: 'persona-forge', icon: Wand2, label: 'Persona Forge', dev: true },
];

export function Sidebar({ activeView, onNavigate }: SidebarProps) {
  return (
    <>
      {/* Desktop sidebar */}
      <nav className="hidden md:flex flex-col w-16 lg:w-56 shrink-0 border-r border-white/[0.06] bg-[rgba(0,0,0,0.15)] py-6 gap-1">
        {navItems.map(({ view, icon: IconComp, label, dev }) => {
          const active = activeView === view;
          return (
            <button
              key={view}
              onClick={() => onNavigate(view)}
              className={`flex items-center gap-3 mx-2 px-3 py-2.5 rounded-xl transition-all cursor-pointer ${
                active
                  ? 'bg-[#7E3AF2]/15 text-white shadow-sm shadow-[#7E3AF2]/10'
                  : 'text-[#8F90A6] hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              <IconComp size={20} className={active ? 'text-[#4C6EF5]' : ''} />
              <span className="hidden lg:block text-sm font-medium">{label}</span>
              {dev && <span className="hidden lg:block ml-auto text-[9px] uppercase tracking-wider text-[#7E3AF2] font-semibold">Dev</span>}
            </button>
          );
        })}
      </nav>

      {/* Mobile bottom tabs */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 flex justify-around bg-[rgba(0,0,0,0.60)] backdrop-blur-xl border-t border-white/[0.06] py-2 px-1">
        {navItems.map(({ view, icon: IconComp }) => {
          const active = activeView === view;
          return (
            <button
              key={view}
              onClick={() => onNavigate(view)}
              className={`flex items-center justify-center w-12 h-10 rounded-xl transition-colors cursor-pointer ${
                active ? 'text-[#4C6EF5]' : 'text-[#8F90A6]'
              }`}
            >
              <IconComp size={20} />
            </button>
          );
        })}
      </nav>
    </>
  );
}
