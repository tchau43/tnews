import React from 'react';
import { Svg, Path, type SvgProps } from 'react-native-svg';

interface ChevronLeftProps extends SvgProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export const ChevronLeft = React.memo<ChevronLeftProps>(
({ size = 24, color = '#000000', strokeWidth = 2, ...svgProps }) => {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      {...svgProps}
    >
      <Path
        d="M15 18L9 12L15 6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
});
ChevronLeft.displayName = 'ChevronLeft';
