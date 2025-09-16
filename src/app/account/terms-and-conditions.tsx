import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { TermsAndConditionsContent } from '@/features/account/termAndConditions/components/TermsAndConditionsContent';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TermsAndConditionsScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation('termAndConditions');
  const insets = useSafeAreaInsets();

  // Build data from translation
  const data = {
    title: t('title'),
    lastUpdated: t('lastUpdated'),
    welcome: t('welcome'),
    sections: {
      acceptanceOfTerms: {
        title: t('sections.acceptanceOfTerms.title'),
        content: t('sections.acceptanceOfTerms.content'),
      },
      useOfService: {
        title: t('sections.useOfService.title'),
        bullets: t('sections.useOfService.bullets', {
          returnObjects: true,
        }) as unknown as string[],
      },
      intellectualProperty: {
        title: t('sections.intellectualProperty.title'),
        bullets: t('sections.intellectualProperty.bullets', {
          returnObjects: true,
        }) as unknown as string[],
      },
      accuracyOfInformation: {
        title: t('sections.accuracyOfInformation.title'),
        bullets: t('sections.accuracyOfInformation.bullets', {
          returnObjects: true,
        }) as unknown as string[],
      },
      privacy: {
        title: t('sections.privacy.title'),
        content: t('sections.privacy.content'),
      },
      limitationOfLiability: {
        title: t('sections.limitationOfLiability.title'),
        bullets: t('sections.limitationOfLiability.bullets', {
          returnObjects: true,
        }) as unknown as string[],
      },
      changesToTerms: {
        title: t('sections.changesToTerms.title'),
        content: t('sections.changesToTerms.content'),
      },
      contactUs: {
        title: t('sections.contactUs.title'),
        content: t('sections.contactUs.content'),
        email: t('sections.contactUs.email'),
      },
    },
  };

  return (
    <Box flex={1} bgColor={colors.surface} pb={insets.bottom}>
      <Box flex={1}>
        <TermsAndConditionsContent data={data} />
      </Box>
    </Box>
  );
}
