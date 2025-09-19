import KeyboardView from '@/components/common/KeyboardView';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import TextAreaWithCounter from '@/components/common/TextField/TextAreaWithCounter';
import DeleteAccountButton from '@/features/account/account/components/DeleteAccountButton';
import DeleteReasonRadioButton from '@/features/account/account/components/DeleteReasonRadioButton';
import {
  DELETE_REASONS,
  type DeleteReason,
} from '@/features/account/account/types/deleteAccount.types';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const DeleteAccountScreen = () => {
  const { t } = useTranslation('account');
  const [selectedReason, setSelectedReason] = useState<DeleteReason>(
    DELETE_REASONS['noLongerUsing'],
  );
  const [otherReason, setOtherReason] = useState('');

  const { colors: themeColors } = useTheme();

  const insets = useSafeAreaInsets();

  const handleSelectReason = useCallback((reason: DeleteReason) => {
    setSelectedReason(reason);
  }, []);

  const handleChangeOtherReason = useCallback((otherReason: string) => {
    setOtherReason(otherReason);
  }, []);

  const handleDelete = useCallback(() => {}, []);

  return (
    <KeyboardView
      style={{
        flex: 1,
        backgroundColor: themeColors.surface,
      }}
    >
      <Box mt={16} px={24} flex={1}>
        <Text
          color={themeColors.textSecondary}
          fontSize={FontSize.MEDIUM}
          style={{ lineHeight: 22 }}
        >
          {t('deleteAccount.subTitle')}
        </Text>

        <Box
          backgroundColor={themeColors.background}
          p={16}
          marginTop={16}
          borderRadius={BorderRadius.LARGE}
        >
          {Object.entries(DELETE_REASONS).map(([key, value]) => (
            <DeleteReasonRadioButton
              key={key}
              reason={value}
              isSelected={value === selectedReason}
              onSelect={handleSelectReason}
            />
          ))}

          {selectedReason === DELETE_REASONS.other && (
            <TextAreaWithCounter
              label={t('deleteAccount.otherReasonPlaceholder')}
              placeholder={t('deleteAccount.otherReasonPlaceholder')}
              value={otherReason}
              onChangeText={handleChangeOtherReason}
              backgroundColor={themeColors.surface}
            />
          )}
        </Box>

        <DeleteAccountButton onDelete={handleDelete} />
      </Box>
    </KeyboardView>
  );
};

export default DeleteAccountScreen;
