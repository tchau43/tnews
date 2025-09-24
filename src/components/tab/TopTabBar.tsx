import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { TouchableOpacity } from 'react-native';
import type { LayoutChangeEvent } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, interpolateColor } from 'react-native-reanimated';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { FontSize } from '@/theme/fonts';

export type TabItem = { key: string; label: string };

interface TopTabBarProps {
  tabs: TabItem[];
  selectedKey: string;
  onChange: (key: string) => void;
  containerBg?: string;
  activeBg?: string;
  inactiveTextColor?: string;
  activeTextColor?: string;
  height?: number;
  radius?: number;
  padding?: number;
  animationDuration?: number;
  enableHapticFeedback?: boolean;
  testID?: string;
}

export default function TopTabBar({
  tabs,
  selectedKey,
  onChange,
  containerBg,
  activeBg,
  inactiveTextColor,
  activeTextColor,
  height = 40,
  radius = 20,
  padding = 4,
  animationDuration = 300,
  enableHapticFeedback = false,
}: TopTabBarProps) {
  const { colors } = useTheme();
  const [containerW, setContainerW] = useState(0);
  
  const selectedIndex = useMemo(() => 
    tabs.findIndex(t => t.key === selectedKey), 
    [tabs, selectedKey]
  );
  
  const translateX = useSharedValue(0);
  const progress = useSharedValue(0);

  useEffect(() => {
    if (containerW > 0) {
      const tabWidth = (containerW - padding * 2) / tabs.length;
      translateX.value = withTiming(selectedIndex * tabWidth, {
        duration: animationDuration,
      });
      progress.value = withTiming(selectedIndex, {
        duration: animationDuration,
      });
    }
  }, [selectedIndex, containerW, animationDuration, padding, tabs.length]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const activeColor = useMemo(() => activeTextColor || colors.text, [activeTextColor, colors.text]);
  const inactiveColor = useMemo(() => inactiveTextColor || colors.textSecondary, [inactiveTextColor, colors.textSecondary]);

  const getAnimatedTextStyle = useCallback((tabIndex: number) => useAnimatedStyle(() => {
    return {
      color: interpolateColor(
        Math.abs(progress.value - tabIndex),
        [0, 0.5, 1],
        [activeColor, activeColor, inactiveColor]
      ),
    };
  }), [progress, activeColor, inactiveColor]);

  const onLayout = useCallback((e: LayoutChangeEvent) => {
    setContainerW(e.nativeEvent.layout.width);
  }, []);

  const tabWidth = useMemo(() => 
    containerW > 0 ? (containerW - padding * 2) / tabs.length : 0,
    [containerW, padding, tabs.length]
  );

  const handleTabPress = useCallback((key: string) => {
    if (enableHapticFeedback) {
    }
    onChange(key);
  }, [onChange, enableHapticFeedback]);

  return (
    <Box
      flexDirection='row'
      borderRadius={radius}
      overflow='hidden'
      bgColor={containerBg || colors.surface}
      onLayout={onLayout}
      position='relative'
      padding={padding}
      accessibilityRole="tablist"
      accessibilityLabel="Tab navigation"
    >
      {containerW > 0 && (
        <Animated.View
          style={[
            {
              position: 'absolute',
              top: padding,
              left: padding,
              width: tabWidth,
              height: height,
              borderRadius: radius,
              backgroundColor: activeBg || colors.primary,
            },
            animatedStyle,
          ]}
        />
      )}

      {tabs.map((tab, index) => {
        const isActive = tab.key === selectedKey;
        return (
          <TouchableOpacity
            key={tab.key}
            onPress={() => handleTabPress(tab.key)}
            style={{
              flex: 1,
              height,
              alignItems: 'center',
              justifyContent: 'center',
            }}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={tab.label}
            accessibilityHint={`Switch to ${tab.label} tab`}
          >
            <Animated.Text
              style={[
                {
                  fontSize: FontSize.MEDIUM,
                  fontWeight: isActive ? '600' : '500',
                },
                getAnimatedTextStyle(index),
              ]}
            >
              {tab.label}
            </Animated.Text>
          </TouchableOpacity>
        );
      })}
    </Box>
  );
}