import React from 'react';
import { useRouter } from 'expo-router';
import { useTheme } from '@react-navigation/native';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
import { ChevronLeft } from '@/components/common/Icons/ChevronLeft';

export interface HeaderProps {
  title: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
  rightComponent?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  showBackButton = true,
  onBackPress,
  rightComponent,
}) => {
  const { colors } = useTheme();
  const router = useRouter();

  const handleBackPress = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      router.back();
    }
  };

  return (
    <Box
      backgroundColor={colors.surface}
      pt={50} // Status bar height
      pb={16}
      px={20}
    //   borderBottomWidth={1}
    //   borderBottomColor="rgba(0, 0, 0, 0.1)"
    >
      <Box
        flexDirection="row"
        alignItems="center"
        justifyContent="space-between"
        minHeight={44}
      >
        {showBackButton && (
          <Box
            width={44}
            height={44}
            borderRadius={20}
            backgroundColor={colors.background}
            alignItems="center"
            justifyContent="center"
            onPress={handleBackPress}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <ChevronLeft size={20} color={colors.text} />
          </Box>
        )}
        
        <Box
          flex={1}
          alignItems="center"
          mx={16}
        >
          <Text
            fontSize={18}
            fontWeight="semibold"
            color={colors.text}
            align="center"
          >
            {title}
          </Text>
        </Box>

        <Box
          width={40}
          alignItems="flex-end"
        >
          {rightComponent}
        </Box>
      </Box>
    </Box>
  );
};
