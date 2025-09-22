import { useCallback, useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { workedDurationExcludingLunch, EIGHT_HOURS_MS } from '@/utils/time';
import { useCheckIn, useCheckOut } from './useCreateAttendance';

export type CheckActionMode = 'checkin' | 'checkout';

type UseCheckActionOptions = {
  getNow?: () => Date;
  manual?: boolean;
  minMs?: number;
  checkInIso?: string | null;
  invalidateKey?: readonly unknown[];
};

export function useCheckAction(opts?: UseCheckActionOptions) {
  const getNow = opts?.getNow ?? (() => new Date());
  const manual = opts?.manual ?? false;
  const minMs = opts?.minMs ?? EIGHT_HOURS_MS;
  const invalidateKey = opts?.invalidateKey ?? ['attendance', 'current'];

  const qc = useQueryClient();
  const [showPopup, setShowPopup] = useState(false);
  const [error, setError] = useState<string | null>(null);  
  const busyRef = useRef(false);

  const checkInMutation = useCheckIn();
  const checkOutMutation = useCheckOut();

  const isSubmitting =
    (checkInMutation as any).isPending ||
    (checkOutMutation as any).isPending ||
    busyRef.current;

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const onPress = useCallback(
    async (mode: CheckActionMode) => {
      if (busyRef.current) return;

      setError(null); 

      if (mode === 'checkin') {
        busyRef.current = true;
        try {
          await checkInMutation.mutateAsync(manual);
          qc.invalidateQueries({ queryKey: invalidateKey });
        } catch (e: any) {
          setError(e?.message || 'Failed to check in.');
        } finally {
          busyRef.current = false;
        }
        return;
      }

      const checkInIso =
        opts?.checkInIso ??
        qc.getQueryData<any>(invalidateKey)?.checkIn ??
        null;

      if (!checkInIso) {
        setError('You have not checked in yet.');
        return;
      }

      const now = getNow();
      const workedMs = workedDurationExcludingLunch(checkInIso, now);

      if (workedMs < minMs) {
        setShowPopup(true);
        return;
      }

      busyRef.current = true;
      try {
        await checkOutMutation.mutateAsync(manual);
        qc.invalidateQueries({ queryKey: invalidateKey });
      } catch (e: any) {
        setError(e?.message || 'Failed to check out.');
      } finally {
        busyRef.current = false;
      }
    },
    [
      checkInMutation.mutateAsync,
      checkOutMutation.mutateAsync,
      manual,
      getNow,
      minMs,
      opts?.checkInIso,
      invalidateKey,
      qc,
    ],
  );

  const forceCheckout = useCallback(async () => {
    setError(null); 
    busyRef.current = true;
    try {
      await checkOutMutation.mutateAsync(manual);
      qc.invalidateQueries({ queryKey: invalidateKey });
    } catch (e: any) {
      setError(e?.message || 'Failed to check out.');
    } finally {
      busyRef.current = false;
      setShowPopup(false);
    }
  }, [checkOutMutation.mutateAsync, manual, invalidateKey, qc]);

  return {
    onPress,
    isSubmitting,
    showPopup,
    setShowPopup,
    forceCheckout,
    error,
    clearError,
  };
}
