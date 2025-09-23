import type { IconProps } from '@/assets/icons/types';
import React from 'react';
import Svg, { Path } from 'react-native-svg';

const DEFAULT_SIZE = 16;
const DEFAULT_COLOR = '#0D0D12';

const Display = ({
  size = DEFAULT_SIZE,
  color = DEFAULT_COLOR,
  ...rest
}: IconProps) => (
  <Svg width={size} height={size} viewBox='0 0 16 16' fill='none' {...rest}>
    <Path
      d='M5.33317 4.66683H10.6665M5.33317 7.3335H10.6665M5.33317 10.0002H10.6665M4.6665 1.3335H11.3332C12.4377 1.3335 13.3332 2.23424 13.3332 3.34537V14.2034C13.3332 14.4527 13.0724 14.6148 12.8508 14.5034L10.9646 13.5547C10.777 13.4603 10.556 13.4603 10.3684 13.5547L8.29798 14.596C8.11029 14.6904 7.88938 14.6904 7.70169 14.596L5.63131 13.5547C5.44363 13.4603 5.22271 13.4603 5.03503 13.5547L3.14891 14.5034C2.92727 14.6148 2.6665 14.4527 2.6665 14.2034V3.34537C2.6665 2.23424 3.56193 1.3335 4.6665 1.3335Z'
      stroke={color}
      strokeWidth='1.33333'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </Svg>
);

export default Display;
