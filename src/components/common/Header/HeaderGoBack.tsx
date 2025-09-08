import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import IconGoBack from '@/assets/icons/IconGoBack';

type GoBackButtonProps = {
  onBack?: () => void;
};

export function GoBackButton({ onBack }: GoBackButtonProps) {
  const { colors } = useTheme();
  const router = useRouter();

  const handlePress = () => {
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  };

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: colors.card }]}
      onPress={handlePress}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel="Go back"
    >
      <IconGoBack width={17} height={17} color={colors.text} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
