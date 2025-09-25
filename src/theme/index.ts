import button from '@/theme/button';
import { colors } from '@/theme/colors';
import { DarkTheme, DefaultTheme } from '@react-navigation/native';

export const lightColors = {
  primary: colors.blue[500],
  primaryVariant: colors.blue[600],
  primaryVariant2: colors.blue[400],
  primaryVariant3: colors.blue[200],

  background: colors.greyscale[0],
  surface: colors.greyscale[25],
  error: colors.error[100],
  errorInputBg: colors.error[0],

  border: colors.greyscale[100],
  separator: colors.greyscale[100],

  text: colors.greyscale[900], // #0D0D12
  textSecondary: colors.greyscale[400], // #818898
  textTertiary: colors.greyscale[300],
  onPrimary: colors.white,
  onError: colors.white,
  placeholder: colors.greyDarker,

  link: colors.success[100], // #40C4AA
  overlay: 'rgba(0,0,0,0.5)',
  font: colors.blue[500],

  fontBg: colors.blue[50],
  notFontBg: colors.greyscale[25],
  backgroundNews: colors.greyscale[25],
  iconNews: colors.greyscale[0],
  iconUnselected: colors.greyscale[400],
  iconHeart: colors.error[100],
  iconBookMark: colors.warning[100],
  borderBackground: colors.blue[500],
  borderCard: colors.whiteTransparent,
  palette: colors,
  topicHashTagBg: colors.greyscale[50],
  bgWarning: colors.warning[0],
  iconWarning: colors.warning[200],

  card: colors.greyscale[0],
  rankPrimary: colors.greyscale[200],
  rank1Bg: colors.blue[50],
  timeText: colors.greyscale[400],
  rank1: colors.error[50],
  rank2: colors.warning[100],
  // warning
  warningBg: colors.warning[0],
  warningText: colors.warning[200],
  unreadNotification: {
    bgColor: colors.orange[3],
    border: colors.orange[2],
    dot: colors.orange[1],
  },
  transparent: colors.whiteTransparent,

  toggleInactive: colors.greyscale[50],

  follow: {
    text: colors.white,
    border: 'transparent',
    bgColor: colors.blue[500],
  },
  following: {
    text: colors.black,
    border: colors.greyscale[100],
    bgColor: colors.white,
  },
};

export const darkColors: ColorType = {
  primary: colors.blue[500],
  primaryVariant: colors.blue[600],
  primaryVariant2: colors.blue[400],
  primaryVariant3: colors.blue[200],

  background: colors.greyscale[800],
  surface: colors.greyscale[900],
  error: colors.error[100],
  errorInputBg: colors.greyscale[800],

  border: colors.greyscale[700],
  separator: colors.greyscale[700],

  text: colors.greyscale[0], // #FFFFFF
  textSecondary: colors.greyscale[300], // #A4ACB9
  textTertiary: colors.greyscale[200],
  onPrimary: colors.white,
  onError: colors.white,
  placeholder: colors.greyDarker,

  link: colors.success[100], // #40C4AA
  overlay: 'rgba(0,0,0,0.8)',
  font: colors.white,
  fontBg: colors.blue[900],
  notFontBg: colors.greyscale[25],
  backgroundNews: colors.greyscale[900],
  iconNews: colors.greyscale[800],
  iconUnselected: colors.greyscale[400],
  iconHeart: colors.error[100],
  iconBookMark: colors.warning[100],
  borderBackground: colors.blue[500],
  borderCard: colors.greyBorder,
  palette: colors,
  topicHashTagBg: colors.greyscale[800],
  bgWarning: colors.warning[0],
  iconWarning: colors.warning[200],

  card: colors.greyscale[800],
  rankPrimary: colors.greyscale[200],
  timeText: colors.greyscale[0],
  rank1Bg: colors.blue[600],
  rank1: colors.error[50],
  rank2: colors.warning[100],
  // warning
  warningBg: colors.warning[0],
  warningText: colors.warning[200],
  unreadNotification: {
    bgColor: colors.orange[3],
    border: colors.orange[2],
    dot: colors.orange[1],
  },
  transparent: colors.whiteTransparent,

  toggleInactive: colors.greyscale[200],

  follow: {
    text: colors.white,
    border: 'transparent',
    bgColor: colors.blue[500],
  },
  following: {
    text: colors.white,
    border: colors.greyscale[700],
    bgColor: colors.greyscale[800],
  },
};

