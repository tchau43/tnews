import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TouchableOpacity } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

import { StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { GoBackButton } from '@/components/common/Header/HeaderGoBack';
import Running from '@/assets/icons/Running';
import Pencil from '@/assets/icons/Pencil';
import Reader from '@/assets/icons/Reader';
import Pulling from '@/assets/icons/Pulling';

export default function RequestScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation('leaveRequest');

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
    >
      <Box flexDirection='row' alignItems='center' mt={8} px={24}>
        <GoBackButton onBack={() => router.back()} />
        <Box flex={1} alignItems='center' mr={40}>
          <Text fontSize={18} fontWeight='semibold' color={colors.text}>
            {t('request')}
          </Text>
        </Box>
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
                {t('historyScreen.title')}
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
                onPress={() =>
                  router.push('/(internal)/leave-request/leave-request-history')
                }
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
