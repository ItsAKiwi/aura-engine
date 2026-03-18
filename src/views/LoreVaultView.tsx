import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useApp } from '../hooks/useApp';
import { MemoryCard } from '../components/cards';
import { RippleButton } from '../components/primitives';
import { CreateMemoryModal } from '../components/modals/CreateMemoryModal';

type Filter = 'all' | 'mine' | 'liked';

export function LoreVaultView() {
  const { state } = useApp();
  const [filter, setFilter] = useState<Filter>('all');
  const [showCreate, setShowCreate] = useState(false);
  const userId = state.currentUser?.id ?? '';

  const filtered = useMemo(() => {
    switch (filter) {
      case 'mine':
        return state.memories.filter((m) => m.authorId === userId);
      case 'liked':
        return state.memories.filter((m) => m.likedBy.includes(userId));
      default:
        return state.memories;
    }
  }, [state.memories, filter, userId]);

  const filters: { key: Filter; label: string }[] = [
    { key: 'all', label: 'All Events' },
    { key: 'mine', label: 'My Events' },
    { key: 'liked', label: 'Liked' },
  ];

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white">Lore Vault</h2>
          <p className="text-xs text-[#8F90A6]">Your canon events archive</p>
        </div>
        <RippleButton onClick={() => setShowCreate(true)}>
          <span className="flex items-center gap-2"><Plus size={16} /> New Canon Event</span>
        </RippleButton>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6">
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

      {/* Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((m, i) => (
          <motion.div key={m.id} className="[&>div]:min-w-0 [&>div]:max-w-none">
            <MemoryCard memory={m} delay={i * 0.04} />
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-sm text-[#8F90A6] text-center py-12">No canon events found.</p>
      )}

      <CreateMemoryModal isOpen={showCreate} onClose={() => setShowCreate(false)} />
    </div>
  );
}
