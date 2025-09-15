import { useEffect, useState } from 'react';
import { Dimensions } from 'react-native';

export function useDeviceSize() {
  const [size, setSize] = useState({
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  });

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setSize({ width: window.width, height: window.height });
    });

    return () => {
      subscription?.remove();
    };
  }, []);

  return size;
}
