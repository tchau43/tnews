import React from 'react';
import { View } from 'react-native';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
import { PrivacyPolicySection as PrivacyPolicySectionType } from '../types';
import { useTheme } from '@react-navigation/native';
import { FontSize } from '@/theme/fonts';

interface PrivacyPolicySectionProps {
  section: PrivacyPolicySectionType;
}

export function PrivacyPolicySection({ section }: PrivacyPolicySectionProps) {
  const { colors } = useTheme();
  return (
    <Box mb={24}>
      <Text 
        fontSize={FontSize.LARGE} 
        fontWeight="bold"
        color={colors.text} 
        style={{ marginBottom: 12 }}
      >
        {section.title}
      </Text>
      <Text 
        fontSize={FontSize.MEDIUM} 
        color={colors.textSecondary} 
        style={{ lineHeight: 20 }}
      >
        {section.content}
      </Text>
    </Box>
  );
}
