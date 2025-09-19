import { Dimensions, PixelRatio, Platform } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const DESIGN_WIDTH = 375; 

export const normalize = (size: number): number => {
  const scale = SCREEN_WIDTH / DESIGN_WIDTH;
  let newSize = size * scale;
  
  if (scale > 1.5) newSize = size * 1.5;
  if (scale < 0.8) newSize = size * 0.8;
  
  if (Platform.OS === 'android') newSize = newSize - 1;
  
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};