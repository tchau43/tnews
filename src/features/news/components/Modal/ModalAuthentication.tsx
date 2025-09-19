import Button from '@/components/common/Button/Button';
import { Box } from '@/components/common/Layout/Box';
import NewsDetailText from '@/features/news/components/Text/NewsDetailText';
import { useTheme } from '@react-navigation/native';
import { router } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, Pressable } from 'react-native';

type Props = {
  visible: boolean;
  onClose: () => void;
};

const ModalAuthentication: React.FC<Props> = ({ visible, onClose }) => {
  const { colors } = useTheme();
  const { t } = useTranslation('newsdetails');

  return (
    <Modal
      visible={visible}
      transparent
      animationType='fade'
      onRequestClose={onClose}
      statusBarTranslucent
    >
      {/* Backdrop */}
      <Pressable
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          backgroundColor: colors.overlay,
        }}
        onPress={onClose}
      />

      {/* Content */}
      <Box flex={1} alignItems='center' justifyContent='center' p={24}>
        <Box
          padding={24}
          borderRadius={16}
          backgroundColor={colors.surface}
          w={300}
          minH={220}
          gap={12}
          justifyContent='center'
          alignItems='center'
        >
          <NewsDetailText
            fontSize={20}
            fontWeight='bold'
            align='center'
            color={colors.text}
          >
            {t('unlockMore')}
          </NewsDetailText>

          <NewsDetailText
            color={colors.textSecondary}
            fontSize={16}
            align='center'
          >
            {t('toAccessThis')}
          </NewsDetailText>

          <Box w='100%' mt={8} gap={12}>
            <Button
              onPress={() => {
                onClose();
                router.push('/(auth)/login');
              }}
              text={t('signIn')}
            />
            <Button
              variant='secondary'
              text={t('mayBeLater')}
              onPress={onClose}
            />
          </Box>
        </Box>
      </Box>
    </Modal>
  );
};

export default ModalAuthentication;