export const lightColorsInternal: ColorType = {
  primary: colors.orange[1],
  primaryVariant: colors.orange[2],
  primaryVariant2: colors.orange[3],
  primaryVariant3: colors.orange[4],

  background: colors.greyscale[0],
  surface: colors.greyscale[25],
  error: colors.error[100],
  errorInputBg: colors.error[0],

  border: colors.greyscale[100],
  separator: colors.greyscale[100],

  text: colors.greyscale[900], // #0D0D12
  textSecondary: colors.greyscale[400], // #818898
  textTertiary: colors.greyscale[300],
  onPrimary: colors.white,
  onError: colors.white,
  placeholder: colors.greyDarker,

  link: colors.success[100], // #40C4AA
  overlay: 'rgba(0,0,0,0.5)',
  font: colors.blue[500],
  fontBg: colors.blue[50],
  notFontBg: colors.greyscale[25],
  backgroundNews: colors.greyscale[25],
  iconNews: colors.greyscale[0],
  iconUnselected: colors.greyscale[400],
  iconHeart: colors.error[100],
  iconBookMark: colors.warning[100],
  borderBackground: colors.blue[500],
  borderCard: colors.greyBorder,
  palette: colors,
  topicHashTagBg: colors.greyscale[50],
  bgWarning: colors.warning[0],
  iconWarning: colors.warning[200],

  card: colors.greyscale[0],
  rankPrimary: colors.greyscale[200],
  rank1Bg: colors.orange[6],
  timeText: colors.greyscale[400],
  rank1: colors.error[50],
  rank2: colors.warning[100],
  // warning
  warningBg: colors.warning[0],
  warningText: colors.warning[200],
  unreadNotification: {
    bgColor: colors.orange[3],
    border: colors.orange[2],
    dot: colors.orange[1],
  },
  transparent: colors.whiteTransparent,
  toggleInactive: colors.greyscale[50],

  follow: {
    text: colors.white,
    border: 'transparent',
    bgColor: colors.blue[500],
  },
  following: {
    text: colors.black,
    border: colors.greyscale[100],
    bgColor: colors.greyscale[0],
  },
};

export const darkColorsInternal: ColorType = {
  primary: colors.orange[1],
  primaryVariant: colors.orange[2],
  primaryVariant2: colors.orange[3],
  primaryVariant3: colors.orange[4],

  background: colors.greyscale[900],
  surface: colors.greyscale[800],
  error: colors.error[100],
  errorInputBg: colors.greyscale[800],

  border: colors.greyscale[700],
  separator: colors.greyscale[700],

  text: colors.greyscale[0],
  textSecondary: colors.greyscale[400],
  textTertiary: colors.greyscale[300],
  onPrimary: colors.white,
  onError: colors.white,
  placeholder: colors.greyDarker,

  link: colors.greyscale[0], // #FFFFFF
  overlay: 'rgba(0,0,0,0.8)',
  font: colors.white,
  fontBg: colors.blue[900],
  notFontBg: colors.greyscale[25],
  backgroundNews: colors.greyscale[900],
  iconNews: colors.greyscale[800],
  iconUnselected: colors.greyscale[400],
  iconHeart: colors.error[100],
  iconBookMark: colors.warning[100],
  borderBackground: colors.blue[500],
  borderCard: colors.greyBorder,
  palette: colors,
  topicHashTagBg: colors.greyscale[800],
  bgWarning: colors.warning[0],
  iconWarning: colors.warning[200],

  card: colors.greyscale[800],
  rankPrimary: colors.greyscale[200],
  timeText: colors.greyscale[400],
  rank1Bg: colors.orange[6],
  rank1: colors.error[50],
  rank2: colors.warning[100],
  // warning
  warningBg: colors.warning[0],
  warningText: colors.warning[200],
  unreadNotification: {
    bgColor: colors.orange[3],
    border: colors.orange[2],
    dot: colors.orange[1],
  },
  transparent: colors.whiteTransparent,

  toggleInactive: colors.greyscale[200],

  follow: {
    text: colors.white,
    border: 'transparent',
    bgColor: colors.blue[500],
  },
  following: {
    text: colors.white,
    border: colors.greyscale[700],
    bgColor: colors.greyscale[800],
  },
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
