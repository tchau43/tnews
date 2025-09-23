import React, { useCallback, useMemo, useState, useEffect } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Dimensions,
  Animated,
} from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useTheme } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import HomeIcon from '@/assets/icons/HomeIcon';
import RequestIcon from '@/assets/icons/RequestIcon';
import IconHistory from '@/assets/icons/IconHistory';
import IconProfile from '@/assets/icons/IconProfile';
import ActiveTouchID from '@/assets/svg/ActiveTouchID';
import UnactiveTouchID from '@/assets/svg/UnactiveTouchID';
import Svg, { Path, Rect } from 'react-native-svg';
import DropShadow from 'react-native-drop-shadow';

import { Canvas, Path as SkiaPath, Skia } from '@shopify/react-native-skia';

import type { TabCfg } from './types';

export default function CustomTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const { colors } = useTheme();
  const { bottom } = useSafeAreaInsets();

  const screenWidth = Dimensions.get('window').width;

  // Animation cho hiệu ứng nhô lên và float
  const elevationAnim = useState(new Animated.Value(0))[0];
  const scaleAnim = useState(new Animated.Value(1))[0];
  const borderAnim = useState(new Animated.Value(0))[0];
  const floatAnim = useState(new Animated.Value(0))[0];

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
        type: 'component',
        label: '',
        activeComponent: ActiveTouchID,
        inactiveComponent: UnactiveTouchID,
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
  const specialTabIndex = state.routes.findIndex(
    route => route.name === specialTabName,
  );
  const isTouchIDActive = state.routes[state.index].name === specialTabName;

  // Smooth elevation animation
  useEffect(() => {
    const animations = [
      Animated.spring(elevationAnim, {
        toValue: isTouchIDActive ? 1 : 0,
        tension: 80,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: isTouchIDActive ? 1.15 : 1,
        tension: 100,
        friction: 10,
        useNativeDriver: true,
      }),
      Animated.spring(borderAnim, {
        toValue: isTouchIDActive ? 1 : 0,
        tension: 60,
        friction: 8,
        useNativeDriver: false,
      }),
    ];

    Animated.parallel(animations).start();
  }, [isTouchIDActive, elevationAnim, scaleAnim, borderAnim]);

  // Float animation khi TouchID active
  useEffect(() => {
    if (isTouchIDActive) {
      const floating = Animated.loop(
        Animated.sequence([
          Animated.timing(floatAnim, {
            toValue: 1,
            duration: 2500,
            useNativeDriver: true,
          }),
          Animated.timing(floatAnim, {
            toValue: 0,
            duration: 2500,
            useNativeDriver: true,
          }),
        ]),
      );
      floating.start();
      return () => floating.stop();
    } else {
      floatAnim.setValue(0);
    }
  }, [isTouchIDActive, floatAnim]);

  // Calculate border position
  const borderHeight = 31;
  const borderWidth = Math.round((202.9 / 45.5) * borderHeight);

  const tabWidth = screenWidth / state.routes.length;
  const touchIDTabCenter = specialTabIndex * tabWidth + tabWidth / 2;
  const borderLeft = touchIDTabCenter - borderWidth / 2;

  const createBorderPath = () => {
    const leftSide = borderLeft;
    const rightSide = borderLeft + borderWidth;

    return `
      M 0,0 
      L ${leftSide},0 
      C ${leftSide + 30},0 ${leftSide + 40},-8 ${leftSide + 50},-14
      C ${leftSide + 40},-16 ${leftSide + 60},-16 ${rightSide - 60},-16
      C ${rightSide - 60},-16 ${rightSide - 50},-14 ${rightSide - 40},-8
      C ${rightSide - 40},0 ${rightSide},0 ${rightSide},0
      L ${screenWidth},0
    `;
  };

  const renderTabItem = useCallback(
    (route: (typeof state.routes)[number], index: number) => {
      const { options } = descriptors[route.key];
      const isFocused = state.index === index;
      const isSpecialTab = route.name === specialTabName;

      const onPress = () => {
        const event = navigation.emit({
          type: 'tabPress',
          target: route.key,
          canPreventDefault: true,
        });
        if (!isFocused && !event.defaultPrevented)
          navigation.navigate(route.name);
      };

      const item = cfg[route.name];
      const inactiveColor = (colors as any).textSecondary ?? colors.text;
      const activeColor = colors.primary;
      const color = isFocused ? activeColor : inactiveColor;

      if (isSpecialTab && item?.type === 'component') {
        const TouchIDComponent = isFocused
          ? item.activeComponent
          : item.inactiveComponent;

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole='tab'
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            onPress={onPress}
            style={[styles.centerTouch, { width: tabWidth }]}
            activeOpacity={0.8}
          >
            <Animated.View
              style={[
                styles.specialTabContainer,
                {
                  transform: [
                    { scale: scaleAnim },
                    {
                      translateY: elevationAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, -15],
                      }),
                    },
                    // Float effect - bay lên xuống nhẹ nhàng
                    {
                      translateY: isFocused
                        ? floatAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: [-4, -7], // Float thêm 4px
                          })
                        : 0,
                    },
                  ],
                  // Bỏ backgroundColor
                  shadowColor: isFocused ? activeColor : 'transparent',
                  shadowOffset: { width: 0, height: 12 },
                  shadowOpacity: isFocused ? 0.25 : 0,
                  shadowRadius: isFocused ? 16 : 0,
                  elevation: isFocused ? 12 : 0,
                },
              ]}
            >
              <Animated.View
                style={{
                  opacity: elevationAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.7, 1],
                  }),
                }}
              >
                {TouchIDComponent ? <TouchIDComponent /> : null}
              </Animated.View>
            </Animated.View>
          </TouchableOpacity>
        );
      }

      // Regular tabs với subtle lift
      if (item?.type === 'icon') {
        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole='tab'
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            onPress={onPress}
            style={[styles.tab, { width: tabWidth }]}
            activeOpacity={0.7}
          >
            <Animated.View
              style={{
                transform: [
                  {
                    scale: isFocused ? 1.08 : 1,
                  },
                  {
                    translateY: isFocused ? -2 : 0,
                  },
                ],
                opacity: isFocused ? 1 : 0.8,
              }}
            >
              <Box h={40} alignItems='center' justifyContent='center'>
                {item.render ? item.render(color, 24) : null}
                {!!item.label && (
                  <Box marginTop={4}>
                    <Text
                      fontSize={10}
                      color={color}
                      style={{
                        fontWeight: isFocused ? '600' : '400',
                      }}
                    >
                      {item.label}
                    </Text>
                  </Box>
                )}
              </Box>
            </Animated.View>
          </TouchableOpacity>
        );
      }

      return <Box key={route.key} style={[styles.tab, { width: tabWidth }]} />;
    },
    [
      cfg,
      colors,
      descriptors,
      navigation,
      state.index,
      state.routes,
      tabWidth,
      elevationAnim,
      scaleAnim,
      floatAnim,
    ],
  );

  return (
    <Box
      position='relative'
      flexDirection='column'
      justifyContent='flex-end'
      paddingTop={8}
      backgroundColor={
        (colors as any).rank1Bg ?? colors.card ?? colors.background
      }
      paddingBottom={bottom}
      borderTopLeftRadius={16}
      borderTopRightRadius={16}
      style={{
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
      }}
    >
      {/* Animated border */}
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          {
            top: 0,
            zIndex: 0,
            opacity: borderAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0.3, 1],
            }),
          },
        ]}
      >
        <Svg
          width={screenWidth}
          height={100}
          style={{ position: 'absolute', top: 0 }}
        >
          <Path
            d={
              isTouchIDActive ? createBorderPath() : `M 0,0 L ${screenWidth},0`
            }
            fill='none'
            stroke='rgba(0, 0, 0, 0.06)'
            strokeWidth={0.5}
          />
        </Svg>
      </Animated.View>

      {/* Smooth curved border */}
      <Animated.View
        style={[
          styles.curvedBorderWrapper,
          {
            left: borderLeft,
            width: borderWidth,
            height: borderHeight + 8,
            opacity: borderAnim,
            transform: [
              {
                scaleY: borderAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.5, 1],
                }),
              },
              {
                translateY: borderAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [10, 0],
                }),
              },
            ],
          },
        ]}
      >

        {/* Main curved shape */}
        <DropShadow
        style={{
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: 0,
          },
          shadowOpacity: 0.1,
          shadowRadius: 5,
        }}>
        <Svg
          style={styles.mainBorder}
          width={borderWidth}
          height={borderHeight}
          viewBox='0 0 202.9 45.5'
        
        >
          <Path
            d='M6.7,45.5c5.7,0.1,14.1-0.4,23.3-4c5.7-2.3,9.9-5,18.1-10.5c10.7-7.1,11.8-9.2,20.6-14.3c5-2.9,9.2-5.2,15.2-7c7.1-2.1,13.3-2.3,17.6-2.1c4.2-0.2,10.5,0.1,17.6,2.1c6.1,1.8,10.2,4.1,15.2,7c8.8,5,9.9,7.1,20.6,14.3c8.3,5.5,12.4,8.2,18.1,10.5c9.2,3.6,17.6,4.2,23.3,4H6.7z'
            fill={(colors as any).rank1Bg ?? colors.card ?? colors.background}
            stroke='rgba(0, 0, 0, 0.04)'
            strokeWidth={0.5}
          />
        </Svg>
        </DropShadow>
        <Svg
          style={[{ transform: [{ translateY: 1 }, { scale: 1.1 }] }]}
          width={borderWidth}
          height={borderHeight + 16}
          viewBox={`0 0 202.9 ${45.5 + 16}`}
        >
          {/* Extend a solid rect below to cover any remaining shadow */}
          <Rect
            x={0}
            y={45.5}
            width={202.9}
            height={16}
            fill={(colors as any).rank1Bg ?? colors.card ?? colors.background}
          />
          <Path
            d='M6.7,45.5c5.7,0.1,14.1-0.4,23.3-4c5.7-2.3,9.9-5,18.1-10.5c10.7-7.1,11.8-9.2,20.6-14.3c5-2.9,9.2-5.2,15.2-7c7.1-2.1,13.3-2.3,17.6-2.1c4.2-0.2,10.5,0.1,17.6,2.1c6.1,1.8,10.2,4.1,15.2,7c8.8,5,9.9,7.1,20.6,14.3c8.3,5.5,12.4,8.2,18.1,10.5c9.2,3.6,17.6,4.2,23.3,4H6.7z'
            fill={(colors as any).rank1Bg ?? colors.card ?? colors.background}
          />
        </Svg>
      </Animated.View>

      <Box flexDirection='row' alignItems='flex-end' style={{ zIndex: 10 }}>
        {state.routes.map((r, i) => renderTabItem(r, i))}
      </Box>
    </Box>
  );
}

const styles = StyleSheet.create({
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    height: 56,
  },
  centerTouch: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    paddingHorizontal: 10,
  },
  specialTabContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 54,
    height: 54,
    // Bỏ borderRadius để không có background tròn
  },
  curvedBorderWrapper: {
    position: 'absolute',
    top: -30,
    zIndex: 5,
  },
  mainBorder: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
});
