import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import IconGoBack from '@/assets/icons/IconGoBack';

type GoBackButtonProps = {
  onBack?: () => void;
  size: number
};

export function GoBackButton({ onBack, size }: GoBackButtonProps) {
  const { colors } = useTheme();

  const handlePress = () => {
    if (onBack) {
      onBack();
    }
  };

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: colors.card }]}
      onPress={handlePress}
      activeOpacity={0.7}
      accessibilityRole='button'
      accessibilityLabel='Go back'
    >
      <IconGoBack color={colors.text} />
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