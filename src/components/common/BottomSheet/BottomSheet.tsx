import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useCallback,
  useMemo,
  useState,
  useEffect,
} from 'react';
import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetScrollView,
  BottomSheetFlatList,
  type BottomSheetModalProps,
  type BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet';
import { useTheme } from '@react-navigation/native';
import {
  Pressable,
  StyleSheet,
  type ScrollViewProps,
  type FlatListProps,
} from 'react-native';
import { useKeyboardHandler } from 'react-native-keyboard-controller';
import { runOnJS, useAnimatedProps, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { BlurView } from 'expo-blur';
import Animated from 'react-native-reanimated';

export interface AppBottomSheetRef {
  present: () => void;
  dismiss: () => void;
  close: () => void;
}

type ContentMode = 'view' | 'scroll' | 'flatlist' | 'auto';

export interface AppBottomSheetProps
  extends Omit<
    BottomSheetModalProps,
    'children' | 'ref' | 'index'
  > {
  children?: React.ReactNode;
  initialIndex?: number;
  enableBackdropClose?: boolean;
  topInset?: number;
  contentMode?: ContentMode;
  scrollViewProps?: Omit<ScrollViewProps, 'children'>;
  flatListProps?: Omit<FlatListProps<any>, 'data' | 'renderItem'>;
  data?: any[];
  renderItem?: (info: any) => React.ReactElement;
  autoThreshold?: number;
}

const BottomSheet = forwardRef<AppBottomSheetRef, AppBottomSheetProps>(
  (
    {
      children,
      initialIndex = 0,
      enableBackdropClose = true,
      topInset,
      contentMode = 'auto',
      scrollViewProps,
      flatListProps,
      data,
      renderItem,
      autoThreshold = 10,
      ...rest
    },
    ref,
  ) => {
    const bottomSheetModalRef = useRef<BottomSheetModal>(null);
    const { colors, dark } = useTheme();
    const insets = useSafeAreaInsets();
    const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
    const [keyboardHeight, setKeyboardHeight] = useState(0);
    const [isSheetVisible, setIsSheetVisible] = useState(false);

    useImperativeHandle(ref, () => ({
      present: () => {
        setIsSheetVisible(true);
        bottomSheetModalRef.current?.present();
      },
      dismiss: () => {
        setIsSheetVisible(false);
        bottomSheetModalRef.current?.dismiss();
      },
      close: () => {
        setIsSheetVisible(false);
        bottomSheetModalRef.current?.close();
      },
    }));

    useKeyboardHandler({
      onStart: e => {
        'worklet';
        if (e.height > 0) {
          runOnJS(setIsKeyboardVisible)(true);
          runOnJS(setKeyboardHeight)(e.height);
        }
      },
      onEnd: e => {
        'worklet';
        if (e.height === 0) {
          runOnJS(setIsKeyboardVisible)(false);
          runOnJS(setKeyboardHeight)(0);
        }
      },
    });

    const CustomBackdrop = ({ animatedIndex, style }: BottomSheetBackdropProps) => {
      const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);
      const blur = useSharedValue(0);

      // Animate blur based on bottom sheet visibility
      useEffect(() => {
        blur.value = withTiming(isSheetVisible ? 2 : 0, { duration: 200 });
      }, [isSheetVisible]);
    
      const animatedProps = useAnimatedProps(() => ({ intensity: blur.value }));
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
    };

    const calculatedTopInset = useMemo(() => {
      return topInset !== undefined ? topInset : insets.top;
    }, [topInset, insets.top]);

    const calculatedBottomInset = useMemo(() => {
      return isKeyboardVisible ? keyboardHeight : 0;
    }, [isKeyboardVisible, keyboardHeight]);

    const actualContentMode = useMemo(() => {
      if (contentMode === 'auto') {
        if (data && data.length > autoThreshold) {
          return 'flatlist';
        }
        return 'view';
      }
      return contentMode;
    }, [contentMode, data, autoThreshold]);

    const renderContent = useMemo(() => {
      const baseStyle = {
        paddingBottom: Math.max(insets.bottom, 16),
      };

      switch (actualContentMode) {
        case 'scroll':
          return (
            <BottomSheetScrollView
              focusHook={useFocusEffect}
              contentContainerStyle={baseStyle}
              {...scrollViewProps}
            >
              {children}
            </BottomSheetScrollView>
          );

        case 'flatlist':
          if (!data || !renderItem) {
            console.warn(
              'BottomSheet: data and renderItem are required for flatlist mode',
            );
            return (
              <BottomSheetView style={baseStyle}>{children}</BottomSheetView>
            );
          }
          return (
            <BottomSheetFlatList
              data={data}
              renderItem={renderItem}
              focusHook={useFocusEffect}
              contentContainerStyle={baseStyle}
              {...flatListProps}
            />
          );

        default:
          return (
            <BottomSheetView style={baseStyle}>{children}</BottomSheetView>
          );
      }
    }, [
      actualContentMode,
      children,
      data,
      renderItem,
      isKeyboardVisible,
      insets.bottom,
      scrollViewProps,
      flatListProps,
    ]);

    return (
      <BottomSheetModal
        ref={bottomSheetModalRef}
        index={initialIndex}
        enablePanDownToClose={true}
        enableOverDrag={false}
        backdropComponent={CustomBackdrop}
        backgroundStyle={{ backgroundColor: colors.card, borderRadius: 20 }}
        handleIndicatorStyle={{ backgroundColor: colors.border }}
        topInset={calculatedTopInset}
        bottomInset={calculatedBottomInset}
        keyboardBehavior='interactive'
        keyboardBlurBehavior='restore'
        android_keyboardInputMode='adjustResize'
        onDismiss={() => setIsSheetVisible(false)}
        {...rest}
      >
        {renderContent}
      </BottomSheetModal>
    );
  },
);

BottomSheet.displayName = 'BottomSheet';

export default BottomSheet;