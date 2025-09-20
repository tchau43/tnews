import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HistoryItem } from '@/features/history/components/HistoryItem';
import { HistorySectionHeader } from '@/features/history/components/HistorySectionHeader';
import { mockHistoryData } from '@/features/history/constants/mockData';

export default function HistoryScreen() {
  const { colors } = useTheme();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {mockHistoryData.map((section, sectionIndex) => (
          <View key={sectionIndex}>
            <HistorySectionHeader title={section.title} />
            {section.items.map(item => (
              <HistoryItem key={item.id} item={item} />
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
});
