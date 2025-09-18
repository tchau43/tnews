// src/hooks/useKeyboardAwareScroll.ts
import type { KeyboardAwareScrollViewProps } from 'react-native-keyboard-controller';
import { useMemo } from 'react';

type Options = Partial<Pick<
  KeyboardAwareScrollViewProps,
  'bottomOffset' | 'extraKeyboardSpace' | 'enabled' | 'disableScrollOnKeyboardHide' | 'contentContainerStyle' | 'style'
>>;

export function useKeyboardAwareScroll(options?: Options) {
  const scrollProps = useMemo(
    () =>
      ({
        bottomOffset: 20,
        extraKeyboardSpace: 0,
        ...options,
      } satisfies KeyboardAwareScrollViewProps),
    [options],
  );
  return { scrollProps };
}