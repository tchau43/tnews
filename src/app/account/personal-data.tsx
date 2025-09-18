import React from 'react';
import { StyleSheet, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { KeyboardAvoidingView, Platform } from 'react-native';
import { useForm } from 'react-hook-form';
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
import ImagePicker from 'react-native-image-crop-picker';

type PersonalDataForm = {
  fullName: string;
  phoneNumber: string;
  email: string;
  dateOfBirth: string;
  gender: Gender;
};

export default function PersonalDataScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation('personalData');
  const insets = useSafeAreaInsets();
  const [avatarUri, setAvatarUri] = React.useState<string | null>(null);

  const { control, handleSubmit, setValue, watch } = useForm<PersonalDataForm>({
    defaultValues: {
      fullName: 'John Doe',
      phoneNumber: '123 456 789',
      email: 'johndoe@example.com',
      dateOfBirth: 'December 22, 1987',
      gender: Gender.MALE,
    },
  });

  const genderValue = watch('gender');
  const dateOfBirthValue = watch('dateOfBirth');

  const onSubmit = (data: PersonalDataForm) => {
    if (__DEV__) {
      // Avoid logging PII in production
      // eslint-disable-next-line no-console
      console.log('submit personal data', data);
    }
  };

  const handlePickAvatar = async () => {
    try {
      // Guard: if the native module isn't available (e.g., running in Expo Go)
      if (!(ImagePicker as any)?.openPicker) {
        if (__DEV__) {
          // eslint-disable-next-line no-console
          console.warn('react-native-image-crop-picker is not linked. Run a dev build: npx expo run:ios or npx expo run:android');
        }
        Alert.alert(
          'Feature unavailable',
          'Please run a dev build to use the image cropper (npx expo run:ios or npx expo run:android).',
        );
        return;
      }
      const image = await ImagePicker.openPicker({
        width: 300,
        height: 300,
        cropping: true,
        cropperCircleOverlay: true,
        cropperToolbarTitle: 'Edit Avatar',
        compressImageQuality: 0.8,
        forceJpg: true,
      });
      
      if (image.path) {
        setAvatarUri(image.path);
      }
    } catch (error) {
      if (__DEV__) {
        // eslint-disable-next-line no-console
        console.log('Avatar picker cancelled or error:', error);
      }
    }
  };

  return (
    <Box flex={1} bgColor={colors.surface} pb={insets.bottom}>
      <Box backgroundColor={colors.surface} flex={1}>
        <KeyboardAvoidingView
          behavior={Platform.select({ ios: 'padding', android: 'height' })}
          style={{ flex: 1 }}
        >
          <ScrollView
            keyboardDismissMode='on-drag'
            keyboardShouldPersistTaps='handled'
            contentContainerStyle={{
              paddingHorizontal: 20,
              paddingBottom: 12,
            }}
            showsVerticalScrollIndicator={false}
          >
            <Box alignItems='center' mb={8}>
              <TouchableOpacity
                onPress={handlePickAvatar}
                accessibilityRole='button'
                accessibilityLabel='Edit avatar'
                activeOpacity={0.8}
              >
                <Box
                  w={80}
                  h={80}
                  borderRadius={50}
                  alignItems='center'
                  justifyContent='center'
                  backgroundColor={colors.border}
                >
                  <Image
                    source={avatarUri ? { uri: avatarUri } : { uri: 'https://via.placeholder.com/160/808080/FFFFFF?text=JD' }}
                    style={styles.avatar}
                    resizeMode='cover'
                  />
                </Box>
              </TouchableOpacity>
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
              onChange={date => {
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
          </ScrollView>
          <Box mt={24} mx={24}>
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
        </KeyboardAvoidingView>
      </Box>
    </Box>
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
