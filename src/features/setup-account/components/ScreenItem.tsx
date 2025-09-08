import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import Button from '@/components/common/Button';
import { Step } from '@/app/setup_account';
import { Dimensions } from 'react-native';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';

export function ScreenItem({ item }: { item: Step }) {
  const { colors: themeColors } = useTheme();
  const { width } = Dimensions.get('window');

  return (
    <Box width={width} paddingX={24.5}>
      <Text fontWeight='semibold' fontSize={24}>
        {item.title}
      </Text>
      <Text
        style={{ flexWrap: 'wrap', marginTop: 4 }}
        fontSize={FontSize.MEDIUM}
        color={themeColors.textSecondary}
      >
        {item.subTitle}
      </Text>
      <Box flex={1}>{item.render()}</Box>
    </Box>
  );
}
