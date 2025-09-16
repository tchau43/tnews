import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useWindowDimensions } from 'react-native';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import type { Step } from '../types/setup-account';
import { GoBackButton } from '@/components/common/Header/HeaderGoBack';
import { goBack } from 'expo-router/build/global-state/routing';

export function ScreenItem({ item }: { item: Step }) {
  const { colors: themeColors } = useTheme();
  const { width } = useWindowDimensions();

  return (
    <Box width={width} paddingX={24}>
      <Box my={24}>
        {Number(item.key) !== 1 && <GoBackButton onBack={goBack} />}
      </Box>

      {item?.title && (
        <Text fontWeight='semibold' fontSize={24}>
          {item.title}
        </Text>
      )}
      {item?.subTitle && (
        <Text
          style={{ marginTop: 4 }}
          fontSize={FontSize.MEDIUM}
          color={themeColors.textSecondary}
        >
          {item.subTitle}
        </Text>
      )}

      <Box flex={1}>
        <item.render />
      </Box>
    </Box>
  );
}
