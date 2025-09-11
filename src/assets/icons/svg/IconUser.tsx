import { IconProps } from '@/features/home/types';
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

const IconUser = ({ size = 24, color = 'black' }: IconProps) => (
  <Svg width={size} height={size} viewBox='0 0 25 24' fill='none'>
    <Path
      d='M14.625 14H10.625C7.86358 14 5.625 16.2386 5.625 19V20C5.625 20.5523 6.07272 21 6.625 21H18.625C19.1773 21 19.625 20.5523 19.625 20V19C19.625 16.2386 17.3864 14 14.625 14Z'
      stroke={color}
      strokeWidth={2}
    />
    <Path
      d='M12.625 11C14.8341 11 16.625 9.20914 16.625 7C16.625 4.79086 14.8341 3 12.625 3C10.4159 3 8.625 4.79086 8.625 7C8.625 9.20914 10.4159 11 12.625 11Z'
      stroke={color}
      strokeWidth={2}
    />
  </Svg>
);

export default IconUser;
