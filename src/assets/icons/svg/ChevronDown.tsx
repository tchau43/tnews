import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

export interface ChevronDownProps extends SvgProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

const ChevronDown: React.FC<ChevronDownProps> = ({
  size = 16,
  color = '#818898',
  strokeWidth = 2,
  ...rest
}) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    accessibilityRole="image"
    {...rest}
  >
    <Path d="M6 9l6 6 6-6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export default React.memo(ChevronDown);


