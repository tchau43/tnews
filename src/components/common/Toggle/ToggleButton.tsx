import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useTheme } from '@react-navigation/native';
import { StyleSheet, TouchableOpacity, Animated } from 'react-native';

import type { ViewStyle, StyleProp } from 'react-native';

interface ToggleSwitchProps {
  value?: boolean;
  onToggle?: (newValue: boolean) => void;
  containerStyle?: StyleProp<ViewStyle>;
  circleStyle?: StyleProp<ViewStyle>;
  activeColor?: string;
  inactiveColor?: string;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  value = false,
  onToggle,
  containerStyle,
  circleStyle,
  activeColor,
  inactiveColor,
}) => {
  const [isOn, setIsOn] = useState(value);
  // Compute sizes based on provided styles so the thumb stays fully inside the track
  const flattenedContainer = useMemo(
    () => StyleSheet.flatten([styles.container, containerStyle]) as any,
    [containerStyle],
  );
  const flattenedCircle = useMemo(
    () => StyleSheet.flatten([styles.circle, circleStyle]) as any,
    [circleStyle],
  );

  const containerWidth: number = flattenedContainer?.width ?? 50;
  const containerHeight: number = flattenedContainer?.height ?? 28;
  const containerPadding: number = flattenedContainer?.padding ?? 2;
  const circleWidth: number = flattenedCircle?.width ?? 24;
  const circleHeight: number = flattenedCircle?.height ?? 24;

  // Travel distance from left padding to right padding
  const translateOn = Math.max(
    containerWidth - circleWidth - containerPadding * 2,
    0,
  );
  const translateOff = containerPadding;

  const translateX = useRef(new Animated.Value(value ? translateOn : translateOff)).current;
  const { colors } = useTheme();
  const activeTrack = activeColor ?? colors.primary;
  const inactiveTrack = inactiveColor ?? colors.toggleInactive;

  useEffect(() => {
    if (value !== isOn) {
      Animated.timing(translateX, {
        toValue: value ? translateOn : translateOff,
        duration: 200,
        useNativeDriver: true,
      }).start();
      setIsOn(!!value);
    }
  }, [value, translateOn, translateOff]);

  const toggle = () => {
    const newValue = !isOn;
    Animated.timing(translateX, {
      toValue: newValue ? translateOn : translateOff,
      duration: 200,
      useNativeDriver: true,
    }).start();
    setIsOn(newValue);
    onToggle?.(newValue);
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={toggle}
      accessibilityRole='switch'
      accessibilityState={{ checked: isOn }}
      style={[
        styles.container,
        {
          backgroundColor: isOn ? activeTrack : inactiveTrack,
          width: containerWidth,
          height: containerHeight,
          borderRadius: containerHeight / 2,
          padding: containerPadding,
        },
        containerStyle,
      ]}
    >
      <Animated.View
        style={[
          styles.circle,
          {
            transform: [{ translateX }],
            backgroundColor: colors.card,
            width: circleWidth,
            height: circleHeight,
            borderRadius: Math.max(circleWidth, circleHeight) / 2,
          },
          circleStyle,
        ]}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 50,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    padding: 2,
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
});

export default ToggleSwitch;