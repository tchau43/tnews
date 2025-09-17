import { useMutation } from '@tanstack/react-query';
import type { LeaveRequest } from '../types/types';
import { createLeaveRequest } from '../api/createLeaveRequests';
import { CreateLeaveRequestForm } from '../types/schema';

export function useCreateLeaveRequestMutation() {
  return useMutation<LeaveRequest, Error, CreateLeaveRequestForm>({
    mutationFn: async (formData: CreateLeaveRequestForm) => {
      return createLeaveRequest(formData);
    },
  });
}
