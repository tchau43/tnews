import React from 'react';
import { TouchableOpacity, useWindowDimensions, StyleSheet } from 'react-native';
import type { ViewStyle, StyleProp } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import type { ButtonProps } from '../common/Button';
import ButtonX from '@/assets/icons/ButtonX';
import { BREAKPOINTS } from '@/constants/enum';
import type { ButtonVariant } from '../common/Button/types';
import Button from '../common/Button';
import { useTheme } from '@react-navigation/native';
import { FontSize } from '@/theme/fonts';
import CenteredModal from './CenteredModal';

export interface SimpleButtonModalProps {
  header?: string;
  visible: boolean;
  handleClose: () => void;
  handlePressButton: () => void;
  buttonText: string;
  buttonVariant?: ButtonVariant;
  secondButtonVariant?: ButtonVariant;
  secondaryButtonVariant?: ButtonVariant;
  contentText?: string;
  contentComponent?: React.ReactNode;
  secondaryButtonText?: string;
  onPressSecondaryButton?: () => void;
  showCloseButton?: boolean;
  loading?: boolean;
  modalStyle?: StyleProp<ViewStyle>;
  cardStyle?: StyleProp<ViewStyle>;
  headerStyle?: StyleProp<ViewStyle>;
  bodyStyle?: StyleProp<ViewStyle>;
  footerStyle?: StyleProp<ViewStyle>;
  primaryButtonProps?: Partial<ButtonProps>;
  secondaryButtonProps?: Partial<ButtonProps>;
  headerIcon?: React.ReactNode;
}

export default function SimpleModal({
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
  showCloseButton = false,
  loading = false,
  modalStyle,
  cardStyle,
  headerStyle,
  bodyStyle,
  footerStyle,
  secondButtonVariant = 'text',
  secondaryButtonVariant,
  primaryButtonProps,
  secondaryButtonProps,
  headerIcon,
}: SimpleButtonModalProps) {
  const effectiveSecondaryVariant = secondaryButtonVariant ?? secondButtonVariant ?? 'text';
  const { width, height } = useWindowDimensions();
  const { colors } = useTheme();

  const isWideScreen = width > BREAKPOINTS.MD;
  const modalWidth = isWideScreen ? Math.min(500, width - 72) : width - 72;
  const modalMaxHeight = isWideScreen ? Math.floor(height * 0.8) : undefined;

  return (
    <CenteredModal
      visible={visible}
      onClose={handleClose}
      dismissOnBackdropPress={true}
      containerStyle={modalStyle}
      contentStyle={[
        {
          width: modalWidth,
          // marginHorizontal: 24,
          // maxWidth: 500,
          maxHeight: modalMaxHeight,
          padding: 20,
        },
        cardStyle,
      ]}
    >
      <Box alignItems='center'>
        {showCloseButton && (
          <TouchableOpacity
            accessibilityRole='button'
            accessibilityLabel='Close'
            style={styles.closeButton}
            onPress={handleClose}
            hitSlop={10}
          >
            <ButtonX size={20} />
          </TouchableOpacity>
        )}

        {headerIcon ? (
          <Box alignItems='center' mb={24} style={headerStyle}>
            {headerIcon}
          </Box>
        ) : null}
        {header && (
          <Box alignItems='center' mb={12}>
            <Text fontSize={FontSize.EXTRA_LARGE} fontWeight='bold' style={{ textAlign: 'center' }}>
              {header}
            </Text>
          </Box>
        )}

        <Box alignItems='center' mb={24} style={bodyStyle}>
          {contentComponent ?? (contentText ? (
            <Text fontSize={FontSize.MEDIUM} color={colors.textSecondary} style={{ textAlign: 'center' }}>
              {contentText}
            </Text>
          ) : null)}
        </Box>

        <Box gap={8} width='100%' style={footerStyle}>
          <Button
            text={buttonText}
            variant={buttonVariant}
            onPress={handlePressButton}
            loading={loading}
            contentStyle={[{ height: 40, paddingVertical: 0 }, primaryButtonProps?.contentStyle]}
            textStyle={[{ fontSize: FontSize.MEDIUM, fontWeight: 'semibold' }, primaryButtonProps?.textStyle]}
            {...primaryButtonProps}
          />
          {secondaryButtonText && onPressSecondaryButton && (
            <Button
              text={secondaryButtonText}
              variant={effectiveSecondaryVariant}
              onPress={onPressSecondaryButton}
              contentStyle={[{ height: 40, paddingVertical: 0 }, secondaryButtonProps?.contentStyle]}
              textStyle={[{ fontSize: FontSize.MEDIUM, fontWeight: 'semibold' }, secondaryButtonProps?.textStyle]}
              {...secondaryButtonProps}
            />
          )}
        </Box>
      </Box>
    </CenteredModal>
  );
}

const styles = StyleSheet.create({
  closeButton: {
    position: 'absolute',
    top: 14,
    right: 14,
    zIndex: 10,
  },
});
