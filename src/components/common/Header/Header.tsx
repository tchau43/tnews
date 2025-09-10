import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';
import { router } from 'expo-router';
import React from 'react';
import { GoBackButton } from './HeaderGoBack';
import { MoreButton } from './HeaderMoreButton';

type HeaderProps = {
  title?: string;
  showBack?: boolean;
  showMore?: boolean;
  onShow: (event: any) => void;
};

export const Header: React.FC<HeaderProps> = ({
  title = 'Trending',
  showBack = true,
  showMore = true,
  onShow,
}) => {
  const { colors } = useTheme();
  return (
    <Box
      flexDirection='row'
      alignItems='center'
      height={56}
      justifyContent='center'
      backgroundColor={colors.surface}
    >
      <Box position='absolute' left={0}>
        {showBack && <GoBackButton onBack={() => router.back()} />}
      </Box>
      <Box flex={1} justifyContent='center' alignItems='center'>
        <Text numberOfLines={1} fontSize={20} fontWeight='bold'>
          {title}
        </Text>
      </Box>
      <Box position='absolute' right={0}>
        {showMore && <MoreButton onPress={onShow} size={24} />}
      </Box>
    </Box>
  );
};
