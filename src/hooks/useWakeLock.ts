import { useEffect, useState } from 'react';

export function useWakeLock(enabled: boolean) {
  const supported = typeof navigator !== 'undefined' && Boolean(navigator.wakeLock?.request);
  const [status, setStatus] = useState<'idle' | 'pending' | 'active' | 'unavailable'>('idle');

  useEffect(() => {
    if (!enabled || !supported) return;
    let stopped = false;
    let pending = false;
    let lock: WakeLockSentinel | undefined;

    async function acquire() {
      if (stopped || pending || (lock && !lock.released) || document.visibilityState !== 'visible') return;
      pending = true;
      setStatus('pending');
      try {
        const acquired = await navigator.wakeLock.request('screen');
        if (stopped) {
          await acquired.release();
          return;
        }
        lock = acquired;
        acquired.addEventListener('release', () => {
          if (stopped || lock !== acquired) return;
          lock = undefined;
          setStatus(document.visibilityState === 'visible' ? 'unavailable' : 'idle');
        }, { once: true });
        setStatus(acquired.released ? 'unavailable' : 'active');
      } catch {
        if (!stopped) setStatus('unavailable');
      } finally {
        pending = false;
      }
    }

    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        void acquire();
      } else if (lock && !lock.released) {
        const current = lock;
        lock = undefined;
        setStatus('idle');
        void current.release().catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    void acquire();
    return () => {
      stopped = true;
      document.removeEventListener('visibilitychange', onVisibility);
      if (lock && !lock.released) void lock.release().catch(() => {});
    };
  }, [enabled, supported]);

  return { supported, status: enabled ? status : 'idle' as const };
}
