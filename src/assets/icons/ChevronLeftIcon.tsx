import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

const DEFAULT_SIZE = 24;
const DEFAULT_COLOR = '#0D0D12';

const ChevronLeftIcon = ({
  size = DEFAULT_SIZE,
  color = DEFAULT_COLOR,
  ...rest
}: {
  size?: number;
  color?: string;
}) => (
  <Svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    accessibilityRole='image'
  >
    <Path
      d='M15 18L9.70711 12.7071C9.31658 12.3166 9.31658 11.6834 9.70711 11.2929L15 6'
      stroke='#0D0D12'
      stroke-width='2'
      stroke-linecap='round'
      stroke-linejoin='round'
    />
  </Svg>
);
export default ChevronLeftIcon;
