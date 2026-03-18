import { useState, type MouseEvent, type ButtonHTMLAttributes, type ReactNode } from 'react';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

interface RippleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
}

export function RippleButton({ children, variant = 'primary', className = '', ...props }: RippleButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ripple: Ripple = {
      id: Date.now(),
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
    setRipples((prev) => [...prev, ripple]);
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== ripple.id)), 600);
    props.onClick?.(e);
  };

  const baseStyles = 'relative overflow-hidden rounded-xl px-6 py-3 font-semibold text-sm transition-all duration-200 cursor-pointer';
  const variants = {
    primary: 'bg-gradient-to-r from-[#7E3AF2] to-[#4C6EF5] text-white hover:shadow-lg hover:shadow-[#7E3AF2]/25 active:scale-[0.97]',
    secondary: 'bg-[rgba(0,0,0,0.30)] backdrop-blur-[24px] saturate-[1.4] border border-white/[0.08] text-white hover:border-[#4C6EF5]/30 active:scale-[0.97]',
    ghost: 'bg-transparent text-[#8F90A6] hover:text-white hover:bg-white/5 active:scale-[0.97]',
  };

  return (
    <button
      {...props}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={handleClick}
    >
      {children}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute rounded-full bg-white/25 animate-[ripple_0.6s_ease-out]"
          style={{
            left: ripple.x - 5,
            top: ripple.y - 5,
            width: 10,
            height: 10,
          }}
        />
      ))}
    </button>
  );
}
