import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

export interface GreenSuccessProps extends SvgProps {
  size?: number;
  color?: string;
  accessibilityLabel?: string;
}

const GreenSuccess: React.FC<GreenSuccessProps> = ({
  size = 35,
  color = '#40C4AA',
  accessibilityLabel = 'Success',
  ...rest
}) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 35 35"
    fill="none"
    accessibilityRole="image"
    accessibilityLabel={accessibilityLabel}
    {...rest}
  >
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M17.5002 34.1663C8.29542 34.1663 0.833496 26.7044 0.833496 17.4997C0.833496 8.29493 8.29542 0.833008 17.5002 0.833008C26.7049 0.833008 34.1668 8.29493 34.1668 17.4997C34.1668 26.7044 26.7049 34.1663 17.5002 34.1663ZM26.1787 14.5115C26.8295 13.8606 26.8295 12.8054 26.1787 12.1545C25.5278 11.5036 24.4725 11.5036 23.8217 12.1545L15.0002 20.976L11.1787 17.1545C10.5278 16.5036 9.47252 16.5036 8.82165 17.1545C8.17078 17.8054 8.17078 18.8606 8.82165 19.5115L13.8217 24.5115C14.4725 25.1624 15.5278 25.1624 16.1787 24.5115L26.1787 14.5115Z"
      fill={color}
    />
  </Svg>
);

GreenSuccess.displayName = 'GreenSuccess';
export default React.memo(GreenSuccess);


