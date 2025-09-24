import { fonts } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import React, { useMemo } from 'react';
import type { ColorValue, TextProps as RNTextProps } from 'react-native';
import { Text as RNText } from 'react-native';

export type FontWeight =
  | 'light'
  | 'normal'
  | 'medium'
  | 'semibold'
  | 'bold'
  | 'extrabold';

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
): string => {
  switch (fontWeight) {
    case 'light':
      return italic ? fonts.Inter.LightItalic : fonts.Inter.Light;
    case 'normal':
      return italic ? fonts.Inter.Italic : fonts.Inter.Regular;
    case 'medium':
      return italic ? fonts.Inter.MediumItalic : fonts.Inter.Medium;
    case 'semibold':
      return italic ? fonts.Inter.SemiBoldItalic : fonts.Inter.SemiBold;
    case 'bold':
      return italic ? fonts.Inter.BoldItalic : fonts.Inter.Bold;
    case 'extrabold':
      return italic ? fonts.Inter.ExtraBoldItalic : fonts.Inter.ExtraBold;
    default:
      return italic ? fonts.Inter.Italic : fonts.Inter.Regular;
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

  const fontFamily = useMemo(
    () => getFontFamily(fontWeight, italic),
    [fontWeight, italic],
  );

  return (
    <RNText
      style={[
        { fontFamily },
        { color: color ?? colors.text },
        { textAlign: align ?? align },
        { textDecorationLine: underline ? 'underline' : 'none' },
        fontSize
          ? {
              fontSize,
              lineHeight: fontSize * 1.4,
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
