import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { GradientText, RippleButton } from '../components/primitives';
import { SpacePanel } from '../components/layout/SpacePanel';
import type { ViewName } from '../types';

interface LoginViewProps {
  onNavigate: (view: ViewName) => void;
}

export function LoginView({ onNavigate }: LoginViewProps) {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    setError('');
    const success = login(username, password);
    if (!success) {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0C15] flex">
      {/* Left: Form panel */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="relative flex flex-col justify-between w-full md:w-[45%] px-10 py-10 z-10"
      >
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#7E3AF2] to-[#4C6EF5] flex items-center justify-center text-sm animate-[morph_8s_ease-in-out_infinite]"
            style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }}
          >
            ✨
          </div>
          <span className="text-sm font-semibold text-white tracking-wide">Digital Aura Engine</span>
        </div>

        {/* Form */}
        <div className="w-full max-w-sm mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7E3AF2] mb-3">
            Enter Your Aura
          </p>
          <h1 className="text-3xl font-extrabold text-white leading-tight mb-1">
            Welcome back
            <GradientText>.</GradientText>
          </h1>
          <p className="text-sm text-[#8F90A6] mb-8">
            Don't have an account?{' '}
            <button
              onClick={() => onNavigate('signup')}
              className="text-[#4C6EF5] hover:underline cursor-pointer font-medium"
            >
              Create one
            </button>
          </p>

          <div className="flex flex-col gap-4 mb-2">
            <div>
              <label className="block text-xs font-medium text-[#8F90A6] mb-1.5">Username</label>
              <div className="relative">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="@AuraKing"
                  className="w-full rounded-xl bg-white/[0.05] border border-white/[0.08] px-4 py-3 pr-10 text-sm text-white placeholder-[#4a4b5e] outline-none focus:border-[#7E3AF2]/50 focus:bg-white/[0.07] transition-all"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#4a4b5e] text-base">👤</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#8F90A6] mb-1.5">Password</label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                  placeholder="••••••••"
                  className="w-full rounded-xl bg-white/[0.05] border border-white/[0.08] px-4 py-3 pr-10 text-sm text-white placeholder-[#4a4b5e] outline-none focus:border-[#7E3AF2]/50 focus:bg-white/[0.07] transition-all"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#4a4b5e] text-base">🔒</span>
              </div>
            </div>
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-400 text-xs mt-3 mb-1"
            >
              {error}
            </motion.p>
          )}

          <div className="flex flex-col gap-3 mt-6">
            <RippleButton onClick={handleLogin} className="w-full justify-center">
              Enter the Aura
            </RippleButton>
            <RippleButton
              onClick={() => onNavigate('signup')}
              variant="secondary"
              className="w-full justify-center"
            >
              Create Account
            </RippleButton>
          </div>

          <p className="text-center text-[10px] text-[#4a4b5e] mt-6">
            Demo: @AuraKing / aura123
          </p>
        </div>

        {/* Bottom */}
        <p className="text-[10px] text-[#4a4b5e] text-center">
          © 2025 Digital Aura Engine. All rights reserved.
        </p>
      </motion.div>

      {/* Right: Space panel */}
      <div className="hidden md:block flex-1 relative">
        <SpacePanel />
      </div>
    </div>
  );
}
