import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import TextAreaWithCounter from '@/components/common/TextField/TextAreaWithCounter';
import DeleteAccountButton from '@/features/account/components/DeleteAccountButton';
import DeleteReasonRadioButton from '@/features/account/components/DeleteReasonRadioButton';
import {
  DELETE_REASONS,
  type DeleteReason,
} from '@/features/account/types/deleteAccount.types';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
} from 'react-native';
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
    <KeyboardAvoidingView
      style={{
        flex: 1,
        // paddingTop: insets.top,
        // paddingBottom: 42,
        backgroundColor: themeColors.surface,
      }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps='handled'
      >
        <Box mt={16} px={24} flex={1}>
          <Text color={themeColors.textSecondary} fontSize={14}>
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
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default DeleteAccountScreen;

const styles = StyleSheet.create({
  textarea: {
    borderWidth: 1,
    borderRadius: BorderRadius.MEDIUM,
    paddingVertical: 12,
    paddingHorizontal: 10,
    minHeight: 110,
    fontSize: FontSize.LARGE,
  },
});
