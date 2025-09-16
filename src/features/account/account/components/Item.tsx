import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Link, type Href, type LinkProps } from 'expo-router';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import UserCircle from '@/assets/icons/svg/UserCircle';
import InformationCircle from '@/assets/icons/svg/InformationCircle';
import Globe from '@/assets/icons/svg/Globe';
import BlockSquare from '@/assets/icons/svg/BlockSquare';
import Bell01 from '@/assets/icons/svg/Bell01';
import Trash05 from '@/assets/icons/svg/Trash05';
import Locked from '@/assets/icons/svg/Locked';
import ChevronRight from '@/assets/icons/svg/ChevronRight';
import QuestionCircle from '@/assets/icons/svg/QuestionCircle';
import DocumentKey from '@/assets/icons/svg/DocumentKey20';
import Logout05 from '@/assets/icons/svg/Logout05';
import { Moon01 } from '@/assets/icons/svg/Moon01';

const icons = {
  UserCircle,
  InformationCircle,
  Globe,
  BlockSquare,
  Bell01,
  Trash05,
  Locked,
  ChevronRight,
  QuestionCircle,
  DocumentKey,
  Logout05,
  Moon01,
};

type IconName = Exclude<keyof typeof icons, 'ChevronRight'>;

export type ItemProps = {
  icon: IconName;
  label: string;
  href?: Href;
  onPress?: LinkProps['onPress'];
  rightExtra?: React.ReactNode;
  labelColor?: string;
  iconColor?: string;
  size?: number;
};

export const Item: React.FC<ItemProps> = ({
  icon,
  label,
  href,
  onPress,
  rightExtra,
  labelColor,
  iconColor,
  size,
}) => {
  const { colors } = useTheme();
  const navigable = Boolean(href); // Only show chevron when navigating to new screen

  const content = (
    <TouchableOpacity
      style={styles.listItem}
      onPress={!href ? onPress : undefined}
      disabled={!onPress && !href}
      accessibilityRole='button'
      accessibilityState={{ disabled: !onPress && !href }}
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
    >
      <Box
        width={size || 24}
        height={size || 24}
        marginRight={16}
        alignItems='center'
        justifyContent='center'>
        {React.createElement(icons[icon], { color: iconColor || colors.textSecondary })}
      </Box>
      <Text
        fontSize={FontSize.LARGE}
        style={{ flex: 1 }}
        color={labelColor || colors.text}
      >
        {label}
      </Text>
      {rightExtra}
      {navigable ? <ChevronRight size={20} color={colors.text} /> : null}
    </TouchableOpacity>
  );

  if (href) {
    return (
      <Link href={href} asChild onPress={onPress}>
        {content}
      </Link>
    );
  }

  return content;
};

const styles = {
  listItem: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    // minHeight: 44,
    // paddingVertical: 10,
  },
};
