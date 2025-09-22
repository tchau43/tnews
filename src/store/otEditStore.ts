import { create } from 'zustand';
import type { OvertimeRequestPayload } from '@/features/overtime/types';

export type OvertimeEditPrefill = Partial<
  Pick<OvertimeRequestPayload, 'startDateTime' | 'endDateTime' | 'reason'>
>;

type OvertimeEditStore = {
  prefill: OvertimeEditPrefill | null;
  setPrefill: (data: OvertimeEditPrefill) => void;
  clearPrefill: () => void;
};

export const useOvertimeEditStore = create<OvertimeEditStore>((set) => ({
  prefill: null,
  setPrefill: (data) => set({ prefill: { ...data } }),
  clearPrefill: () => set({ prefill: null }),
}));

export default useOvertimeEditStore;


