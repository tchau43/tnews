import React from 'react';
import Svg, { Rect, Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

export interface CheckboxProps extends SvgProps {
  size?: number;
  checked?: boolean;
  fillColor?: string;
  strokeColor?: string;
  checkColor?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ 
  size = 20, 
  checked = false,
  fillColor = '#56CBF5',
  strokeColor = '#56CBF5',
  checkColor = 'white',
  ...rest 
}) => {
  return (
    <Svg 
      width={size} 
      height={size} 
      viewBox="0 0 20 20" 
      fill="none" 
      accessibilityRole="image" 
      {...rest}
    >
      <Rect 
        x="0.5" 
        y="0.5" 
        width="19" 
        height="19" 
        rx="5.5" 
        fill={checked ? fillColor : 'transparent'}
        stroke={strokeColor || 'transparent'}
      />
      {checked && (
        <Path 
          d="M14.6663 6.5L8.24967 12.9167L5.33301 10" 
          stroke={checkColor} 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
      )}
    </Svg>
  );
};

Checkbox.displayName = 'Checkbox';

export default React.memo(Checkbox);
