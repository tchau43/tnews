import React, { useEffect } from 'react';
import { StyleSheet, Animated } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';

interface LoadingPlaceholderProps {
  count?: number;
}

function SkeletonItem() {
  const { colors } = useTheme();
  const fadeAnim = React.useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const fadeAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0.3,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
    );

    fadeAnimation.start();

    return () => fadeAnimation.stop();
  }, [fadeAnim]);

  return (
    <Box style={[styles.container, { backgroundColor: colors.card }]}>
      <Animated.View
        style={[
          styles.topIndicator,
          {
            backgroundColor: colors.border,
            opacity: fadeAnim,
          },
        ]}
      />

      <Box style={styles.content}>
        <Box flexDirection='row' mb={16}>
          <Box flex={1}>
            <Animated.View
              style={[
                styles.smallPlaceholder,
                {
                  backgroundColor: colors.border,
                  opacity: fadeAnim,
                },
              ]}
            />
            <Animated.View
              style={[
                styles.mediumPlaceholder,
                {
                  backgroundColor: colors.border,
                  opacity: fadeAnim,
                  marginTop: 4,
                },
              ]}
            />
          </Box>

          <Box flex={1} ml={16}>
            <Animated.View
              style={[
                styles.smallPlaceholder,
                {
                  backgroundColor: colors.border,
                  opacity: fadeAnim,
                },
              ]}
            />
            <Animated.View
              style={[
                styles.mediumPlaceholder,
                {
                  backgroundColor: colors.border,
                  opacity: fadeAnim,
                  marginTop: 4,
                },
              ]}
            />
          </Box>
        </Box>

        <Animated.View
          style={[
            styles.smallPlaceholder,
            {
              backgroundColor: colors.border,
              opacity: fadeAnim,
              marginBottom: 8,
            },
          ]}
        />
        <Animated.View
          style={[
            styles.largePlaceholder,
            {
              backgroundColor: colors.border,
              opacity: fadeAnim,
            },
          ]}
        />
      </Box>
    </Box>
  );
}

export default function LoadingPlaceholder({
  count = 3,
}: LoadingPlaceholderProps) {
  return (
    <Box style={styles.wrapper}>
      {Array.from({ length: count }, (_, index) => (
        <SkeletonItem key={index} />
      ))}
    </Box>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 16,
  },
  container: {
    borderRadius: 8,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  topIndicator: {
    height: 4,
    width: '100%',
  },
  content: {
    padding: 16,
  },
  smallPlaceholder: {
    height: 12,
    width: '40%',
    borderRadius: 4,
  },
  mediumPlaceholder: {
    height: 16,
    width: '60%',
    borderRadius: 4,
  },
  largePlaceholder: {
    height: 44,
    width: '100%',
    borderRadius: 8,
  },
});
