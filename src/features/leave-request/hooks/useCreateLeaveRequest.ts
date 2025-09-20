import { useMutation } from '@tanstack/react-query';
import { createLeaveRequest } from '../api/createLeaveRequests';
import { CreateLeaveRequestForm } from '../types/schema';
import type { LeaveRequest } from '../types';

export function useCreateLeaveRequestMutation() {
  return useMutation<LeaveRequest, Error, CreateLeaveRequestForm>({
    mutationFn: async (formData: CreateLeaveRequestForm) => {
      return createLeaveRequest(formData);
    },
  });
}
