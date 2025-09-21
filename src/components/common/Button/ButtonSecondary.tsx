import React from 'react';
import type {
  GestureResponderEvent,
  PressableProps,
  StyleProp,
  TextStyle,
  ViewStyle,
} from 'react-native';
import { Pressable } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  interpolateColor,
} from 'react-native-reanimated';

import { Text } from '../Text/Text';
import useButtonBehavior from './useButtonBehavior';
import Spinner from './Spinner';
import type { IconProps } from './buttonRenderUtils';
import { renderIconWithColor } from './buttonRenderUtils';
import type { ButtonVariant } from './types';
import { Box } from '@/components/common/Layout/Box';
import { useTheme } from '@react-navigation/native';

export interface ButtonSecondaryProps {
  text?: string;
  subtext?: string;
  disabled?: boolean;
  loading?: boolean;
  mini?: boolean;
  size?: 'small' | 'medium' | 'default';
  rounded?: boolean;
  elevated?: boolean;
  borderColor?: string;
  icon?: React.ReactElement<IconProps> | React.ComponentType<IconProps>;
  iconAfter?: boolean;
  onPress?: (event: GestureResponderEvent) => void;
  onPressIn?: (event: GestureResponderEvent) => void;
  onPressOut?: (event: GestureResponderEvent) => void;
  onLongPress?: (event: GestureResponderEvent) => void;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  subtextStyle?: StyleProp<TextStyle>;
  textColor?: string;
  children?:
    | React.ReactElement<unknown>
    | ((color: string) => React.ReactElement<unknown>);
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function ButtonSecondary({
  text,
  subtext,
  disabled,
  loading,
  mini,
  size = 'default',
  rounded = true,
  elevated,
  borderColor,
  icon,
  iconAfter,
  onPress: onPressAction,
  onPressIn: onPressInAction,
  onPressOut: onPressOutAction,
  onLongPress,
  style,
  contentStyle,
  textStyle,
  subtextStyle,
  children,
  textColor,
}: ButtonSecondaryProps) {
  const { colors } = useTheme();

  const pressProgress = useSharedValue(0);
  const actualBorderColor = borderColor || colors.error;
  const actualTextColor = borderColor || colors.error;

  const onPress = (event: GestureResponderEvent) => {
    if (!disabled && !loading) {
      onPressAction?.(event);
    }
  };

  const onPressIn = (event: GestureResponderEvent) => {
    if (disabled || loading) return;
    pressProgress.value = withTiming(1, { duration: 200 });
    onPressInAction?.(event);
  };

  const onPressOut = (event: GestureResponderEvent) => {
    if (disabled || loading) return;
    pressProgress.value = withTiming(0, { duration: 200 });
    onPressOutAction?.(event);
  };

  // Custom animated style for background color with smooth interpolation
  const buttonAnimatedStyle = useAnimatedStyle(() => {
    return {
      backgroundColor: interpolateColor(
        pressProgress.value,
        [0, 1],
        [colors.background, actualBorderColor + '20'], // 20% opacity of border color
      ),
    };
  });

  const noIcon = !icon;
  const hasText = Boolean(text);
  const hasSubtext = Boolean(subtext);

  return (
    <Animated.View style={[style, { flexDirection: mini ? 'row' : 'column' }]}>
      <Content
        disabled={disabled}
        size={size}
        rounded={rounded}
        loading={loading}
        hasSubtext={hasSubtext}
        borderColor={actualBorderColor}
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        onLongPress={onLongPress}
        style={[buttonAnimatedStyle, contentStyle]}
      >
        {loading && <Spinner color={actualTextColor} />}
        {!loading && (
          <>
            {icon && !iconAfter && renderIconWithColor(icon, actualTextColor)}
            {(hasText || hasSubtext) && (
              <Box
                ml={icon && !iconAfter ? 4 : 0}
                mr={icon && !iconAfter ? 4 : 0}
              >
                <Text
                  selectable={false}
                  fontWeight='bold'
                  align={noIcon ? 'center' : 'left'}
                  color={textColor || actualTextColor}
                  style={textStyle}
                >
                  {text}
                </Text>
                {hasSubtext && (
                  <Text
                    selectable={false}
                    align={noIcon ? 'center' : 'left'}
                    color={actualTextColor}
                    style={subtextStyle}
                  >
                    {subtext}
                  </Text>
                )}
              </Box>
            )}
            {icon && iconAfter && renderIconWithColor(icon, actualTextColor)}
          </>
        )}
      </Content>
    </Animated.View>
  );
}

type ContentProps = Omit<PressableProps, 'style'> & {
  disabled?: boolean;
  size?: 'small' | 'medium' | 'default';
  rounded?: boolean;
  loading?: boolean;
  hasSubtext?: boolean;
  borderColor?: string;
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
};

const Content: React.FC<ContentProps> = ({
  rounded,
  disabled,
  size = 'default',
  loading,
  hasSubtext,
  borderColor,
  style,
  children,
  ...props
}) => {
  const { colors, components } = useTheme();

  const paddingY = React.useMemo(() => {
    const borderWidth = 1; // Secondary button always has border
    const paddingSize = size;
    let paddingY = {
      default: 12 - borderWidth,
      medium: 10 - borderWidth,
      small: 8 - borderWidth,
    }[paddingSize];

    if (hasSubtext && !loading) {
      paddingY -= 8 + 1;
    }
    return Math.max(paddingY, 0);
  }, [size, hasSubtext, loading]);

  const actualBorderColor = borderColor || colors.error;

  return (
    <AnimatedPressable
      style={[
        {
          flexDirection: 'row',
          paddingHorizontal: 12,
          paddingVertical: paddingY,
          borderRadius: rounded
            ? components.button.roundness.rounded
            : components.button.roundness.default,
          justifyContent: 'center',
          alignItems: 'center',
          borderWidth: 1,
          borderColor: actualBorderColor,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </AnimatedPressable>
  );
};

export default ButtonSecondary;
