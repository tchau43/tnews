import { useFontStore } from '@/store/fontStore';
import { fonts } from '@/theme/fonts';
import { type FontKey } from '@/types/fonts';
import { useTheme } from '@react-navigation/native';
import React, { useMemo } from 'react';
import type { ColorValue, TextProps as RNTextProps } from 'react-native';
import { Text as RNText } from 'react-native';
export type FontWeight = 'light' | 'normal' | 'medium' | 'semibold' | 'bold';

export interface TextProps extends RNTextProps {
  fontSize?: number;
  fontWeight?: FontWeight;
  italic?: boolean;
  underline?: boolean;
  align?: 'auto' | 'left' | 'right' | 'center' | undefined;
  color?: ColorValue;
}

export const getFontFamily = (
  fontWeight: FontWeight = 'normal',
  italic = false,
  fontFamily: FontKey = 'Inter', // ← Thêm parameter
): string => {
  const currentFont = fonts[fontFamily]; // ← Dynamic

  switch (fontWeight) {
    case 'light':
      return italic ? currentFont.LightItalic : currentFont.Light;
    case 'normal':
      return italic ? currentFont.Italic : currentFont.Regular;
    case 'medium':
      return italic ? currentFont.MediumItalic : currentFont.Medium;
    case 'semibold':
      return italic ? currentFont.SemiBoldItalic : currentFont.SemiBold;
    case 'bold':
      return italic ? currentFont.BoldItalic : currentFont.Bold;
    default:
      return italic ? currentFont.Italic : currentFont.Regular;
  }
};

export const Text: React.FC<TextProps> = ({
  children,
  fontSize,
  fontWeight,
  italic,
  underline,
  align = 'auto',
  color,
  style,
  ...props
}) => {
  const { colors } = useTheme();

  const { fontFamily: currentFontFamily, fontScale } = useFontStore();
  // const currentFontFamily = useFontStore(s => s.fontFamily);
  //  const fontScale = useFontStore(s => s.fontScale);
  const fontFamily = useMemo(
    () => getFontFamily(fontWeight, italic, currentFontFamily),
    [fontWeight, italic, currentFontFamily],
  );

  return (
    <RNText
      style={[
        { fontFamily },
        { color: color ?? colors.text },
        { textAlign: align },
        { textDecorationLine: underline ? 'underline' : 'none' },
        fontSize
          ? {
              fontSize: fontSize * fontScale,
              lineHeight: fontSize * 1.25,
            }
          : undefined,
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
};
