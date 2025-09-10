import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

const DEFAULT_SIZE = 20;
const DEFAULT_COLOR = '#818898';

const ChevronDownIcon = ({
  size = DEFAULT_SIZE,
  color = DEFAULT_COLOR,
  ...rest
}: {
  size?: number;
  color?: string;
}) => {
  return (
    <Svg width={size} height={size} viewBox='0 0 21 20' fill='none'>
      <Path
        d='M5.5 7.5L9.91074 11.9107C10.2362 12.2362 10.7638 12.2362 11.0893 11.9107L15.5 7.5'
        stroke={color}
        strokeWidth='1.66667'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </Svg>
  );
};

export default ChevronDownIcon;
