import React, { useCallback, useState } from 'react';
import { Box } from '@/components/common/Layout/Box';
import { useTheme } from '@react-navigation/native';
import DeleteConfirmModal from './DeleteConfirmModal';
import Button from '@/components/common/Button';
import { FontSize } from '@/theme/fonts';
import { useTranslation } from 'react-i18next';

const DeleteAccountButton = ({ onDelete }: { onDelete: () => void }) => {
  const { colors: themeColors } = useTheme();
  const { t } = useTranslation('account');
  const errorColor =
    typeof (themeColors as any)?.error === 'string'
      ? ((themeColors as any).error as string)
      : undefined;

  const [confirmModalVisible, setConfirmModalVisible] =
    useState<boolean>(false);

  const handleCancel = useCallback(() => {
    setConfirmModalVisible(false);
  }, []);

  const handleDelete = useCallback(() => {
    onDelete();
    setConfirmModalVisible(false);
  }, [onDelete]);

  return (
    <Box mt={40} paddingBottom={42}>
      <Box width={'100%'}>
        <Button
          variant={'tertiary-outline'}
          style={{ height: 52 }}
          contentStyle={{
            borderWidth: 1,
            borderColor: errorColor,
            height: 52,
          }}
          textStyle={{
            color: errorColor,
            fontWeight: 'semibold',
            fontSize: FontSize.LARGE,
          }}
          text={t('deleteAccount.delete')}
          onPress={() => setConfirmModalVisible(true)}
          outlineBaseColor={errorColor}
          outlineAlpha={0.2}
        />
      </Box>

      <DeleteConfirmModal
        visible={confirmModalVisible}
        onCancel={handleCancel}
        onDelete={handleDelete}
      />
    </Box>
  );
};

export default DeleteAccountButton;
