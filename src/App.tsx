import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { useAuth } from './hooks/useAuth';
import { useApp } from './hooks/useApp';
import type { ViewName } from './types';
import { AppShell } from './components/layout/AppShell';
import { LoginView } from './views/LoginView';
import { SignupView } from './views/SignupView';
import { DashboardView } from './views/DashboardView';
import { LoreVaultView } from './views/LoreVaultView';
import { BountyBoardView } from './views/BountyBoardView';
import { PersonaForgeView } from './views/PersonaForgeView';
import { Toast } from './components/primitives';
import { useXP } from './hooks/useXP';

const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.25, ease: 'easeOut' as const },
};

function AppRouter() {
  const { auth } = useAuth();
  const { dispatch } = useApp();
  const { lastEvent } = useXP();
  const [view, setView] = useState<ViewName>(auth.isAuthenticated ? 'dashboard' : 'login');

  // Load data when authenticated
  useEffect(() => {
    if (auth.isAuthenticated && auth.currentUserId) {
      dispatch({ type: 'LOAD_FROM_STORAGE', payload: { userId: auth.currentUserId } });
    }
  }, [auth.isAuthenticated, auth.currentUserId, dispatch]);

  // Redirect on auth state change
  useEffect(() => {
    if (!auth.isAuthenticated) setView('login');
    else if (view === 'login' || view === 'signup') setView('dashboard');
  }, [auth.isAuthenticated]);

  // Auth views (no shell)
  if (!auth.isAuthenticated) {
    if (view === 'signup') return <SignupView onNavigate={setView} />;
    return <LoginView onNavigate={setView} />;
  }

  const viewMap: Record<string, React.ReactNode> = {
    dashboard: <DashboardView />,
    'lore-vault': <LoreVaultView />,
    'bounty-board': <BountyBoardView />,
    'persona-forge': <PersonaForgeView />,
  };

  return (
    <>
      <AppShell activeView={view} onNavigate={setView}>
        <AnimatePresence mode="wait">
          <motion.div key={view} {...pageTransition}>
            {viewMap[view] ?? <DashboardView />}
          </motion.div>
        </AnimatePresence>
      </AppShell>
      <Toast
        message={lastEvent?.message ?? ''}
        subMessage={lastEvent ? `+${lastEvent.amount} XP` : ''}
        icon="⚡"
        visible={!!lastEvent}
        onDismiss={() => {}}
      />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppRouter />
      </AppProvider>
    </AuthProvider>
  );
}
