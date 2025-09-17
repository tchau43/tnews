import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

export interface RedWarningProps extends SvgProps {
  size?: number;
  color?: string;
}

const RedWarning: React.FC<RedWarningProps> = ({
  size = 27,
  color = '#DF1C41',
  ...rest
}) => (
  <Svg
    width={(31 / 27) * size}
    height={size}
    viewBox="0 0 31 27"
    fill="none"
    accessibilityRole="image"
    {...rest}
  >
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M4.41113 26.8327H26.5889C29.5322 26.8327 31.4179 23.9284 30.0408 21.5162L18.9519 2.09324C17.4848 -0.476397 13.5152 -0.476389 12.0481 2.09325L0.959252 21.5162C-0.41788 23.9284 1.46784 26.8327 4.41113 26.8327ZM15.5 5.99935C16.4205 5.99935 17.1667 6.74554 17.1667 7.66602V15.9993C17.1667 16.9198 16.4205 17.666 15.5 17.666C14.5795 17.666 13.8333 16.9198 13.8333 15.9993V7.66602C13.8333 6.74554 14.5795 5.99935 15.5 5.99935ZM17.1667 20.9993C17.1667 21.9198 16.4205 22.666 15.5 22.666C14.5795 22.666 13.8333 21.9198 13.8333 20.9993C13.8333 20.0789 14.5795 19.3327 15.5 19.3327C16.4205 19.3327 17.1667 20.0789 17.1667 20.9993Z"
      fill={color}
    />
  </Svg>
);

export default React.memo(RedWarning);


