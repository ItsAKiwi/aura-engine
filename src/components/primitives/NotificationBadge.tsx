import type { ReactNode } from 'react';

interface NotificationBadgeProps {
  count: number;
  children?: ReactNode;
}

export function NotificationBadge({ count, children }: NotificationBadgeProps) {
  if (count <= 0) return <>{children}</>;
  return (
    <span className="relative inline-flex">
      {children}
      <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white animate-bounce">
        {count > 99 ? '99+' : count}
      </span>
    </span>
  );
}
