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
  type BottomSheetModalProps,
  type BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet';
import { useTheme } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Animated from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { StyleSheet, Pressable } from 'react-native';

const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);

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
      visible,
      enableBackdropClose = true,
      onChange,
      ...rest
    },
    ref,
  ) => {
    const bottomSheetModalRef = useRef<BottomSheetModal>(null);

    const { colors, dark } = useTheme();
    const insets = useSafeAreaInsets();

    const blur = useSharedValue(0);

    useEffect(() => {
      if (visible === undefined) return;
      blur.value = withTiming(visible ? 2 : 0, { duration: 200 });
    }, [visible]);

    useEffect(() => {
      if (visible === undefined) return;
      const sheet = bottomSheetModalRef.current;
      if (!sheet) return;
      if (visible) {
        sheet.present();
      } else {
        sheet.dismiss();
      }
    }, [visible]);

    const animatedProps = useAnimatedProps(() => ({
      intensity: blur.value,
    }));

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
        return (
          <>
            <AnimatedBlurView
              animatedProps={animatedProps}
              tint={dark ? 'dark' : 'light'}
              style={[StyleSheet.absoluteFillObject, style]}
              pointerEvents='none'
            />
            <Animated.View
              style={[
                StyleSheet.absoluteFillObject,
                {
                  backgroundColor:
                    backdropColor ?? `rgba(0,0,0,${backdropOpacity ?? 0.5})`,
                },
                style,
              ]}
              pointerEvents='none'
            />
            {enableBackdropPress !== false && (
              <Pressable
                style={[StyleSheet.absoluteFillObject]}
                accessibilityRole='button'
                accessibilityLabel='Close bottom sheet'
                onPress={() =>
                  enableBackdropClose && bottomSheetModalRef.current?.close()
                }
              />
            )}
          </>
        );
      },
      [
        animatedProps,
        dark,
        enableBackdropClose,
        backdropColor,
        backdropOpacity,
        enableBackdropPress,
      ],
    );

    const calculatedTopInset = topInset !== undefined ? topInset : insets.top;

    return (
      <BottomSheetModal
        ref={bottomSheetModalRef}
        index={initialIndex}
        enablePanDownToClose={true}
        enableOverDrag={false}
        backdropComponent={CustomBackdrop}
        onChange={(index, position, type) => {
          if (visible === undefined) {
            blur.value = withTiming(index >= 0 ? 2 : 0, { duration: 200 });
          }
          onChange?.(index, position, type);
        }}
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
        <BottomSheetView
          style={{ paddingBottom: Math.max(insets.bottom, 16), flex: 1 }}
        >
          {children}
        </BottomSheetView>
      </BottomSheetModal>
    );
  },
);

BottomSheet.displayName = 'BottomSheet';

export default BottomSheet;
