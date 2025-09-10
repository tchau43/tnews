import * as React from 'react';
import Svg, {
  G,
  Path,
  Defs,
  Filter,
  FeFlood,
  FeColorMatrix,
  FeOffset,
  FeGaussianBlur,
  FeComposite,
  FeBlend,
} from 'react-native-svg';

type Props = {
  width?: number | string;
  height?: number | string;
  color?: string;
  svgProps?: React.ComponentProps<typeof Svg>;
};

const BottomTopBar: React.FC<Props> = ({
  width = '375',
  height = '115',
  color,
  svgProps,
}) => {
  return (
    <Svg
      width={width}
      height={height}
      viewBox='0 0 375 115'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      pointerEvents='none'
      accessible={false}
      {...svgProps}
    >
      <G filter='url(#filter0_d_5_880)'>
        <Path
          d='M193.981 9C205.395 9.00002 215.644 12.9603 222.674 19.2451C226.795 22.9294 231.765 26 237.293 26H359C367.837 26 375 33.1634 375 42V99C375 107.837 367.837 115 359 115H16C7.16345 115 0 107.837 0 99V42C0 33.1634 7.16344 26 16 26H150.67C156.198 26 161.168 22.9294 165.289 19.2451C172.319 12.9603 182.568 9 193.981 9Z'
          fill={color || '#FDF9F8'}
        />
      </G>
      <Defs>
        <Filter
          id='filter0_d_5_880'
          x='-4.9'
          y='0.1'
          width='384.8'
          height='115.8'
          filterUnits='userSpaceOnUse'
          colorInterpolationFilters='sRGB'
        >
          <FeFlood floodOpacity='0' result='BackgroundImageFix' />
          <FeColorMatrix
            in='SourceAlpha'
            type='matrix'
            values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0'
            result='hardAlpha'
          />
          <FeOffset dy='-1' />
          <FeGaussianBlur stdDeviation='0.6' />
          <FeComposite in2='hardAlpha' operator='out' />
          <FeColorMatrix
            type='matrix'
            values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.015 0'
          />
          <FeBlend
            mode='normal'
            in2='BackgroundImageFix'
            result='effect1_dropShadow_5_880'
          />
          <FeBlend
            mode='normal'
            in='SourceGraphic'
            in2='effect1_dropShadow_5_880'
            result='shape'
          />
        </Filter>
      </Defs>
    </Svg>
  );
};

export default BottomTopBar;
