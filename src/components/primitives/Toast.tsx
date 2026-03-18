import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ToastProps {
  message: string;
  subMessage?: string;
  icon?: string;
  visible: boolean;
  onDismiss: () => void;
}

export function Toast({ message, subMessage, icon, visible, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(onDismiss, 3000);
    return () => clearTimeout(timer);
  }, [visible, onDismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: 80, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 80, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="fixed top-6 right-6 z-50 flex items-center gap-3 rounded-2xl bg-[rgba(0,0,0,0.30)] backdrop-blur-[24px] saturate-[1.4] border border-white/[0.08] px-5 py-3.5 shadow-xl shadow-black/30"
        >
          {icon && <span className="text-xl">{icon}</span>}
          <div>
            <p className="text-sm font-semibold text-white">{message}</p>
            {subMessage && <p className="text-xs text-[#8F90A6]">{subMessage}</p>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
