import { colors } from '@/theme/colors';
import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

export interface InformationCircleProps extends Pick<SvgProps, 'style' | 'testID' | 'accessibilityLabel'> {
  size?: number;
  color?: string; // fill color
}

const InformationCircle: React.FC<InformationCircleProps> = ({
  size = 24,
  color = colors.warning[200],
  style,
  testID,
  accessibilityLabel,
}) => {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={style}
      testID={testID}
      accessibilityLabel={accessibilityLabel}
    >
      <Path
        d="M12 1C18.0751 1 23 5.92487 23 12C23 18.0751 18.0751 23 12 23C5.92487 23 1 18.0751 1 12C1 5.92487 5.92487 1 12 1ZM12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3ZM12 10C12.5523 10 13 10.4477 13 11V17C13 17.5523 12.5523 18 12 18C11.4477 18 11 17.5523 11 17V11C11 10.4477 11.4477 10 12 10ZM12 6C12.5523 6 13 6.44772 13 7C13 7.55228 12.5523 8 12 8C11.4477 8 11 7.55228 11 7C11 6.44772 11.4477 6 12 6Z"
        fill={color}
      />
    </Svg>
  );
};

export default React.memo(InformationCircle);
