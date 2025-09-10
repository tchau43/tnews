import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import { StyleSheet, TouchableOpacity, Animated, Image } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useTheme } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import HomeIcon from '@/assets/icons/HomeIcon';
import RequestIcon from '@/assets/icons/RequestIcon';
import BottomTopBar from '@/assets/svg/BottombarInternal';
import IconHistory from '@/assets/icons/IconHistory';
import IconProfile from '@/assets/icons/IconProfile';

const indexIcon = require('@/assets/images/fingerprint.png');
const indexIconActive = require('@/assets/images/fingerprint-active.png');

type TabCfg =
  | {
      type: 'icon';
      label: string;
      render: (c: string, s?: number) => JSX.Element;
    }
  | {
      type: 'image';
      label: string;
      source: any;
      sourceActive?: any;
      tintable?: boolean;
    };

const CENTER_SIZE = 56;
const BUMP_H = 48;

export default function CustomTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const { colors } = useTheme();
  const { bottom } = useSafeAreaInsets();

  const cfg = useMemo<Record<string, TabCfg>>(
    () => ({
      home: {
        type: 'icon',
        label: 'Home',
        render: (c, s = 24) => <HomeIcon color={c} size={s} />,
      },
      requests: {
        type: 'icon',
        label: 'Requests',
        render: (c, s = 24) => <RequestIcon color={c} size={s} />,
      },
      index: {
        type: 'image',
        label: '',
        source: indexIcon,
        sourceActive: indexIconActive,
        tintable: true,
      },
      history: {
        type: 'icon',
        label: 'History',
        render: (c, s = 24) => <IconHistory color={c} size={s} />,
      },
      profile: {
        type: 'icon',
        label: 'Profile',
        render: (c, s = 24) => <IconProfile color={c} size={s} />,
      },
    }),
    [],
  );

  const specialTabName = 'index';
  const bumpAnim = useRef(new Animated.Value(0)).current;
  const barOpacity = useRef(new Animated.Value(0)).current;

  const isSpecialFocused = state.routes[state.index]?.name === specialTabName;

  useEffect(() => {
    Animated.spring(bumpAnim, {
      toValue: isSpecialFocused ? 1 : 0,
      useNativeDriver: true,
      friction: 7,
      tension: 120,
    }).start();

    Animated.timing(barOpacity, {
      toValue: isSpecialFocused ? 1 : 0,
      duration: isSpecialFocused ? 180 : 1,
      useNativeDriver: true,
    }).start();
  }, [isSpecialFocused]);

  const translateY = bumpAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -20],
  });

  const renderTabItem = useCallback(
    (route: (typeof state.routes)[number], index: number) => {
      const { options } = descriptors[route.key];
      const isFocused = state.index === index;

      const onPress = () => {
        const event = navigation.emit({
          type: 'tabPress',
          target: route.key,
          canPreventDefault: true,
        });

        if (!isFocused && !event.defaultPrevented) {
          navigation.navigate(route.name);
        }
      };

      const item = cfg[route.name];
      const inactiveColor = (colors as any).textSecondary;
      const activeColor = (colors as any).primary;
      const color = isFocused ? activeColor : inactiveColor;

      if (route.name === specialTabName && item?.type === 'image') {
        const src =
          item.sourceActive && isFocused ? item.sourceActive : item.source;

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole='tab'
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            onPress={onPress}
            style={styles.centerTouch}
            activeOpacity={0.8}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Animated.View
              style={[
                styles.centerWrap,
                {
                  transform: [{ translateY }],
                },
              ]}
            >
              <Image
                source={src}
                resizeMode='contain'
                style={styles.centerImage}
              />
            </Animated.View>
          </TouchableOpacity>
        );
      }

      if (item?.type === 'icon') {
        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole='tab'
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            onPress={onPress}
            onLongPress={() =>
              navigation.emit({ type: 'tabLongPress', target: route.key })
            }
            style={styles.tab}
            activeOpacity={0.7}
          >
            <Box h={40} alignItems='center' justifyContent='center'>
              {item.render(color, 24)}
              {!!item.label && (
                <Box marginTop={4}>
                  <Text fontSize={10} color={color}>
                    {item.label}
                  </Text>
                </Box>
              )}
            </Box>
          </TouchableOpacity>
        );
      }

      return <Box key={route.key} style={styles.tab} />;
    },
    [
      cfg,
      colors,
      descriptors,
      navigation,
      state.index,
      state.routes,
      translateY,
    ],
  );

  const dynamicStyles = StyleSheet.create({
    bar: {
      backgroundColor: colors.rank1Bg,
      paddingBottom: Math.max(bottom, 10),
    },
    centerWrap: {
      backgroundColor: colors.rank1Bg,
    },
  });

  return (
    <Box style={[styles.bar, dynamicStyles.bar]}>
      <Animated.View
        pointerEvents='none'
        style={[
          styles.bottomBarBg,
          {
            opacity: barOpacity,
          },
        ]}
      >
        <BottomTopBar />
      </Animated.View>
      <Box
        flexDirection='row'
        alignItems='flex-end'
        justifyContent='space-around'
      >
        {state.routes.map((r, i) => renderTabItem(r, i))}
      </Box>
    </Box>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'relative',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingTop: 8,
    overflow: 'visible',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 12,
  },
  bottomBarBg: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 100,
    height: BUMP_H,
    alignItems: 'center',
  },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    minWidth: 64,
    height: 56,
  },
  centerTouch: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    minWidth: CENTER_SIZE,
  },
  centerImage: {
    width: 40,
    height: 40,
  },
  centerWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
