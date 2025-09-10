import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTranslation } from 'react-i18next';
import type { OTRequest } from '../types';

// Icons
import Trash05 from '@/assets/icons/svg/Trash05';

interface PendingItemProps {
  item: OTRequest;
  onEdit?: (item: OTRequest) => void;
  onDelete?: (item: OTRequest) => void;
}

export default function PendingItem({
  item,
  onEdit,
  onDelete,
}: PendingItemProps) {
  const { colors } = useTheme();
  const { t } = useTranslation('overtime');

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
      {/* Orange top border indicator */}
      <Box style={[styles.topIndicator, { backgroundColor: '#FF8C42' }]} />

      <Box style={styles.content}>
        {/* Date and Time Row */}
        <Box
          flexDirection='row'
          justifyContent='space-between'
          alignItems='center'
          mb={8}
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

          {/* Action Icons */}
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
        </Box>

        {/* Reason Section */}
        <Box>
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
