/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TouchableOpacity } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { Header } from '@/components/common/Header/Header';
import Pencil from '@/assets/icons/Pencil';
import Running from '@/assets/icons/Running';
import Reader from '@/assets/icons/Reader';
import Pulling from '@/assets/icons/Pulling';

import { StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function RequestScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation('request');
  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
    >
      <Box>
        <Header title={t('title')} showBack={false} backgroundColor={true} />
      </Box>
      <Box style={styles.container}>
        <Box style={styles.listWrapper}>
          <Box
            style={[
              styles.itemBox,
              {
                backgroundColor: colors.background,
                borderColor: colors.border,
              },
            ]}
          >
            <Running />
            <Box ml={12} flex={1}>
              <Text fontSize={16} fontWeight='medium'>
                {t('leaveRequest')}
              </Text>
            </Box>
            <TouchableOpacity
              style={[styles.iconButton, { borderColor: colors.border }]}
              onPress={() => router.push('/internals/(tabs)/request/leave-request/leave-request')}
            >
              <Pencil />
            </TouchableOpacity>
            <Box ml={8}>
              <TouchableOpacity
                style={[styles.iconButton, { borderColor: colors.border }]}
              >
                <Reader />
              </TouchableOpacity>
            </Box>
          </Box>

          <Box
            style={[
              styles.itemBox,
              {
                backgroundColor: colors.background,
                borderColor: colors.border,
                marginTop: 12,
              },
            ]}
          >
            <Pulling />
            <Box ml={12} flex={1}>
              <Text fontSize={16} fontWeight='medium'>
                {t('otRequest')}
              </Text>
            </Box>
            <TouchableOpacity
              style={[styles.iconButton, { borderColor: colors.border }]}
            >
              <Pencil />
            </TouchableOpacity>
            <Box ml={8}>
              <TouchableOpacity
                style={[styles.iconButton, { borderColor: colors.border }]}
              >
                <Reader />
              </TouchableOpacity>
            </Box>
          </Box>
        </Box>
      </Box>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    paddingHorizontal: 25,
  },
  listWrapper: {
    paddingTop: 16,
  },
  itemBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
  },
  iconButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 9999,
    borderWidth: 1,
    backgroundColor: '#FDF9F8',
  },
});
