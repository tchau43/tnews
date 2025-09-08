import React, { useMemo } from 'react';
import { ScrollView } from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { PrivacyPolicyContent } from '@/features/privacy-policy/components/PrivacyPolicyContent';
import { getPrivacyPolicyData } from '@/features/privacy-policy/data/privacyPolicyData';
import { useTheme } from '@react-navigation/native';
import { FontSize } from '@/theme/fonts';
import { useTranslation } from 'react-i18next';

export default function PrivacyPolicyScreen() {
  const { colors } = useTheme();
  const { t, i18n } = useTranslation<'privacyPolicy'>('privacyPolicy');
  const { t: tCommon } = useTranslation('common');
  const { bottom } = useSafeAreaInsets();
  const data = useMemo(() => getPrivacyPolicyData(t), [i18n.language]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface }}>
      <Box flex={1}>
        {/* Fixed Introduction */}
        <Box px={16} pb={16} backgroundColor={colors.surface}>
          <Text
            fontSize={FontSize.SMALL}
            color={colors.text}
            style={{ lineHeight: 20 }}
          >
            {t('introduction', { appName: tCommon('appName') })}
          </Text>
        </Box>

        {/* Scrollable Content */}
        <ScrollView
          style={{ flex: 1 }}
          showsVerticalScrollIndicator={true}
          contentInsetAdjustmentBehavior="automatic"
          contentContainerStyle={{ paddingBottom: bottom + 20 }}
        >
          <PrivacyPolicyContent data={data} />
        </ScrollView>
      </Box>
    </SafeAreaView>
  );
}
