import { DateField } from '@/features/account/personal-data/components/DateField';
import { useMutation } from '@tanstack/react-query';
import { useState, useCallback, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Gender, type User } from '@/types/user';
import type { UpdateUserProfileRequest } from '../types';
import { updateUserProfile } from '../api/patchUserProfile';
import { convertToISO } from '@/utils/date';
import { useRouter } from 'expo-router';
import { queryClient } from '@/lib/react-query';
import { date } from 'zod';

type FieldError = {
  name?: string;
  phone?: string;
  email?: string;
  dateOfBirth?: string;
};

type ErrorArray = {
  property: string;
  code: string;
  message: string;
};

export const usePatchUserProfile = (user: User) => {
  const router = useRouter();
  const [hasSubmittedSuccessfully, setHasSubmittedSuccessfully] =
    useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldError>({});

  const form = useForm<User>({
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

  const { control, setValue, watch, reset, clearErrors } = form;

  const convertErrorsToSimpleObject = useCallback(
    (errorArray: ErrorArray[]) => {
      return (
        errorArray?.reduce<Record<string, string>>((acc, error) => {
          if (error.property) {
            acc[error.property] = error.message;
          }
          return acc;
        }, {}) || {}
      );
    },
    [],
  );

  useEffect(() => {
    if (user) {
      const formData = {
        name: user.name || '',
        phone: user.phone || '',
        email: user.email || '',
        dateOfBirth: user.dateOfBirth || '',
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
      if (Object.keys(fieldErrors).length > 0) {
        setFieldErrors({});
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, hasSubmittedSuccessfully, fieldErrors]);

  const mutation = useMutation({
    mutationFn: (data: UpdateUserProfileRequest) => updateUserProfile(data),
    onSuccess: () => {
      setHasSubmittedSuccessfully(true);
      queryClient.invalidateQueries({ queryKey: ['user'] });
      setFieldErrors({});
      clearErrors();
      router.back();
    },
    onError: (error: any) => {
      setHasSubmittedSuccessfully(false);

      let errorArray = null;
      if (error && Array.isArray(error)) {
        errorArray = error;
      }

      if (errorArray) {
        const errorsObject = convertErrorsToSimpleObject(errorArray);
        setFieldErrors(errorsObject);
      }
    },
  });

  const handleSubmit = useCallback(() => {
    const formData = watch();
    mutation.mutate({
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      dateOfBirth: formData.dateOfBirth,
      gender: formData.gender,
      avatar: formData.avatar,
    });
  }, [watch, mutation]);

  const handleDateChange = useCallback(
    (date: { date: string; iso: string }) => {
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

    fieldErrors,
  };
};
