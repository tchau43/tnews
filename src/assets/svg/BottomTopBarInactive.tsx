import * as React from 'react';
import Svg, {
  G,
  Path,
  Circle,
  Ellipse,
  Line,
  Polyline,
  Polygon,
  Rect,
  Defs,
  LinearGradient,
  RadialGradient,
  Stop,
  ClipPath,
  Mask,
  Text as SvgText,
  TSpan,
  Use,
  Symbol,
  Image,
  Filter,
  FeGaussianBlur,
  FeOffset,
  FeBlend,
  FeColorMatrix,
  FeFlood,
  FeComposite,
  FeMerge,
  FeMergeNode,
  FeMorphology,
  FeTurbulence,
  FeDisplacementMap,
  FeDropShadow,
} from 'react-native-svg';

type Props = {
  width?: number | string;
  height?: number | string;
  color?: string;
  svgProps?: React.ComponentProps<typeof Svg>;
};

const BottomTopBarInactive: React.FC<Props> = ({
  width = '375',
  height = '98',
  color,
  svgProps,
}) => {
  const styleProps = color ? { color } : undefined;
  return (
    <>
      <Svg
        width='375'
        height='98'
        viewBox='0 0 375 98'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
      >
        <G filter='url(#filter0_d_5_880)'>
          <Path
            d='M359 9C367.837 9 375 16.1634 375 25V82C375 90.8366 367.837 98 359 98H16C7.16345 98 8.85912e-08 90.8366 0 82V25C8.05322e-07 16.1634 7.16344 9 16 9H359Z'
            fill='#FDF9F8'
          />
        </G>
        <Defs>
          <Filter
            id='filter0_d_5_880'
            x='-4.9'
            y='0.0999999'
            width='384.8'
            height='98.8'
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
            <FeOffset dy='-4' />
            <FeGaussianBlur stdDeviation='2.45' />
            <FeComposite in2='hardAlpha' operator='out' />
            <FeColorMatrix
              type='matrix'
              values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0'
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
    </>
  );
};

export default BottomTopBarInactive;
