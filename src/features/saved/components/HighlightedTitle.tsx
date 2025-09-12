import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import React from 'react';

type HighlightProps = {
  title: string;
  searchText?: string;
};

export const HighlightedTitle = ({ title, searchText }: HighlightProps) => {
  const { colors: themeColors } = useTheme();

  if (!searchText) {
    return (
      <Text
        numberOfLines={2}
        fontSize={FontSize.MEDIUM}
        fontWeight='medium'
        style={{ lineHeight: 22 }}
        color={themeColors.textTertiary}
      >
        {title}
      </Text>
    );
  }

  const regex = new RegExp(`(${searchText})`, 'gi');
  const parts = title.split(regex);

  return (
    <Text numberOfLines={2} style={{ lineHeight: 22 }}>
      {parts.map((part, index) =>
        part.toLowerCase() === searchText.toLowerCase() ? (
          <Text
            key={index}
            color={themeColors.text}
            fontSize={FontSize.MEDIUM}
            fontWeight='medium'
            style={{ lineHeight: 22 }}
          >
            {part}
          </Text>
        ) : (
          <Text
            key={index}
            color={themeColors.textTertiary}
            fontSize={FontSize.MEDIUM}
            fontWeight='medium'
            style={{ lineHeight: 22 }}
          >
            {part}
          </Text>
        ),
      )}
    </Text>
  );
};
