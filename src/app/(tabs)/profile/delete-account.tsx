import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import DeleteRuleRadioButton from '@/features/profile/components/DeleteRuleRadioButton';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Entypo } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const DELETE_RULES = [
  'noLongerUsing',
  'foundABetter',
  'privacyConcerns',
  'tooManyEmailNoti',
  'difficultyNavigating',
  'sercurityConcerns',
  'personalReasons',
  'other',
] as const;

const DeleteAccountScreen = () => {
  const { t } = useTranslation('profile');
  const [searchText, setSearchText] = useState('');
  const { colors: themeColors } = useTheme();

  const inputRef = useRef<TextInput>(null);

  return (
    <SafeAreaView style={{ backgroundColor: themeColors.surface, flex: 1 }}>
      <Box pt={16} px={24}>
        <Box alignItems='center' justifyContent='center' position='relative'>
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

        <Text>{t('deleteAccount.subTitle')}</Text>

        <Box
          backgroundColor={themeColors.background}
          p={16}
          borderRadius={BorderRadius.LARGE}
          gap={16}
        >
          {DELETE_RULES.map(rule => (
            <DeleteRuleRadioButton
              key={rule}
              rule={t(`deleteAccount.deleteReasons.${rule}`)}
            />
          ))}
        </Box>
      </Box>
    </SafeAreaView>
  );
};

export default DeleteAccountScreen;
