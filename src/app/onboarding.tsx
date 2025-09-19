/* eslint-disable react-native/no-inline-styles */
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useDeviceStore } from '@/store/deviceStore';
import { style } from '@/theme/style';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Animated, Dimensions, FlatList, TouchableOpacity } from 'react-native';

import onboardingIcon1 from '@/assets/svg/onboardingIcon1';
import onboardingIcon2 from '@/assets/svg/onboardingIcon2';
import onboardingIcon3 from '@/assets/svg/onboardingIcon3';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontSize } from '@/theme/fonts';

const { width: screenWidth } = Dimensions.get('window');

export default function Onboarding() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useTranslation('onboarding');
  const { bottom } = useSafeAreaInsets();
  // If you have a custom type for translation keys, add "getStarted" to it.
  // Example: If you use a type/interface for keys, update it like below:

  // type OnboardingTranslationKeys =
  //   | "skip"
  //   | "continue"
  //   | "getStarted" // <-- Add this line
  //   | "page1.title"
  //   | "page1.description"
  //   | "page2.title"
  //   | "page2.description"
  //   | "page3.title"
  //   | "page3.description";
  const { setHasSeenOnboarding } = useDeviceStore();
  const [currentPage, setCurrentPage] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  const pages = [
    {
      image: onboardingIcon1,
      title: t('page1.title'),
      description: t('page1.description'),
    },
    {
      image: onboardingIcon2,
      title: t('page2.title'),
      description: t('page2.description'),
    },
    {
      image: onboardingIcon3,
      title: t('page3.title'),
      description: t('page3.description'),
    },
  ];

  const handleContinue = () => {
    if (currentPage < pages.length - 1) {
      const nextPage = currentPage + 1;
      flatListRef.current?.scrollToIndex({ index: nextPage, animated: true });
      setCurrentPage(nextPage);
    } else {
      router.replace('/get-started');
      setHasSeenOnboarding(true);
    }
  };

  const handleSkip = () => {
    router.replace('/get-started');
    setHasSeenOnboarding(true);
  };

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setCurrentPage(viewableItems[0].index);
    }
  }).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const renderItem = ({ item, index }: { item: any; index: number }) => (
    <Box
      width={screenWidth}
      flex={1}
      justifyContent='center'
      alignItems='center'
      px={20}
    >
      {React.createElement(item.image, {
        width: 300,
        height: 292.78,
      })}

      <Text
        fontSize={FontSize.TITLE}
        fontWeight='bold'
        align='center'
        style={{ marginTop: 47 }}
      >
        {item.title}
      </Text>

      <Text
        fontSize={FontSize.MEDIUM}
        align='center'
        style={{ marginTop: 16, paddingHorizontal: 24 }}
      >
        {item.description}
      </Text>
    </Box>
  );

  // Progress bar component với animation
  const ProgressBar = () => {
    return (
      <Box flex={1} flexDirection='row' mt={60} px={24}>
        {[0, 1, 2].map(index => {
          const inputRange = [
            (index - 1) * screenWidth,
            index * screenWidth,
            (index + 1) * screenWidth,
          ];

          const backgroundColor = scrollX.interpolate({
            inputRange,
            outputRange: [
              colors.palette.greyscale[100],
              colors.primary,
              colors.palette.greyscale[100],
            ],
            extrapolate: 'clamp',
          });

          return (
            <Animated.View
              key={index}
              style={{
                flex: 1,
                height: 4,
                borderRadius: 16,
                backgroundColor, // Sử dụng animated backgroundColor
                marginHorizontal: 2,
              }}
            />
          );
        })}
      </Box>
    );
  };

  return (
    <Box flex={1} style={style.container} pb={bottom}>
      <Box flexDirection='row' alignItems='center'>
        <Box flex={1}>
          <ProgressBar />
        </Box>
      </Box>

      <Box flexDirection='row' mt={24} px={24} justifyContent='flex-end'>
        <TouchableOpacity onPress={handleSkip}>
          <Text fontSize={FontSize.MEDIUM} color={colors.primary}>
            {t('skip')}
          </Text>
        </TouchableOpacity>
      </Box>

      <FlatList
        ref={flatListRef}
        data={pages}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, index) => index.toString()}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false },
        )}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        scrollEventThrottle={16}
      />

      <Box mt={76} px={20}>
        <Button
          text={t('continue')}
          variant='primary'
          onPress={handleContinue}
          rounded
          textStyle={{
            color: colors.palette.greyscale[0],
            paddingVertical: 4,
            fontSize: FontSize.LARGE,
          }}
        />
      </Box>
    </Box>
  );
}
