import { create } from 'zustand';

type OvertimeEditPrefill = {
  startTime?: string;
  endTime?: string;
  reason?: string;
};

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


