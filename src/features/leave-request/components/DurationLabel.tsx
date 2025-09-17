import React, { useMemo } from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import type { Duration } from '../types/types';

const DurationLabel = ({ duration }: { duration: Duration }) => {
  const { colors } = useTheme();
  const { t } = useTranslation('leaveRequest', { keyPrefix: 'historyScreen' });

  const colorMap = useMemo<Record<Duration, { bg: string; text: string }>>(
    () => ({
      morning: {
        bg: colors.palette.sky[0],
        text: colors.palette.sky[100],
      },
      afternoon: {
        bg: colors.palette.warning[0],
        text: colors.palette.warning[100],
      },
      allDay: {
        bg: colors.palette.error[0],
        text: colors.palette.error[100],
      },
    }),
    [colors.palette],
  );

  const { bg, text } = colorMap[duration];

  return (
    <Box
      bgColor={bg}
      px={8}
      py={3}
      borderRadius={BorderRadius.FULL}
      alignSelf='flex-start'
    >
      <Text color={text} fontSize={FontSize.SMALL}>
        {t(`${duration}`)}
      </Text>
    </Box>
  );
};

export default DurationLabel;
