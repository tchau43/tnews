import React, { useEffect, useRef } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import {
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { colors } from '@/theme/colors';
import { Easing } from 'react-native';

const { width: windowWidth } = Dimensions.get('window');

export type ToggleButtonData = {
  id: string;
  label: string;
  subLabel?: string;
};

interface ToggleButtonProps {
  data: ToggleButtonData[];
  currentOption?: number;
  onOptionPress?: (index: number) => void;
  size?: 'small' | 'large';
  width?: number;
  height?: number;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
}

const ToggleButton: React.FC<ToggleButtonProps> = ({
  data,
  currentOption = 0,
  onOptionPress,
  size = 'large',
  width = size === 'large' ? 204 : 68,
  height = size === 'large' ? 76 : 32,
  style,
  disabled = false,
}) => {
  const { colors: themeColors } = useTheme();
  const positionAnim = useRef(new Animated.Value(currentOption)).current;

  const tabWidth = width / data.length;

  const handleTabPress = (index: number) => {
    if (index === currentOption) return;
    onOptionPress?.(index);
  };

  useEffect(() => {
    if (currentOption !== undefined) {
      Animated.timing(positionAnim, {
        toValue: currentOption,
        duration: 250,
        useNativeDriver: true,
        easing: Easing.inOut(Easing.ease),
      }).start();
    }
  }, [currentOption]);

  const sizeStyles = {
    small: {
      container: { height },
      button: { padding: 4 },
      text: { fontSize: 12 },
      activeIndicator: { height: height - 4 },
    },
    large: {
      container: { height },
      button: { padding: 8 },
      text: { fontSize: 14 },
      activeIndicator: { height: height - 8 },
    },
  };

  return (
    <Box
      style={[
        styles.container,
        sizeStyles[size].container,
        { width: width || windowWidth },
        style,
      ]}
    >
      <Animated.View
        style={[
          styles.activeIndicator,
          sizeStyles[size].activeIndicator,
          // eslint-disable-next-line react-native/no-inline-styles
          {
            width: tabWidth - (size === 'large' ? 8 : 4),
            left: size === 'large' ? 2 : 0,
            top: size === 'large' ? 4 : 2,
            transform: [
              {
                translateX: positionAnim.interpolate({
                  inputRange: data.map((_, i) => i),
                  outputRange: data.map((_, i) => i * tabWidth + 2),
                }),
              },
            ],
          },
        ]}
      />
      {data.map((option, index) => (
        <TouchableOpacity
          key={option.id}
          activeOpacity={0.7}
          onPress={() => handleTabPress(index)}
          style={[styles.button, sizeStyles[size].button]}
          disabled={disabled}
        >
          <Text
            fontWeight="medium"
            color={
              currentOption === index
                ? themeColors.white
                : themeColors.palette.secondary[20]
            }
            style={[styles.text, sizeStyles[size].text]}
          >
            {option.label}
          </Text>
          {option.subLabel && (
            <Text
              fontWeight="medium"
              color={
                currentOption === index
                  ? themeColors.white
                  : themeColors.palette.secondary[20]
              }
              style={[styles.text, sizeStyles[size].text]}
            >
              {option.subLabel}
            </Text>
          )}
        </TouchableOpacity>
      ))}
    </Box>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.secondary[60],
    borderRadius: 2,
  },
  activeIndicator: {
    position: 'absolute',
    width: '50%',
    backgroundColor: colors.primary[60],
    borderRadius: 2,
    shadowColor: colors.neutral.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 0,
    elevation: 3,
  },
  button: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
    gap: 4,
  },
  text: {
    textAlign: 'center',
  },
});

export default React.memo(ToggleButton);