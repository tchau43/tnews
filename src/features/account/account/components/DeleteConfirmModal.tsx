import React from 'react';
import WarningIcon from '@/assets/icons/svg/WarningIcon';
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import { Modal, Pressable } from 'react-native';

const DeleteConfirmModal = ({
  visible,
  onCancel,
  onDelete,
}: {
  visible: boolean;
  onCancel: () => void;
  onDelete: () => void;
}) => {
  const { t } = useTranslation('account');
  const { colors: themeColors } = useTheme();
  const errorColor =
    typeof (themeColors as any)?.error === 'string'
      ? ((themeColors as any).error as string)
      : undefined;

  return (
    <Modal
      transparent
      visible={visible}
      animationType='fade'
      onRequestClose={onCancel}
    >
      <Pressable
        style={[StyleSheet.absoluteFill, styles.overlay]}
        onPress={onCancel}
      />

      <Box flex={1} alignItems='center' justifyContent='center'>
        <Box
          width={300}
          alignItems='center'
          justifyContent='center'
          backgroundColor={themeColors.background}
          borderRadius={BorderRadius.LARGE}
          px={24}
          py={32}
        >
          <WarningIcon />

          <Text
            fontWeight='bold'
            fontSize={FontSize.EXTRA_LARGE}
            style={{ marginTop: 24 }}
          >
            {t('deleteAccount.areYouSure')}
          </Text>

          <Text
            fontSize={FontSize.MEDIUM}
            style={{ marginTop: 12 }}
            color={themeColors.textSecondary}
            align='center'
          >
            {t('deleteAccount.warning')}
          </Text>

          <Box width={'100%'} mt={24}>
            <Button
              text={t('deleteAccount.keepAccount')}
              variant={'primary'}
              textStyle={{
                fontWeight: 'semibold',
                fontSize: FontSize.LARGE,
              }}
              contentStyle={{ minHeight: 48 }}
              onPress={onCancel}
            />
          </Box>

          <Box width={'100%'} mt={8}>
            <Button
              variant='tertiary-outline'
              contentStyle={{
                minHeight: 48,
                borderColor: errorColor,
                borderWidth: 1,
              }}
              textStyle={{
                fontWeight: 'semibold',
                fontSize: FontSize.LARGE,
                color: errorColor,
              }}
              text={t('deleteAccount.confirmDelete')}
              onPress={onDelete}
              outlineBaseColor={errorColor}
              outlineAlpha={0.2}
            />
          </Box>
        </Box>
      </Box>
    </Modal>
  );
};

export default DeleteConfirmModal;

const styles = StyleSheet.create({
  overlay: {
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
});
