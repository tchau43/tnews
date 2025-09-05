import { useState } from 'react';
import { useColorScheme as useSystemColorScheme } from 'react-native';

export const useColorScheme = () => {
  const systemColorScheme = useSystemColorScheme();
  const [colorScheme, setColorScheme] = useState<'light' | 'dark'>('light');

  return { colorScheme, setColorScheme };
};
