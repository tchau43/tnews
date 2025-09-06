// src/features/news/components/DisplaySetting/ListFont.tsx
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useFontStore } from '@/store/fontStore'; // ← Chỉ import type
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

export default function ListFont({
  value,
  onChange,
  fonts = DEFAULT_FONTS,
}: Props) {
  const theme = useTheme();
  // ← BỎ useFontStore ở đây
  const { fontFamily, setFontFamily } = useFontStore();
  const colors = {
    font: theme.colors.font,
    backgroundSecondary: theme.colors.backgroundSecondary,
    background: theme.colors.background,
    surface: (theme.colors as any).surface,
    text: theme.colors.text,
    textSecondary: (theme.colors as any).textSecondary,
    link: (theme.colors as any).link,
    separator: (theme.colors as any).separator,
    overlay: (theme.colors as any).overlay,
  };

  return (
    <Box
      flexDirection='row'
      flexWrap='wrap'
      gap={10}
      mt={12}
      accessibilityRole='radiogroup'
    >
      {fonts.map(f => {
        const selected = value === f; // ← So sánh với value từ cha
        return (
          <Box
            key={f}
            accessibilityRole='radio'
            accessibilityState={{ selected }}
            h={30}
            px={12}
            py={4}
            rounded={20}
            bgColor={colors.backgroundSecondary}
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
