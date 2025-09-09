import React from 'react';
import { Linking } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';

interface TermItemProps {
  title: string;
  content?: string;
  bullets?: string[];
  email?: string;
}

export const TermItem: React.FC<TermItemProps> = ({
  title,
  content,
  bullets,
  email,
}) => {
  const { colors } = useTheme();

  const handleEmailPress = () => {
    if (email) {
      Linking.openURL(`mailto:${email}`);
    }
  };

  return (
    <Box mb={32}>
      {/* Title */}
      <Box mb={16}>
        <Text
          fontSize={FontSize.LARGE}
          fontWeight='semibold'
          color={colors.text}
        >
          {title}
        </Text>
      </Box>

      {/* Content */}
      {content && (
        <Box mb={email ? 8 : 0}>
          <Text
            fontSize={FontSize.MEDIUM}
            color={colors.textSecondary}
            style={{ lineHeight: 22 }}
          >
            {content}
          </Text>
        </Box>
      )}

      {/* Bullet Points */}
      {bullets &&
        bullets.map((bullet, index) => (
          <Box key={index} flexDirection='row' mb={8} alignItems='flex-start'>
            <Text
              fontSize={FontSize.MEDIUM}
              color={colors.textSecondary}
              style={{ marginRight: 8, marginTop: 2 }}
            >
              •
            </Text>
            <Text
              fontSize={FontSize.MEDIUM}
              color={colors.textSecondary}
              style={{ flex: 1, lineHeight: 22 }}
            >
              {bullet}
            </Text>
          </Box>
        ))}

      {/* Email Link */}
      {email && (
        <Text
          fontSize={FontSize.MEDIUM}
          color={colors.primary}
          fontWeight='medium'
          style={{ textDecorationLine: 'underline' }}
          onPress={handleEmailPress}
        >
          {email}
        </Text>
      )}
    </Box>
  );
};
