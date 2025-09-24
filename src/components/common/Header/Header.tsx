import { ChevronLeft } from '@/assets/icons/svg/ChevronLeft';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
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
  backgroundColor?: string;
  iconSize?: number;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  showBackButton = true,
  onBackPress,
  rightComponent,
  fallbackRoute = '/',
  showMore = true,
  backgroundColor,
  iconSize = 24,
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
    <Box backgroundColor={backgroundColor || colors.surface} pt={Math.max(top, 16)} px={24} pb={16}>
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
                <ChevronLeft size={iconSize} color={colors.text} />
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
            fontSize={FontSize.EXTRA_LARGE}
            fontWeight='bold'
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
