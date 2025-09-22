import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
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
import { BorderRadius } from '@/theme/borderRadius';

export default function RequestScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation('leaveRequest');
  const insets = useSafeAreaInsets();

  return (
    <Box pt={insets.top} bgColor={colors.background}>
      <Box flexDirection='row' alignItems='center' mt={8} px={24}>
        <GoBackButton />
        <Box flex={1} alignItems='center' mr={40}>
          <Text fontSize={18} fontWeight='semibold' color={colors.text}>
            {t('request')}
          </Text>
        </Box>
      </Box>

      <Box px={24}>
        <Box pt={16}>
          <Box
            flexDirection='row'
            alignItems='center'
            justifyContent='center'
            border={1}
            borderRadius={BorderRadius.SEMI_LARGE}
            px={16}
            height={48}
            bgColor={colors.background}
            borderColor={colors.border}
          >
            <Running />
            <Box ml={12} flex={1}>
              <Text fontSize={16} fontWeight='medium'>
                {t('leaveRequest')}
              </Text>
            </Box>
            <TouchableOpacity
              style={[
                styles.iconButton,
                { borderColor: colors.border, backgroundColor: colors.card },
              ]}
            >
              <Pencil />
            </TouchableOpacity>
            <Box ml={8}>
              <TouchableOpacity
                style={[
                  styles.iconButton,
                  { borderColor: colors.border, backgroundColor: colors.card },
                ]}
                onPress={() =>
                  router.push('/internal/leave-request/leave-request-history')
                }
              >
                <Reader />
              </TouchableOpacity>
            </Box>
          </Box>

          <Box
            flexDirection='row'
            alignItems='center'
            justifyContent='center'
            border={1}
            borderRadius={12}
            px={16}
            height={48}
            bgColor={colors.background}
            borderColor={colors.border}
            marginTop={12}
          >
            <Pulling />
            <Box ml={12} flex={1}>
              <Text fontSize={16} fontWeight='medium'>
                {t('otRequest')}
              </Text>
            </Box>
            <TouchableOpacity
              style={[
                styles.iconButton,
                { borderColor: colors.border, backgroundColor: colors.card },
              ]}
              onPress={() =>
                router.push('/internal/overtime/otRequest')
              }
            >
              <Pencil />
            </TouchableOpacity>
            <Box ml={8}>
              <TouchableOpacity
                style={[
                  styles.iconButton,
                  { borderColor: colors.border, backgroundColor: colors.card },
                ]}
                onPress={() => {
                  router.push('/internal/overtime/otRequestHistory');
                }}
              >
                <Reader />
              </TouchableOpacity>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

const styles = StyleSheet.create({
  iconButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 9999,
    borderWidth: 1,
  },
});
