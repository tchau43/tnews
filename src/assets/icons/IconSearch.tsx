import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { IconProps } from '@/features/home/types';

const SearchIcon = ({ size = 20, color = '#818898' }: IconProps) => (
  <Svg
    width={size}
    height={size}
    viewBox='0 0 20 20'
    fill='none'
  >
    <Path
      d='M14.6569 14.6569C17.781 11.5327 17.781 6.46734 14.6569 3.34315C11.5327 0.218951 6.46734 0.218951 3.34315 3.34315C0.218951 6.46734 0.218951 11.5327 3.34315 14.6569C6.46734 17.781 11.5327 17.781 14.6569 14.6569ZM14.6569 14.6569L19 19'
      stroke={color}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </Svg>
);

export default SearchIcon;
