import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { Text } from '@/components/common/Text/Text';
import BlockSquare from '@/assets/icons/svg/BlockSquare';

type ErrorMessageProps = {
  visible: boolean;
  message: string;
};

const ErrorMessage = ({ visible, message }: ErrorMessageProps) => {
  const { colors } = useTheme();

  if (!visible) return null;

  return (
    <Box
      flexDirection='row'
      gap={8}
      alignItems='center'
      p={12}
      borderRadius={BorderRadius.SEMI_LARGE}
      backgroundColor={colors.errorInputBg}
      my={12}
    >
      <BlockSquare color={colors.error} size={FontSize.EXTRA_LARGE} />
      <Text
        style={{ flexShrink: 1 }}
        fontSize={FontSize.SMALL}
        color={colors.error}
        fontWeight='light'
      >
        {message}
      </Text>
    </Box>
  );
};

export default ErrorMessage;
