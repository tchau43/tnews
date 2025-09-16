import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

type Props = SvgProps & {
  width?: number | string;
  height?: number | string;
  size?: number | string;
};

export const BackGroundUp: React.FC<Props> = ({
  size,
  width,
  height,
  ...rest
}) => {
  const defaultW = 327;
  const defaultH = 235;
  const w = size ?? width ?? defaultW;
  const h = size ?? height ?? defaultH;

  return (
    <Svg width={width} height={height} viewBox='0 0 327 235' fill='none'>
      <Path
        d='M327 211C327 224.255 316.255 235 303 235H290.648C277.527 235 267.128 224.314 263.964 211.58C252.821 166.735 212.292 133.5 164 133.5C115.708 133.5 75.1786 166.735 64.036 211.58C60.872 224.314 50.4731 235 37.3519 235H24C10.7452 235 0 224.255 0 211V24C0 10.7452 10.7452 0 24 0H303C316.255 0 327 10.7452 327 24V211Z'
        fill='#D86024'
      />
    </Svg>
  );
};
