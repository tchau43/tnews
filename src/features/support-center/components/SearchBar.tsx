import React from 'react';
import { TextInput, TouchableOpacity } from 'react-native';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
import { useTheme } from '@react-navigation/native';
import { Search01 } from '@/assets/icons/svg/Search01';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  placeholder,
}) => {
  const { colors } = useTheme();

  return (
    <Box
      flexDirection='row'
      alignItems='center'
      backgroundColor={colors.background}
      borderRadius={40}
      px={16}
      py={4}
      mx={16}
      my={16}
      borderWidth={1}
      borderColor={colors.border}
    >
      <Search01
        size={20}
        color={colors.textSecondary}
        style={{ marginRight: 12 }}
      />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textTertiary}
        returnKeyType='search'
        style={{
          flex: 1,
          fontSize: 16,
          color: colors.text,
          fontFamily: 'Inter-Regular',
        }}
      />
      {value.length > 0 && (
        <TouchableOpacity
          onPress={() => onChangeText('')}
          accessibilityRole='button'
          accessibilityLabel='Clear search'
          hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
          style={{ padding: 4 }}
        >
          <Text fontSize={16} color={colors.textSecondary}>
            ✕
          </Text>
        </TouchableOpacity>
      )}
    </Box>
  );
};
