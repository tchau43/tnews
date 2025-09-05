/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react-native/no-color-literals */
import React from 'react';
import { ImageBackground, SafeAreaView } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import Button from '@/components/common/Button';
import { useTranslation } from 'react-i18next';

export default function GetStarted() {
  const router = useRouter();
  const { t } = useTranslation('getStarted');
  const { colors } = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ImageBackground
        source={require('../assets/images/get-started.jpg')}
        style={{ flex: 1, transform: [{ scale: 1.25 }] }}
        resizeMode="cover"
      />

      <Box
        backgroundColor={colors.background}
        borderTopLeftRadius={24}
        borderTopRightRadius={24}
        pt={40}
        pb={60}
        mt={-20}
      >
        <Box mb={16} px={24}>
          <Text
            fontSize={24}
            align="center"
            fontWeight="semibold"
            style={{
            marginBottom: 16,
          }}
        >
          {t('title')}
        </Text>
      </Box>
      <Box mb={32}>
        <Text
          fontSize={14}
          align="center"
        >
          {t('description')}
        </Text>
      </Box>
        <Box mb={20} px={20}>
          <Button
            text="Sign In"
            variant="primary"
            onPress={() => {
              router.push('/(auth)/login');
            }}
            rounded
            textStyle={{
              color: colors.palette.greyscale[0],
              paddingVertical: 4,
              fontSize: 16,
            }}
          />
        </Box>
        <Box mb={20} px={20}>
          <Button
            text="Create an Account"
            variant={'secondary'}
            onPress={() => {
              // setHasSeenOnboarding(true);
              // router.replace("/login");
            }}
            rounded
            textStyle={{
              color: colors.primary,
              paddingVertical: 4,
              fontSize: 16,
            }}
          />
        </Box>
        <Box mb={13.5} px={24}>
          <Button
            text="Maybe later"
            variant={'secondary'}
            onPress={() => {
              router.replace('/(tabs)');
            }}
            rounded
            textStyle={{
              color: colors.primary,
              paddingVertical: 4,
              fontSize: 16,
            }}
          />
        </Box>
      </Box>
    </SafeAreaView>
  );
}
