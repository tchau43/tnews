import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';

interface HistorySectionHeaderProps {
  title: string;
}

export const HistorySectionHeader: React.FC<HistorySectionHeaderProps> = ({
  title,
}) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.textSecondary }]}>
        {title}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingTop: 24,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
});
