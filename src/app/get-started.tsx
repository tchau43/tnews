import React, { useMemo } from 'react';
import { ImageBackground } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import Button from '@/components/common/Button';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontSize } from '@/theme/fonts';

export default function GetStarted() {
  const router = useRouter();
  const { t } = useTranslation('common');
  const { t: tStarted } = useTranslation('getStarted');
  const { colors } = useTheme();

  const insets = useSafeAreaInsets();

  const bgTransform = useMemo(() => [{ scale: 1.55 }], []);

  return (
    <Box
      flex={1}
      bgColor={colors.background}
      // pt={insets.top}
      pb={insets.bottom + 6}
    >
      <ImageBackground
        source={require('../assets/images/get-started.jpg')}
        style={{ flex: 1 }}
        resizeMode='cover'
        imageStyle={{
          width: '150%',
          height: '150%',
          top: 0,
          position: 'absolute',
          left: '-25%', // 👈 dịch sang trái 25% để cân giữa
        }}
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
            fontSize={FontSize.TITLE}
            align='center'
            fontWeight='bold'
            style={{
              marginBottom: 16,
            }}
          >
            {tStarted('title')}
          </Text>

          <Text
            fontSize={FontSize.MEDIUM}
            align='center'
            color={colors.textSecondary}
          >
            {tStarted('description')}
          </Text>
        </Box>

        <Box mt={32}>
          <Button
            text={t('signin')}
            variant='primary'
            onPress={() => {
              router.push('/(auth)/login');
            }}
            rounded
            textStyle={{
              paddingVertical: 4,
              fontSize: FontSize.LARGE,
            }}
          />

          <Box mt={16}>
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
                fontSize: FontSize.LARGE,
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
                fontSize: FontSize.LARGE,
              }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
