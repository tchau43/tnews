// src/features/news/components/DisplaySetting/ListFont.tsx
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontKey } from '@/types/fonts';
import { useTheme } from '@react-navigation/native';
import React from 'react';

type Props = {
  value: FontKey;
  onChange: (font: FontKey) => void;
  fonts?: FontKey[];
};

const DEFAULT_FONTS: FontKey[] = [
  'Inter',
  'Roboto',
  'Poppins',
  'Lato',
  'Montserrat',
];

function ListFont({ value, onChange, fonts = DEFAULT_FONTS }: Props) {
  const { colors } = useTheme();

  return (
    <Box
      flexDirection='row'
      flexWrap='wrap'
      gap={10}
      mt={12}
      accessibilityRole='radiogroup'
      accessibilityLabel='Font'
    >
      {fonts.map(f => {
        const selected = value === f;
        return (
          <Box
            key={f}
            accessibilityRole='radio'
            accessibilityState={{ selected }}
            accessibilityHint='Select font'
            h={30}
            px={12}
            py={4}
            rounded={20}
            bgColor={selected ? colors.fontBg : colors.notFontBg}
            onPress={() => onChange(f)} // ← Chỉ gọi onChange
          >
            <Text
              fontSize={16}
              fontWeight={selected ? 'bold' : 'medium'}
              color={selected ? colors.font : colors.textSecondary}
            >
              {f}
            </Text>
          </Box>
        );
      })}
    </Box>
  );
}

export default React.memo(ListFont);
