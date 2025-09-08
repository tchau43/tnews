import React from 'react';
import { TextInput, TouchableOpacity } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
import { useTheme } from '@react-navigation/native';
import { Search01 } from '@/assets/icons/svg/Search01';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  containerStyle?: StyleProp<ViewStyle>;
  clearA11yLabel?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  placeholder,
  containerStyle,
  clearA11yLabel,
}) => {
  const { colors } = useTheme();
  const inputRef = React.useRef<React.ComponentRef<typeof TextInput>>(null);

  return (
    <Box
      flexDirection='row'
      alignItems='center'
      backgroundColor={colors.background}
      borderRadius={40}
      px={16}
      py={4}
      borderWidth={1}
      borderColor={colors.border}
      style={containerStyle}
    >
      <Search01
        size={20}
        color={colors.textSecondary}
        style={{ marginRight: 12 }}
      />
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textTertiary}
        returnKeyType='search'
        autoCapitalize='none'
        autoCorrect={false}
        accessibilityLabel={placeholder ?? 'Search'}
        testID='supportCenter.searchInput'
        style={{
          flex: 1,
          fontSize: 16,
          color: colors.text,
          fontFamily: 'Inter-Regular',
        }}
      />
      {value.length > 0 && (
        <TouchableOpacity
          onPress={() => {
            onChangeText('');
            inputRef?.current?.focus?.();
          }}
          accessibilityRole='button'
          accessibilityLabel={clearA11yLabel ?? 'Clear search'}
          accessibilityHint='Clears the current search text'
          hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
          style={{ padding: 4 }}
        >
          <Text
            fontSize={16}
            color={colors.textSecondary}
            accessible={false}
            importantForAccessibility="no"
          >
            ✕
          </Text>
        </TouchableOpacity>
      )}
    </Box>
  );
};
