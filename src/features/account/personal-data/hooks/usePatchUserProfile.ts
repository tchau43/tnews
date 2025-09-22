import { useMutation } from '@tanstack/react-query';
import { useState, useCallback, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Gender, type User } from '@/types/user';
import type { UpdateUserProfileRequest } from '../types';
import { updateUserProfile } from '../api/patchUserProfile';
import { useRouter } from 'expo-router';
import { queryClient } from '@/lib/react-query';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';
import { zodResolver } from '@hookform/resolvers/zod';

type ErrorArray = {
  property: string;
  code: string;
  message: string;
};

export const usePatchUserProfile = (user: User) => {
  const router = useRouter();
  const [hasSubmittedSuccessfully, setHasSubmittedSuccessfully] =
    useState(false);
  const { t } = useTranslation('personalData');

  const personalDataSchema = z.object({
    name: z.string().min(1, t('validation.fullNameRequired')),
    phone: z.string().min(1, t('validation.phoneNumberRequired')),
    email: z
      .string()
      .email(t('validation.emailInvalid'))
      .min(1, t('validation.emailRequired')),
    dateOfBirth: z.string().optional(),
    gender: z.nativeEnum(Gender),
  });

  const form = useForm<User>({
    resolver: zodResolver(personalDataSchema),
    mode: 'onChange',
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      dateOfBirth: '',
      gender: Gender.MALE,
      avatar: 'https://via.placeholder.com/160/808080/FFFFFF?text=User',
      dateFormat: '',
    },
  });

  const {
    control,
    setValue,
    watch,
    reset,
    clearErrors,
    setError,
    formState: { errors },
  } = form;

  const setApiErrors = useCallback(
    (errorArray: ErrorArray[]) => {
      errorArray?.forEach(error => {
        if (error.property) {
          const fieldName = error.property as keyof User;

          setError(fieldName, {
            type: 'server',
            message: error.message,
          });
        }
      });
    },
    [setError],
  );

  const getTodayISO = useCallback((): string => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }, []);

  useEffect(() => {
    if (user) {
      const formData = {
        name: user.name || '',
        phone: user.phone || '',
        email: user.email || '',
        dateOfBirth: user.dateOfBirth ?? getTodayISO(),
        gender: user.gender || Gender.MALE,
        avatar:
          user.avatar ||
          'https://via.placeholder.com/160/808080/FFFFFF?text=User',
        dateFormat: user.dateFormat || '',
      };
      reset(formData);
    }
  }, [user, reset]);

  useEffect(() => {
    const subscription = watch(() => {
      if (hasSubmittedSuccessfully) {
        setHasSubmittedSuccessfully(false);
      }
      if (Object.keys(errors).length > 0) {
        clearErrors();
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, hasSubmittedSuccessfully, errors, clearErrors]);

  const mutation = useMutation({
    mutationFn: (data: UpdateUserProfileRequest) => updateUserProfile(data),
    onSuccess: () => {
      setHasSubmittedSuccessfully(true);
      queryClient.invalidateQueries({ queryKey: ['user'] });
      clearErrors();
      router.back();
    },
    onError: (error: any) => {
      setHasSubmittedSuccessfully(false);
      console.log(error);
      let errorArray = null;
      if (error && Array.isArray(error)) {
        errorArray = error;
      }

      if (errorArray) {
        setApiErrors(errorArray);
      }
    },
  });

  const handleSubmit = form.handleSubmit(values => {
    mutation.mutate({
      name: values.name,
      phone: values.phone,
      email: values.email,
      dateOfBirth: values.dateOfBirth,
      gender: values.gender,
      avatar: values.avatar,
    });
  });

  const handleDateChange = useCallback(
    (date: { display: string; iso: string }) => {
      setValue('dateOfBirth', date.iso, {
        shouldDirty: true,
        shouldTouch: true,
        shouldValidate: true,
      });
    },
    [setValue],
  );

  const handleGenderChange = useCallback(
    (gender: Gender) => {
      setValue('gender', gender, {
        shouldDirty: true,
        shouldTouch: true,
        shouldValidate: true,
      });
    },
    [setValue],
  );

  const genderValue = watch('gender');
  const dateOfBirthValue = watch('dateOfBirth');
  const avatarValue = watch('avatar');

  return {
    control,
    genderValue,
    dateOfBirthValue,
    avatarValue,
    handleDateChange,
    handleGenderChange,
    handleSubmit,

    isButtonDisabled: hasSubmittedSuccessfully || mutation.isPending,
    isButtonLoading: mutation.isPending,
    hasSubmittedSuccessfully,
    isSuccess: mutation.isSuccess,
    error: mutation.error,
    errors,
  };
};
