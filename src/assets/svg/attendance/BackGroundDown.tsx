import * as React from 'react';
import { DimensionValue, View, ViewStyle } from 'react-native';
import Svg, { Mask, Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

type Props = SvgProps & {
  width?: number | string;
  height?: number | string;
  size?: number | string;
  autoWrap?: boolean;
};

export const BackGroundDown: React.FC<Props> = ({
  size,
  width,
  height,
  autoWrap,
  ...rest
}) => {
  const defaultW = 327;
  const defaultH = 283;

  const w = size ?? width ?? defaultW;
  const isWidthNumber = typeof w === 'number';

  const wrapperStyle: ViewStyle = {
    width: w as DimensionValue,
    aspectRatio: defaultW / defaultH,
  };

  const h =
    size ??
    height ??
    (isWidthNumber ? (w as number) * (defaultH / defaultW) : undefined);

  const svgEl = (
    <Svg
      width={isWidthNumber ? (w as number) : w}
      height={isWidthNumber ? (h as number) : h}
      viewBox={`0 0 ${defaultW} ${defaultH}`}
      fill='none'
      {...rest}
    >
      <Mask id='path-1-inside-1_32_476' fill='white'>
        <Path d='M327 259C327 272.255 316.255 283 303 283H24C10.7452 283 0 272.255 0 259V24C0 10.7452 10.7452 0 24 0H47.5454C58.4962 0 67.7883 7.57074 72.4459 17.4817C88.418 51.4689 122.961 75 163 75C203.039 75 237.582 51.4689 253.554 17.4817C258.212 7.57075 267.504 0 278.455 0H303C316.255 0 327 10.7452 327 24V259Z' />
      </Mask>
      <Path
        d='M327 259C327 272.255 316.255 283 303 283H24C10.7452 283 0 272.255 0 259V24C0 10.7452 10.7452 0 24 0H47.5454C58.4962 0 67.7883 7.57074 72.4459 17.4817C88.418 51.4689 122.961 75 163 75C203.039 75 237.582 51.4689 253.554 17.4817C258.212 7.57075 267.504 0 278.455 0H303C316.255 0 327 10.7452 327 24V259Z'
        fill='#FDEED5'
      />
      <Path
        d='M253.554 17.4817L252.649 17.0564L253.554 17.4817ZM303 283V282H24V283V284H303V283ZM0 259H1V24H0H-1V259H0ZM24 0V1H47.5454V0V-1H24V0ZM72.4459 17.4817L71.5408 17.907C87.6716 52.2318 122.559 76 163 76V75V74C123.363 74 89.1644 50.706 73.3509 17.0564L72.4459 17.4817ZM163 75V76C203.441 76 238.328 52.2318 254.459 17.907L253.554 17.4817L252.649 17.0564C236.836 50.706 202.637 74 163 74V75ZM278.455 0V1H303V0V-1H278.455V0ZM327 24H326V259H327H328V24H327ZM303 0V1C315.703 1 326 11.2975 326 24H327H328C328 10.1929 316.807 -1 303 -1V0ZM47.5454 0V1C58.009 1 67.001 8.24671 71.5408 17.907L72.4459 17.4817L73.3509 17.0564C68.5755 6.89477 58.9833 -1 47.5454 -1V0ZM0 24H1C1 11.2975 11.2975 1 24 1V0V-1C10.1929 -1 -1 10.1929 -1 24H0ZM24 283V282C11.2974 282 1 271.703 1 259H0H-1C-1 272.807 10.1929 284 24 284V283ZM253.554 17.4817L254.459 17.907C258.999 8.24672 267.991 1 278.455 1V0V-1C267.017 -1 257.424 6.89478 252.649 17.0564L253.554 17.4817ZM303 283V284C316.807 284 328 272.807 328 259H327H326C326 271.703 315.703 282 303 282V283Z'
        fill='url(#paint0_linear_32_476)'
        mask='url(#path-1-inside-1_32_476)'
      />
      <Defs>
        <LinearGradient
          id='paint0_linear_32_476'
          x1={297.5}
          y1={283}
          x2={-11.1519}
          y2={48.175}
          gradientUnits='userSpaceOnUse'
        >
          <Stop stopColor='#F3F0EC' stopOpacity={0.29} />
          <Stop offset={1} stopColor='#FFE8DA' />
        </LinearGradient>
      </Defs>
    </Svg>
  );

  if (!isWidthNumber && autoWrap) {
    return (
      <View style={wrapperStyle}>
        <Svg
          width='100%'
          height='100%'
          viewBox={`0 0 ${defaultW} ${defaultH}`}
          fill='none'
          {...rest}
        >
          {svgEl.props.children}
        </Svg>
      </View>
    );
  }

  return svgEl;
};
