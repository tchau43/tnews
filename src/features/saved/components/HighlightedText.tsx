import { Text, type FontWeight } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import React from 'react';

type HighlightProps = {
  text: string;
  searchText?: string;
  numberOfLines?: number;
  style?: any;
  fontSize?: number;
  fontWeight?: FontWeight;
  color?: string;
};

export const HighlightedText = ({
  text,
  searchText,
  numberOfLines = 2,
  style,
  fontSize = FontSize.MEDIUM,
  fontWeight,
  color,
}: HighlightProps) => {
  const { colors } = useTheme();

  const q = searchText?.trim();
  if (!q) {
    return (
      <Text
        numberOfLines={numberOfLines}
        ellipsizeMode='tail'
        fontSize={fontSize}
        style={style}
        color={color ?? colors.text}
        fontWeight={fontWeight}
      >
        {text}
      </Text>
    );
  }

  const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escapeRegExp(q)})`, 'gi');
  const parts = text.split(regex);
  return (
    <Text
      numberOfLines={numberOfLines}
      ellipsizeMode='tail'
      fontSize={fontSize}
      style={style}
      fontWeight={fontWeight}
    >
      {parts.map((part, index) => {
        const isMatch = part.toLowerCase() === q.toLowerCase();
        return (
          <Text
            key={index}
            color={isMatch ? colors.primary : (color ?? colors.text)}
          >
            {part}
          </Text>
        );
      })}
    </Text>
  );
};
