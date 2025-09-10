// src/assets/svg/newsDetailsSVG/chevron-left.tsx
import React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

const BookMark1 = (props: SvgProps) => (
  <Svg width={24} height={24} viewBox='0 0 24 24' fill='none' {...props}>
    <Path
      d='M14.6668 1.6665H6.3335C4.95278 1.6665 3.8335 2.80871 3.8335 4.2177V17.9073C3.8335 18.2413 4.19348 18.4449 4.471 18.2679L9.17517 15.2675C9.98584 14.7505 11.0145 14.7505 11.8252 15.2675L16.5293 18.2679C16.8068 18.4449 17.1668 18.2413 17.1668 17.9073V4.2177C17.1668 2.80871 16.0475 1.6665 14.6668 1.6665Z'
      fill={props.color || '#818898'}
    />
  </Svg>
);

export default BookMark1;
