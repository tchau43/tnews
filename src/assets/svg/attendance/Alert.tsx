import * as React from 'react';
import Svg, { Rect, Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

type Props = SvgProps & {
  width?: number | string;
  height?: number | string;
  size?: number | string;
};

export const Alert: React.FC<Props> = ({ size, width, height }) => {
  const defaultW = 81;
  const defaultH = 81;
  const w = size ?? width ?? defaultW;
  const h = size ?? height ?? defaultH;

  return (
    <Svg
      width={w}
      height={h}
      viewBox='0 0 81 81'
      fill='none'
    >
      <Rect x={1} y={1} width={79} height={79} rx={39.5} fill='#FFF0F3' />
      <Rect x={1} y={1} width={79} height={79} rx={39.5} stroke='#DF1C41' />
      <Path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M29.4111 53.8337H51.5889C54.5322 53.8337 56.4179 50.9293 55.0408 48.5172L43.9519 29.0942C42.4848 26.5246 38.5152 26.5246 37.0481 29.0942L25.9593 48.5172C24.5821 50.9294 26.4678 53.8337 29.4111 53.8337ZM40.5 33.0003C41.4205 33.0003 42.1667 33.7465 42.1667 34.667V43.0003C42.1667 43.9208 41.4205 44.667 40.5 44.667C39.5795 44.667 38.8333 43.9208 38.8333 43.0003V34.667C38.8333 33.7465 39.5795 33.0003 40.5 33.0003ZM42.1667 48.0003C42.1667 48.9208 41.4205 49.667 40.5 49.667C39.5795 49.667 38.8333 48.9208 38.8333 48.0003C38.8333 47.0798 39.5795 46.3337 40.5 46.3337C41.4205 46.3337 42.1667 47.0798 42.1667 48.0003Z'
        fill='#DF1C41'
      />
    </Svg>
  );
};
