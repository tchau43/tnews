// src/features/news/components/Text/NewsDetailText.tsx
import { getFontFamily } from '@/components/common/Text/Text'; // ← Thêm import này
import { useNewsDetailZustand } from '@/store/newsDetailZustand';
import type { FontKey } from '@/types/fonts';
import React from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';

interface NewsDetailTextProps extends RNTextProps {
  fontSize?: number;
  fontFamily?: FontKey; // ← Đổi từ string thành FontKey
  fontWeight?: 'normal' | 'bold' | 'light' | 'medium' | 'semibold';
  color?: string;
  align?: 'left' | 'center' | 'right';
  underline?: boolean;
  children: React.ReactNode;
}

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

  // Ưu tiên fontFamily từ props, fallback về store
  const finalFontFamily = fontFamily ?? storeFontFamily;

  // Sử dụng getFontFamily để lấy font file thực tế
  const actualFontFamily = getFontFamily(fontWeight, false, finalFontFamily);

  return (
    <RNText
      style={[
        { fontFamily: actualFontFamily }, // ← Dùng actualFontFamily thay vì finalFontFamily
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
