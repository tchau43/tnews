import React from 'react';
import Svg, { Path } from 'react-native-svg';

export interface ChevronRightProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

const ChevronRight: React.FC<ChevronRightProps> = ({
  size = 24,
  color = '#818898',
  strokeWidth = 2,
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 18l6-6-6-6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export default React.memo(ChevronRight);


