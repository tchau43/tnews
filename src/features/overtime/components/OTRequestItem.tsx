import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTranslation } from 'react-i18next';
import type { OTRequest } from '../types';

// Icons
import Trash05 from '@/assets/icons/svg/Trash05';

interface OTRequestItemProps {
  item: OTRequest;
  onEdit?: (item: OTRequest) => void;
  onDelete?: (item: OTRequest) => void;
}

// Status configuration for colors and behavior
const getStatusConfig = (status: OTRequest['status']) => {
  switch (status) {
    case 'pending':
      return {
        indicatorColor: '#FF8C42',
        badgeColor: '#FF8C42',
        showActions: true,
        showBadge: false,
      };
    case 'approved':
      return {
        indicatorColor: '#22C55E',
        badgeColor: '#22C55E',
        showActions: false,
        showBadge: true,
      };
    case 'rejected':
      return {
        indicatorColor: '#EF4444',
        badgeColor: '#EF4444',
        showActions: false,
        showBadge: true,
      };
    default:
      return {
        indicatorColor: '#FF8C42',
        badgeColor: '#FF8C42',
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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB'); // Format: DD/MM/YYYY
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
    <Box style={[styles.container, { backgroundColor: colors.card }]}>
      {/* Status indicator top border */}
      <Box
        style={[
          styles.topIndicator,
          { backgroundColor: statusConfig.indicatorColor },
        ]}
      />

      <Box style={styles.content}>
        {/* Status Badge (for approved/rejected only) */}
        {statusConfig.showBadge && (
          <Box style={styles.statusSection}>
            <Box
              style={[
                styles.statusBadge,
                { backgroundColor: statusConfig.badgeColor },
              ]}
            >
              <Text fontSize={12} fontWeight='semibold' color='#FFFFFF'>
                {t(item.status)}
              </Text>
            </Box>
          </Box>
        )}

        {/* Date and Time Row */}
        <Box
          flexDirection='row'
          justifyContent='space-between'
          alignItems='center'
          mb={statusConfig.showBadge ? 16 : 8}
        >
          <Box flexDirection='row' flex={1}>
            <Box flex={1}>
              <Text
                fontSize={12}
                color={colors.textSecondary}
                style={{ marginBottom: 2 }}
              >
                {t('date')}
              </Text>
              <Text fontSize={14} fontWeight='medium' color={colors.text}>
                {formatDate(item.date)}
              </Text>
            </Box>

            <Box flex={1}>
              <Text
                fontSize={12}
                color={colors.textSecondary}
                style={{ marginBottom: 2 }}
              >
                {t('time')}
              </Text>
              <Text fontSize={14} fontWeight='medium' color={colors.text}>
                {formatTime(item.startTime)} - {formatTime(item.endTime)}
              </Text>
            </Box>
          </Box>

          {/* Action Icons (for pending only) */}
          {statusConfig.showActions && (
            <Box flexDirection='row' gap={12}>
              <TouchableOpacity
                onPress={() => onEdit?.(item)}
                style={styles.actionButton}
              >
                <Text fontSize={16} color={colors.textSecondary}>
                  ✏️
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => onDelete?.(item)}
                style={styles.actionButton}
              >
                <Trash05 size={20} color={colors.error} />
              </TouchableOpacity>
            </Box>
          )}
        </Box>

        {/* Reason Section */}
        <Box mb={getReviewerInfo() ? 16 : 0}>
          <Text
            fontSize={12}
            color={colors.textSecondary}
            style={{ marginBottom: 4 }}
          >
            {t('reason')}
          </Text>
          <Box
            style={[styles.reasonBox, { backgroundColor: colors.background }]}
          >
            <Text fontSize={14} color={colors.text} style={styles.reasonText}>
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
  container: {
    borderRadius: 8,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  topIndicator: {
    height: 4,
    width: '100%',
  },
  content: {
    padding: 16,
  },
  statusSection: {
    alignItems: 'flex-end',
    marginBottom: 12,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  actionButton: {
    padding: 4,
  },
  reasonBox: {
    borderRadius: 8,
    padding: 12,
    minHeight: 44,
  },
  reasonText: {
    lineHeight: 20,
  },
});
