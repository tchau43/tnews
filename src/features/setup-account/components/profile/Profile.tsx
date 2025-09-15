import React from 'react';
import { ScrollView, findNodeHandle } from 'react-native';
import ReactNative from 'react-native';
import {
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useForm } from 'react-hook-form';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import Input from '@/components/common/TextField/Input';
import TextField from '@/components/common/TextField/TextField';
import Button from '@/components/common/Button/Button';
import TextAreaWithCounter from '@/components/common/TextField/TextAreaWithCounter';
import Avatars from '@/assets/icons/svg/Avatars';
import { FontSize } from '@/theme/fonts';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
// Use manual scroll-to-view; keyboard-controller lacks a typed helper export here

type ProfileForm = {
  fullName: string;
  username: string;
  bio: string;
};

export default function ProfileScreen() {
  const { colors } = useTheme();
  const { bottom } = useSafeAreaInsets();
  const router = useRouter();
  const { t } = useTranslation('setupAccount');

  const { control, handleSubmit } = useForm<ProfileForm>({
    defaultValues: {
      fullName: '',
      username: '',
      bio: '',
    },
  });



  const onSubmit = (data: ProfileForm) => {
    if (__DEV__) {
      console.log('submit setup account data', data);
    }
    router.replace('/get-started');
  };

  // refs for manual scroll helper
  const scrollRef = React.useRef<ScrollView>(null);
  const bioRef = React.useRef<any>(null);

  const scrollInputIntoView = (ref: any) => {
    const node = findNodeHandle(ref);
    if (!node || !scrollRef.current) return;
    ReactNative.UIManager.measureLayout(
      node,
      findNodeHandle(scrollRef.current) as number,
      () => {},
      (left, top) => {
        const extra = 16;
        scrollRef.current?.scrollTo({ y: Math.max(top - extra, 0), animated: true });
      },
    );
  };

  return (
    <Box flex={1} bgColor={colors.surface} pb={bottom}>
      <Box backgroundColor={colors.surface} flex={1}>
        <ScrollView
          keyboardShouldPersistTaps='handled'
          keyboardDismissMode='interactive'
          automaticallyAdjustKeyboardInsets
          ref={scrollRef}
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingTop: 40,
            paddingBottom: 24,
          }}
          showsVerticalScrollIndicator={false}
        >
            <Box alignItems='center' mb={32}>
              <Avatars
                size={64}
                backgroundColor='#D5F2FC'
                iconColor='#56CBF5'
                strokeWidth={2.66667}
              />
            </Box>

            <Input
              as={TextField}
              control={control}
              name='fullName'
              label={t('profile.labels.fullName')}
              placeholder={t('profile.placeholders.fullName')}
              innerInputWrapper={{
                backgroundColor: colors.background,
                borderRadius: 12,
                height: 52,
              }}
            />

            <Input
              as={TextField}
              control={control}
              name='username'
              label={t('profile.labels.username')}
              placeholder={t('profile.placeholders.username')}
              innerInputWrapper={{
                backgroundColor: colors.background,
                borderRadius: 12,
                height: 52,
              }}
            />

            <Input
              as={TextAreaWithCounter}
              control={control}
              name='bio'
              label={t('profile.labels.bio')}
              placeholder={t('profile.placeholders.bio')}
              maxLength={200}
              counterPosition='bottom-left'
              backgroundColor={colors.background}
              textAreaStyle={{
                borderRadius: 12,
                height: 120,
                alignItems: 'flex-start',
              }}
              // focus/measure to bring entire input above keyboard
              ref={bioRef}
              onFocus={() => scrollInputIntoView(bioRef.current)}
            />
        </ScrollView>

        <Button
            text={t('profile.actions.continue')}
            onPress={handleSubmit(onSubmit)}
            style={{
              backgroundColor: colors.primary,
              borderRadius: 40,
              justifyContent: 'center',
              marginHorizontal: 20,
              marginBottom: bottom,
            }}
            textStyle={{
              paddingVertical: 4,
              color: colors.onPrimary,
              fontSize: FontSize.LARGE,
              fontWeight: 'bold',
            }}
          />
      </Box>
    </Box>
  );
}
