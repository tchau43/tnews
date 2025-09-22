import type { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useCallback, useRef } from 'react';
import type { RefObject } from 'react';

export type BottomSheetController = {
  ref: RefObject<BottomSheetModal | null>;
  present: () => void;
  dismiss: () => void;
  close: () => void;
  isPresented: () => boolean;
  snapToIndex: (index: number) => void;
  expand: () => void;
  collapse: () => void;
};

export function useBottomSheet(): BottomSheetController {
  const ref = useRef<BottomSheetModal | null>(null);
  const presentedRef = useRef(false);

  const present = useCallback(() => {
    ref.current?.present();
    presentedRef.current = true;
  }, []);

  const dismiss = useCallback(() => {
    ref.current?.dismiss();
    presentedRef.current = false;
  }, []);

  const close = useCallback(() => {
    ref.current?.close();
    presentedRef.current = false;
  }, []);

  const isPresented = useCallback(() => {
    return presentedRef.current;
  }, []);

  const snapToIndex = useCallback((index: number) => {
    ref.current?.snapToIndex(index);
  }, []);

  const expand = useCallback(() => {
    ref.current?.expand();
  }, []);

  const collapse = useCallback(() => {
    ref.current?.collapse();
  }, []);

  return { 
    ref, 
    present, 
    dismiss, 
    close, 
    isPresented, 
    snapToIndex, 
    expand, 
    collapse 
  };
}
