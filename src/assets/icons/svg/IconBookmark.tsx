import { IconProps } from '@/features/home/types';
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

const IconBookMark = ({ size = 24, color = 'black' }: IconProps) => (
  <Svg width={size} height={size} viewBox='0 0 25 24' fill='none'>
    <Path
      d='M17.875 2H7.875C6.21815 2 4.875 3.34315 4.875 5V22L11.285 17.9937C12.2578 17.3857 13.4922 17.3857 14.465 17.9937L20.875 22V5C20.875 3.34315 19.5319 2 17.875 2Z'
      stroke={color}
      strokeWidth={2}
      strokeLinejoin='round'
    />
  </Svg>
);

export default IconBookMark;
