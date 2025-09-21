import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

interface BackGroundDownProps extends SvgProps {
  width?: number;
  height?: number;
}

const BackGroundDown = ({
  width = 327,
  height = 283,
  ...props
}: BackGroundDownProps) => {
  const originalWidth = 327;
  const originalHeight = 283;
  const diffWidth = width - originalWidth;
  const diffHeight = height - originalHeight;
  const halfDiff = diffWidth; // Không chia 2, lấy toàn bộ diff
  
  // Offset để dịch chuyển khi width nhỏ hơn original
  const offset = diffWidth < 0 ? Math.abs(halfDiff) : 0;

  // Các điểm bên phải - mở rộng theo halfDiff
  const rightEdge = 327 + halfDiff + offset;
  const rightCornerH = 301 + halfDiff + offset;
  const rightControlX = 315.359 + halfDiff + offset;
  
  // Curve points - GIỮ NGUYÊN VỊ TRÍ TUYỆT ĐỐI (theo đúng path gốc)
  const curveRightH = 280.005;
  const curveRightControl1 = 268.142;
  const curveRightControl2 = 258.096;
  const curveRightEndPoint = 252.884;
  const curveRightControl3 = 236.63;
  const curveRightControl4 = 202.488;
  const curveCenter = 163;
  const curveLeftControl4 = 123.512;
  const curveLeftControl3 = 89.3698;
  const curveLeftControl2 = 73.1158;
  const curveLeftControl1 = 67.9036;
  const curveLeftStartPoint = 57.8583;
  const curveLeftH = 45.9949;
  
  // Các điểm bên trái - co lại theo halfDiff
  const leftCornerH = 26 - halfDiff + offset;
  const leftControlX = 11.6406 - halfDiff + offset;
  const leftEdge = 0 - halfDiff + offset;

  // ViewBox để bao phủ toàn bộ shape
  const viewBoxX = Math.min(leftEdge, 0);
  const viewBoxWidth = Math.max(rightEdge, width) - viewBoxX;

  return (
    <Svg
      width={width}
      height={height}
      viewBox={`${viewBoxX} 0 ${viewBoxWidth} ${height}`}
      fill='none'
      {...props}
    >
      <Path
        d={`M ${rightEdge},${257 + diffHeight} 
            C ${rightEdge},${271.359 + diffHeight} ${rightControlX},${283 + diffHeight} ${rightCornerH},${283 + diffHeight} 
            H ${leftCornerH} 
            C ${leftControlX},${283 + diffHeight} ${leftEdge},${271.359 + diffHeight} ${leftEdge},${257 + diffHeight} 
            V 26 
            C ${leftEdge},11.6406 ${leftControlX},0 ${leftCornerH},0 
            H ${curveLeftH} 
            C ${curveLeftStartPoint},0 ${curveLeftControl1},8.22194 ${curveLeftControl2},18.879 
            C ${curveLeftControl3},52.1122 ${curveLeftControl4},75 ${curveCenter},75 
            C ${curveRightControl4},75 ${curveRightControl3},52.1122 ${curveRightEndPoint},18.879 
            C ${curveRightControl2},8.22195 ${curveRightControl1},0 ${curveRightH},0 
            H ${rightCornerH} 
            C ${rightControlX},0 ${rightEdge},11.6406 ${rightEdge},26 
            V ${257 + diffHeight} Z`}
        fill='#FDEED5'
      />
    </Svg>
  );
};

export default BackGroundDown;