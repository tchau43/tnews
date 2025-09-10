import { ChevronLeft } from '@/assets/icons/svg/ChevronLeft';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';
import { useRouter, type Href } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MoreButton } from './HeaderMoreButton';

export interface HeaderProps {
  title: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
  rightComponent?: React.ReactNode;
  fallbackRoute?: Href;
  showBack?: boolean;
  showMore?: boolean;
  onShow: (event: any) => void;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  showBackButton = true,
  onBackPress,
  rightComponent,
  fallbackRoute = '/',
  showBack = true,
  showMore = true,
  onShow,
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
    <Box backgroundColor={colors.surface} pt={top + 16} px={20} pb={28}>
      <Box
        flexDirection='row'
        alignItems='center'
        justifyContent='space-between'
        minHeight={44}
      >
        <Box
          width={44}
          height={44}
          borderRadius={22}
          backgroundColor={colors.background}
        >
          {showBackButton && (
            <Pressable
              onPress={handleBackPress}
              accessibilityRole='button'
              accessibilityLabel={t('back', { defaultValue: 'Back' })}
              accessibilityHint={t('goBackHint', {
                defaultValue: 'Go back to the previous screen',
              })}
              hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
              style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 22,
              }}
            >
              <ChevronLeft size={20} color={colors.text} />
            </Pressable>
          )}
        </Box>

        <Box flex={1} alignItems='center' mx={16}>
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
      <Box position='absolute' right={0}>
        {showMore && <MoreButton onPress={onShow} size={24} />}
      </Box>
    </Box>
  );
};
