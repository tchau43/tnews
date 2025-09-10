import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTranslation } from 'react-i18next';
import type { OTStatus } from '../types';

interface StatusTabBarProps {
  selectedStatus: OTStatus;
  onStatusChange: (status: OTStatus) => void;
  statusCounts?: Record<OTStatus, number>;
  style?: object;
}

export default function StatusTabBar({
  selectedStatus,
  onStatusChange,
  statusCounts = { pending: 0, approved: 0, rejected: 0 },
  style,
}: StatusTabBarProps) {
  const { colors } = useTheme();
  const { t } = useTranslation('overtime');

  const tabs = [
    { key: 'pending' as OTStatus, label: t('pending') },
    { key: 'approved' as OTStatus, label: t('approved') },
    { key: 'rejected' as OTStatus, label: t('rejected') },
  ];

  const renderTab = (tab: { key: OTStatus; label: string }) => {
    const isSelected = selectedStatus === tab.key;
    const count = statusCounts[tab.key];

    return (
      <TouchableOpacity
        key={tab.key}
        onPress={() => onStatusChange(tab.key)}
        style={[
          styles.tabButton,
          {
            backgroundColor: isSelected ? '#D2691E' : 'transparent',
            borderColor: isSelected ? '#D2691E' : colors.border,
          },
        ]}
      >
        <Box flexDirection='row' alignItems='center' gap={4}>
          <Text
            fontSize={14}
            fontWeight={isSelected ? 'semibold' : 'medium'}
            color={isSelected ? '#FFFFFF' : colors.text}
          >
            {tab.label}
          </Text>
          {count > 0 && (
            <Box
              style={[
                styles.countBadge,
                {
                  backgroundColor: isSelected ? '#FFFFFF' : '#D2691E',
                },
              ]}
            >
              <Text
                fontSize={12}
                fontWeight='semibold'
                color={isSelected ? '#D2691E' : '#FFFFFF'}
              >
                {count}
              </Text>
            </Box>
          )}
        </Box>
      </TouchableOpacity>
    );
  };

  return (
    <Box flexDirection='row' gap={12} style={[styles.container, style]}>
      {tabs.map(renderTab)}
    </Box>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  tabButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
});
