import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import React from 'react';

type HighlightProps = {
  title: string;
  searchText?: string;
};

export const HighlightedTitle = ({ title, searchText }: HighlightProps) => {
  const { colors } = useTheme();
  const lineHeight = FontSize.MEDIUM * 1.25;

  if (!searchText) {
    return (
      <Text
        numberOfLines={2}
        ellipsizeMode='tail'
        fontSize={FontSize.MEDIUM}
        fontWeight='medium'
        style={{ lineHeight }}
        color={colors.text}
      >
        {title}
      </Text>
    );
  }

  const regex = new RegExp(`(${searchText})`, 'gi');
  const parts = title.split(regex);

  return (
    <Text
      numberOfLines={2}
      ellipsizeMode='tail'
      fontSize={FontSize.MEDIUM}
      fontWeight='medium'
      style={{ lineHeight }}
    >
      {parts.map((part, index) => {
        const isMatch = part.toLowerCase() === searchText.toLowerCase();
        return (
          <Text
            key={index}
            style={{ lineHeight }}
            color={isMatch ? colors.text : colors.textTertiary}
          >
            {part}
          </Text>
        );
      })}
    </Text>
  );
};
