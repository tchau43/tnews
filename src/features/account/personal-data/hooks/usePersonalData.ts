// hooks/usePersonalData.ts
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { mockPersonalData } from '../apis/getPersonalData';
import type { PersonalData, AccountInfo, EmployeeInfo } from '../types';

export const usePersonalData = () => {
  const [personalData, setPersonalData] =
    useState<PersonalData>(mockPersonalData);
  const [isLoading, setIsLoading] = useState(false);

  const accountForm = useForm<AccountInfo>({
    defaultValues: personalData.account,
    mode: 'onChange',
  });

  const employeeForm = useForm<EmployeeInfo>({
    defaultValues: personalData.employee,
    mode: 'onChange',
  });

  useEffect(() => {
    const loadPersonalData = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));

      accountForm.reset(personalData.account);
      employeeForm.reset(personalData.employee);

      setIsLoading(false);
    };

    loadPersonalData();
  }, []);

  const refreshData = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));

    accountForm.reset(personalData.account);
    employeeForm.reset(personalData.employee);

    setIsLoading(false);
  };

  const getCurrentData = () => {
    return {
      account: accountForm.getValues(),
      employee: employeeForm.getValues(),
      avatar: personalData.avatar,
      name: personalData.name,
    };
  };

  const updateField = (
    section: 'account' | 'employee',
    fieldName: string,
    value: any,
  ) => {
    if (section === 'account') {
      accountForm.setValue(fieldName as keyof AccountInfo, value);
    } else {
      employeeForm.setValue(fieldName as keyof EmployeeInfo, value);
    }
  };

  return {
    personalData,
    accountForm,
    employeeForm,
    isLoading,
    refreshData,
    getCurrentData,
    updateField,
  };
};
