import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useCallback,
  useEffect,
} from 'react';
import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetBackdrop,
  type BottomSheetModalProps,
  type BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet';
import { useTheme } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Reanimated, {
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Animated from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { StyleSheet, Pressable } from 'react-native';

export interface AppBottomSheetRef {
  present: () => void;
  dismiss: () => void;
  close: () => void;
}

export interface AppBottomSheetProps
  extends Omit<BottomSheetModalProps, 'children' | 'ref' | 'index'> {
  children?: React.ReactNode;
  initialIndex?: number;
  topInset?: number;
  backdropOpacity?: number;
  backdropColor?: string;
  enableBackdropPress?: boolean;
  visible?: boolean;
  enableBackdropClose?: boolean;
}

const BottomSheet = forwardRef<AppBottomSheetRef, AppBottomSheetProps>(
  (
    {
      children,
      initialIndex = 0,
      topInset,
      backdropOpacity,
      backdropColor,
      enableBackdropPress = true,
      visible = false,
      enableBackdropClose = true,
      ...rest
    },
    ref,
  ) => {
    const bottomSheetModalRef = useRef<BottomSheetModal>(null);

    const { colors, dark } = useTheme();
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

    const CustomBackdrop = useCallback(
      ({ animatedIndex, style }: BottomSheetBackdropProps) => {
        const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);
        const blur = useSharedValue(0);

        // Animate blur based on bottom sheet visibility
        useEffect(() => {
          blur.value = withTiming(visible ? 2 : 0, { duration: 200 });
        }, [visible]);

        const animatedProps = useAnimatedProps(() => ({
          intensity: blur.value,
        }));

        return (
          <>
            {/* Blur overlay that fills the screen */}
            <AnimatedBlurView
              animatedProps={animatedProps}
              tint={dark ? 'dark' : 'light'}
              style={[StyleSheet.absoluteFillObject, style]}
              pointerEvents='none'
            />
            {/* Dim background at 50% black on top of blur */}
            <Animated.View
              style={[
                StyleSheet.absoluteFillObject,
                { backgroundColor: 'rgba(0,0,0,0.5)' },
                style,
              ]}
              pointerEvents='none'
            />
            {/* Touchable backdrop */}
            <Pressable
              style={[StyleSheet.absoluteFillObject]}
              onPress={() =>
                enableBackdropClose && bottomSheetModalRef.current?.close()
              }
            />
          </>
        );
      },
      [visible, dark, enableBackdropClose],
    );

    const calculatedTopInset = topInset !== undefined ? topInset : insets.top;

    return (
      <BottomSheetModal
        ref={bottomSheetModalRef}
        index={initialIndex}
        enablePanDownToClose={true}
        enableOverDrag={false}
        backdropComponent={CustomBackdrop}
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
