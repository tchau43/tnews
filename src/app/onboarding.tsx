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
import {
  Animated,
  Dimensions,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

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
  const { setHasSeenOnboarding } = useDeviceStore();
  const [currentPage, setCurrentPage] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const isScrollingProgrammatically = useRef(false); 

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

      isScrollingProgrammatically.current = true;

      scrollViewRef.current?.scrollTo({
        x: nextPage * screenWidth,
        animated: true,
      });

      setCurrentPage(nextPage);

      setTimeout(() => {
        isScrollingProgrammatically.current = false;
      }, 400);
    } else {
      setHasSeenOnboarding(true);
      router.replace('/get-started');
    }
  };

  const handleSkip = () => {
    setHasSeenOnboarding(true);
    router.replace('/get-started');
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (isScrollingProgrammatically.current) {
      return;
    }

    const offsetX = event.nativeEvent.contentOffset.x;
    const page = Math.round(offsetX / screenWidth);

    if (page !== currentPage && page >= 0 && page < pages.length) {
      setCurrentPage(page);
    }
  };

  const renderPage = (item: any, index: number) => (
    <Box
      key={index}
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
        style={{ marginTop: 47, paddingHorizontal: 24 }}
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

  const ProgressBar = () => {
    return (
      <Box flex={1} flexDirection='row' gap={7} mt={60} px={24}>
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
                backgroundColor,
                marginHorizontal: 2,
              }}
            />
          );
        })}
      </Box>
    );
  };

  return (
    <Box flex={1} style={style.container} pb={bottom + 6}>
      <Box flexDirection='row' alignItems='center'>
        <Box flex={1}>
          <ProgressBar />
        </Box>
      </Box>

      <Box flexDirection='row' mt={24} px={24} justifyContent='flex-end'>
        <TouchableOpacity onPress={handleSkip}>
          <Text
            fontSize={FontSize.MEDIUM}
            fontWeight='bold'
            color={colors.primary}
          >
            {t('skip')}
          </Text>
        </TouchableOpacity>
      </Box>

      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        bounces={false}
        bouncesZoom={false}
        scrollEventThrottle={16}
        decelerationRate='fast'
        snapToAlignment='center'
        snapToInterval={screenWidth}
        disableIntervalMomentum={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          {
            useNativeDriver: false,
            listener: handleScroll,
          },
        )}
      >
        <Box flexDirection='row' flex={1}>
          {pages.map((item, index) => renderPage(item, index))}
        </Box>
      </ScrollView>

      <Box px={20}>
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
