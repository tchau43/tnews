import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
  type BottomSheetModalProps,
} from '@gorhom/bottom-sheet';
import { useTheme } from '@react-navigation/native';

export interface AppBottomSheetRef {
  present: () => void;
  dismiss: () => void;
}

export interface AppBottomSheetProps
  extends Omit<BottomSheetModalProps, 'children' | 'ref' | 'snapPoints' | 'index'> {
  children: React.ReactNode;
  snapPoints?: (string | number)[];
  initialIndex?: number; // default -1 (closed)
  enableBackdropClose?: boolean; // default true
}

const BottomSheet = forwardRef<AppBottomSheetRef, AppBottomSheetProps>(
  (
    {
      children,
      snapPoints = ['45%'],
      initialIndex = -1,
      enableBackdropClose = true,
      ...rest
    },
    ref,
  ) => {
    const sheetRef = useRef<BottomSheetModal>(null);
    const { colors } = useTheme();

    useImperativeHandle(ref, () => ({
      present: () => sheetRef.current?.present(),
      dismiss: () => sheetRef.current?.dismiss(),
    }));

    return (
      <BottomSheetModal
        ref={sheetRef}
        index={initialIndex}
        snapPoints={snapPoints}
        backdropComponent={(props) => (
          <BottomSheetBackdrop
            {...props}
            appearsOnIndex={0}
            disappearsOnIndex={-1}
            pressBehavior={enableBackdropClose ? 'close' : 'none'}
          />
        )}
        backgroundStyle={{ backgroundColor: colors.card, borderRadius: 20 }}
        handleIndicatorStyle={{ backgroundColor: colors.border }}
        {...rest}
      >
        <BottomSheetView>{children}</BottomSheetView>
      </BottomSheetModal>
    );
  },
);

BottomSheet.displayName = 'BottomSheet';

export default BottomSheet;


