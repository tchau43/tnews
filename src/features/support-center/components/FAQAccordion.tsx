import React, { useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  item: FAQItem;
  isExpanded: boolean;
  onToggle: (id: string) => void;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({
  item,
  isExpanded,
  onToggle,
}) => {
  const { colors } = useTheme();
  const animation = useSharedValue(0);
  const [contentHeight, setContentHeight] = React.useState(0);

  React.useEffect(() => {
    animation.value = withTiming(isExpanded ? 1 : 0, {
      duration: 300,
    });
  }, [isExpanded, animation]);

  const iconAnimatedStyle = useAnimatedStyle(() => {
    const rotate = interpolate(animation.value, [0, 1], [0, 180]);
    return {
      transform: [{ rotate: `${rotate}deg` }],
    };
  });

  const contentAnimatedStyle = useAnimatedStyle(() => {
    const height = interpolate(animation.value, [0, 1], [0, contentHeight || 1]);
    return {
      height,
    };
  });

  return (
    <View
      style={{
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        // backgroundColor: colors.,
      }}
    >
      <TouchableOpacity
        accessibilityRole='button'
        accessibilityState={{ expanded: isExpanded }}
        accessibilityLabel={item.question}
        onPress={() => onToggle(item.id)}
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingVertical: 16,
          paddingHorizontal: 20,
        }}
        activeOpacity={0.7}
      >
        <Text
          fontSize={16}
          fontWeight='semibold'
          color={colors.text}
          style={{ flex: 1, marginRight: 12 }}
        >
          {item.question}
        </Text>
        <Animated.View style={iconAnimatedStyle}>
          <Text
            fontSize={16}
            color={colors.textSecondary}
            style={{ fontWeight: 'bold' }}
          >
            ▼
          </Text>
        </Animated.View>
      </TouchableOpacity>

      <Animated.View style={[{ overflow: 'hidden' }, contentAnimatedStyle]}>
        <View
          onLayout={e => setContentHeight(e.nativeEvent.layout.height)}
          style={{
            paddingHorizontal: 20,
            paddingBottom: 16,
            position: 'absolute',
            left: 0,
            right: 0,
          }}
        >
          <Text
            fontSize={14}
            color={colors.textSecondary}
            style={{ lineHeight: 20 }}
          >
            {item.answer}
          </Text>
        </View>
      </Animated.View>
    </View>
  );
};
