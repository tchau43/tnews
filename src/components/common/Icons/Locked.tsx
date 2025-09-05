import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

export interface LockedProps extends SvgProps {
  size?: number;
  color?: string; // fill color
}

const Locked: React.FC<LockedProps> = ({ size = 24, color = '#818898', ...rest }) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" accessibilityRole="image" {...rest}>
      <Path
        d="M12 2C15.3137 2 18 4.68629 18 8V10H19C20.6569 10 22 11.3431 22 13V19C22 20.6569 20.6569 22 19 22H5C3.34315 22 2 20.6569 2 19V13C2 11.3431 3.34315 10 5 10H6V8C6 4.68629 8.68629 2 12 2ZM5 12C4.44772 12 4 12.4477 4 13V19C4 19.5523 4.44772 20 5 20H19C19.5523 20 20 19.5523 20 19V13C20 12.4477 19.5523 12 19 12H5ZM12 13.5C12.0356 13.5 12.0708 13.5013 12.1055 13.5049C12.8846 13.559 13.5 14.2071 13.5 15C13.5 15.4436 13.3061 15.8406 13 16.1152V17.5C13 18.0523 12.5523 18.5 12 18.5C11.4477 18.5 11 18.0523 11 17.5V16.1152C10.6939 15.8406 10.5 15.4436 10.5 15C10.5 14.2074 11.1148 13.5595 11.8936 13.5049C11.9285 13.5012 11.9641 13.5 12 13.5ZM12 4C9.79086 4 8 5.79086 8 8V10H16V8C16 5.79086 14.2091 4 12 4Z"
        fill={color}
      />
    </Svg>
  );
};

export default React.memo(Locked);


