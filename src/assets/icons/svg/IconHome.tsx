import { IconProps } from '@/features/home/types';
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

const IconHome = ({ size = 24, color = 'black' }: IconProps) => (
  <Svg width={size} height={size} viewBox='0 0 25 24' fill='none'>
    <Path
      d='M5.2534 8.90834L10.9605 3.54999C11.7416 2.81667 13.0079 2.81667 13.7889 3.54999L19.496 8.90834M5.2534 8.90834C4.69099 9.43653 4.37472 10.1531 4.37472 10.9V18.1833C4.37472 19.7389 5.71786 21 7.37472 21H9.37469V16C9.37469 14.8954 10.2701 14 11.3747 14H13.3747C14.4793 14 15.3747 14.8954 15.3747 16V21H17.3747C19.0316 21 20.3747 19.7389 20.3747 18.1833V10.9C20.3747 10.153 20.0586 9.43656 19.496 8.90834M5.2534 8.90834L3.375 10.6722M19.496 8.90834L21.3747 10.6722'
      stroke={color}
      strokeWidth={2}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </Svg>
);

export default IconHome;
