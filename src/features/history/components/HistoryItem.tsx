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
        return { bg: colors.errorInputBg, text: colors.error }; 
      case 'morning':
        return { bg: colors.palette.sky[0], text: colors.palette.sky[100] };
      case 'afternoon':
        return { bg: colors.palette.warning[0], text: colors.palette.warning[100] }; 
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
    }
  };

  const statusColor = getStatusColor(item.status);
  const statusText = getStatusText(item.status);

  return (
    <Box
      paddingY={8}
      paddingX={16}
      marginX={24}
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
        <Box flex={1} gap={4}>
          <Text
            style={{
              fontSize: FontSize.MEDIUM,
              fontWeight: '500',
              color: colors.text,
              height: 23,
            }}
          >
            {item.date}
          </Text>
          <Text
            style={{
              fontSize: FontSize.MEDIUM,
              fontWeight: '400',
              color: colors.textSecondary,
              height: 23,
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
              height={23}
              borderRadius={16}
              backgroundColor={colors.errorInputBg}
              alignSelf='flex-end'
              justifyContent='center'
            >
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: '500',
                  color: colors.error,
                }}
              >
                Leave request
              </Text>
            </Box>
          )}

          {statusText && (
            <Box
              px={12}
              height={23}
              borderRadius={16}
              backgroundColor={statusColor?.bg}
              alignSelf='flex-end'
              justifyContent='center'
            >
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: '500',
                  color: statusColor?.text,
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
