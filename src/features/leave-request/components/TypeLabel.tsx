import React, { useMemo } from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import type { LeaveType } from '../types/types';

const TypeLabel = ({ type }: { type: LeaveType }) => {
  const { colors } = useTheme();
  const { t } = useTranslation('leaveRequest', { keyPrefix: 'historyScreen' });

  const colorMap = useMemo<Record<LeaveType, { bg: string; text: string }>>(
    () => ({
      morning: {
        bg: colors.palette.sky[0],
        text: colors.palette.sky[100],
      },
      afternoon: {
        bg: colors.palette.warning[0],
        text: colors.palette.warning[100],
      },
      all_day: {
        bg: colors.palette.error[0],
        text: colors.palette.error[100],
      },
    }),
    [colors.palette],
  );

  const { bg, text } = colorMap[type];

  return (
    <Box
      bgColor={bg}
      px={8}
      py={3}
      borderRadius={BorderRadius.FULL}
      alignSelf='flex-start'
    >
      <Text color={text} fontSize={FontSize.SMALL}>
        {t(`types.${type}`)}
      </Text>
    </Box>
  );
};

export default TypeLabel;
