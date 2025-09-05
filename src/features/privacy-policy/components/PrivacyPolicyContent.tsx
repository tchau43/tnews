import React from 'react';
import { ScrollView } from 'react-native';
import { Box } from '../../../components/common/Layout/Box';
import { Text } from '../../../components/common/Text/Text';
import { PrivacyPolicySection } from './PrivacyPolicySection';
import { PrivacyPolicyData } from '../types';

interface PrivacyPolicyContentProps {
  data: PrivacyPolicyData;
}

export function PrivacyPolicyContent({ data }: PrivacyPolicyContentProps) {
  return (
    <ScrollView 
      style={{ flex: 1 }}
      showsVerticalScrollIndicator={true}
      contentContainerStyle={{ paddingBottom: 20 }}
    >
      <Box px={16} pt={16}>
        {/* Introduction */}
        <Box mb={24}>
          <Text 
            fontSize={14} 
            color="#333333" 
            style={{ lineHeight: 20 }}
          >
            At [Your App Name], we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and protect your data when you use our app. By accessing or using [Your App Name], you agree to the practices described in this policy.
          </Text>
        </Box>

        {/* Sections */}
        {data.sections.map((section) => (
          <PrivacyPolicySection 
            key={section.id} 
            section={section} 
          />
        ))}
      </Box>
    </ScrollView>
  );
}
