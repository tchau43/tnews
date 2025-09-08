import { GoBackButton } from '@/components/common/Header/HeaderGoBack';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import React, { useMemo, useRef, useState, useCallback } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  View,
  StyleSheet,
  Pressable,
  LayoutChangeEvent,
  Dimensions,
  Animated,
  FlatList,
  ListRenderItemInfo,
} from 'react-native';
import { useTheme } from '@react-navigation/native';
import { ScreenItem } from '@/features/setup-account/components/ScreenItem';

type Step = {
  key: string;
  title: string;
  subTitle: string;
  render: () => React.ReactNode;
  canContinue?: () => boolean;
};

export default function OnboardingPager() {
  const steps: Step[] = useMemo(
    () => [
      {
        key: '1',
        title: 'Pick your interests',
        subTitle:
          'Choose your country to help us show news and content relevant to your region',
        render: () => <DemoStep />,
      },
      {
        key: '2',
        title: 'Pick your interests',
        subTitle:
          'Choose your country to help us show news and content relevant to your region',
        render: () => <DemoStep />,
      },
      {
        key: '3',
        title: 'All set!',
        subTitle:
          'Choose your country to help us show news and content relevant to your region',
        render: () => <DemoStep />,
      },
      {
        key: '4',
        title: 'All set!',
        subTitle:
          'Choose your country to help us show news and content relevant to your region',
        render: () => <DemoStep />,
      },
      {
        key: '5',
        title: 'All set!',
        subTitle:
          'Choose your country to help us show news and content relevant to your region',
        render: () => <DemoStep />,
      },
    ],
    [],
  );

  const total = steps.length;
  const { colors } = useTheme();

  const [w] = useState(Dimensions.get('window').width);
  const { top } = useSafeAreaInsets();

  const listRef = useRef<FlatList<Step>>(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const [index, setIndex] = useState(0);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: any[] }) => {
      if (viewableItems?.[0]?.index !== null) setIndex(viewableItems[0].index);
    },
  ).current;
  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 60 }).current;

  const goNext = useCallback(() => {
    if (index < total - 1) {
      listRef.current?.scrollToIndex({ index: index + 1, animated: true });
    } else {
      console.log('DONE');
    }
  }, [index, total]);

  const goBack = useCallback(() => {
    if (index > 0) {
      listRef.current?.scrollToIndex({ index: index - 1, animated: true });
    }
  }, [index]);

  const progress = Animated.divide(scrollX, w);
  const progressPct = progress.interpolate({
    inputRange: [0, total - 1],
    outputRange: [1 / total, 1],
    extrapolate: 'clamp',
  });

  const renderItem = ({ item }: ListRenderItemInfo<Step>) => (
    <ScreenItem item={item} onBack={goBack} onNext={goNext}  />
  );

  return (
    <Box flex={1} paddingTop={top} backgroundColor={colors.surface}>
      <Box flexDirection='row' paddingTop={13}>
        <Box flex={1} height={4} backgroundColor={colors.border}>
          <Animated.View
            style={[
              styles.progressFill,
              {
                transform: [{ scaleX: progressPct }],
                backgroundColor: colors.primary,
              },
            ]}
          />
        </Box>
      </Box>
      <Box my={24} paddingX={24}>
        <GoBackButton onBack={goBack} />
      </Box>

      <Animated.FlatList
        ref={listRef}
        data={steps}
        keyExtractor={s => s.key}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        renderItem={renderItem}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          {
            useNativeDriver: false,
          },
        )}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewConfig}
        scrollEventThrottle={16}
      />
    </Box>
  );
}

const DemoStep = () => (
  <View>
    <Text>You’re ready to go 🎉</Text>
  </View>
);

const styles = StyleSheet.create({
  progressFill: {
    ...StyleSheet.absoluteFillObject,
    transform: [{ scaleX: 0 }],
    transformOrigin: 'left',
  },
});
