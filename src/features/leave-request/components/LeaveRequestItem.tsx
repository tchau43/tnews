import React from 'react';
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import type { ILeaveRequest } from '../types/types';
import DeleteButton from './DeleteButton';
import DurationLabel from './DurationLabel';
import StatusLabel from './StatusLabel';
import PenLinearIcon from '@/assets/icons/PenLinearIcon';

const LeaveRequestItem = ({ item }: { item: ILeaveRequest }) => {
  const { colors } = useTheme();
  const { t } = useTranslation('leaveRequest');

  const renderStatusLabel = () => {
    switch (item.status) {
      case 'pending':
        return (
          <Box flexDirection='row' gap={8}>
            <Button
              variant='tertiary'
              icon={<PenLinearIcon />}
              contentStyle={{
                borderWidth: 1,
                borderColor: '#EFEFEF',
                backgroundColor: colors.palette.orange[6],
              }}
            />

            <DeleteButton onDelete={() => {}} />
          </Box>
        );
      default:
        return <StatusLabel status={item.status} />;
    }
  };

  return (
    <Box borderRadius={12} border={1} borderColor={colors.border}>
      <Box
        h={8}
        borderTopRadius={12}
        bgColor={
          item.status === 'pending'
            ? colors.palette.warning[100]
            : item.status === 'approved'
              ? colors.palette.success[100]
              : colors.palette.error[100]
        }
      />

      <Box p={12}>
        <Box flexDirection='row' justifyContent='space-between'>
          <Box>
            <DurationLabel duration={item.duration} />

            <Text
              fontSize={FontSize.MEDIUM}
              fontWeight='medium'
              color={'#6B6B6B'}
              style={{ marginTop: 6 }}
            >
              {`${item.startTime} - ${item.endTime}`}
            </Text>
          </Box>
          {renderStatusLabel()}
        </Box>
        <Box mt={12}>
          <Text
            fontSize={FontSize.MEDIUM}
            fontWeight='medium'
            color={'#999999'}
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
            <Text fontSize={FontSize.LARGE} color={'#120F0D'}>
              {item.reason}
            </Text>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default LeaveRequestItem;
