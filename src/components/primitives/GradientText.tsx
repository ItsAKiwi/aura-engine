import { createElement, type ReactNode } from 'react';

interface GradientTextProps {
  children: ReactNode;
  className?: string;
  as?: string;
}

export function GradientText({ children, className = '', as: tag = 'span' }: GradientTextProps) {
  return createElement(
    tag,
    { className: `bg-gradient-to-r from-[#7E3AF2] to-[#4C6EF5] bg-clip-text text-transparent ${className}` },
    children
  );
}
