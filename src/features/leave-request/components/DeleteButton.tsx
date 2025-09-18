import DeleteIcon from '@/assets/icons/DeleteIcon';
import WarningIcon from '@/assets/icons/svg/WarningIcon';
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, Pressable, StyleSheet, TouchableOpacity } from 'react-native';
import { useDeleteLeaveRequestsMutation } from '../hooks/useDeleteLeaveRequest';

const DeleteButton = ({ leaveRequestId }: { leaveRequestId: string }) => {
  const { t } = useTranslation('leaveRequest', { keyPrefix: 'historyScreen' });
  const { colors } = useTheme();

  const [confirmModalVisible, setConfirmModalVisible] = useState(false);

  const { mutate: deleteRequest, isPending } = useDeleteLeaveRequestsMutation();

  const handleDelete = useCallback(() => {
    deleteRequest(leaveRequestId, {
      onSuccess: () => {
        setConfirmModalVisible(false);
      },
      onError: err => {
        console.log('Xóa thất bại', err.message);
      },
    });
  }, [leaveRequestId]);

  const handleKeep = useCallback(() => {
    setConfirmModalVisible(false);
  }, []);

  const handleCancel = useCallback(() => {
    setConfirmModalVisible(false);
  }, []);

  return (
    <Box>
      <Box>
        <TouchableOpacity onPress={() => setConfirmModalVisible(true)}>
          <Box
            border={1}
            borderColor={colors.palette.neutral[8]}
            borderRadius={BorderRadius.FULL}
            backgroundColor={colors.palette.orange[6]}
            padding={4}
            alignItems='center'
            justifyContent='center'
          >
            <DeleteIcon />
          </Box>
        </TouchableOpacity>
      </Box>

      <Modal
        transparent
        visible={confirmModalVisible}
        animationType='fade'
        onRequestClose={handleCancel}
      >
        <Pressable
          style={[StyleSheet.absoluteFill, styles.overlay]}
          onPress={handleCancel}
        />

        <Box flex={1} alignItems='center' justifyContent='center'>
          <Box
            width={300}
            alignItems='center'
            justifyContent='center'
            backgroundColor={colors.background}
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
              {t('cancelThisRequest')}
            </Text>

            <Text
              fontSize={FontSize.MEDIUM}
              style={{ marginTop: 12 }}
              color={colors.textSecondary}
              align='center'
            >
              {t('warning')}
            </Text>

            <Box width={'100%'} mt={24}>
              <Button
                text={t('keep')}
                variant={'primary'}
                textStyle={{
                  fontWeight: 'semibold',
                  fontSize: FontSize.LARGE,
                }}
                contentStyle={{
                  backgroundColor: colors.primary,
                }}
                onPress={handleKeep}
              />
            </Box>

            <Box width={'100%'} mt={8}>
              <Button
                variant={'tertiary'}
                contentStyle={{
                  paddingHorizontal: 11.5,
                  backgroundColor: colors.background,
                }}
                textStyle={{
                  color: colors.palette.greyscale[600],
                  fontWeight: 'semibold',
                  fontSize: FontSize.MEDIUM,
                }}
                text={isPending ? `${t('loading')}...` : t('cancelRequest')}
                onPress={handleDelete}
              />
            </Box>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default DeleteButton;

const styles = StyleSheet.create({
  overlay: {
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
});
