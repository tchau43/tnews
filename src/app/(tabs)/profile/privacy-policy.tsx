import React from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { PrivacyPolicyContent } from '@/features/privacy-policy/components/PrivacyPolicyContent';
import { getPrivacyPolicyData } from '@/features/privacy-policy/data/privacyPolicyData';
import { useTheme } from '@react-navigation/native';
import { FontSize } from '@/theme/fonts';
import { useTranslation } from 'react-i18next';

export default function PrivacyPolicyScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation('privacyPolicy');

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <Box flex={1}>
        {/* Fixed Introduction */}
        <Box px={16} py={16} backgroundColor={colors.background}>
          <Text
            fontSize={FontSize.SMALL}
            color={colors.text}
            style={{ lineHeight: 20 }}
          >
            {t('introduction' as any)}
          </Text>
        </Box>

        {/* Scrollable Content */}
        <ScrollView
          style={{ flex: 1 }}
          showsVerticalScrollIndicator={true}
          contentContainerStyle={{ paddingBottom: 20 }}
        >
          <PrivacyPolicyContent data={getPrivacyPolicyData(t as any)} />
        </ScrollView>
      </Box>
    </SafeAreaView>
  );
}
