import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

export interface QuestionCircleProps extends SvgProps {
  size?: number;
  color?: string; // fill color
}

const QuestionCircle: React.FC<QuestionCircleProps> = ({
  size = 24,
  color = '#818898',
  ...rest
}) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" accessibilityRole="image" {...rest}>
      <Path
        d="M12 1C18.0751 1 23 5.92487 23 12C23 18.0751 18.0751 23 12 23C5.92487 23 1 18.0751 1 12C1 5.92487 5.92487 1 12 1ZM12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3ZM12 15.75C12.6904 15.75 13.25 16.3096 13.25 17C13.25 17.6904 12.6904 18.25 12 18.25C11.3096 18.25 10.75 17.6904 10.75 17C10.75 16.3096 11.3096 15.75 12 15.75ZM8.13184 8.0918C9.29289 6.09006 11.8601 5.40764 13.8662 6.56055C15.8748 7.71508 16.5669 10.2759 15.4043 12.2803C14.8238 13.2812 13.8891 13.9523 12.8535 14.2285C12.32 14.3707 11.7723 14.0539 11.6299 13.5205C11.4876 12.987 11.8044 12.4383 12.3379 12.2959C12.8843 12.1502 13.3707 11.7989 13.6738 11.2764C14.2784 10.2339 13.9213 8.89863 12.8691 8.29395C11.8143 7.68803 10.4675 8.04968 9.86133 9.09473C9.58427 9.5724 8.97283 9.73494 8.49512 9.45801C8.01742 9.18093 7.85483 8.56952 8.13184 8.0918Z"
        fill={color}
      />
    </Svg>
  );
};

export default React.memo(QuestionCircle);


