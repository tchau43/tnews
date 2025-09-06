import React from 'react';
import { useRouter } from 'expo-router';
import { Pressable } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
import { ChevronLeft } from '@/assets/icons/svg/ChevronLeft';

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
  const { top } = useSafeAreaInsets();

  const handleBackPress = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      router.back();
    }
  };

  return (
    <Box backgroundColor={colors.surface} pt={top + 16} px={20} pb={16}>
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
          >
            <Pressable
              onPress={handleBackPress}
              accessibilityRole="button"
              accessibilityLabel="Go back"
              hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
              style={{ flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 20 }}
            >
              <ChevronLeft size={20} color={colors.text} />
            </Pressable>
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
