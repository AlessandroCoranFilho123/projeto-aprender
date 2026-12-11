'use client';

import { useEffect, useState } from 'react';
import {
  Attempt,
  PracticeSession,
  PROGRESS_EVENT,
  readAttempts,
  readSessions,
} from './progress';

type ProgressState = {
  attempts: Attempt[];
  sessions: PracticeSession[];
  ready: boolean;
};

export function useProgress(): ProgressState {
  const [state, setState] = useState<ProgressState>({
    attempts: [],
    sessions: [],
    ready: false,
  });

  useEffect(() => {
    const sync = () => {
      setState({
        attempts: readAttempts(),
        sessions: readSessions(),
        ready: true,
      });
    };

    sync();
    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return state;
}
