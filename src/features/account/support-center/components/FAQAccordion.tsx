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
import { HighlightText } from '@/components/common/HighlightText/HighlightText';
import { useTheme } from '@react-navigation/native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { FontSize } from '@/theme/fonts';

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
  searchText?: string;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({
  item,
  isExpanded,
  onToggle,
  isLast,
  searchText = '',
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
        <HighlightText
          text={item.question}
          searchText={searchText}
          normalStyle={{
            fontSize: FontSize.LARGE,
            fontWeight: 'semibold',
            color: colors.text,
            flex: 1,
            marginRight: 12,
          }}
          highlightStyle={{
            fontSize: FontSize.LARGE,
            fontWeight: 'semibold',
            color: colors.primary,
            backgroundColor: colors.primary + '20',
          }}
        />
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
          <HighlightText
            text={item.answer}
            searchText={searchText}
            normalStyle={{
              fontSize: FontSize.MEDIUM,
              color: colors.textSecondary,
              lineHeight: 20,
            }}
            highlightStyle={{
              fontSize: FontSize.MEDIUM,
              color: colors.primary,
              backgroundColor: colors.primary + '20',
              lineHeight: 20,
            }}
          />
        </Box>
      </Animated.View>

      {!isLast && (
        <Box style={{ height: 1, backgroundColor: colors.border, marginHorizontal: 16 }} />
      )}
    </Box>
  );
};
