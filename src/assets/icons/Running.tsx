import * as React from 'react';
import Svg, { Rect, Defs, Pattern, Use, Image } from 'react-native-svg';
import type { IconProps } from './types';

const DEFAULT_SIZE = 32;

const Running = ({ size = DEFAULT_SIZE, ...rest }: IconProps) => (
  <Svg width={size} height={size} viewBox='0 0 32 32' fill='none' {...rest}>
    <Rect width={size} height={size} fill='url(#pattern0_12704_6338)' />
    <Defs>
      <Pattern
        id='pattern0_12704_6338'
        patternContentUnits='objectBoundingBox'
        width={1}
        height={1}
      >
        <Use xlinkHref='#image0_12704_6338' transform='scale(0.01)' />
      </Pattern>
      <Image
        id='image0_12704_6338'
        width={100}
        height={100}
        preserveAspectRatio='none'
        xlinkHref='data:image/png;base64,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'
      />
    </Defs>
  </Svg>
);
export default Running;
