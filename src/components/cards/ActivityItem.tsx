import { motion } from 'framer-motion';
import type { Activity } from '../../types';
import { useApp } from '../../hooks/useApp';

interface ActivityItemProps {
  activity: Activity;
  delay?: number;
}

export function ActivityItem({ activity, delay = 0 }: ActivityItemProps) {
  const { state } = useApp();
  const user = state.allUsers.find((u) => u.id === activity.userId);
  const timeAgo = getTimeAgo(activity.createdAt);

  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay }}
      className="flex items-center gap-3 py-2.5"
    >
      <div className="w-8 h-8 rounded-full bg-white/[0.06] flex items-center justify-center text-sm shrink-0">
        {activity.avatar}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-[#c4c5d6]">
          <span className="font-semibold text-white">{user?.username ?? 'Someone'}</span>{' '}
          {activity.action}
        </p>
        <p className="text-[10px] text-[#8F90A6]">{timeAgo}</p>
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
  return `${Math.floor(hours / 24)}d ago`;
}
