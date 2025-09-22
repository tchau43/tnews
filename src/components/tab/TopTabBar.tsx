import React, { useEffect, useState } from 'react';
import { TouchableOpacity } from 'react-native';
import type { LayoutChangeEvent } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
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
}: TopTabBarProps) {
  const [containerW, setContainerW] = useState(0);
  const selectedIndex = tabs.findIndex(t => t.key === selectedKey);
  const translateX = useSharedValue(0);

  useEffect(() => {
    if (containerW > 0) {
      const tabWidth = (containerW - padding * 2) / tabs.length;
        translateX.value = withTiming(selectedIndex * tabWidth, {
      duration: 300,
    });
    }
  }, [selectedIndex, containerW]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const onLayout = (e: LayoutChangeEvent) => {
    setContainerW(e.nativeEvent.layout.width);
  };

  if (tabs.length === 0) return null;

  const tabWidth = containerW > 0 ? (containerW - padding * 2) / tabs.length : 0;

  return (
    <Box
      flexDirection='row'
      borderRadius={radius}
      overflow='hidden'
      bgColor={containerBg}
      onLayout={onLayout}
      position='relative'
      padding={padding}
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
              backgroundColor: activeBg,
            },
            animatedStyle,
          ]}
        />
      )}

      {tabs.map((tab) => {
        const isActive = tab.key === selectedKey;
        return (
          <TouchableOpacity
            key={tab.key}
            onPress={() => onChange(tab.key)}
            style={{
              flex: 1,
              height,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text
              fontSize={FontSize.MEDIUM}
              fontWeight={isActive ? 'semibold' : 'medium'}
              color={isActive ? activeTextColor : inactiveTextColor}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </Box>
  );
}