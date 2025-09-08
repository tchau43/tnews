// src/components/common/Header.tsx
import React from 'react';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@react-navigation/native';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
import { GoBackButton } from './HeaderGoBack';
import { MoreButton } from './HeaderMoreButton';

type HeaderProps = {
  title?: string;
  onBack?: () => void;
  onMorePress?: () => void;
  showBack?: boolean;
  showMore?: boolean;
  rightSlot?: React.ReactNode;
  leftSlot?: React.ReactNode;
};

export const Header: React.FC<HeaderProps> = ({
  title = 'Trending',
  showBack = true,
  showMore = true,
  rightSlot,
  leftSlot,
}) => {
  const { top } = useSafeAreaInsets();
  return (
    <Box flexDirection='row' alignItems='center' height={56}>
      <Box>{leftSlot ?? (showBack && <GoBackButton />)}</Box>
      <Box flex={1} justifyContent='center' alignItems='center'>
        <Text numberOfLines={1} fontSize={18} fontWeight='semibold'>
          {title}
        </Text>
      </Box>
      <Box>{rightSlot ?? (showMore && <MoreButton />)}</Box>
    </Box>
  );
};
