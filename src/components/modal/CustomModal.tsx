import React from 'react';
import {
  Modal,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import type { ViewStyle } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import type { ButtonProps } from '../common/Button';
import ButtonX from '@/assets/icons/ButtonX';
import type { ButtonVariant } from '../common/Button/types';
import Button from '../common/Button';
import { BREAKPOINTS } from '@/constants/enum';
import { useTheme } from '@react-navigation/native';

export interface SimpleButtonModalProps {
  header?: string;
  visible: boolean;
  handleClose: () => void;
  handlePressButton: () => void;
  buttonText: string;
  buttonVariant?: ButtonVariant;
  secondButtonVariant?: ButtonVariant;
  contentText?: string;
  contentComponent?: React.ReactNode;
  secondaryButtonText?: string;
  onPressSecondaryButton?: () => void;
  showCloseButton?: boolean;
  loading?: boolean;
  modalStyle?: ViewStyle;
  cardStyle?: ViewStyle;
  headerStyle?: ViewStyle;
  bodyStyle?: ViewStyle;
  footerStyle?: ViewStyle;
  primaryButtonProps?: Partial<ButtonProps>;
  secondaryButtonProps?: Partial<ButtonProps>;
}

export default function CustomModal({
  header,
  visible,
  handleClose,
  handlePressButton,
  buttonText,
  buttonVariant = 'primary',
  contentText,
  contentComponent,
  secondaryButtonText,
  onPressSecondaryButton,
  showCloseButton = true,
  loading = false,
  modalStyle,
  cardStyle,
  headerStyle,
  bodyStyle,
  footerStyle,
  secondButtonVariant = 'text',
  primaryButtonProps,
  secondaryButtonProps,
}: SimpleButtonModalProps) {
  const { width, height } = useWindowDimensions();
  const { colors } = useTheme();
  const isWideScreen = width > BREAKPOINTS.MD;
  const modalWidth = isWideScreen ? Math.min(500, width - 48) : width - 48;
  const modalMaxHeight = isWideScreen ? height * 0.8 : undefined;

  return (
    <Modal
      visible={visible}
      transparent
      animationType='fade'
      onRequestClose={handleClose}
    >
      <Box
        flex={1}
        justifyContent='center'
        alignItems='center'
        backgroundColor={'rgba(0, 0, 0, 0.39)'}
        style={[styles.modalContainer, modalStyle]}
      >
        <Box
          width={modalWidth}
          maxWidth={500}
          backgroundColor={colors.card}
          borderRadius={12}
          p={16}
          style={[
            modalMaxHeight ? { maxHeight: modalMaxHeight } : null,
            cardStyle,
          ]}
        >
          {showCloseButton && (
            <TouchableOpacity
              style={styles.closeButton}
              onPress={handleClose}
              hitSlop={10}
            >
              <ButtonX size={20} />
            </TouchableOpacity>
          )}

          <Box style={headerStyle}>
            <Text fontSize={20} color={colors.text} fontWeight='bold'>
              {header}
            </Text>
          </Box>

          <Box style={bodyStyle}>
            {contentComponent || <Text fontSize={14}>{contentText}</Text>}
          </Box>

          <Box gap={12} style={footerStyle}>
            <Button
              text={buttonText}
              variant={buttonVariant}
              onPress={handlePressButton}
              loading={loading}
              {...primaryButtonProps}
            />
            {secondaryButtonText && onPressSecondaryButton && (
              <Button
                text={secondaryButtonText}
                variant={secondButtonVariant}
                onPress={onPressSecondaryButton}
                {...secondaryButtonProps}
              />
            )}
          </Box>
        </Box>
      </Box>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    padding: 24,
  },
  closeButton: {
    position: 'absolute',
    top: 14,
    right: 14,
    zIndex: 10,
  },
});
