// IconChevronLeft.tsx
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { IconProps } from '@/features/home/types';

const IconGoBack = ({
  size = 24,
  color = '#FFFFFF',
  strokeWidth = 2,
}: IconProps) => (
  <Svg
    width={size}
    height={size}
    viewBox='0 0 8 14'
    fill='none'
  >
    <Path
      d='M7 13L1.70711 7.70711C1.31658 7.31658 1.31658 6.68342 1.70711 6.29289L7 1'
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </Svg>
);

export default IconGoBack;
