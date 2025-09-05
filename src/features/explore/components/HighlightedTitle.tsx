import React from 'react';
import { Text } from '@/components/common/Text/Text';
import { colors } from '@/theme/colors';
import { FontSize } from '@/theme/fonts';

type HighlightProps = {
  title: string;
  searchText?: string;
};

export const HighlightedTitle = ({ title, searchText }: HighlightProps) => {
  if (!searchText) {
    return (
      <Text
        numberOfLines={2}
        fontSize={FontSize.MEDIUM}
        fontWeight='medium'
        style={{ lineHeight: 22 }}
        color={colors.greyscale[300]}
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
            color={colors.greyscale[900]}
            fontSize={FontSize.MEDIUM}
            fontWeight='medium'
            style={{ lineHeight: 22 }}
          >
            {part}
          </Text>
        ) : (
          <Text
            key={index}
            color={colors.greyscale[300]}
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
