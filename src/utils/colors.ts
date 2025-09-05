export function withOpacity(
  hex: string,
  opacity: number,
  options: {
    format?: 'RRGGBBAA' | 'AARRGGBB';
    inputFormat?: 'RRGGBBAA' | 'AARRGGBB';
  } = { format: 'RRGGBBAA' },
) {
  const fmt = options.format ?? 'RRGGBBAA';
  const inFmt = options.inputFormat ?? 'AARRGGBB';
  if (typeof hex !== 'string') throw new Error('hex must be a string');
  const raw = hex.startsWith('#') ? hex.slice(1) : hex;
  const clamp = (v: number) => Math.max(0, Math.min(1, v));
  if (!Number.isFinite(opacity)) {
    throw new Error('opacity must be a finite number');
  }
  const a = Math.round(clamp(opacity) * 255)
    .toString(16)
    .padStart(2, '0');
  let r: string, g: string, b: string;
  if (raw.length === 3) {
    r = raw[0] + raw[0];
    g = raw[1] + raw[1];
    b = raw[2] + raw[2];
  } else if (raw.length === 6) {
    r = raw.slice(0, 2);
    g = raw.slice(2, 4);
    b = raw.slice(4, 6);
  } else if (raw.length === 8) {
    if (inFmt === 'AARRGGBB') {
      r = raw.slice(2, 4);
      g = raw.slice(4, 6);
      b = raw.slice(6, 8);
    } else {
      r = raw.slice(0, 2);
      g = raw.slice(2, 4);
      b = raw.slice(4, 6);
    }
  } else {
    throw new Error(
      'Invalid hex color. Expected #RGB, #RRGGBB or 6/8-digit hex.',
    );
  }
  return fmt === 'AARRGGBB' ? `#${a}${r}${g}${b}` : `#${r}${g}${b}${a}`;
}
