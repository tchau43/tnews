import React, { useCallback, useMemo } from 'react';
import { StyleSheet, TouchableOpacity, Image } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useTheme } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import HomeIcon from '@/assets/icons/HomeIcon';
import RequestIcon from '@/assets/icons/RequestIcon';
import IconHistory from '@/assets/icons/IconHistory';
import IconProfile from '@/assets/icons/IconProfile';
import type { TabCfg } from './types';

const indexIcon = require('@/assets/images/fingerprint.png');
const indexIconActive = require('@/assets/images/fingerprint-active.png');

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
        if (!isFocused && !event.defaultPrevented)
          navigation.navigate(route.name);
      };

      const item = cfg[route.name];
      const inactiveColor = (colors as any).textSecondary ?? colors.text;
      const activeColor = colors.primary;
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
          >
            <Box>
              <Image
                source={src}
                style={{ width: 38, height: 38 }}
                resizeMode='contain'
              />
            </Box>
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
    [cfg, colors, descriptors, navigation, state.index, state.routes],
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
    >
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
  },
});
