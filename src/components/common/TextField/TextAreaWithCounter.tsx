import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react';
import type { TextInput } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import TextField from './TextField';
import type { TextAreaWithCounterProps } from './types';

const TextAreaWithCounter = forwardRef<TextInput, TextAreaWithCounterProps>(
  (
    {
      label,
      placeholder,
      value = '',
      onChangeText,
      maxLength = 200,
      containerStyle,
      textAreaStyle,
      counterStyle,
      counterPosition = 'bottom-left',
      showCounter = true,
      counterColor,
      backgroundColor,
      padding,
      paddingHorizontal,
      paddingVertical,
      paddingTop,
      paddingRight,
      paddingBottom,
      paddingLeft,
      margin,
      marginHorizontal,
      marginVertical,
      marginTop,
      marginRight,
      marginBottom,
      marginLeft,
      ...props
    },
    ref,
  ) => {
    const { colors } = useTheme();
    const innerInputRef = useRef<TextInput | null>(null);

    // Expose the inner input ref to parent
    useImperativeHandle(ref, () => innerInputRef.current as TextInput);

    const characterCount = value?.length || 0;

    const getCounterPositionStyle = () => {
      const baseStyle = {
        position: 'absolute' as const,
        zIndex: 1,
      };

      switch (counterPosition) {
        case 'bottom-right':
          return { ...baseStyle, bottom: 24, right: 12 };
        case 'top-left':
          return { ...baseStyle, top: 24, left: 12 };
        case 'top-right':
          return { ...baseStyle, top: 24, right: 12 };
        case 'bottom-left':
        default:
          return { ...baseStyle, bottom: 24, left: 12 };
      }
    };

    return (
      <Box
        style={containerStyle}
        onPress={() => {
          innerInputRef.current?.focus?.();
        }}
        h={132}
        // margin controls
        m={margin}
        mx={marginHorizontal}
        my={marginVertical}
        mt={marginTop}
        mr={marginRight}
        mb={marginBottom}
        ml={marginLeft}
        // padding controls
        p={padding}
        px={paddingHorizontal}
        py={paddingVertical}
        pt={paddingTop}
        pr={paddingRight}
        pb={paddingBottom}
        pl={paddingLeft}
      >
        <Box position='relative'>
          <TextField
            {...props}
            ref={innerInputRef}
            label={label}
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
            maxLength={maxLength}
            multiline
            numberOfLines={4}
            textAlignVertical='top'
            innerInputWrapper={{
              backgroundColor: backgroundColor || colors.card,
              borderRadius: 12,
              height: 132, // consider minHeight if supporting Dynamic Type
              paddingTop: 8,
              alignItems: 'flex-start',
              paddingBottom: showCounter ? 28 : 18, // Tạo space cho counter
              ...textAreaStyle,
            }}
          />

          {showCounter && (
            <Box pointerEvents='none' style={getCounterPositionStyle()}>
              <Text
                fontSize={12}
                color={counterColor || colors.textSecondary}
                style={counterStyle}
              >
                {characterCount}/{maxLength}
              </Text>
            </Box>
          )}
        </Box>
      </Box>
    );
  },
);

TextAreaWithCounter.displayName = 'TextAreaWithCounter';

export default memo(TextAreaWithCounter);
