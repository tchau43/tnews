import * as React from 'react';
import Svg, { Rect, Path, type SvgProps } from 'react-native-svg';

type Props = SvgProps & { size?: number };

const RedAlert: React.FC<Props> = ({ size = 75, ...props }) => (
  <Svg width={size} height={size} viewBox="0 0 75 74" fill="none" {...props}>
    <Rect x={5.5} y={5} width={64} height={64} rx={32} fill="#DF1C41" />
    <Rect x={5.5} y={5} width={64} height={64} rx={32} stroke="#FFF0F3" strokeWidth={10} />
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M31.3467 45H44.6533C46.4193 45 47.5507 43.2574 46.7245 41.8101L40.0711 30.1563C39.1909 28.6146 36.8091 28.6146 35.9289 30.1563L29.2756 41.8101C28.4493 43.2574 29.5807 45 31.3467 45ZM38 32.5C38.5523 32.5 39 32.9477 39 33.5V38.5C39 39.0523 38.5523 39.5 38 39.5C37.4477 39.5 37 39.0523 37 38.5V33.5C37 32.9477 37.4477 32.5 38 32.5ZM39 41.5C39 42.0523 38.5523 42.5 38 42.5C37.4477 42.5 37 42.0523 37 41.5C37 40.9477 37.4477 40.5 38 40.5C38.5523 40.5 39 40.9477 39 41.5Z"
      fill="#fff"
    />
  </Svg>
);

export default RedAlert;