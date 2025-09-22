import React from 'react';
import Svg, { Path } from 'react-native-svg';

const RequestIcon = ({
  size = 24,
  color = '#6B6B6B',
}: {
  size?: number;
  color?: string;
}) => (
  <Svg width={size} height={size} viewBox='0 0 25 24' fill='none'>
    <Path
      d='M12.3003 2.213C12.0246 2.07446 11.7175 2 11.4022 2H7.30029C5.64344 2 4.30029 3.34315 4.30029 5V19C4.30029 20.6569 5.64344 22 7.30029 22H17.3003C18.9571 22 20.3003 20.6569 20.3003 19V11.7604C20.3003 11.4974 20.2485 11.2393 20.1501 11M12.3003 2.213C12.524 2.32541 12.727 2.48002 12.897 2.67127L19.7951 10.4317C19.9458 10.6012 20.0653 10.7936 20.1501 11M12.3003 2.213V8C12.3003 9.65685 13.6434 11 15.3003 11H20.1501'
      stroke={color}
      strokeWidth={2}
    />
  </Svg>
);

export default RequestIcon;
