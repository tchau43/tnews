import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

type Props = SvgProps & {
  width?: number | string;
  height?: number | string;
  size?: number | string;
};

export const BackGroundDown: React.FC<Props> = ({
  size,
  width,
  height,
}) => {
  const defaultW = 327;
  const defaultH = 283;
  const aspectRatio = defaultH / defaultW;

  const w = size ?? width ?? defaultW;
  const h = size ?? height ?? (typeof w === 'number' ? w * aspectRatio : defaultH);

  return (
    <Svg
      width={w}
      height={h}
      viewBox='0 0 327 283'
      fill='none'
    >
      <Path
        d='M327 257C327 271.359 315.359 283 301 283H26C11.6406 283 0 271.359 0 257V26C0 11.6406 11.6406 0 26 0H45.9949C57.8583 0 67.9036 8.22194 73.1158 18.879C89.3698 52.1122 123.512 75 163 75C202.488 75 236.63 52.1122 252.884 18.879C258.096 8.22195 268.142 0 280.005 0H301C315.359 0 327 11.6406 327 26V257Z'
        fill='#FDEED5'
      />
    </Svg>
  );
};
