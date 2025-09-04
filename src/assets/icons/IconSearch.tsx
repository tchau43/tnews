import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

export interface IconProps {
    width?: number;
    height?: number;
    color?: string;
    strokeWidth?: number;
    style?: object;
}

const SearchIcon = ({
                        width = 20,
                        height = 20,
                        color = '#818898',
                        strokeWidth = 2,
                        style,
                    }: IconProps) => (
    <Svg
        width={width}
        height={height}
        viewBox="0 0 20 20"
        fill="none"
        style={style}
    >
        <Path
            d="M14.6569 14.6569C17.781 11.5327 17.781 6.46734 14.6569 3.34315C11.5327 0.218951 6.46734 0.218951 3.34315 3.34315C0.218951 6.46734 0.218951 11.5327 3.34315 14.6569C6.46734 17.781 11.5327 17.781 14.6569 14.6569ZM14.6569 14.6569L19 19"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

export default SearchIcon;
