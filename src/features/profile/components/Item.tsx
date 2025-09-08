import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Link, type Href, type LinkProps } from 'expo-router';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import UserCircle from '@/components/common/Icons/UserCircle';
import InformationCircle from '@/components/common/Icons/InformationCircle';
import Globe from '@/components/common/Icons/Globe';
import BlockSquare from '@/components/common/Icons/BlockSquare';
import Bell01 from '@/components/common/Icons/Bell01';
import Trash05 from '@/components/common/Icons/Trash05';
import Locked from '@/components/common/Icons/Locked';
import ChevronRight from '@/components/common/Icons/ChevronRight';
import QuestionCircle from '@/components/common/Icons/QuestionCircle';
import DocumentKey from '@/components/common/Icons/DocumentKey20';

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
};

type IconName = Exclude<keyof typeof icons, 'ChevronRight'>;

export type ItemProps = {
  icon: IconName;
  label: string;
  href?: Href;
  onPress?: LinkProps['onPress'];
  rightExtra?: React.ReactNode;
};

export const Item: React.FC<ItemProps> = ({
  icon,
  label,
  href,
  onPress,
  rightExtra,
}) => {
  const { colors } = useTheme();
  const navigable = Boolean(href || onPress);

  const content = (
    <TouchableOpacity
      style={styles.listItem}
      onPress={!href ? onPress : undefined}
      disabled={!onPress && !href}
      accessibilityRole="button"
      accessibilityState={{ disabled: !onPress && !href }}
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
    >
      <Box style={styles.itemIcon}>
        {React.createElement(icons[icon], { color: colors.text })}
      </Box>
      <Text fontSize={FontSize.LARGE} style={{ flex: 1 }}>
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
  itemIcon: {
    width: 24,
    height: 24,
    marginRight: 16,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
};
