// src/assets/svg/newsDetailsSVG/chevron-left.tsx
import React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

const ChevronLeft = (props: SvgProps) => (
  <Svg width={24} height={24} viewBox='0 0 24 24' fill='none' {...props}>
    <Path
      d='M15 18L9.70711 12.7071C9.31658 12.3166 9.31658 11.6834 9.70711 11.2929L15 6'
      stroke={props.color ?? '#0D0D12'}
      strokeWidth={2}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </Svg>
);

export default ChevronLeft;
