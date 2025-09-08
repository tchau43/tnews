import React from 'react';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
import { GoBackButton } from './HeaderGoBack';
import { MoreButton } from './HeaderMoreButton';

type HeaderProps = {
  title?: string;
  showBack?: boolean;
  showMore?: boolean;
};

export const Header: React.FC<HeaderProps> = ({
  title = 'Trending',
  showBack = true,
  showMore = true,
}) => {
  return (
    <Box flexDirection='row' alignItems='center' height={56} paddingX={24}>
      <Box position='absolute' left={24}>
        {showBack && <GoBackButton />}
      </Box>
      <Box flex={1} justifyContent='center' alignItems='center'>
        <Text numberOfLines={1} fontSize={18} fontWeight='semibold'>
          {title}
        </Text>
      </Box>
      <Box position='absolute' right={24}>
        {showMore && <MoreButton />}
      </Box>
    </Box>
  );
};
