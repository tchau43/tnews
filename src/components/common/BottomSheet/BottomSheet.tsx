import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useCallback,
  useMemo,
  useState,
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
import {
  runOnJS,
  useAnimatedProps,
  useAnimatedStyle,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { BlurView } from 'expo-blur';
import Reanimated from 'react-native-reanimated';

export interface AppBottomSheetRef {
  present: () => void;
  dismiss: () => void;
  close: () => void;
}

type ContentMode = 'view' | 'scroll' | 'flatlist' | 'auto';

export interface AppBottomSheetProps
  extends Omit<BottomSheetModalProps, 'children' | 'ref' | 'index'> {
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

    useImperativeHandle(ref, () => ({
      present: () => bottomSheetModalRef.current?.present(),
      dismiss: () => bottomSheetModalRef.current?.dismiss(),
      close: () => bottomSheetModalRef.current?.close(),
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

    const CustomBackdrop = ({
      animatedIndex,
      style,
    }: BottomSheetBackdropProps) => {
      const AnimatedBlurView = Reanimated.createAnimatedComponent(BlurView);

      const animatedProps = useAnimatedProps(() => {
        const intensity = interpolate(
          animatedIndex.value,
          [-1, 0],
          [0, 2],
          Extrapolation.CLAMP,
        );

        return {
          intensity: Math.max(intensity, 0),
        };
      }, []);

      const animatedOverlayStyle = useAnimatedStyle(() => {
        const opacity = interpolate(
          animatedIndex.value,
          [-1, 0],
          [0, 1], 
          Extrapolation.CLAMP,
        );

        return {
          opacity,
        };
      });

      return (
        <>
          <AnimatedBlurView
            animatedProps={animatedProps}
            tint={dark ? 'dark' : 'light'}
            style={[StyleSheet.absoluteFillObject, style]}
            experimentalBlurMethod='dimezisBlurView'
            // intensity={0.1} 
          />
          <Reanimated.View
            style={[
              StyleSheet.absoluteFillObject,
              {},
              animatedOverlayStyle, 
            ]}
          >
            <Pressable style={[StyleSheet.absoluteFillObject]}>
                
            </Pressable>
          </Reanimated.View>
          <Pressable
            style={[
              StyleSheet.absoluteFillObject,
              { backgroundColor: 'rgba(0, 0, 0, 0.5)' },
              animatedOverlayStyle, 
            ]}
            onPress={() =>
              enableBackdropClose && bottomSheetModalRef.current?.close()
            }
          />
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
        animationConfigs={{
          duration: 300,
        }}
        // animateOnMount={true}
        {...rest}
      >
        {renderContent}
      </BottomSheetModal>
    );
  },
);

BottomSheet.displayName = 'BottomSheet';

export default BottomSheet;
