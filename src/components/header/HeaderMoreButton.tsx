import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import IconMoreDetail from '@/assets/icons/IconMoreDetail';

type Props = {
  onPress?: () => void;
};

export function MoreButton({ onPress }: Props) {
  const { colors } = useTheme();
  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: colors.card }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <IconMoreDetail width={25} height={25} color={colors.text} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 44,
    height: 44,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
