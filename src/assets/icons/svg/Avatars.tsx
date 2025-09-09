import React from 'react';
import Svg, { Rect, Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

export interface AvatarsProps
  extends Pick<SvgProps, 'style' | 'testID' | 'accessibilityLabel'> {
  size?: number;
  backgroundColor?: string;
  iconColor?: string;
  strokeWidth?: number;
  decorative?: boolean; // if true, hides from screen readers
}

const Avatars = ({
  size = 64,
  backgroundColor = '#D5F2FC',
  iconColor = '#56CBF5',
  strokeWidth = 2.66667,
  style,
  testID,
  accessibilityLabel,
  decorative,
}: AvatarsProps) => {
  const isDecorative = decorative ?? !accessibilityLabel;
  const borderRadius = size / 2;

  return (
    <Svg
      width={size}
      height={size}
      viewBox='0 0 65 64'
      fill='none'
      style={style}
      testID={testID}
      accessibilityLabel={accessibilityLabel}
      accessible={!isDecorative}
      accessibilityRole={isDecorative ? undefined : 'image'}
      accessibilityElementsHidden={isDecorative}
      importantForAccessibility={isDecorative ? 'no-hide-descendants' : 'yes'}
      focusable={false}
    >
      <Rect
        x='0.5'
        width='64'
        height='64'
        rx={borderRadius}
        fill={backgroundColor}
      />
      <Path
        d='M35.1665 34.6667H29.8332C26.1513 34.6667 23.1665 37.6514 23.1665 41.3333V42.6667C23.1665 43.403 23.7635 44 24.4998 44H40.4998C41.2362 44 41.8332 43.403 41.8332 42.6667V41.3333C41.8332 37.6514 38.8484 34.6667 35.1665 34.6667Z'
        stroke={iconColor}
        strokeWidth={strokeWidth}
      />
      <Path
        d='M32.4998 30.6667C35.4454 30.6667 37.8332 28.2789 37.8332 25.3333C37.8332 22.3878 35.4454 20 32.4998 20C29.5543 20 27.1665 22.3878 27.1665 25.3333C27.1665 28.2789 29.5543 30.6667 32.4998 30.6667Z'
        stroke={iconColor}
        strokeWidth={strokeWidth}
      />
    </Svg>
  );
};

export default React.memo(Avatars);