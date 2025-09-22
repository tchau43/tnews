import React from 'react';
import Svg, { Path } from 'react-native-svg';

const IconHome = ({
  size = 24,
  color = '#6B6B6B',
}: {
  size?: number;
  color?: string;
}) => (
  <Svg width={size} height={size} viewBox="0 0 25 24" fill="none">
    <Path
      d="M4.97898 8.90834L10.6861 3.54999C11.4671 2.81667 12.7335 2.81667 13.5145 3.54999L19.2216 8.90834M4.97898 8.90834C4.41657 9.43653 4.1003 10.1531 4.1003 10.9V18.1833C4.1003 19.7389 5.44345 21 7.1003 21H9.10028V16C9.10028 14.8954 9.99571 14 11.1003 14H13.1003C14.2049 14 15.1003 14.8954 15.1003 16V21H17.1003C18.7572 21 20.1003 19.7389 20.1003 18.1833V10.9C20.1003 10.153 19.7842 9.43656 19.2216 8.90834M4.97898 8.90834L3.10059 10.6722M19.2216 8.90834L21.1003 10.6722"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export default IconHome;
