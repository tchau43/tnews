import React from 'react';
import { Svg, Path, type SvgProps } from 'react-native-svg';

interface TrashProps extends SvgProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export const Trash = React.memo<TrashProps>(
  ({ size = 20, color = '#6B6B6B', strokeWidth = 1.5, ...svgProps }) => {
    return (
      <Svg
        width={size}
        height={size}
        viewBox="0 0 20 20"
        fill="none"
        {...svgProps}
      >
        <Path
          d="M2.687 4.21359L4.8 16.9766C4.89665 17.5609 5.19759 18.0919 5.6492 18.475C6.10081 18.8581 6.67377 19.0685 7.266 19.0686H10.614M17.312 4.21359L15.2 16.9766C15.1033 17.5609 14.8024 18.0919 14.3508 18.475C13.8992 18.8581 13.3262 19.0685 12.734 19.0686H9.386M8.022 9.11659V14.1656M11.978 9.11659V14.1656M0.75 4.21359H19.25M12.777 4.21359V2.43359C12.777 2.03577 12.619 1.65424 12.3377 1.37293C12.0564 1.09163 11.6748 0.933594 11.277 0.933594H8.723C8.32517 0.933594 7.94364 1.09163 7.66234 1.37293C7.38104 1.65424 7.223 2.03577 7.223 2.43359V4.21359H12.777Z"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    );
  }
);
Trash.displayName = 'Trash';
