import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

interface BackGroundUpProps extends SvgProps {
  width?: number;
  height?: number;
}

const BackGroundUp = ({
  width = 327,
  height = 235,
  ...props
}: BackGroundUpProps) => {
  const originalWidth = 327;
  const originalHeight = 235;
  const diffWidth = width - originalWidth;
  const diffHeight = height - originalHeight;
  const halfDiff = diffWidth; // Không chia 2, lấy toàn bộ diff
  
  // Offset để dịch chuyển khi width nhỏ hơn original
  const offset = diffWidth < 0 ? Math.abs(halfDiff) : 0;

  // Các điểm bên phải - mở rộng theo halfDiff
  const rightEdge = 327 + halfDiff + offset;
  const rightControlX = 316.255 + halfDiff + offset;
  const rightCornerH = 303 + halfDiff + offset;
  
  // Curve points - giữ nguyên + offset (chỉ dịch chuyển khi cần)
  const curveLeftH = 290.648 + offset;
  const curveControl1 = 277.527 + offset;
  const curveControl2 = 267.128 + offset;
  const curveControl3 = 263.964 + offset;
  const curveControl4 = 252.821 + offset;
  const curveControl5 = 212.292 + offset;
  const curveCenter = 164 + offset;
  const curveControl6 = 115.708 + offset;
  const curveControl7 = 75.1786 + offset;
  const curveControl8 = 64.036 + offset;
  const curveControl9 = 60.872 + offset;
  const curveControl10 = 50.4731 + offset;
  const curveRightH = 37.3519 + offset;
  
  // Các điểm bên trái - co lại theo halfDiff
  const leftCornerH = 24 - halfDiff + offset;
  const leftControlX = 10.7452 - halfDiff + offset;
  const leftEdge = 0 - halfDiff + offset;
  const leftCornerV = 24 + offset;

  // ViewBox để bao phủ toàn bộ shape
  const viewBoxX = Math.min(leftEdge, 0);
  const viewBoxWidth = Math.max(rightEdge, width) - viewBoxX;
  const viewBoxHeight = height;

  return (
    <Svg
      width={width}
      height={height}
      viewBox={`${viewBoxX} 0 ${viewBoxWidth} ${viewBoxHeight}`}
      fill='none'
      {...props}
    >
      <Path
        d={`M ${rightEdge},${211 + diffHeight} 
            C ${rightEdge},${224.255 + diffHeight} ${rightControlX},${235 + diffHeight} ${rightCornerH},${235 + diffHeight} 
            H ${curveLeftH} 
            C ${curveControl1},${235 + diffHeight} ${curveControl2},${224.314 + diffHeight} ${curveControl3},${211.58 + diffHeight} 
            C ${curveControl4},${166.735 + diffHeight} ${curveControl5},${133.5 + diffHeight} ${curveCenter},${133.5 + diffHeight} 
            C ${curveControl6},${133.5 + diffHeight} ${curveControl7},${166.735 + diffHeight} ${curveControl8},${211.58 + diffHeight} 
            C ${curveControl9},${224.314 + diffHeight} ${curveControl10},${235 + diffHeight} ${curveRightH},${235 + diffHeight} 
            H ${leftCornerH} 
            C ${leftControlX},${235 + diffHeight} ${leftEdge},${224.255 + diffHeight} ${leftEdge},${211 + diffHeight} 
            V ${leftCornerV} 
            C ${leftEdge},10.7452 ${leftControlX},0 ${leftCornerH},0 
            H ${rightCornerH} 
            C ${rightControlX},0 ${rightEdge},10.7452 ${rightEdge},${leftCornerV} 
            V ${211 + diffHeight} Z`}
        fill='#D86024'
      />
    </Svg>
  );
};

export default BackGroundUp;