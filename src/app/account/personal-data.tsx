<<<<<<< HEAD
import React from 'react';
import { StyleSheet, ScrollView, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { useForm } from 'react-hook-form';
import { useTheme } from '@react-navigation/native';
=======
import Button from '@/components/common/Button/Button';
>>>>>>> be06974 (pause code UI Home Internal)
import { Box } from '@/components/common/Layout/Box';
import Input from '@/components/common/TextField/Input';
import TextField from '@/components/common/TextField/TextField';
import { DateField } from '@/features/account/personal-data/components/DateField';
import { GenderField } from '@/features/account/personal-data/components/GenderField';
import { PhoneField } from '@/features/account/personal-data/components/PhoneField';
import { usePatchUserProfile } from '@/features/account/personal-data/hooks/usePatchUserProfile';
import { GetParamsPatchUser } from '@/features/account/personal-data/types';
import { Gender } from '@/features/account/personal-data/types/gender';
<<<<<<< HEAD
import { useKeyboardAwareScroll } from '@/hooks/useKeyboardAwareScroll';
=======
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import React from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Gender } from '@/features/account/personal-data/types/gender';
import { useKeyboardAwareScroll } from '@/hooks/useKeyboardAwareScroll';

type PersonalDataForm = {
  fullName: string;
  phoneNumber: string;
  email: string;
  dateOfBirth: string;
  dateFormat: string;
  gender: Gender;
  avatar: string;
};

export default function PersonalDataScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation('personalData');
  const insets = useSafeAreaInsets();
  const { scrollProps } = useKeyboardAwareScroll();

  const { control, setValue, watch } = useForm<PersonalDataForm>({
    defaultValues: {
      fullName: 'John Doe',
      phoneNumber: '123 456 ',
      email: 'johndoe@example.com',
      dateOfBirth: 'December 22, 1987',
      gender: Gender.MALE,
      avatar: 'https://via.placeholder.com/160/808080/FFFFFF?text=JD',
      dateFormat: '1987-12-22',
    },
  });

  const genderValue = watch('gender');
  const dateOfBirthValue = watch('dateOfBirth');

  const { mutate: changeUserProfle } = usePatchUserProfile();

  const handleSubmit = () => {
    const patchData = {
      name: watch('fullName'),
      phone: watch('phoneNumber'),
      avatar: watch('avatar'),
      email: watch('email'),
      dateOfBirth: watch('dateFormat'),
      gender: watch('gender').toLowerCase() as GetParamsPatchUser['gender'],
    };
    console.log('run');
    changeUserProfle(patchData, {
      onSuccess: () => console.log('Success'),
    });
    console.log('🚀🚀🚀🚀🚀🚀🚀🚀 ~ onSubmit ~ patchData:', patchData);
  };

  const avatarValue = watch('avatar');

  return (
    <KeyboardAwareScrollView
      {...scrollProps}
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      style={{ flex: 1, backgroundColor: colors.surface }}
      contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: insets.bottom > 24 ? insets.bottom : 24, flexGrow: 1 }}
    >
      <Box bgColor={colors.surface} flex={1}>
        <Box backgroundColor={colors.surface} flex={1}>
            <Box alignItems='center' mb={8}>
              <Box
                w={80}
                h={80}
                borderRadius={50}
                alignItems='center'
                justifyContent='center'
                backgroundColor={colors.border}
              >
                <Image
                  source={{ uri: avatarValue }}
                  style={styles.avatar}
                  resizeMode='cover'
                />
              </Box>
            </Box>

            <Input
              as={TextField}
              control={control}
              name='fullName'
              label={t('labels.fullName')}
              placeholder={t('placeholders.fullName')}
              innerInputWrapper={{
                backgroundColor: colors.background,
                // marginTop: -16,
                borderRadius: 12,
              }}
            />

            <PhoneField control={control} name='phoneNumber' />

            <Input
              as={TextField}
              control={control}
              name='email'
              label={t('labels.email')}
              placeholder={t('placeholders.email')}
              keyboardType='email-address'
              innerInputWrapper={{
                backgroundColor: colors.background,
                // marginTop: -16,
                borderRadius: 12,
              }}
            />

            <DateField
              value={dateOfBirthValue}
              label={t('labels.dateOfBirth')}
              onChange={(date, date2) => {
                setValue('dateFormat', date2);
                setValue('dateOfBirth', date, {
                  shouldDirty: true,
                  shouldTouch: true,
                  shouldValidate: true,
                });
              }}
            />

            <GenderField
              value={genderValue}
              onChange={val =>
                setValue('gender', val, {
                  shouldDirty: true,
                  shouldTouch: true,
                  shouldValidate: true,
                })
              }
            />
        </Box>
        <Box mt={24}>
          <Button
            text={t('actions.saveChanges')}
            onPress={handleSubmit(onSubmit)}
            style={{
              backgroundColor: colors.primary,
              borderRadius: 40,
              paddingVertical: 4,
              alignItems: 'center',
              justifyContent: 'center',
            }}
            textStyle={{
              color: colors.onPrimary,
              fontSize: FontSize.LARGE,
              fontWeight: 'bold',
            }}
          />
        </Box>
      </Box>
    </KeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
