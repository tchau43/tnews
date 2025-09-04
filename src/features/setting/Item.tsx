import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';

export type ItemProps = {
  icon: string;
  label: string;
  href?: string;
  onPress?: () => void;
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
    >
      <Box style={styles.itemIcon}>
        <Feather
          name={icon as any}
          size={20}
          color={colors.palette.greyscale[400]}
        />
      </Box>
      <Text fontSize={FontSize.LARGE} style={{ flex: 1 }}>
        {label}
      </Text>
      {rightExtra}
      {navigable ? (
        <Feather
          name="chevron-right"
          size={20}
          color={colors.palette.greyscale[400]}
        />
      ) : null}
    </TouchableOpacity>
  );

  if (href) {
    return (
      <Link href={href as any} asChild onPress={onPress}>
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
  },
  itemIcon: {
    width: 24,
    height: 24,
    marginRight: 16,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
};
