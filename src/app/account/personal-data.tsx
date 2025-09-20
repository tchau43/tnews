import React from 'react';
import { StyleSheet, ScrollView, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import Input from '@/components/common/TextField/Input';
import TextField from '@/components/common/TextField/TextField';
import { PhoneField } from '@/features/account/personal-data/components/PhoneField';
import { GenderField } from '@/features/account/personal-data/components/GenderField';
import { DateField } from '@/features/account/personal-data/components/DateField';
import Button from '@/components/common/Button/Button';
import { FontSize } from '@/theme/fonts';
import { useTranslation } from 'react-i18next';
import { Gender } from '@/features/account/personal-data/types/gender';
import { useKeyboardAwareScroll } from '@/hooks/useKeyboardAwareScroll';

type PersonalDataForm = {
  fullName: string;
  phoneNumber: string;
  email: string;
  dateOfBirth?: string;
  gender: Gender;
};

export default function PersonalDataScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation('personalData');
  const insets = useSafeAreaInsets();
  const { scrollProps } = useKeyboardAwareScroll();

  const personalDataSchema = z.object({
    fullName: z.string().min(1, t('validation.fullNameRequired')),
    phoneNumber: z.string().min(1, t('validation.phoneNumberRequired')),
    email: z.string().email(t('validation.emailInvalid')).min(1, t('validation.emailRequired')),
    dateOfBirth: z.string().optional(),
    gender: z.nativeEnum(Gender),
  });

  const { control, handleSubmit, setValue, watch, formState: { errors } } = useForm<PersonalDataForm>({
    resolver: zodResolver(personalDataSchema),
    defaultValues: {
      fullName: '',
      phoneNumber: '',
      email: '',
      gender: Gender.OTHER,
    },
    mode: 'onBlur',
  });

  const genderValue = watch('gender');
  const dateOfBirthValue = watch('dateOfBirth');

  const onSubmit = (data: PersonalDataForm) => {
    if (__DEV__) {
      // Avoid logging PII in production
      // eslint-disable-next-line no-console
      console.log('submit personal data', data);
    }
    // TODO: Implement actual submission logic
  };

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
                  source={{
                    uri: 'https://via.placeholder.com/160/808080/FFFFFF?text=JD',
                  }}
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
              error={errors.fullName?.message}
              innerInputWrapper={{
                backgroundColor: colors.background,
                // marginTop: -16,
                borderRadius: 12,
              }}
            />

            <PhoneField control={control} name='phoneNumber' error={errors.phoneNumber?.message}/>

            <Input
              as={TextField}
              control={control}
              name='email'
              label={t('labels.email')}
              placeholder={t('placeholders.email')}
              keyboardType='email-address'
              error={errors.email?.message}
              innerInputWrapper={{
                backgroundColor: colors.background,
                // marginTop: -16,
                borderRadius: 12,
              }}
            />

            <DateField
              value={dateOfBirthValue}
              label={t('labels.dateOfBirth')}
              onChange={date => {
                setValue('dateOfBirth', date.iso, {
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
            contentStyle={{
              backgroundColor: colors.primary,
              borderRadius: 40,
              height: 52,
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