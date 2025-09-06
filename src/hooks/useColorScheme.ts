import { useColorScheme as useSystemColorScheme } from 'react-native';
import { useThemeStore } from '../store/themeStore';

export const useColorScheme = () => {
  const systemColorScheme = useSystemColorScheme();
  const colorScheme = useThemeStore(s => s.colorScheme);
  const setColorScheme = useThemeStore(s => s.setColorScheme);
  const effective = colorScheme === 'light' ? 'light' : colorScheme;
  return { colorScheme: effective as 'light' | 'dark', setColorScheme };
};
