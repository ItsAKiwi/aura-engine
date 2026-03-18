import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { GradientText, RippleButton } from '../components/primitives';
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
    <div className="min-h-screen bg-[#0B0C15] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
        className="w-full max-w-md rounded-3xl bg-[rgba(0,0,0,0.30)] backdrop-blur-[24px] saturate-[1.4] border border-white/[0.08] p-8 relative overflow-hidden"
        style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }}
      >
        <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gradient-to-br from-[#7E3AF2]/30 to-[#4C6EF5]/20 blur-3xl" />

        <div className="relative z-10">
          <div className="text-center mb-8">
            <GradientText as="h1" className="text-2xl font-extrabold">
              Forge Your Aura
            </GradientText>
            <p className="text-sm text-[#8F90A6] mt-1">Create your identity</p>
          </div>

          {/* Avatar picker */}
          <div className="mb-5">
            <p className="text-xs text-[#8F90A6] mb-2">Choose your avatar</p>
            <div className="flex gap-2 flex-wrap">
              {avatarOptions.map((a) => (
                <button
                  key={a}
                  onClick={() => setAvatar(a)}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all cursor-pointer ${
                    avatar === a
                      ? 'bg-[#7E3AF2]/20 border border-[#7E3AF2]/40 scale-110'
                      : 'bg-white/[0.04] border border-white/[0.06] opacity-60 hover:opacity-90'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 mb-6">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username (e.g. @NeonDrifter)"
              className="w-full rounded-xl bg-white/[0.04] border border-white/[0.08] px-4 py-3 text-sm text-white placeholder-[#4a4b5e] outline-none focus:border-[#4C6EF5]/30 transition-colors"
            />
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Display name"
              className="w-full rounded-xl bg-white/[0.04] border border-white/[0.08] px-4 py-3 text-sm text-white placeholder-[#4a4b5e] outline-none focus:border-[#4C6EF5]/30 transition-colors"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSignup()}
              placeholder="Password"
              className="w-full rounded-xl bg-white/[0.04] border border-white/[0.08] px-4 py-3 text-sm text-white placeholder-[#4a4b5e] outline-none focus:border-[#4C6EF5]/30 transition-colors"
            />
          </div>

          {error && <p className="text-red-400 text-xs mb-4 text-center">{error}</p>}

          <RippleButton onClick={handleSignup} className="w-full justify-center">
            Forge Your Aura
          </RippleButton>

          <p className="text-center text-xs text-[#8F90A6] mt-6">
            Already have an account?{' '}
            <button onClick={() => onNavigate('login')} className="text-[#4C6EF5] hover:underline cursor-pointer">
              Sign in
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
