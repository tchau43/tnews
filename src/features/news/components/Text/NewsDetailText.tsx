// src/features/news/components/Text/NewsDetailText.tsx
import { useNewsDetailZustand } from '@/store/newsDetailZustand';
import { fonts } from '@/theme/fonts';
import type { FontKey } from '@/types/fonts';
import React from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';

interface NewsDetailTextProps extends RNTextProps {
  fontSize?: number;
  fontFamily?: FontKey;
  fontWeight?: 'normal' | 'bold' | 'light' | 'medium' | 'semibold';
  color?: string;
  align?: 'left' | 'center' | 'right';
  underline?: boolean;
  children: React.ReactNode;
}

// Hàm getFontFamily cho NewsDetailText
const getNewsDetailFontFamily = (
  fontWeight: 'normal' | 'bold' | 'light' | 'medium' | 'semibold' = 'normal',
  italic = false,
  fontFamily: FontKey = 'Inter',
): string => {
  const fontMap = fonts[fontFamily] ?? fonts.Inter;

  switch (fontWeight) {
    case 'light':
      return italic ? fontMap.LightItalic : fontMap.Light;
    case 'normal':
      return italic ? fontMap.Italic : fontMap.Regular;
    case 'medium':
      return italic ? fontMap.MediumItalic : fontMap.Medium;
    case 'semibold':
      return italic ? fontMap.SemiBoldItalic : fontMap.SemiBold;
    case 'bold':
      return italic ? fontMap.BoldItalic : fontMap.Bold;
    default:
      return italic ? fontMap.Italic : fontMap.Regular;
  }
};

export default function NewsDetailText({
  fontSize,
  fontFamily,
  fontWeight = 'normal',
  color,
  align = 'left',
  underline = false,
  style,
  children,
  ...props
}: NewsDetailTextProps) {
  const { fontScale, fontFamily: storeFontFamily } = useNewsDetailZustand();

  // Sử dụng fontFamily từ props hoặc từ store
  const finalFontFamily = fontFamily ?? storeFontFamily;

  // Tạo actualFontFamily dựa trên fontWeight và fontFamily được chọn
  const actualFontFamily = getNewsDetailFontFamily(
    fontWeight,
    false,
    finalFontFamily,
  );

  return (
    <RNText
      style={[
        { fontFamily: actualFontFamily }, // ← Sử dụng actualFontFamily
        { color },
        { textAlign: align },
        { textDecorationLine: underline ? 'underline' : 'none' },
        fontSize
          ? {
              fontSize: fontSize * fontScale,
              lineHeight: fontSize * fontScale * 1.25,
            }
          : undefined,
        style,  
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
}
