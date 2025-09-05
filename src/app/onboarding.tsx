/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import Button from '@/components/common/Button';
import { style } from '@/theme/style';
import { useDeviceStore } from '@/store/deviceStore';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

import onboardingIcon1 from '@/assets/svg/onboardingIcon1';
import onboardingIcon2 from '@/assets/svg/onboardingIcon2';
import onboardingIcon3 from '@/assets/svg/onboardingIcon3';

export default function Onboarding() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t: tCommon } = useTranslation('common');
  const { t } = useTranslation('onboarding');
  const { setHasSeenOnboarding } = useDeviceStore();
  const [currentPage, setCurrentPage] = useState(1);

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
    if (currentPage < 3) {
      setCurrentPage(currentPage + 1);
    } else {
      router.replace('/get-started');
      setHasSeenOnboarding(true);
    }
  };

  const handleSkip = () => {
    router.replace('/get-started');
    setHasSeenOnboarding(true);
  };

  return (
    <SafeAreaView style={style.container}>
      <Box flexDirection="row" alignItems="center">
        <Box flex={1} flexDirection="row" mt={60} px={24}>
          {[1, 2, 3].map(index => (
            <Box
              key={index}
              flex={1}
              height={4}
              borderRadius={16}
              backgroundColor={
                index === currentPage
                  ? colors.primary
                  : colors.palette.greyscale[100]
              }
              mx={2}
            />
          ))}
        </Box>

        <TouchableOpacity
          style={{ position: 'absolute', top: 89, right: 24 }}
          onPress={handleSkip}
        >
          <Text fontSize={14} color={colors.primary}>
            {tCommon('skip')}
          </Text>
        </TouchableOpacity>
      </Box>
      <Box flex={1} justifyContent="center" alignItems="center" px={20}>
        {React.createElement(pages[currentPage - 1].image, {
          width: 300,
          height: 292.78,
        })}

        <Text
          fontSize={24}
          fontWeight="bold"
          align="center"
          style={{ marginTop: 47 }}
        >
          {pages[currentPage - 1].title}
        </Text>

        <Text
          fontSize={14}
          align="center"
          style={{ marginTop: 16, paddingHorizontal: 24 }}
        >
          {pages[currentPage - 1].description}
        </Text>
      </Box>

      <Box mt={76} px={20}>
        <Button
          text={tCommon('continue')}
          variant="primary"
          onPress={handleContinue}
          rounded
          textStyle={{
            color: colors.palette.greyscale[0],
            paddingVertical: 4,
            fontSize: 16,
          }}
        />
      </Box>
    </SafeAreaView>
  );
}
