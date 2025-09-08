import { GoBackButton } from '@/components/common/Header/HeaderGoBack';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import React, { useRef, useState, useCallback } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StyleSheet, Dimensions, Animated, FlatList } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { ScreenItem } from '@/features/setup-account/components/ScreenItem';
import TopicsScreen from '@/features/setup-account/components/topic/Topic';
import { useTranslation } from 'react-i18next';

type Step = {
  key: string;
  title: string;
  subTitle: string;
  render: () => React.ReactNode;
  canContinue?: () => boolean;
};

export default function OnboardingPager() {
  const { colors } = useTheme();
  const { t } = useTranslation('setupAccount');

  const { width } = Dimensions.get('window');
  const { top } = useSafeAreaInsets();
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<FlatList<Step>>(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const progress = Animated.divide(scrollX, width);
  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 60 }).current;

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: any[] }) => {
      const activeIndex = viewableItems?.[0]?.index;
      if (typeof activeIndex === 'number') {
        setActiveIndex(activeIndex);
      }
    },
  ).current;

  const goBack = useCallback(() => {
    if (activeIndex > 0) {
      listRef.current?.scrollToIndex({
        index: activeIndex - 1,
        animated: true,
      });
    }
  }, [activeIndex]);

  const steps: Step[] = [
    {
      key: '1',
      title: 'Pick your interests',
      subTitle:
        'Choose your country to help us show news and content relevant to your region',
      render: () => <DemoStep onNext={goNext} />,
    },
    {
      key: '2',
      title: t('topics.title'),
      subTitle: t('topics.subTitle'),
      render: () => <TopicsScreen onNext={goNext} />,
    },
    {
      key: '3',
      title: 'All set!',
      subTitle:
        'Choose your country to help us show news and content relevant to your region',
      render: () => <DemoStep onNext={goNext} />,
    },
    {
      key: '4',
      title: 'All set!',
      subTitle:
        'Choose your country to help us show news and content relevant to your region',
      render: () => <DemoStep onNext={goNext} />,
    },
    {
      key: '5',
      title: 'All set!',
      subTitle:
        'Choose your country to help us show news and content relevant to your region',
      render: () => <DemoStep onNext={goNext} />,
    },
  ];

  const total = steps.length;

  const goNext = useCallback(() => {
    console.log('go next: ', activeIndex, total);
    if (activeIndex < total - 1) {
      listRef.current?.scrollToIndex({
        index: activeIndex + 1,
        animated: true,
      });
    } else {
      console.log('DONE');
    }
  }, [activeIndex, total]);

  const progressPct = progress.interpolate({
    inputRange: [0, total - 1],
    outputRange: [1 / total, 1],
    extrapolate: 'clamp',
  });

  return (
    <Box flex={1} paddingTop={top} backgroundColor={colors.surface}>
      <Box flexDirection='row' paddingTop={24}>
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
      <Box my={24} paddingX={24.5}>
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
        renderItem={({ item }) => <ScreenItem item={item} />}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false },
        )}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewConfig}
        scrollEventThrottle={16}
      />
    </Box>
  );
}

const DemoStep = ({ onNext }: { onNext: () => void }) => (
  <Box width='100vw'>
    <Text>You’re ready to go 🎉</Text>
  </Box>
);

const styles = StyleSheet.create({
  progressFill: {
    ...StyleSheet.absoluteFillObject,
    transform: [{ scaleX: 0 }],
    transformOrigin: 'left',
  },
});
