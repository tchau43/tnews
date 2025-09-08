export const formatCompact = (num: number): string => {
  if (!Number.isFinite(num)) return '0';

  const abs = Math.abs(num);
  const sign = num < 0 ? '-' : '';

  if (abs >= 1e6) {
    const q = abs / 1e6;
    const rounded = Math.round(q * 10) / 10;
    return (
      sign + (Number.isInteger(rounded) ? rounded.toFixed(0) : rounded) + 'M'
    );
  }

  if (abs >= 1e3) {
    const q = abs / 1e3;
    const rounded = Math.round(q * 10) / 10;
    // handle 1000K → 1M
    if (rounded >= 1000) return sign + '1M';
    return (
      sign + (Number.isInteger(rounded) ? rounded.toFixed(0) : rounded) + 'K'
    );
  }

  return sign + abs.toString();
};
