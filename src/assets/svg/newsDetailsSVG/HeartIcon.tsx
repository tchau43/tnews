// src/assets/svg/newsDetailsSVG/chevron-left.tsx
import React from 'react';
import Svg, { G, Path, SvgProps } from 'react-native-svg';

const HeartIcon = (props: SvgProps) => (
  <Svg width={24} height={24} viewBox='0 0 24 24' fill='none' {...props}>
    <G opacity='0.8'>
      <Path
        d='M9.79623 4.58587C8.2415 2.91639 5.72078 2.91639 4.16605 4.58587C2.61132 6.25534 2.61132 8.9621 4.16605 10.6316L9.294 16.138C9.95064 16.8431 11.0494 16.8431 11.706 16.138L16.834 10.6316C18.3887 8.9621 18.3887 6.25482 16.834 4.58534C15.2792 2.91587 12.7585 2.91639 11.2038 4.58587C10.8151 5.00324 10.1849 5.00324 9.79623 4.58587Z'
        fill={props.color || '#818898'}
      />
    </G>
  </Svg>
);

export default HeartIcon;
