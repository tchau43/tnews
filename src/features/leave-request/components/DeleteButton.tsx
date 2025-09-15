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
import { Modal, Pressable, StyleSheet } from 'react-native';

const DeleteButton = ({ onDelete }: { onDelete: () => void }) => {
  const { t } = useTranslation('leaveRequest');
  const { colors } = useTheme();

  const [confirmModalVisible, setConfirmModalVisible] = useState(false);

  const handleCancel = useCallback(() => {
    setConfirmModalVisible(false);
  }, []);

  const handleDelete = useCallback(() => {
    onDelete();
    setConfirmModalVisible(false);
  }, [onDelete]);

  return (
    <Box>
      <Box width={'100%'}>
        <Button
          variant='tertiary'
          icon={<DeleteIcon />}
          contentStyle={{
            borderWidth: 1,
            borderColor: '#EFEFEF',
            backgroundColor: colors.palette.orange[6],
          }}
          onPress={() => setConfirmModalVisible(true)}
        />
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
              {t('historyScreen.cancelThisRequest')}
            </Text>

            <Text
              fontSize={FontSize.MEDIUM}
              style={{ marginTop: 12 }}
              color={colors.textSecondary}
              align='center'
            >
              {t('historyScreen.warning')}
            </Text>

            <Box width={'100%'} mt={24}>
              <Button
                text={t('historyScreen.keep')}
                variant={'primary'}
                textStyle={{
                  fontWeight: 'semibold',
                  fontSize: FontSize.LARGE,
                }}
                contentStyle={{
                  backgroundColor: colors.primary,
                }}
                onPress={handleCancel}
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
                text={t('historyScreen.cancelRequest')}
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
