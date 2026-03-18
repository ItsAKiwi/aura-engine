import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { GradientText, RippleButton } from '../components/primitives';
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
    <div className="min-h-screen bg-[#0B0C15] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
        className="w-full max-w-md rounded-3xl bg-[rgba(0,0,0,0.30)] backdrop-blur-[24px] saturate-[1.4] border border-white/[0.08] p-8 relative overflow-hidden"
        style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }}
      >
        {/* Decorative blob */}
        <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gradient-to-br from-[#7E3AF2]/30 to-[#4C6EF5]/20 blur-3xl" />
        <div className="absolute -bottom-12 -left-12 w-40 h-40 rounded-full bg-gradient-to-br from-[#4C6EF5]/20 to-[#7E3AF2]/10 blur-3xl" />

        <div className="relative z-10">
          {/* Title */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#7E3AF2] to-[#4C6EF5] flex items-center justify-center text-2xl animate-[morph_8s_ease-in-out_infinite]"
              style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }}
            >
              ✨
            </div>
            <GradientText as="h1" className="text-2xl font-extrabold">
              Digital Aura Engine
            </GradientText>
            <p className="text-sm text-[#8F90A6] mt-1">Enter your aura</p>
          </div>

          {/* Form */}
          <div className="flex flex-col gap-3 mb-6">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username (e.g. @AuraKing)"
              className="w-full rounded-xl bg-white/[0.04] border border-white/[0.08] px-4 py-3 text-sm text-white placeholder-[#4a4b5e] outline-none focus:border-[#4C6EF5]/30 transition-colors"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              placeholder="Password"
              className="w-full rounded-xl bg-white/[0.04] border border-white/[0.08] px-4 py-3 text-sm text-white placeholder-[#4a4b5e] outline-none focus:border-[#4C6EF5]/30 transition-colors"
            />
          </div>

          {error && <p className="text-red-400 text-xs mb-4 text-center">{error}</p>}

          <RippleButton onClick={handleLogin} className="w-full justify-center">
            Enter the Aura
          </RippleButton>

          <p className="text-center text-xs text-[#8F90A6] mt-6">
            Don't have an account?{' '}
            <button onClick={() => onNavigate('signup')} className="text-[#4C6EF5] hover:underline cursor-pointer">
              Create one
            </button>
          </p>

          <p className="text-center text-[10px] text-[#4a4b5e] mt-3">
            Demo: @AuraKing / aura123
          </p>
        </div>
      </motion.div>
    </div>
  );
}
