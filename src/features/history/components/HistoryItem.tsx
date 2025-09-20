import React from 'react';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
import { useTheme } from '@react-navigation/native';
import { HistoryItem as HistoryItemType } from '../types';
import { FontSize } from '@/theme/fonts';

interface HistoryItemProps {
  item: HistoryItemType;
}

export const HistoryItem: React.FC<HistoryItemProps> = ({ item }) => {
  const { colors } = useTheme();

  const getStatusColor = (status: string | null) => {
    switch (status) {
      case 'all_day':
        return { bg: '#FDF2F8', text: '#BE185D' }; // Light pink
      case 'morning':
        return { bg: '#EFF6FF', text: '#2563EB' }; // Light blue
      case 'afternoon':
        return { bg: '#FEF3C7', text: '#D97706' }; // Light orange
      default:
        return { bg: '#F3F4F6', text: '#6B7280' }; // Light gray
    }
  };

  const getStatusText = (status: string | null) => {
    switch (status) {
      case 'all_day':
        return 'All day';
      case 'morning':
        return 'Morning';
      case 'afternoon':
        return 'Afternoon';
      default:
        return '';
    }
  };

  const statusColor = getStatusColor(item.status);
  const statusText = getStatusText(item.status);

  return (
    <Box
      padding={16}
      mx={16}
      my={4}
      borderRadius={12}
      borderWidth={1}
      borderColor={colors.border}
      backgroundColor={colors.background}
    >
      <Box
        flexDirection='row'
        justifyContent='space-between'
        alignItems='flex-start'
      >
        {/* Left side - Date and Time */}
        <Box flex={1}>
          <Text
            style={{
              fontSize: FontSize.MEDIUM,
              fontWeight: '500',
              marginBottom: 4,
              color: colors.text,
            }}
          >
            {item.date}
          </Text>
          <Text
            style={{
              fontSize: FontSize.MEDIUM,
              fontWeight: '400',
              opacity: 0.7,
              color: colors.textSecondary,
            }}
          >
            {item.time}
          </Text>
        </Box>

        {/* Right side - Status tags */}
        <Box alignItems='flex-end' gap={4}>
          {item.type === 'leave_request' && (
            <Box
              px={12}
              py={6}
              borderRadius={16}
              backgroundColor='#FDF2F8'
              alignSelf='flex-start'
            >
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: '500',
                  color: '#BE185D',
                }}
              >
                Leave request
              </Text>
            </Box>
          )}

          {statusText && (
            <Box
              px={12}
              py={6}
              borderRadius={16}
              backgroundColor={statusColor.bg}
              alignSelf='flex-start'
            >
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: '500',
                  color: statusColor.text,
                }}
              >
                {statusText}
              </Text>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
};
