import {
  BottomSheetModal,
  type BottomSheetModalProps,
} from '@gorhom/bottom-sheet';
import { useTheme } from '@react-navigation/native';
import React, { forwardRef } from 'react';

type AppBottomSheetModalProps = Omit<BottomSheetModalProps, 'ref'> & {
  zIndex?: number;
};

const AppBottomSheetModal = forwardRef<
  BottomSheetModal,
  AppBottomSheetModalProps
>(
  (
    { style, backgroundStyle, handleIndicatorStyle, zIndex = 1000, ...rest },
    ref,
  ) => {
    const theme = useTheme();
    const colors = {
      background: theme.colors.background,
      separator: (theme.colors as any).separator,
    } as any;

    return (
      <BottomSheetModal
        ref={ref}
        enablePanDownToClose
        enableOverDrag={false}
        enableContentPanningGesture={false}
        style={[{ zIndex }, style]}
        backgroundStyle={{
          backgroundColor: colors.background,
          ...(backgroundStyle as object),
        }}
        handleIndicatorStyle={{
          backgroundColor: colors.separator,
          ...(handleIndicatorStyle as object),
        }}
        {...rest}
      />
    );
  },
);

export default AppBottomSheetModal;
