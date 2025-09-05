import { DarkTheme, DefaultTheme } from '@react-navigation/native';

export const colors = {
  blue: {
    50: '#D5F2FC',
    100: '#BBEAFB',
    200: '#A2E2F9',
    300: '#89DBF8',
    400: '#6FD3F6',
    500: '#56CBF5',
    600: '#49ADD0',
    700: '#3C8EAC',
    800: '#2F7087',
    900: '#225162',
  },
  greyscale: {
    0: '#FFFFFF',
    25: '#F6F8FA',
    50: '#ECEFF3',
    100: '#DFE1E7',
    200: '#C1C7D0',
    300: '#A4ACB9',
    400: '#818898',
    500: '#666D80',
    600: '#36394A',
    700: '#272835',
    800: '#1A1B25',
    900: '#0D0D12',
  },
  error: {
    0: '#FFF0F3',
    25: '#FADBE1',
    50: '#ED8296',
    100: '#DF1C41',
    200: '#96132C',
    300: '#710E21',
  },
  warning: {
    0: '#FFF6E0',
    25: '#FAEDCC',
    50: '#FCDA83',
    100: '#FFBE4C',
    200: '#966422',
    300: '#5C3D1F',
  },
  success: {
    0: '#EFFEFA',
    25: '#DDF3EF',
    50: '#9EE1D4',
    100: '#40C4AA',
    200: '#28806F',
    300: '#184E44',
  },
  sky: {
    0: '#F0FBFF',
    25: '#D1F0FA',
    100: '#33CFFF',
    200: '#116B97',
    300: '#0C4E6E',
  },
  black: '#000000',
  greyDarkest: '#636566',
  greyDarker: '#8B8E8F',
  greyDark: '#B3B6B8',
  grey: {
    100: '#DBDFE1',
    50: '#EDEFF0',
    20: '#F8F9F9',
  },
  white: '#FFFFFF',
  whiteTransparent: 'rgba(255, 255, 255, 0)',
  yellow: {
    100: '#FED141',
    50: '#FEE8A0',
    20: '#FFF6D9',
  },
  lightGreen: {
    100: '#6ECEB2',
    50: '#B6E6D8',
    20: '#E2F5F0',
  },
  red: '#B30909',
  redLight: '#FEF3F3',
  green: '#03824F',
  greenLight: '#F2F9F6',
  brown: {
    100: '#391900',
  },
  AquaBlue: '#56CBF5',
};

// Tạo light colors - chỉ thêm custom colors
export const lightColors = {
  // Base colors từ React Navigation
  ...DefaultTheme.colors,

  // Custom colors từ file colors.ts của bạn
  background: colors.greyscale[0], // #FFFFFF
  surface: colors.greyscale[0], // #FFFFFF
  text: colors.greyscale[900], // #0D0D12
  textMuted: colors.greyscale[400], // #818898
  link: colors.success[100], // #40C4AA
  separator: colors.greyscale[100], // #DFE1E7
  sheet: colors.greyscale[0], // #FFFFFF
  overlay: 'rgba(0,0,0,0.5)',

  // Giữ nguyên primary
  primary: colors.AquaBlue, // #56CBF5
};

// Tạo dark colors - chỉ thêm custom colors
export const darkColors = {
  // Base colors từ React Navigation
  ...DarkTheme.colors,

  // Custom colors cho dark mode
  background: colors.greyscale[900], // #0D0D12
  surface: colors.greyscale[800], // #1A1B25
  text: colors.greyscale[0], // #FFFFFF
  textMuted: colors.greyscale[300], // #A4ACB9
  link: colors.greyscale[0], // #FFFFFF (chữ xanh → trắng)
  separator: colors.greyscale[700], // #272835
  sheet: colors.greyscale[800], // #1A1B25
  overlay: 'rgba(0,0,0,0.8)',

  // Giữ nguyên primary
  primary: colors.AquaBlue, // #56CBF5
};

// Tạo theme objects - theo cách Ayora
export const lightTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    ...lightColors,
  },
  components: {},
};

export const darkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    ...darkColors,
  },
  components: {},
};

// Type cho TypeScript
export type ColorType = typeof lightColors;
