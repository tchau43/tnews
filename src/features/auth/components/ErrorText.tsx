import React from 'react';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import ErrorIcon from '@/assets/svg/ErrorIcon';

interface ErrorTextProps {
  children?: string;
  fontSize?: number;
  iconSize?: number;
}

export function ErrorText({ children, fontSize = 14 }: ErrorTextProps) {
  const { colors } = useTheme();

  return (
    <Box
      flexDirection='row'
      alignItems='center'
      position='relative'
      gap={6}
    >
      <Box>
        <ErrorIcon />
      </Box>
      <Text fontSize={fontSize} color={colors.error}>
        {children}
      </Text>
    </Box>
  );
}
