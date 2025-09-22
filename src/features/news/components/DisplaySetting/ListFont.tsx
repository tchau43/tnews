// src/features/news/components/DisplaySetting/ListFont.tsx
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { FontKey } from '@/types/fonts';
import { useTheme } from '@react-navigation/native';
import React from 'react';
import { ScrollView } from 'react-native';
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
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingVertical: 12, gap: 10 }}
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
            rounded={BorderRadius.EXTRA_LARGE}
            bgColor={selected ? colors.fontBg : colors.notFontBg}
            onPress={() => onChange(f)}
          >
            <Text
              fontSize={FontSize.LARGE}
              fontWeight={'medium'}
              color={selected ? colors.font : colors.textSecondary}
            >
              {f}
            </Text>
          </Box>
        );
      })}
    </ScrollView>
  );
}

export default React.memo(ListFont);
