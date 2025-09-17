import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { colors } from '@/theme/colors';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import type { TopicKey } from '../../types/setup-account';

const TopicItem = ({
  isSelected,
  topicKey,
  label,
  onChange,
}: {
  isSelected: boolean;
  topicKey: TopicKey;
  label: string;
  onChange: (topic: TopicKey) => void;
}) => {
  const { colors: themeColors } = useTheme();

  return (
    <Box
      px={22}
      py={8}
      border={1}
      borderColor={isSelected ? themeColors.primary : themeColors.border}
      bgColor={isSelected ? colors.blue[50] : themeColors.background}
      rounded={BorderRadius.FULL}
      onPress={() => onChange(topicKey)}
    >
      <Text
        fontSize={FontSize.MEDIUM}
        fontWeight='medium'
        color={isSelected ? themeColors.primary : themeColors.textSecondary}
        style={{ lineHeight: 24 }}
      >
        {label}
      </Text>
    </Box>
  );
};

export default React.memo(TopicItem);
