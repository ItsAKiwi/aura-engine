import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { GradientText, RippleButton } from '../components/primitives';
import { SpacePanel } from '../components/layout/SpacePanel';
import type { ViewName } from '../types';

const avatarOptions = ['✨', '🌙', '🖤', '🔥', '💜', '⚡', '🌊', '🎭', '🦋', '🌸', '💫', '🎯'];

interface SignupViewProps {
  onNavigate: (view: ViewName) => void;
}

export function SignupView({ onNavigate }: SignupViewProps) {
  const { signup } = useAuth();
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [password, setPassword] = useState('');
  const [avatar, setAvatar] = useState('✨');
  const [error, setError] = useState('');

  const handleSignup = () => {
    setError('');
    if (!username.trim() || !displayName.trim() || !password.trim()) {
      setError('All fields are required');
      return;
    }
    const success = signup(username, displayName, password, avatar);
    if (!success) {
      setError('Username already taken');
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0C15] flex">
      {/* Left: Form panel */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="relative flex flex-col justify-between w-full md:w-[45%] px-10 py-10 z-10 overflow-y-auto"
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
        <div className="w-full max-w-sm mx-auto py-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7E3AF2] mb-3">
            Forge Your Identity
          </p>
          <h1 className="text-3xl font-extrabold text-white leading-tight mb-1">
            Create your aura
            <GradientText>.</GradientText>
          </h1>
          <p className="text-sm text-[#8F90A6] mb-7">
            Already have an account?{' '}
            <button
              onClick={() => onNavigate('login')}
              className="text-[#4C6EF5] hover:underline cursor-pointer font-medium"
            >
              Sign in
            </button>
          </p>

          {/* Avatar picker */}
          <div className="mb-5">
            <label className="block text-xs font-medium text-[#8F90A6] mb-2">Choose your avatar</label>
            <div className="flex gap-2 flex-wrap">
              {avatarOptions.map((a) => (
                <button
                  key={a}
                  onClick={() => setAvatar(a)}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center text-base transition-all cursor-pointer ${
                    avatar === a
                      ? 'bg-[#7E3AF2]/20 border border-[#7E3AF2]/50 scale-110'
                      : 'bg-white/[0.04] border border-white/[0.06] opacity-60 hover:opacity-90'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 mb-2">
            <div>
              <label className="block text-xs font-medium text-[#8F90A6] mb-1.5">Username</label>
              <div className="relative">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="@NeonDrifter"
                  className="w-full rounded-xl bg-white/[0.05] border border-white/[0.08] px-4 py-3 pr-10 text-sm text-white placeholder-[#4a4b5e] outline-none focus:border-[#7E3AF2]/50 focus:bg-white/[0.07] transition-all"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#4a4b5e] text-base">👤</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#8F90A6] mb-1.5">Display name</label>
              <div className="relative">
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl bg-white/[0.05] border border-white/[0.08] px-4 py-3 pr-10 text-sm text-white placeholder-[#4a4b5e] outline-none focus:border-[#7E3AF2]/50 focus:bg-white/[0.07] transition-all"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#4a4b5e] text-base">✏️</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#8F90A6] mb-1.5">Password</label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSignup()}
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
            <RippleButton onClick={handleSignup} className="w-full justify-center">
              Forge Your Aura
            </RippleButton>
            <RippleButton
              onClick={() => onNavigate('login')}
              variant="secondary"
              className="w-full justify-center"
            >
              Already have an account
            </RippleButton>
          </div>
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
