import { motion } from 'framer-motion';
import { Share2 } from 'lucide-react';
import type { Memory } from '../../types';
import { useApp } from '../../hooks/useApp';
import { LikeButton } from './LikeButton';
import { ReplyBox } from './ReplyBox';

interface MemoryCardProps {
  memory: Memory;
  delay?: number;
}

export function MemoryCard({ memory, delay = 0 }: MemoryCardProps) {
  const { state, dispatch } = useApp();
  const author = state.allUsers.find((u) => u.id === memory.authorId);
  const userId = state.currentUser?.id ?? '';
  const isLiked = memory.likedBy.includes(userId);

  const timeAgo = getTimeAgo(memory.createdAt);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
      className="min-w-[300px] max-w-[340px] shrink-0 rounded-2xl bg-[rgba(0,0,0,0.30)] backdrop-blur-[24px] saturate-[1.4] border border-white/[0.08] p-5 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-black/20 hover:border-[#4C6EF5]/15"
      style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-3">
        <div className="w-9 h-9 rounded-full bg-white/[0.06] flex items-center justify-center text-lg">
          {memory.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-white truncate">{author?.username ?? 'Unknown'}</p>
          <p className="text-[11px] text-[#8F90A6]">{timeAgo}</p>
        </div>
      </div>

      {/* Body */}
      <p className="text-sm text-[#c4c5d6] leading-relaxed mb-4">{memory.text}</p>

      {/* Tags */}
      {memory.tags.length > 0 && (
        <div className="flex gap-1.5 mb-3 flex-wrap">
          {memory.tags.map((tag) => (
            <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-[#7E3AF2]/10 text-[#a78bfa]">
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-4">
        <LikeButton
          liked={isLiked}
          count={memory.likes}
          onToggle={() => dispatch({ type: 'LIKE_MEMORY', payload: { memoryId: memory.id, userId } })}
        />
        <span className="text-xs text-[#8F90A6]">{memory.replies.length} replies</span>
        <button className="ml-auto text-[#8F90A6] hover:text-white transition-colors cursor-pointer">
          <Share2 size={14} />
        </button>
      </div>

      {/* Reply */}
      <div className="mt-3">
        <ReplyBox
          onSend={(content) =>
            dispatch({
              type: 'ADD_REPLY',
              payload: { memoryId: memory.id, reply: { authorId: userId, type: 'text', content } },
            })
          }
        />
      </div>
    </motion.div>
  );
}

function getTimeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}
