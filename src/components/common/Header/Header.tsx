import React from 'react';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
import { GoBackButton } from './HeaderGoBack';
import { router } from 'expo-router';
import { useTheme } from '@react-navigation/native';

type HeaderProps = {
  title?: string;
  showBack?: boolean;
  showMore?: boolean;
};

export const Header: React.FC<HeaderProps> = ({
  title = 'Trending',
  showBack = true,
}) => {
  const { colors } = useTheme();
  return (
    <Box flexDirection='row' alignItems='center' height={56} backgroundColor={colors.surface}>
      <Box position='absolute' left={0} >
        {showBack && <GoBackButton size={24} onBack={() => router.back()} />}
      </Box>
      <Box flex={1} justifyContent='center' alignItems='center'>
        <Text numberOfLines={1} fontSize={18} fontWeight='semibold'>
          {title}
        </Text>
      </Box>
    </Box>
  );
};
