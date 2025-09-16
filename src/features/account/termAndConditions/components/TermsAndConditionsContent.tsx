import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { TermItem } from './TermItem';

interface TermsAndConditionsContentProps {
  data: {
    title: string;
    lastUpdated: string;
    welcome: string;
    sections: {
      acceptanceOfTerms: {
        title: string;
        content: string;
      };
      useOfService: {
        title: string;
        bullets: string[];
      };
      intellectualProperty: {
        title: string;
        bullets: string[];
      };
      accuracyOfInformation: {
        title: string;
        bullets: string[];
      };
      privacy: {
        title: string;
        content: string;
      };
      limitationOfLiability: {
        title: string;
        bullets: string[];
      };
      changesToTerms: {
        title: string;
        content: string;
      };
      contactUs: {
        title: string;
        content: string;
        email: string;
      };
    };
  };
}

export const TermsAndConditionsContent: React.FC<
  TermsAndConditionsContentProps
> = ({ data }) => {
  const { colors } = useTheme();
  const { bottom } = useSafeAreaInsets();

  return (
    <Box flex={1} backgroundColor={colors.surface} px={16} pb={24}>
      {/* Last Updated */}
      <Box mb={8} mx={16}>
        <Text fontSize={FontSize.SMALL} color={colors.textSecondary}>
          {data.lastUpdated}
        </Text>
      </Box>

      {/* Welcome Message */}
      <Box mb={16} mx={16}>
        <Text
          fontSize={FontSize.MEDIUM}
          color={colors.textSecondary}
          style={{ lineHeight: 20 }}
        >
          {data.welcome}
        </Text>
      </Box>
      <ScrollView
        style={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: bottom,
        }}
      >
        {/* Sections */}
        <TermItem
          title={data.sections.acceptanceOfTerms.title}
          content={data.sections.acceptanceOfTerms.content}
        />

        <TermItem
          title={data.sections.useOfService.title}
          bullets={data.sections.useOfService.bullets}
        />

        <TermItem
          title={data.sections.intellectualProperty.title}
          bullets={data.sections.intellectualProperty.bullets}
        />

        <TermItem
          title={data.sections.accuracyOfInformation.title}
          bullets={data.sections.accuracyOfInformation.bullets}
        />

        <TermItem
          title={data.sections.privacy.title}
          content={data.sections.privacy.content}
        />

        <TermItem
          title={data.sections.limitationOfLiability.title}
          bullets={data.sections.limitationOfLiability.bullets}
        />

        <TermItem
          title={data.sections.changesToTerms.title}
          content={data.sections.changesToTerms.content}
        />

        <TermItem
          title={data.sections.contactUs.title}
          content={data.sections.contactUs.content}
          email={data.sections.contactUs.email}
        />
      </ScrollView>
    </Box>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
});
