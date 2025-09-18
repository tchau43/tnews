// src/hooks/useKeyboardAwareScroll.ts
import { KeyboardAwareScrollViewProps } from 'react-native-keyboard-controller';

type Options = Partial<Pick<
  KeyboardAwareScrollViewProps,
  'bottomOffset' | 'extraKeyboardSpace' | 'enabled' | 'disableScrollOnKeyboardHide' | 'contentContainerStyle' | 'style'
>>;

export function useKeyboardAwareScroll(options?: Options) {
  return {
    scrollProps: {
      bottomOffset: 20,
      extraKeyboardSpace: 0,
      ...options,
    } satisfies KeyboardAwareScrollViewProps,
  };
}