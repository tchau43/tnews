import React, { useMemo } from 'react';
import { Box } from '@/components/common/Layout/Box';
import type { Status } from '../types/types';
import { useTheme } from '@react-navigation/native';
import { BorderRadius } from '@/theme/borderRadius';
import { Text } from '@/components/common/Text/Text';
import { useTranslation } from 'react-i18next';
import { FontSize } from '@/theme/fonts';

const StatusLabel = ({ status }: { status: Status }) => {
  const { colors } = useTheme();
  const { t } = useTranslation('leaveRequest', { keyPrefix: 'historyScreen' });

  const colorMap = useMemo<Record<Status, { bg: string; text: string }>>(
    () => ({
      pending: {
        bg: colors.palette.warning[25],
        text: colors.palette.warning[200],
      },
      approved: {
        bg: colors.palette.success[25],
        text: colors.palette.success[200],
      },
      rejected: {
        bg: colors.palette.error[0],
        text: colors.palette.error[100],
      },
    }),
    [colors.palette],
  );

  const { bg, text } = colorMap[status];

  return (
    <Box
      bgColor={bg}
      px={8}
      py={3}
      borderRadius={BorderRadius.FULL}
      alignSelf='flex-start'
    >
      <Text color={text} fontSize={FontSize.SMALL} style={{ lineHeight: 18 }}>
        {t(`${status}`)}
      </Text>
    </Box>
  );
};

export default StatusLabel;
