import React from 'react';
import { TouchableOpacity } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
import { useTheme } from '@react-navigation/native';
import Ionicons from '@expo/vector-icons/Ionicons';

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  item: FAQItem;
  isExpanded: boolean;
  onToggle: (id: string) => void;
  isLast?: boolean;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({
  item,
  isExpanded,
  onToggle,
  isLast,
}) => {
  const { colors } = useTheme();
  const animation = useSharedValue(isExpanded ? 1 : 0);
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
    <Box>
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
          paddingHorizontal: 16,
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
          <Ionicons
            name="chevron-down"
            size={20}
            color={colors.textSecondary as string}
          />
        </Animated.View>
      </TouchableOpacity>

      <Animated.View style={[{ overflow: 'hidden' }, contentAnimatedStyle]}>
        <Box
          onLayout={e => setContentHeight(e.nativeEvent.layout.height)}
          px={20}
          pb={16}
          position='absolute'
          left={0}
          right={0}
          top={0}
        >
          <Text
            fontSize={14}
            color={colors.textSecondary}
            style={{ lineHeight: 20 }}
          >
            {item.answer}
          </Text>
        </Box>
      </Animated.View>

      {!isLast && (
        <Box style={{ height: 1, backgroundColor: colors.border, marginHorizontal: 16 }} />
      )}
    </Box>
  );
};
