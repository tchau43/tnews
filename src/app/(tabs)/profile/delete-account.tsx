import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import DeleteReasonRadioButton from '@/features/profile/components/DeleteReasonRadioButton';
import OtherReasonRadioButton from '@/features/profile/components/OtherReasonRadioButton';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Entypo } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';
import { useCallback, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const DELETE_REASONS = [
  'noLongerUsing',
  'foundABetter',
  'privacyConcerns',
  'tooManyEmailNoti',
  'difficultyNavigating',
  'sercurityConcerns',
  'personalReasons',
] as const;

export type DeleteReason = (typeof DELETE_REASONS)[number];

const DeleteAccountScreen = () => {
  const { t } = useTranslation('profile');
  const [selectedReason, setSelectedReason] = useState<DeleteReason>(
    DELETE_REASONS[0],
  );
  const [otherReason, setOtherReason] = useState('');
  const { colors: themeColors } = useTheme();

  const handleSelectReason = useCallback((reason: DeleteReason) => {
    setSelectedReason(reason);
  }, []);

  const handleChangeOtherReason = useCallback((otherReason: string) => {
    setOtherReason(otherReason);
  }, []);

  console.log('reason: ', selectedReason);

  return (
    <SafeAreaView style={{ backgroundColor: themeColors.surface, flex: 1 }}>
      <Box pt={16} px={24}>
        <Box
          alignItems='center'
          justifyContent='center'
          position='relative'
          marginBottom={28}
        >
          <Button
            rounded
            variant='tertiary'
            icon={<Entypo name='chevron-left' size={24} color='black' />}
            style={{
              position: 'absolute',
              left: 0,
              backgroundColor: themeColors.background,
            }}
          />

          <Text fontWeight='bold' fontSize={FontSize.EXTRA_LARGE}>
            {t('deleteAccount.title')}
          </Text>
        </Box>

        <Text color={themeColors.textSecondary} fontSize={14}>
          {t('deleteAccount.subTitle')}
        </Text>

        <Box
          backgroundColor={themeColors.background}
          p={16}
          marginTop={16}
          borderRadius={BorderRadius.LARGE}
          gap={16}
        >
          {DELETE_REASONS.map(reason => (
            <DeleteReasonRadioButton
              key={reason}
              reason={reason}
              isSelected={reason === selectedReason}
              onSelect={handleSelectReason}
            />
          ))}

          <OtherReasonRadioButton
            onSelect={handleSelectReason}
            onChangeOtherReason={handleChangeOtherReason}
          />
        </Box>
      </Box>
    </SafeAreaView>
  );
};

export default DeleteAccountScreen;
