import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';

export interface SectionProps {
  title: string;
  children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({ title, children }) => {
  const { colors } = useTheme();

  return (
    <Box mt={8}>
      <Box flexDirection="column" gap={16}>
        <Text
          fontSize={FontSize.SMALL}
          fontWeight="medium"
          color={colors.palette.greyscale[400]}
        >
          {title}
        </Text>
        {children}
      </Box>
    </Box>
  );
};
