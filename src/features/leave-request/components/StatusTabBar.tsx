import React from 'react';
import { Dimensions } from 'react-native';
import type { LayoutChangeEvent } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  interpolateColor,
} from 'react-native-reanimated';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

import { Box } from '@/components/common/Layout/Box';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { STATUS, type Status } from '../types/types';
import { colors } from '@/theme/colors';

const { width: screenWidth } = Dimensions.get('window');

const StatusTabBar = ({
  scrollX,
  onPressTab,
}: {
  scrollX: Animated.SharedValue<number>;
  onPressTab: (status: Status) => void;
}) => {
  const { colors } = useTheme();
  const { t } = useTranslation('leaveRequest');

  const itemWidth = useSharedValue(0);

  const highlightStyle = useAnimatedStyle(() => {
    const pageIndex = scrollX.value / screenWidth;
    return {
      transform: [{ translateX: pageIndex * itemWidth.value }],
      width: itemWidth.value,
    };
  });

  const handleLayout = (e: LayoutChangeEvent) => {
    itemWidth.value = e.nativeEvent.layout.width / Object.keys(STATUS).length;
  };

  return (
    <Box
      flexDirection='row'
      bgColor={'#F6F6F6'}
      borderRadius={BorderRadius.FULL}
      overflow='hidden'
      position='relative'
      onLayout={handleLayout}
      mt={16}
    >
      <Animated.View
        style={[
          {
            position: 'absolute',
            height: '100%',
            backgroundColor: colors.palette.orange[1],
            borderRadius: BorderRadius.FULL,
          },
          highlightStyle,
        ]}
      />

      {Object.entries(STATUS).map(([key, value], index) => {
        const animatedTextStyle = useAnimatedStyle(() => {
          const inputRange = [
            (index - 1) * screenWidth,
            index * screenWidth,
            (index + 1) * screenWidth,
          ];
          return {
            color: interpolateColor(scrollX.value, inputRange, [
              '#999999',
              '#ffffff',
              '#999999',
            ]),
          };
        });

        return (
          <Box
            key={key}
            flex={1}
            alignItems='center'
            justifyContent='center'
            py={6}
            onPress={() => onPressTab(value)}
          >
            <Animated.Text
              style={[
                {
                  fontSize: FontSize.LARGE,
                  fontWeight: '500',
                },
                animatedTextStyle,
              ]}
            >
              {t(`historyScreen.${value}`)}
            </Animated.Text>
          </Box>
        );
      })}
    </Box>
  );
};

export default StatusTabBar;
