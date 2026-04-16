import { useEffect, useRef } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { persistor } from '../store';

/**
 * Listens to AppState changes.
 * When the app goes to background, flushes the redux-persist store
 * to guarantee favorites are written to AsyncStorage immediately.
 */
export function useAppState(onBackground?: () => void, onForeground?: () => void): void {
  const appStateRef = useRef<AppStateStatus>(AppState.currentState);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState: AppStateStatus) => {
      const prev = appStateRef.current;
      appStateRef.current = nextState;

      if (nextState === 'background' || nextState === 'inactive') {
        // Force-write persisted state to storage
        persistor.flush();
        onBackground?.();
      } else if (nextState === 'active' && (prev === 'background' || prev === 'inactive')) {
        onForeground?.();
      }
    });

    return () => {
      subscription.remove();
    };
  }, [onBackground, onForeground]);
}
