import { ChevronLeft } from '@/assets/icons/svg/ChevronLeft';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';
import { useRouter, type Href } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export interface HeaderProps {
  title: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
  rightComponent?: React.ReactNode;
  fallbackRoute?: Href;
  showMore?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  showBackButton = true,
  onBackPress,
  rightComponent,
  fallbackRoute = '/',
  showMore = true,
}) => {
  const { colors } = useTheme();
  const router = useRouter();
  const { top } = useSafeAreaInsets();
  const { t } = useTranslation('common');

  const handleBackPress = () => {
    if (onBackPress) {
      onBackPress();
    } else if (router.canGoBack()) {
      router.back();
    } else {
      router.replace(fallbackRoute);
    }
  };

  return (
<<<<<<< HEAD
    <Box backgroundColor={colors.surface} pt={top + 16} px={20} pb={28}>
=======
    <Box backgroundColor={colors.backgroundNews} pt={top > 16 ? top : 16} px={24} pb={28}>
>>>>>>> 30efa9bf3911dbc9b947b09c7bed4c1f00d9aa08
      <Box
        flexDirection='row'
        alignItems='center'
        justifyContent='space-between'
        position='relative'
      >
        <Box>
          {showBackButton && (
            <TouchableOpacity
              onPress={handleBackPress}
              accessibilityRole='button'
              accessibilityLabel={t('back', { defaultValue: 'Back' })}
              accessibilityHint={t('goBackHint', {
                defaultValue: 'Go back to the previous screen',
              })}
              hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
            >
              <Box
                width={44}
                height={44}
                borderRadius={22}
                backgroundColor={colors.background}
                alignItems='center'
                justifyContent='center'
              >
                <ChevronLeft size={24} color={colors.text} />
              </Box>
            </TouchableOpacity>
          )}
        </Box>

        <Box
          position='absolute'
          left={0}
          right={0}
          alignItems='center'
          pointerEvents='none'
        >
          <Text
            fontSize={18}
            fontWeight='semibold'
            color={colors.text}
            align='center'
            accessibilityRole='header'
            numberOfLines={1}
            ellipsizeMode='tail'
          >
            {title}
          </Text>
        </Box>

        <Box width={44} alignItems='flex-end'>
          {rightComponent}
        </Box>
      </Box>
    </Box>
  );
};
