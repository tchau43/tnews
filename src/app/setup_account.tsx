import { GoBackButton } from '@/components/common/Header/HeaderGoBack';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import React, { useRef, useState, useCallback, useMemo } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StyleSheet, Animated, useWindowDimensions } from 'react-native';
import type { FlatList, ViewToken } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { ScreenItem } from '@/features/setup-account/components/ScreenItem';
import TopicsScreen from '@/features/setup-account/components/topic/Topic';
import { useTranslation } from 'react-i18next';
import type { Step } from '@/features/setup-account/types/setup-account';
import Country from '@/features/setup-account/components/country/Country';
import EnableNotifications from '@/features/setup-account/components/enableNotifications/EnableNotifications';
import PublisherScreen from '@/features/setup-account/components/publisher/Publisher';

export default function OnboardingPager() {
  const { colors } = useTheme();
  const { t } = useTranslation('setupAccount');

  const { width } = useWindowDimensions();
  const { top } = useSafeAreaInsets();
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<FlatList<Step>>(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const progress = Animated.divide(scrollX, width);
  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 60 }).current;

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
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

  const goNext = useCallback(() => {
    if (activeIndex < total - 1) {
      listRef.current?.scrollToIndex({
        index: activeIndex + 1,
        animated: true,
      });
    }
  }, [activeIndex]);

  const steps: Step[] = useMemo(
    () => [
      {
        key: '1',
        render: () => <Country onNext={goNext} />,
      },
      {
        key: '2',
        title: t('topics.title'),
        subTitle: t('topics.subTitle'),
        render: () => <TopicsScreen onNext={goNext} />,
      },
      {
        key: '3',
        title: 'Follow some official publisher',
        subTitle:
          'Stay updated by following trusted publishers and news sources.',
        render: () => <PublisherScreen onNext={goNext} />,
      },
      {
        key: '4',
        title: t('enableNotifications.title'),
        subTitle: t('enableNotifications.subTitle'),
        render: () => <EnableNotifications onNext={goNext} />,
      },
      {
        key: '5',
        title: 'All set!',
        subTitle:
          'Choose your country to help us show news and content relevant to your region',
        render: () => <DemoStep onNext={goNext} />,
      },
    ],
    [goNext, t],
  );

  const total = steps.length;

  const progressWidth = progress.interpolate({
    inputRange: [0, total - 1],
    outputRange: [width / total, width],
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
                width: progressWidth,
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
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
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
  <Box width='100%'>
    <Text>You’re ready to go 🎉</Text>
  </Box>
);

const styles = StyleSheet.create({
  progressFill: {
    height: '100%',
  },
});
