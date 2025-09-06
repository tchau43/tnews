import React, { useCallback, useState } from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';
import { Pressable } from 'react-native';
import DeleteConfirmModal from './DeleteConfirmModal';
import Button from '@/components/common/Button';
import { FontSize } from '@/theme/fonts';
import { useTranslation } from 'react-i18next';

const DeleteAccountButton = ({ onDelete }: { onDelete: () => void }) => {
  const { colors: themeColors } = useTheme();
  const { t } = useTranslation('profile');

  const [confirmModalVisible, setConfirmModalVisible] =
    useState<boolean>(false);

  const handleCancel = useCallback(() => {
    setConfirmModalVisible(false);
  }, []);

  const handleDelete = useCallback(() => {
    onDelete();
    setConfirmModalVisible(false);
  }, []);

  return (
    <Box mt={40}>
      <Box width={'100%'}>
        <Button
          variant={'tertiary'}
          contentStyle={{
            paddingHorizontal: 11.5,
            backgroundColor: themeColors.background,
            borderWidth: 1,
            borderColor: themeColors.error,
          }}
          textStyle={{
            color: themeColors.error,
            fontWeight: 'semibold',
            fontSize: FontSize.LARGE,
          }}
          text={t('deleteAccount.delete')}
          onPress={() => setConfirmModalVisible(true)}
        ></Button>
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
