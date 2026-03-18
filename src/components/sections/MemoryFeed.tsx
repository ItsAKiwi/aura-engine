import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import { MemoryCard } from '../cards';

export function MemoryFeed() {
  const { state } = useApp();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    scrollRef.current?.scrollBy({ left: dir === 'left' ? -340 : 340, behavior: 'smooth' });
  };

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-white">Recent Memories</h3>
        <div className="flex gap-2">
          <button onClick={() => scroll('left')} className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-[#8F90A6] hover:text-white hover:border-[#4C6EF5]/20 transition-colors cursor-pointer">
            <ChevronLeft size={14} />
          </button>
          <button onClick={() => scroll('right')} className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-[#8F90A6] hover:text-white hover:border-[#4C6EF5]/20 transition-colors cursor-pointer">
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
      <div ref={scrollRef} className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin">
        {state.memories.map((m, i) => (
          <MemoryCard key={m.id} memory={m} delay={i * 0.05} />
        ))}
        {state.memories.length === 0 && (
          <p className="text-sm text-[#8F90A6] py-8">No memories yet. Create your first Canon Event!</p>
        )}
      </div>
    </div>
  );
}
