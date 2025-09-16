import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface CalendarProps {
  size?: number;
  color?: string;
}

const Calendar: React.FC<CalendarProps> = ({
  size = 20,
  color = '#818898',
}) => {
  return (
    <Svg width={size} height={size} viewBox='0 0 19 20' fill='none'>
      <Path
        d='M13.5 3H15.5C16.0304 3 16.5391 3.21071 16.9142 3.58579C17.2893 3.96086 17.5 4.46957 17.5 5V7H1.5V5C1.5 4.46957 1.71071 3.96086 2.08579 3.58579C2.46086 3.21071 2.96957 3 3.5 3H5.5M13.5 3V1M13.5 3H5.5M5.5 3V1M1.5 7.5V17C1.5 17.5304 1.71071 18.0391 2.08579 18.4142C2.46086 18.7893 2.96957 19 3.5 19H15.5C16.0304 19 16.5391 18.7893 16.9142 18.4142C17.2893 18.0391 17.5 17.5304 17.5 17V7.5'
        stroke={color}
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </Svg>
  );
};

export default Calendar;
