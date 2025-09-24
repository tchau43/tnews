import React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

export interface ChevronDownProps extends SvgProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

const CheckCircle: React.FC<ChevronDownProps> = ({
  size = 81,
  color = '#40C4AA',
  strokeWidth = 2,
  ...rest
}) => (
  <Svg width={size} height={size} viewBox='0 0 81 81' fill='none'>
    <Rect x='1' y='1' width='79' height='79' rx='39.5' fill='#EFFEFA' />
    <Rect x='1' y='1' width='79' height='79' rx='39.5' stroke={color} />
    <Path
      fillRule='evenodd'
      clipRule='evenodd'
      d='M40.5002 57.1663C31.2954 57.1663 23.8335 49.7044 23.8335 40.4997C23.8335 31.2949 31.2954 23.833 40.5002 23.833C49.7049 23.833 57.1668 31.2949 57.1668 40.4997C57.1668 49.7044 49.7049 57.1663 40.5002 57.1663ZM49.1787 37.5115C49.8295 36.8606 49.8295 35.8054 49.1787 35.1545C48.5278 34.5036 47.4725 34.5036 46.8217 35.1545L38.0002 43.976L34.1787 40.1545C33.5278 39.5036 32.4725 39.5036 31.8217 40.1545C31.1708 40.8054 31.1708 41.8606 31.8217 42.5115L36.8217 47.5115C37.4725 48.1624 38.5278 48.1624 39.1787 47.5115L49.1787 37.5115Z'
      fill={color}
    />
  </Svg>
);

export default React.memo(CheckCircle);
