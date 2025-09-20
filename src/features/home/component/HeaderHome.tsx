import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';
import NotificationIcon from '@/assets/icons/NotificationIcon';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { getGreetingByTime } from '@/utils/date';
import { useTranslation } from 'react-i18next';
import { FontSize } from '@/theme/fonts';
import { useRouter } from 'expo-router';

type HeaderProps = {
  onPressNotification?: () => void;
  hasNotification?: boolean;
};

export const HeaderHome: React.FC<HeaderProps> = () => {
  const { colors } = useTheme();
  const { user } = useAuth();
  const { t } = useTranslation('home');
  const router = useRouter();

  return (
    <Box
      flexDirection='row'
      justifyContent='space-between'
      alignItems='center'
      paddingTop={10}
      mb={5}
    >
      <Box>
        <Text
          fontSize={FontSize.EXTRA_EXTRA_LARGE}
          fontWeight='semibold'
          color={colors.text}
        >
          {t(getGreetingByTime())}
        </Text>
        {user?.name && (
          <Text
            fontSize={FontSize.MEDIUM}
            fontWeight='normal'
            color={colors.textSecondary}
          >
            {user.name}
          </Text>
        )}
      </Box>
      {user && (
        <Box
          onPress={() => router.push('/notification')}
          accessibilityRole='button'
          accessibilityLabel='Notifications'
          accessibilityHint='Opens notifications'
          position='relative'
          p={10}
          backgroundColor={colors.card}
          borderRadius={50}
        >
          <NotificationIcon color={colors.text} size={25} />
          <Box
            backgroundColor={colors.error}
            height={10}
            width={10}
            position='absolute'
            top={8}
            right={5}
            borderRadius={10}
          />
        </Box>
      )}
    </Box>
  );
};
