import React, { useRef, useEffect, useState } from 'react';
import { TouchableOpacity, Animated } from 'react-native';
import type { LayoutChangeEvent } from 'react-native';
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
  containerBg = '#eee',
  activeBg = '#007bff',
  inactiveTextColor = '#555',
  activeTextColor = '#fff',
  height = 40,
  radius = 20,
  padding = 4,
}: TopTabBarProps) {
  const [containerW, setContainerW] = useState(0);
  const selectedIndex = tabs.findIndex(t => t.key === selectedKey);
  const currentIndex = selectedIndex < 0 ? 0 : selectedIndex;
  const animValue = useRef(new Animated.Value(currentIndex)).current;

  useEffect(() => {
    Animated.spring(animValue, {
      toValue: selectedIndex,
      useNativeDriver: false,
      bounciness: 8,
    }).start();
  }, [selectedIndex]);

  const onLayout = (e: LayoutChangeEvent) => {
    setContainerW(e.nativeEvent.layout.width);
  };

  if (tabs.length === 0) {
    return null;
  }
  const tabWidth =
    containerW > 0 ? (containerW - padding * 2) / Math.max(1, tabs.length) : 0;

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
          style={{
            position: 'absolute',
            top: padding,
            left: padding,
            width: tabWidth,
            height: height,
            borderRadius: radius,
            backgroundColor: activeBg,
            transform: [
              {
                translateX: animValue.interpolate({
                  inputRange: tabs.map((_, i) => i),
                  outputRange: tabs.map((_, i) => i * tabWidth),
                }),
              },
            ],
          }}
        />
      )}

      {tabs.map((tab, i) => {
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
            activeOpacity={0.7}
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
