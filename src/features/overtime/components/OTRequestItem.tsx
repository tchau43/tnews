import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTranslation } from 'react-i18next';
import type { OTRequest } from '../types';
import { Trash } from '@/assets/icons/svg/Trash';
import Pencil from '@/assets/icons/Pencil';
import { FontSize } from '@/theme/fonts';
import { useRouter } from 'expo-router';

interface OTRequestItemProps {
  item: OTRequest;
  onEdit?: (item: OTRequest) => void;
  onDelete?: (item: OTRequest) => void;
}

// Status configuration for colors and behavior
const getStatusConfig = (status: OTRequest['status']) => {
  const { colors } = useTheme();
  switch (status) {
    case 'pending':
      return {
        indicatorColor: colors.rank2,
        badgeColor: colors.palette.warning[25],
        showActions: true,
        showBadge: false,
      };
    case 'approved':
      return {
        indicatorColor: colors.palette.success[100],
        badgeColor: colors.palette.success[25],
        showActions: false,
        showBadge: true,
      };
    case 'rejected':
      return {
        indicatorColor: colors.palette.error[100],
        badgeColor: colors.palette.error[25],
        showActions: false,
        showBadge: true,
      };
    default:
      return {
        indicatorColor: colors.palette.warning[100],
        badgeColor: colors.palette.warning[25],
        showActions: false,
        showBadge: false,
      };
  }
};

export default function OTRequestItem({
  item,
  onEdit,
  onDelete,
}: OTRequestItemProps) {
  const { colors } = useTheme();
  const { t } = useTranslation('overtime');
  const statusConfig = getStatusConfig(item.status);
  const router = useRouter();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB');
  };

  const formatTime = (timeString: string) => {
    return timeString;
  };

  const getReviewerInfo = () => {
    if (item.status === 'approved' && item.approvedBy) {
      return `${t('approvedBy')} ${item.approvedBy}`;
    }
    if (item.status === 'rejected' && item.rejectedBy) {
      return `${t('rejectedBy')} ${item.rejectedBy}`;
    }
    return null;
  };

  return (
    <Box
      borderRadius={8}
      marginBottom={16}
      overflow='hidden'
      backgroundColor={colors.card}
      style={{
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
      }}
      border={1}
      borderColor={colors.border}
    >
      {/* Status indicator top border */}
      <Box
        height={8}
        width='100%'
        backgroundColor={statusConfig.indicatorColor}
        // border={8}
        // borderTop={0}
      />

      <Box padding={16} gap={12}>
        {/* Date and Time Row */}
        <Box
          flexDirection='row'
          justifyContent='space-between'
          alignItems='center'
          mb={statusConfig.showBadge ? 16 : 8}
        >
          <Box flex={1} gap={2}>
            <Box flex={1} flexDirection='row'>
              <Text
                fontSize={FontSize.MEDIUM}
                color={colors.textSecondary}
                style={{ marginBottom: 2, width: 40 }}
              >
                {t('date')}
              </Text>
              <Text
                fontSize={FontSize.MEDIUM}
                fontWeight='medium'
                color={colors.textSecondary}
              >
                {formatDate(item.date)}
              </Text>
            </Box>

            <Box flex={1} flexDirection='row'>
              <Text
                fontSize={FontSize.MEDIUM}
                color={colors.textSecondary}
                style={{ marginBottom: 2, width: 40 }}
              >
                {t('time')}
              </Text>
              <Text
                fontSize={FontSize.MEDIUM}
                fontWeight='medium'
                color={colors.textSecondary}
              >
                {formatTime(item.startTime)} - {formatTime(item.endTime)}
              </Text>
            </Box>
          </Box>

          {/* Action Icons (for pending only) */}
          {statusConfig.showActions && (
            <Box flexDirection='row' gap={12}>
              <TouchableOpacity
                onPress={() => {
                  // Navigate to edit screen with prefill params for pending items
                  if (item.status === 'pending') {
                    router.push({
                      pathname: '/(internal)/overtime/otRequest',
                      params: {
                        id: item.id,
                        date: (item as any).date ?? '',
                        startTime: (item as any).startTime ?? '',
                        endTime: (item as any).endTime ?? '',
                        reason: (item as any).reason ?? '',
                      },
                    });
                    return;
                  }
                  onEdit?.(item);
                }}
                style={styles.actionButton}
              >
                <Box
                  width={40}
                  height={40}
                  borderRadius={20}
                  backgroundColor='#F5F5F5'
                  borderWidth={1}
                  borderColor='#E0E0E0'
                  alignItems='center'
                  justifyContent='center'
                >
                  <Pencil />
                </Box>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => onDelete?.(item)}
                style={styles.actionButton}
              >
                <Box
                  width={40}
                  height={40}
                  borderRadius={20}
                  backgroundColor='#F5F5F5'
                  borderWidth={1}
                  borderColor='#E0E0E0'
                  alignItems='center'
                  justifyContent='center'
                >
                  <Trash size={20}/>
                </Box>
              </TouchableOpacity>
            </Box>
          )}

          {/* Status Badge (for approved/rejected only) */}
          {statusConfig.showBadge && (
            <Box alignItems='flex-end' marginBottom={12}>
              <Box
                borderRadius={999}
                backgroundColor={statusConfig.badgeColor}
                style={{
                  paddingHorizontal: 8,
                  paddingVertical: 4,
                }}
              >
                <Text fontSize={FontSize.SMALL} fontWeight='semibold' color={item.status === 'approved' ? colors.palette.success[200] : colors.palette.error[200]}>
                  {t(item.status)}
                </Text>
              </Box>
            </Box>
          )}
        </Box>

        {/* Reason Section */}
        <Box mb={getReviewerInfo() ? 16 : 0}>
          <Text
            fontSize={FontSize.MEDIUM}
            color={colors.textSecondary}
            style={{ marginBottom: 4 }}
          >
            {t('reason')}
          </Text>
          <Box
            borderRadius={8}
            padding={12}
            // minHeight={44}
            backgroundColor={colors.surface}
            borderColor={colors.border}
            borderWidth={1}
          >
            <Text
              fontSize={FontSize.MEDIUM}
              color={colors.text}
              style={{ lineHeight: 20 }}
            >
              {item.reason}
            </Text>
          </Box>
        </Box>

        {/* Reviewer Information (for approved/rejected) */}
        {getReviewerInfo() && (
          <Box>
            <Text fontSize={12} color={colors.textSecondary}>
              {getReviewerInfo()}
            </Text>
          </Box>
        )}
      </Box>
    </Box>
  );
}

const styles = StyleSheet.create({
  actionButton: {
    padding: 4,
  },
});
