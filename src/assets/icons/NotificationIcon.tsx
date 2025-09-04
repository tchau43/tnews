import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { StyleProp, ViewStyle } from 'react-native';

interface IconProps {
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
}

const NotificationIcon = ({ size = 24, color = '#0D0D12', style }: IconProps) => (
  <Svg
    width={size}
    height={size}
    viewBox='0 0 24 24'
    fill='none'
    style={style}
  >
    <Path
      d='M10 1C9.44772 1 9 1.44772 9 2C9 2.55228 9.44772 3 10 3H14C14.5523 3 15 2.55228 15 2C15 1.44772 14.5523 1 14 1H10Z'
      fill={color}
    />
    <Path
      d='M19.8842 17.5528L18.5616 15.1115C17.8093 13.7229 17.4177 12.1918 17.4177 10.6393V10C17.4177 8.3033 16.502 6.80399 15.1018 5.90005C15.0352 5.85708 14.9676 5.81546 14.8989 5.77523C14.0606 5.28429 13.0663 5 12 5C10.9337 5 9.93938 5.28429 9.10113 5.77523C9.0324 5.81546 8.96477 5.85708 8.89815 5.90005C7.49801 6.80399 6.58228 8.3033 6.58228 10V10.6393C6.58228 12.1918 6.19073 13.7229 5.43842 15.1115L4.11577 17.5528C3.94377 17.876 3.89707 18.2553 3.98464 18.6167C4.07221 18.9781 4.28703 19.2932 4.58601 19.5031C5.97658 20.5152 7.84786 21 12 21C16.1521 21 18.0234 20.5152 19.414 19.5031C19.713 19.2932 19.9278 18.9781 20.0154 18.6167C20.1029 18.2553 20.0562 17.876 19.8842 17.5528Z'
      fill={color}
    />
    <Path
      d='M12 23C13.1046 23 14 22.1046 14 21H10C10 22.1046 10.8954 23 12 23Z'
      fill={color}
    />
  </Svg>
);

export default NotificationIcon;
