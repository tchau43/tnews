import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

const DEFAULT_SIZE = 20;
const DEFAULT_COLOR = '#818898';

const SearchIcon = ({
  size = DEFAULT_SIZE,
  color = DEFAULT_COLOR,
  ...rest
}: {
  size?: number;
  color?: string;
}) => {
  return (
    <Svg
      width={size}
      height={size}
      fill='none'
      viewBox='0 0 20 20'
      accessibilityRole='image'
      {...rest}
    >
      <Path
        d='M14.6569 14.6569C17.781 11.5327 17.781 6.46734 14.6569 3.34315C11.5327 0.218951 6.46734 0.218951 3.34315 3.34315C0.218951 6.46734 0.218951 11.5327 3.34315 14.6569C6.46734 17.781 11.5327 17.781 14.6569 14.6569ZM14.6569 14.6569L19 19'
        stroke={color}
        strokeWidth={2}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </Svg>
  );
};

export default React.memo(SearchIcon);
