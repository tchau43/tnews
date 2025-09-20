import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchUserProfile } from '../api/patchUserProfile';
import type { GetParamsPatchUser } from '../types';
export const usePatchUserProfile = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (params: GetParamsPatchUser) => {
      console.log('🔄 usePatchUserProfile called with:', params);
      return patchUserProfile(params);
    },
    onSuccess: data => {
      console.log('✅ usePatchUserProfile success:', data);
      qc.invalidateQueries({ queryKey: ['userProfile'] });
    },
    onError: error => {
      console.error('❌ usePatchUserProfile error:', error);
    },
  });
};
