import React from 'react';
import type { KeyboardAvoidingViewProps } from 'react-native-keyboard-controller';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

type KeyboardViewProps = KeyboardAvoidingViewProps & {
  children: React.ReactNode;
};

const KeyboardView = ({ children, ...props }: KeyboardViewProps) => (
  <KeyboardAwareScrollView
    keyboardShouldPersistTaps='handled'
    keyboardDismissMode='interactive'
    alwaysBounceVertical={false}
    {...props}
  >
    {children}
  </KeyboardAwareScrollView>
);

export default KeyboardView;
