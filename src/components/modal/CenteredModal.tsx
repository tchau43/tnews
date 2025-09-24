import React from 'react';
import { Modal, StyleSheet, TouchableWithoutFeedback } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { BlurView } from 'expo-blur';
import { Box } from '@/components/common/Layout/Box';

export interface CenteredModalProps {
  visible: boolean;
  onClose?: () => void;
  children?: React.ReactNode;
  dismissOnBackdropPress?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  testID?: string;
}

const CenteredModal: React.FC<CenteredModalProps> = ({
  visible,
  onClose,
  children,
  dismissOnBackdropPress = true,
  containerStyle,
  contentStyle,
  testID,
}) => {
  const { colors, dark } = useTheme();

  const handleBackdropPress = () => {
    if (dismissOnBackdropPress) onClose?.();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType='fade'
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Box style={styles.absoluteFill}>
        <BlurView
          style={styles.absoluteFill}
          intensity={2}
          tint={dark ? 'dark' : 'light'}
        />
        <TouchableWithoutFeedback onPress={handleBackdropPress}>
          <Box style={styles.darkOverlay} />
        </TouchableWithoutFeedback>
      </Box>

      <Box
        style={[styles.centerContainer, containerStyle]}
        pointerEvents='box-none'
      >
        <TouchableWithoutFeedback>
          <Box
            testID={testID}
            style={[
              styles.content,
              { backgroundColor: colors.card, borderColor: colors.border },
              contentStyle,
            ]}
          >
            {children}
          </Box>
        </TouchableWithoutFeedback>
      </Box>
    </Modal>
  );
};

const styles = StyleSheet.create({
  absoluteFill: {
    ...StyleSheet.absoluteFillObject,
  },
  darkOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  content: {
    width: '100%',
    maxWidth: 560,
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
});

export default CenteredModal;
