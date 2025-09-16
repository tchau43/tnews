import React, { useMemo } from 'react';
import { ImageBackground } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import Button from '@/components/common/Button';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function GetStarted() {
  const router = useRouter();
  const { t } = useTranslation('common');
  const { t: tStarted } = useTranslation('getStarted');
  const { colors } = useTheme();

  const insets = useSafeAreaInsets();

  const bgTransform = useMemo(() => [{ scale: 1.4 }, { translateY: 30 }], []);

  return (
    <Box
      flex={1}
      bgColor={colors.background}
      pt={insets.top}
      pb={insets.bottom}
    >
      <ImageBackground
        accessible={false}
        importantForAccessibility='no-hide-descendants'
        source={require('../assets/images/get-started.jpg')}
        style={{
          flex: 1,
          transform: bgTransform,
        }}
        resizeMode='cover'
      />

      <Box
        backgroundColor={colors.background}
        borderTopLeftRadius={24}
        borderTopRightRadius={24}
        pt={40}
        px={24}
      >
        <Box>
          <Text
            fontSize={24}
            align='center'
            fontWeight='semibold'
            style={{
              marginBottom: 16,
            }}
          >
            {tStarted('title')}
          </Text>

          <Text fontSize={14} align='center'>
            {tStarted('description')}
          </Text>
        </Box>

        <Box mt={32}>
          <Button
            text={t('signin')}
            variant='primary'
            onPress={() => {
              router.replace('/(auth)/login');
            }}
            rounded
            textStyle={{
              paddingVertical: 4,
              fontSize: 16,
            }}
          />

          <Box mt={16}>
            <Button
              text={t('createAccount')}
              variant={'text'}
              onPress={() => {
                router.replace('/(auth)/register');
              }}
              rounded
              textStyle={{
                color: colors.primary,
                paddingVertical: 4,
                fontSize: 16,
              }}
            />
          </Box>

          <Box mt={8}>
            <Button
              text={t('maybeLater')}
              variant={'text'}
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
        <Box mb={20} px={20}>
          <Button
            text={t('createAccount')}
            variant={'text'}
            onPress={() => {
              router.push('/(auth)/register');
            }}
            rounded
            textStyle={{
              color: colors.primary,
              paddingVertical: 4,
              fontSize: 16,
            }}
          />
        </Box>
        <Box px={24}>
          <Button
            text={t('maybeLater')}
            variant={'text'}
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
    </Box>
  );
}
