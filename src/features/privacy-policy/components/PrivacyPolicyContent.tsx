import React from 'react';
import { Box } from '../../../components/common/Layout/Box';
import { PrivacyPolicySection } from './PrivacyPolicySection';
import type { PrivacyPolicyData } from '../types';

interface PrivacyPolicyContentProps {
  data: PrivacyPolicyData;
}

export function PrivacyPolicyContent({ data }: PrivacyPolicyContentProps) {
  return (
    <Box px={16} pt={16}>
      {data.sections.map(section => (
        <PrivacyPolicySection key={section.id} section={section} />
      ))}
    </Box>
  );
}
