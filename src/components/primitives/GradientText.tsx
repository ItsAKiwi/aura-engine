import type { ReactNode } from 'react';

interface GradientTextProps {
  children: ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

export function GradientText({ children, className = '', as: Tag = 'span' }: GradientTextProps) {
  return (
    <Tag
      className={`bg-gradient-to-r from-[#7E3AF2] to-[#4C6EF5] bg-clip-text text-transparent ${className}`}
    >
      {children}
    </Tag>
  );
}
