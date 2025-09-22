import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useCallback, useRef } from 'react';

export type BottomSheetController = {
  ref: React.RefObject<BottomSheetModal | null>;
  present: () => void;
  dismiss: () => void;
  close: () => void;
  isPresented: () => boolean;
  snapToIndex: (index: number) => void;
  expand: () => void;
  collapse: () => void;
};

export function useBottomSheet(): BottomSheetController {
  const ref = useRef<BottomSheetModal>(null);

  const present = useCallback(() => {
    ref.current?.present();
  }, []);

  const dismiss = useCallback(() => {
    ref.current?.dismiss();
  }, []);

  const close = useCallback(() => {
    ref.current?.close();
  }, []);

  const isPresented = useCallback(() => {
    const anyRef = ref.current as any;
    return Boolean(anyRef?.isPresented ?? anyRef);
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
