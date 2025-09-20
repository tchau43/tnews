import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
} from 'react';
import {
  BottomSheetModal,
  BottomSheetView,
  type BottomSheetModalProps,
} from '@gorhom/bottom-sheet';
import { useTheme } from '@react-navigation/native';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export interface AppBottomSheetRef {
  present: () => void;
  dismiss: () => void;
  close: () => void;
}

export interface AppBottomSheetProps
  extends Omit<
    BottomSheetModalProps,
    'children' | 'ref' | 'index'
  > {
  children?: React.ReactNode;
  initialIndex?: number;
  topInset?: number;
}

const BottomSheet = forwardRef<AppBottomSheetRef, AppBottomSheetProps>(
  (
    {
      children,
      initialIndex = 0,
      topInset,
      ...rest
    },
    ref,
  ) => {
    const bottomSheetModalRef = useRef<BottomSheetModal>(null);
    const { colors } = useTheme();
    const insets = useSafeAreaInsets();

    useImperativeHandle(ref, () => ({
      present: () => {
        bottomSheetModalRef.current?.present();
      },
      dismiss: () => {
        bottomSheetModalRef.current?.dismiss();
      },
      close: () => {
        bottomSheetModalRef.current?.close();
      },
    }));

    const calculatedTopInset = topInset !== undefined ? topInset : insets.top;

    return (
      <BottomSheetModal
        ref={bottomSheetModalRef}
        index={initialIndex}
        enablePanDownToClose={true}
        enableOverDrag={false}
        backgroundStyle={{ 
          backgroundColor: colors.card, 
          borderRadius: 20,
          borderTopWidth: 1,
          borderTopColor: colors.border,
        }}
        handleIndicatorStyle={{ backgroundColor: colors.border }}
        topInset={calculatedTopInset}
        {...rest}
      >
        <BottomSheetView style={{ paddingBottom: Math.max(insets.bottom, 16) }}>
          {children}
        </BottomSheetView>
      </BottomSheetModal>
    );
  },
);

BottomSheet.displayName = 'BottomSheet';

export default BottomSheet;