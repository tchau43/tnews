import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { Status, type LeaveRequest } from '../types';
import ActionBar from './ActionBar';
import TypeLabel from './TypeLabel';
import dayjs from 'dayjs';

const LeaveRequestItem = ({ item }: { item: LeaveRequest }) => {
  const { colors } = useTheme();
  const { t } = useTranslation('leaveRequest');

  return (
    <Box borderRadius={12} border={1} borderColor={colors.border}>
      <Box
        h={8}
        borderTopRadius={12}
        bgColor={
          item.status === Status.PENDING
            ? colors.palette.warning[100]
            : item.status === Status.APPROVED
              ? colors.palette.success[100]
              : colors.palette.error[100]
        }
      />

      <Box p={12}>
        <Box flexDirection='row' justifyContent='space-between'>
          <Box>
            <TypeLabel type={item.type} />

            <Text
              fontSize={FontSize.MEDIUM}
              fontWeight='medium'
              color={colors.palette.neutral[2]}
              style={{ marginTop: 6 }}
            >
              {`${dayjs(item.validFrom).format('DD/MM/YYYY')} - ${dayjs(item.validTo).format('DD/MM/YYYY')}`}
            </Text>
          </Box>

          <ActionBar item={item} />
        </Box>
        <Box mt={12}>
          <Text
            fontSize={FontSize.MEDIUM}
            fontWeight='medium'
            color={colors.palette.neutral[3]}
          >
            {t('historyScreen.reason')}
          </Text>

          <Box
            mt={4}
            px={12}
            py={10}
            borderRadius={10}
            borderWidth={1}
            borderColor={colors.border}
            bgColor={colors.surface}
          >
            <Text
              fontSize={FontSize.LARGE}
              color={colors.palette.neutral[1]}
              style={{ lineHeight: 26 }}
            >
              {item.reason}
            </Text>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default LeaveRequestItem;
