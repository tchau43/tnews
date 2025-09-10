import { DarkTheme, DefaultTheme } from '@react-navigation/native';
import button from '@/theme/button';
import { colors } from '@/theme/colors';

export const lightColors = {
  primary: colors.blue[500],
  primaryVariant: colors.blue[600],
  primaryVariant2: colors.blue[400],
  primaryVariant3: colors.blue[200],

  // background
  background: colors.greyscale[0],
  surface: colors.greyscale[25],
  error: colors.error[100],

  // border
  border: colors.greyscale[100],

  // text
  text: colors.greyscale[900],
  textSecondary: colors.greyscale[400],
  textTertiary: colors.greyscale[300],
  onPrimary: colors.white,
  onError: colors.white,
  placeholder: colors.greyDarker,

  // insert the colors as palette
  palette: colors,

  // card
  card: colors.greyscale[0],
  rankPrimary: colors.greyscale[200],
  rank1Bg: colors.blue[50],
  timeText: colors.greyscale[400],
  rank1: colors.error[50],  
  rank2: colors.warning[100],

  // warning
  warning: colors.warning[0],
  warningText: colors.warning[200],
};

export const darkColors: ColorType = {
  primary: colors.blue[500],
  primaryVariant: colors.blue[600],
  primaryVariant2: colors.blue[400],
  primaryVariant3: colors.blue[200],

  // background
  background: colors.greyscale[900],
  surface: colors.greyscale[800],
  error: colors.error[100],

  // border
  border: colors.greyscale[100],

  // text
  text: colors.greyscale[0],
  textSecondary: colors.greyscale[400],
  textTertiary: colors.greyscale[300],
  onPrimary: colors.white,
  onError: colors.white,
  placeholder: colors.greyDarker,

  // insert the colors as palette
  palette: colors,

  // card
  card: colors.greyscale[800],
  rankPrimary: colors.greyscale[200],
  timeText: colors.greyscale[400],
  rank1Bg: colors.blue[600],
  rank1: colors.error[50],
  rank2: colors.warning[100],

  // warning
  warning: colors.warning[0],
  warningText: colors.warning[200],
};

// Internal theme colors (Orange-based)
export const lightColorsInternal: ColorType = {
  primary: colors.orange[1],
  primaryVariant: colors.orange[2],
  primaryVariant2: colors.orange[3],
  primaryVariant3: colors.orange[4],

  // background
  background: colors.greyscale[0],
  surface: colors.greyscale[25],
  error: colors.error[100],

  // border
  border: colors.greyscale[100],

  // text
  text: colors.greyscale[900],
  textSecondary: colors.greyscale[400],
  textTertiary: colors.greyscale[300],
  onPrimary: colors.white,
  onError: colors.white,
  placeholder: colors.greyDarker,

  // insert the colors as palette
  palette: colors,

  // card
  card: colors.greyscale[0],
  rankPrimary: colors.greyscale[200],
  rank1Bg: colors.orange[6],
  timeText: colors.greyscale[400],
  rank1: colors.error[50],
  rank2: colors.warning[100],

  // warning
  warning: colors.warning[0],
  warningText: colors.warning[200],
};

export const darkColorsInternal: ColorType = {
  primary: colors.orange[1],
  primaryVariant: colors.orange[2],
  primaryVariant2: colors.orange[3],
  primaryVariant3: colors.orange[4],

  // background
  background: colors.greyscale[900],
  surface: colors.greyscale[800],
  error: colors.error[100],

  // border
  border: colors.greyscale[100],

  // text
  text: colors.greyscale[0],
  textSecondary: colors.greyscale[400],
  textTertiary: colors.greyscale[300],
  onPrimary: colors.white,
  onError: colors.white,
  placeholder: colors.greyDarker,

  // insert the colors as palette
  palette: colors,

  // card
  card: colors.greyscale[800],
  rankPrimary: colors.greyscale[200],
  timeText: colors.greyscale[400],
  rank1Bg: colors.orange[6],
  rank1: colors.error[50],
  rank2: colors.warning[100],

  // warning
  warning: colors.warning[0],
  warningText: colors.warning[200],
};

export const lightTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    ...lightColors,
  },
  components: {
    button: button(lightColors),
  },
};

export const darkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    ...darkColors,
  },
  components: {
    button: button(darkColors),
  },
};

// Internal themes (Orange-based)
export const lightThemeInternal = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    ...lightColorsInternal,
  },
  components: {
    button: button(lightColorsInternal),
  },
};

export const darkThemeInternal = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    ...darkColorsInternal,
  },
  components: {
    button: button(darkColorsInternal),
  },
};

export type ColorType = typeof lightColors;
export type ComponentThemeType = typeof lightTheme.components;
