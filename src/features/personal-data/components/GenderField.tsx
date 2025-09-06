import React, { useEffect } from 'react';
import { StyleSheet, BackHandler } from 'react-native';
import { useTheme } from '@react-navigation/native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
  Easing,
} from 'react-native-reanimated';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import ChevronDown from '@/assets/icons/svg/ChevronDown';
import { useTranslation } from 'react-i18next';
import { Gender } from '../types/gender';

export interface GenderFieldProps {
  value?: Gender;
  onChange: (val: Gender) => void;
}

export function GenderField({ value, onChange }: GenderFieldProps) {
  const { colors } = useTheme();
  const [open, setOpen] = React.useState(false);
  const { t } = useTranslation('personalData');
  const chevronAnimation = useSharedValue(0);
  const dropdownAnimation = useSharedValue(0);

  // Handle back button press to close dropdown
  useEffect(() => {
    const backAction = () => {
      if (open) {
        setOpen(false);
        return true;
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );
    return () => backHandler.remove();
  }, [open]);

  // Animate chevron and dropdown
  useEffect(() => {
    chevronAnimation.value = withTiming(open ? 1 : 0, { 
      duration: 200, 
      easing: Easing.out(Easing.cubic) 
    });
    dropdownAnimation.value = withTiming(open ? 1 : 0, {
      duration: 250,
    });
  }, [open, chevronAnimation, dropdownAnimation]);

  const chevronAnimatedStyle = useAnimatedStyle(() => {
    const rotate = interpolate(chevronAnimation.value, [0, 1], [0, 180]);
    return {
      transform: [{ rotate: `${rotate}deg` }],
    };
  });

  const dropdownAnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(dropdownAnimation.value, [0, 1], [0, 1]);
    const scaleY = interpolate(dropdownAnimation.value, [0, 1], [0, 1]);
    return {
      opacity,
      transform: [{ scaleY }],
    };
  });

  return (
    <Box gap={6} mb={12}>
      <Text fontSize={FontSize.MEDIUM} color={colors.text}>
        {t('labels.gender')}
      </Text>
      <Box position='relative' zIndex={open ? 10 : 5}>
        <Box
          accessibilityRole='button'
          accessibilityLabel='Gender'
          accessibilityState={{ expanded: open }}
          onPress={() => setOpen(prev => !prev)}
          px={12}
          py={14}
          borderRadius={12}
          borderWidth={1}
          flexDirection='row'
          alignItems='center'
          justifyContent='space-between'
          backgroundColor={colors.background}
          borderColor={colors.border}
        >
          <Text
            fontSize={FontSize.MEDIUM}
            color={value ? colors.text : colors.textSecondary}
          >
            {value ? t(`options.${value}`) : t('labels.selectGender')}
          </Text>
          <Animated.View style={chevronAnimatedStyle}>
            <ChevronDown size={16} color={colors.textSecondary} />
          </Animated.View>
        </Box>
        <Animated.View
          pointerEvents={open ? 'auto' : 'none'}
          style={[
            {
              position: 'absolute',
              left: 0,
              right: 0,
              top: '100%',
              marginTop: -2,
              borderRadius: 12,
              borderWidth: 1,
              backgroundColor: colors.surface,
              borderColor: colors.border,
              overflow: 'hidden',
              elevation: 8,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.15,
              shadowRadius: 8,
            },
            dropdownAnimatedStyle,
          ]}
        >
          {Object.values(Gender).map(option => (
            <Box
              key={option}
              accessibilityRole='button'
              accessibilityState={{ selected: value === option }}
              px={12}
              py={12}
              onPress={() => {
                onChange(option);
                setOpen(false);
              }}
              style={[
                value === option && { backgroundColor: colors.background },
              ]}
            >
              <Text fontSize={FontSize.MEDIUM}>{t(`options.${option}`)}</Text>
            </Box>
          ))}
        </Animated.View>
      </Box>
    </Box>
  );
}

