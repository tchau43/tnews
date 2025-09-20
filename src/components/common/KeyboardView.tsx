import { getTodayAttendance } from '@/features/attendance/apis/getTodayAttendance';
import type { Attendance } from '@/features/attendance/types/attendance';
import { useQuery } from '@tanstack/react-query';

type KeyboardViewProps = KeyboardAvoidingViewProps & {
  children: React.ReactNode;

  disableKeyboardAvoid?: boolean;

  maintainScrollPosition?: boolean;

  keyboardOffset?: number;
};

export function useTodayAttendance() {
  return useQuery<Attendance | null, Error>({
    queryKey: ['attendance', 'today'],
    queryFn: getTodayAttendance,
  });
}
const KeyboardView = ({ 
  children, 
  disableKeyboardAvoid = false,
  keyboardOffset = 0,
  ...props 
}: KeyboardViewProps) => (
  <KeyboardAwareScrollView
    keyboardShouldPersistTaps='handled'
    keyboardDismissMode='interactive'
    alwaysBounceVertical={false}
    // Disable keyboard avoiding nếu cần
    enabled={!disableKeyboardAvoid}
    // Control scroll behavior
    bottomOffset={keyboardOffset}
    // Thêm extraKeyboardSpace để tránh đẩy content lên quá cao
    extraKeyboardSpace={disableKeyboardAvoid ? 0 : 120}
    {...props}
  >
    {children}
  </KeyboardAwareScrollView>
);

export default KeyboardView;