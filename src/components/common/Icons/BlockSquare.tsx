import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

export interface BlockSquareProps extends Pick<SvgProps, 'style' | 'testID' | 'accessibilityLabel'> {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

const BlockSquare: React.FC<BlockSquareProps> = ({
  size = 24,
  color = '#818898',
  strokeWidth = 2,
  style,
  testID,
  accessibilityLabel,
}) => {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={style}
      testID={testID}
      accessibilityLabel={accessibilityLabel}
    >
      <Path
        d="M12 12L15.5 15.5M12 12L8.5 8.5M12 12L8.5 15.5M12 12L15.5 8.5M18 3H6C4.34315 3 3 4.34315 3 6V18C3 19.6569 4.34315 21 6 21H18C19.6569 21 21 19.6569 21 18V6C21 4.34315 19.6569 3 18 3Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default React.memo(BlockSquare);


