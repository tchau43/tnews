import { useTheme } from '@react-navigation/native';
import * as React from 'react';
import Svg, { Path, type SvgProps } from 'react-native-svg';
import type { ColorValue } from 'react-native';

function ButtonX({
  size = 16,
  color,
  ...props
}: SvgProps & { size?: number; color?: ColorValue }) {
  const { colors } = useTheme();

  return (
    <Svg width={size} height={size} fill="none" viewBox="0 0 16 16" accessibilityRole="image" {...props}>
      <Path
        stroke={color || colors.text}
        strokeLinecap="round"
        strokeWidth={1.333}
        d="M12.444 3.556 3.556 12.445M3.556 3.555l8.888 8.89"
      />
    </Svg>
  );
}
export default React.memo(ButtonX);