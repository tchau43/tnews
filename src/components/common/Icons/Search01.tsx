import React from 'react';
import { Svg, Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

interface Search01Props extends SvgProps {
  size?: number;
  color?: string;
}

export const Search01: React.FC<Search01Props> = ({
  size = 24,
  color = '#818898',
  ...props
}) => {
  return (
    <Svg
      width={size}
      height={size}
      viewBox='0 0 25 24'
      fill='none'
      accessible={false}
      focusable={false}
      accessibilityRole='image'
      {...props}
    >
      <Path
        d='M17.1569 16.6569C20.281 13.5327 20.281 8.46734 17.1569 5.34315C14.0327 2.21895 8.96734 2.21895 5.84315 5.34315C2.71895 8.46734 2.71895 13.5327 5.84315 16.6569C8.96734 19.781 14.0327 19.781 17.1569 16.6569ZM17.1569 16.6569L21.5 21'
        stroke={color}
        strokeWidth={2}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </Svg>
  );
};
