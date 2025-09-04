import { DarkTheme, DefaultTheme } from '@react-navigation/native';
import button from '@/theme/button';
import { colors } from '@/theme/colors';

export const lightColors = {
    primary: colors.blue[500],
    primaryVariant: colors.blue[600],
    primaryVariant2: colors.blue[400],
    primaryVariant3: colors.blue[200],

    // background
    background: colors.greyscale[25],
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

    // insert the colors as pelette
    palette: colors,

    card: colors.greyscale[0],

    rankPrimary: colors.greyscale[200],
    timeText: colors.greyscale[0],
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

    card: colors.greyscale[800],

    rankPrimary: colors.greyscale[200],

    timeText: colors.greyscale[0],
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

export type ColorType = typeof lightColors;
export type ComponentThemeType = typeof lightTheme.components;