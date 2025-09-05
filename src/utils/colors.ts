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
  const raw = (hex.startsWith('#') ? hex.slice(1) : hex).trim();
  const norm = raw.toLowerCase();
  if (!/^(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(norm)) {
    throw new Error(
      'Invalid hex color. Use #RGB, #RRGGBB, or 8-digit hex with only 0-9/A-F.',
    );
  }
  const clamp = (v: number) => Math.max(0, Math.min(1, v));
  if (!Number.isFinite(opacity)) {
    throw new Error('opacity must be a finite number');
  }
  const a = Math.round(clamp(opacity) * 255)
    .toString(16)
    .padStart(2, '0');
  let r: string, g: string, b: string;
  if (norm.length === 3) {
    r = norm[0] + norm[0];
    g = norm[1] + norm[1];
    b = norm[2] + norm[2];
  } else if (norm.length === 6) {
    r = norm.slice(0, 2);
    g = norm.slice(2, 4);
    b = norm.slice(4, 6);
  } else if (norm.length === 8) {
    if (inFmt === 'AARRGGBB') {
      r = norm.slice(2, 4);
      g = norm.slice(4, 6);
      b = norm.slice(6, 8);
    } else {
      r = norm.slice(0, 2);
      g = norm.slice(2, 4);
      b = norm.slice(4, 6);
    }
  } else {
    throw new Error(
      'Invalid hex color. Expected #RGB, #RRGGBB or 6/8-digit hex.',
    );
  }
  return fmt === 'AARRGGBB' ? `#${a}${r}${g}${b}` : `#${r}${g}${b}${a}`;
}
