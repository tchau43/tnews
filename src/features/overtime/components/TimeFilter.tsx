import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';

interface TimeFilterProps {
  selectedPeriod?: string;
  onPeriodChange?: (period: string) => void;
  style?: object;
}

export default function TimeFilter({
  selectedPeriod = 'thisMonth',
  onPeriodChange,
  style,
}: TimeFilterProps) {
  const { colors } = useTheme();
  const { t } = useTranslation('overtime');

  return (
    <Box style={[styles.container, style]}>
      <TouchableOpacity
        onPress={() => onPeriodChange?.('thisMonth')}
        style={styles.filterRow}
      >
        <Box flexDirection='row' alignItems='center' gap={8}>
          <Box
            style={[
              styles.filterIcon,
              { backgroundColor: colors.textSecondary },
            ]}
          >
            <Text fontSize={12} color='#FFFFFF'>
              ≡
            </Text>
          </Box>
          <Text fontSize={14} fontWeight='medium' color={colors.text}>
            {t('thisMonth')}
          </Text>
        </Box>
      </TouchableOpacity>
    </Box>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterIcon: {
    width: 16,
    height: 16,
    borderRadius: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
