import React, { useState } from 'react';
import { TouchableOpacity, StyleSheet, Animated, View } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTranslation } from 'react-i18next';
import type { OTStatus } from '../types';
import { FontSize } from '@/theme/fonts';

interface StatusTabBarProps {
  selectedStatus: OTStatus;
  onStatusChange: (status: OTStatus) => void;
  style?: object;
}

export default function StatusTabBar({
  selectedStatus,
  onStatusChange,
  style,
}: StatusTabBarProps) {
  const { colors } = useTheme();
  const { t } = useTranslation('overtime');
  // const containerRef = useRef<View>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  const tabs = [
    { key: 'pending' as OTStatus, label: t('pending') },
    { key: 'approved' as OTStatus, label: t('approved') },
    { key: 'rejected' as OTStatus, label: t('rejected') },
  ];

  const selectedIndex = tabs.findIndex(tab => tab.key === selectedStatus);
  const animatedValue = React.useRef(new Animated.Value(selectedIndex)).current;

  React.useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: selectedIndex,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [selectedIndex, animatedValue]);
  // Account for container horizontal padding (padding={4} → left+right = 8)
  const containerHorizontalPadding = 8;
  const tabWidth = (containerWidth - containerHorizontalPadding) / 3; // Dynamic width for each tab
  // console.log('Current tabWidth:', tabWidth);

  return (
    <Box px={16} py={16} position='relative'>
      {/* Container chứa tất cả animated tabs */}
      <Box 
        flexDirection='row' 
        bgColor={colors.surface} 
        borderRadius={25} 
        padding={4} 
        position='relative'
        onLayout={(event) => {
          const { width } = event.nativeEvent.layout;
          setContainerWidth(width);
          // console.log('Container width:', width);
          // console.log('Tab width:', width / 3);
        }}
      >
        {/* Animated background - di chuyển giữa 3 phần */}
        <Animated.View
          style={[
            {
              position: 'absolute',
              left: 4,
              height: 40,
              borderRadius: 999,
            },
            {
              backgroundColor: colors.primary,
              width: tabWidth,
              transform: [
                {
                  translateX: animatedValue.interpolate({
                    inputRange: [0, 1, 2],
                    outputRange: [0, tabWidth, tabWidth * 2],
                  }),
                },
              ],
            },
          ]}
        />
        
        {/* Chia thành 3 box con căn đều */}
        {tabs.map((tab, index) => {
          const isSelected = selectedStatus === tab.key;

          return (
            <Box
              key={tab.key}
              flex={1}
              alignItems='center'
              justifyContent='center'
              py={8}
              w={tabWidth}
              onLayout={(event) => {
                const { width } = event.nativeEvent.layout;
                // console.log(`Tab ${tab.key} width:`, width);
              }}
            >
              <TouchableOpacity
                onPress={() => onStatusChange(tab.key)}
                style={{ zIndex: 1 }}
              >
                <Text
                  fontSize={FontSize.MEDIUM}
                  fontWeight={isSelected ? 'semibold' : 'medium'}
                  color={isSelected ? colors.background : colors.textSecondary}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

