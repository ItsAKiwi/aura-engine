import { useCallback, useState } from 'react';
import { useApp } from './useApp';

interface XPEvent {
  amount: number;
  message: string;
}

export function useXP() {
  const { dispatch } = useApp();
  const [lastEvent, setLastEvent] = useState<XPEvent | null>(null);

  const awardXP = useCallback(
    (amount: number, message: string) => {
      dispatch({ type: 'ADD_XP', payload: amount });
      setLastEvent({ amount, message });
      // Auto-clear after toast duration
      setTimeout(() => setLastEvent(null), 3000);
    },
    [dispatch]
  );

  return { awardXP, lastEvent };
}
