export const FONT_KEYS = [
  'Inter',
  'Roboto',
  'Poppins',
  'Lato',
  'Montserrat',
] as const;
export type FontKey = (typeof FONT_KEYS)[number];
