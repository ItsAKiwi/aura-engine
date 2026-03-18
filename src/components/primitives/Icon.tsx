import { icons, type LucideIcon } from 'lucide-react';

interface IconProps {
  name: string;
  size?: number;
  className?: string;
}

export function Icon({ name, size = 24, className = '' }: IconProps) {
  const LucideIcon = (icons as Record<string, LucideIcon>)[name];
  if (!LucideIcon) return null;
  return <LucideIcon size={size} className={className} />;
}
