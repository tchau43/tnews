import React from 'react';
import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTranslation } from 'react-i18next';
import type { OTRequest } from '../types';

interface ApprovedItemProps {
  item: OTRequest;
}

export default function ApprovedItem({ item }: ApprovedItemProps) {
  const { colors } = useTheme();
  const { t } = useTranslation('overtime');

  console.log('ApprovedItem rendering with item:', item);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB'); // Format: DD/MM/YYYY
  };

  const formatTime = (timeString: string) => {
    // Assuming timeString is in format "HH:MM"
    return timeString;
  };

  return (
    <Box style={[styles.container, { backgroundColor: colors.card }]}>
      {/* Green top border indicator for approved */}
      <Box style={[styles.topIndicator, { backgroundColor: '#22C55E' }]} />

      <Box style={styles.content}>
        {/* Status Badge */}
        <Box style={styles.statusSection}>
          <Box style={[styles.statusBadge, { backgroundColor: '#22C55E' }]}>
            <Text fontSize={12} fontWeight='semibold' color='#FFFFFF'>
              {t('approved')}
            </Text>
          </Box>
        </Box>

        {/* Date and Time Row */}
        <Box
          flexDirection='row'
          justifyContent='space-between'
          alignItems='center'
          mb={16}
        >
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

        {/* Reason Section */}
        <Box mb={16}>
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

        {/* Approved By Section */}
        {item.approvedBy && (
          <Box>
            <Text fontSize={12} color={colors.textSecondary}>
              {t('approvedBy')} {item.approvedBy}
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
  reasonBox: {
    borderRadius: 8,
    padding: 12,
    minHeight: 44,
  },
  reasonText: {
    lineHeight: 20,
  },
});
