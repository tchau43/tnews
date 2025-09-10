import button from '@/theme/button';
import { colors } from '@/theme/colors';
import { DarkTheme, DefaultTheme } from '@react-navigation/native';

export const lightColors = {
  primary: colors.blue[500],
  primaryVariant: colors.blue[600],
  primaryVariant2: colors.blue[400],
  primaryVariant3: colors.blue[200],

  // background
  backgroundSecondary: '#F6F8FA',
  background: colors.greyscale[0], // #FFFFFF (trắng)
  surface: '#F2F2F7', // #FFFFFF (trắng) - SỬA
  error: '#F2F2F7',

  // border
  border: colors.greyscale[100],
  separator: colors.greyscale[100], // Thêm

  // text
  text: colors.greyscale[900], // #0D0D12 (đen)
  textSecondary: colors.greyscale[400], // #818898 (xám)
  textTertiary: colors.greyscale[300],
  onPrimary: colors.white,
  onError: colors.white,
  placeholder: colors.greyDarker,

  // Thêm các màu quan trọng
  link: colors.success[100], // #40C4AA (xanh)
  overlay: 'rgba(0,0,0,0.5)', // nền mờ
  font: colors.blue[500],
  fontBg: colors.blue[50],
  notFontBg: colors.greyscale[25],
  backgroundNews: colors.greyscale[25],
  iconNews: colors.greyscale[0],
  iconUnSelect: colors.greyscale[400],
  // insert the colors as palette
  palette: colors,
};

export type ColorType = typeof lightColors;

export const darkColors: ColorType = {
  primary: colors.blue[500],
  primaryVariant: colors.blue[600],
  primaryVariant2: colors.blue[400],
  primaryVariant3: colors.blue[200],

  // background
  backgroundSecondary: '#225162',
  background: colors.greyscale[900], // #0D0D12 (đen)
  surface: colors.greyscale[800], // #1A1B25 (đen) - SỬA
  error: colors.error[100],

  // border
  border: colors.greyscale[700],
  separator: colors.greyscale[700], // Thêm

  // text
  text: colors.greyscale[0], // #FFFFFF (trắng)
  textSecondary: colors.greyscale[300], // #A4ACB9 (xám sáng) - SỬA
  textTertiary: colors.greyscale[200],
  onPrimary: colors.white,
  onError: colors.white,
  placeholder: colors.greyDarker,

  // Thêm các màu quan trọng
  link: colors.greyscale[0], // #FFFFFF (trắng) - chữ xanh → trắng
  overlay: 'rgba(0,0,0,0.8)', // nền mờ đậm hơn
  font: colors.white,
  fontBg: colors.blue[900],
  notFontBg: colors.greyscale[25],
  backgroundNews: colors.greyscale[900],
  iconNews: colors.greyscale[800],
  iconUnSelect: colors.greyscale[400],
  // insert the colors as palette
  palette: colors,
};

export const lightTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, ...lightColors },
  components: { button: button(lightColors) },
};

export const darkTheme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, ...darkColors },
  components: { button: button(darkColors) },
};
