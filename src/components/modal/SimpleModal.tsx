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
import { BREAKPOINTS } from '@/constants/enum';
import type { ButtonVariant } from '../common/Button/types';
import Button from '../common/Button';
import { useTheme } from '@react-navigation/native';
import { FontSize } from '@/theme/fonts';
import { BlurView } from 'expo-blur';
import Animated, {
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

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
  primaryButtonProps,
  secondaryButtonProps,
  headerIcon,
}: SimpleButtonModalProps) {
  const { width } = useWindowDimensions();
  const { colors } = useTheme();

  const isWideScreen = width > BREAKPOINTS.MD;
  const modalWidth = isWideScreen ? Math.min(500, width - 48) : width - 48;
  const modalMaxHeight = isWideScreen ? '80%' : undefined;

  // Animated backdrop: dim + blur
  const progress = useSharedValue(0);
  React.useEffect(() => {
    progress.value = withTiming(visible ? 1 : 0, { duration: 220 });
  }, [visible]);

  const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);
  const animatedBlurProps = useAnimatedProps(() => ({
    intensity: 3 * progress.value,
  }));

  const animatedBackdropStyle = useAnimatedStyle(() => ({
    backgroundColor: `rgba(0,0,0,${0.39 * progress.value})`,
  }));

  return (
    <Modal
      visible={visible}
      transparent
      animationType='fade'
      onRequestClose={handleClose}
    >
      <Animated.View
        style={[
          styles.modalOverlay,
          animatedBackdropStyle,
          styles.modalContainer,
          modalStyle,
        ]}
      >
        <AnimatedBlurView
          animatedProps={animatedBlurProps}
          style={StyleSheet.absoluteFill}
          tint={undefined}
          pointerEvents='none'
        />
        <Box
          width={modalWidth}
          maxWidth={500}
          backgroundColor={colors.background}
          borderRadius={12}
          p={20}
          alignItems='center'
          style={[{ maxHeight: modalMaxHeight }, cardStyle]}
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

          <Box alignItems='center' mb={24} style={headerStyle}>
            {headerIcon}
          </Box>
          <Box alignItems='center' mb={12}>
            <Text
              fontSize={FontSize.EXTRA_LARGE}
              fontWeight='bold'
              style={{ textAlign: 'center' }}
            >
              {header}
            </Text>
          </Box>

          <Box alignItems='center' mb={24} style={bodyStyle}>
            {contentComponent || (
              <Text
                fontSize={FontSize.MEDIUM}
                color={colors.textSecondary}
                style={{ textAlign: 'center' }}
              >
                {contentText}
              </Text>
            )}
          </Box>

          <Box gap={8} width='100%' style={footerStyle}>
            <Button
              text={buttonText}
              variant={buttonVariant}
              onPress={handlePressButton}
              loading={loading}
              contentStyle={{ height: 40 }}
              textStyle={{ fontSize: FontSize.MEDIUM, fontWeight: 'semibold' }}
              {...primaryButtonProps}
            />
            {secondaryButtonText && onPressSecondaryButton && (
              <Button
                text={secondaryButtonText}
                variant={secondButtonVariant}
                onPress={onPressSecondaryButton}
                contentStyle={{ height: 40 }}
                {...secondaryButtonProps}
                textStyle={{
                  color: colors.text,
                  fontSize: FontSize.MEDIUM,
                  fontWeight: 'semibold',
                }}
              />
            )}
          </Box>
        </Box>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    padding: 24,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 14,
    right: 14,
    zIndex: 10,
  },
});
