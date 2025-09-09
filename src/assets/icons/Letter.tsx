import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
type Props = { width?: number; height?: number; color?: string };
const Letter: React.FC<Props> = ({ width = 18, height = 14, color = 'white' }) => (
  <Svg
    width={width}
    height={height}
    viewBox="0 0 18 14"
    fill="none"
  >
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M3.5 0H15.5C17.1569 0 18.5 1.34315 18.5 3V11C18.5 12.6569 17.1569 14 15.5 14H3.5C1.84315 14 0.5 12.6569 0.5 11V3C0.5 1.34315 1.84315 0 3.5 0ZM3.94721 2.10557C3.45324 1.85858 2.85256 2.05881 2.60557 2.55279C2.35858 3.04676 2.55881 3.64744 3.05279 3.89443L7.26393 6C8.67157 6.70382 10.3284 6.70382 11.7361 6L15.9472 3.89443C16.4412 3.64744 16.6414 3.04676 16.3944 2.55279C16.1474 2.05881 15.5468 1.85858 15.0528 2.10557L10.8416 4.21115C9.99706 4.63344 9.00294 4.63344 8.15836 4.21115L3.94721 2.10557Z"
      fill={color}
    />
  </Svg>
);
export default Letter;
