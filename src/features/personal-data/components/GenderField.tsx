import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';

export interface GenderFieldProps {
  value?: string;
  onChange: (val: 'Male' | 'Female') => void;
}

export function GenderField({ value, onChange }: GenderFieldProps) {
  const { colors } = useTheme();
  const [open, setOpen] = React.useState(false);

  return (
    <Box style={{ gap: 6, marginBottom: 12 }}>
      <Text fontSize={FontSize.MEDIUM} color={colors.text}>
        Gender
      </Text>
      <Box style={[styles.anchor, open && styles.active]}>
        <TouchableOpacity
          onPress={() => setOpen(!open)}
          activeOpacity={0.8}
          style={[
            styles.select,
            { backgroundColor: colors.background, borderColor: colors.border },
          ]}
        >
          <Text fontSize={FontSize.MEDIUM} color={colors.text}>
            {value || 'Select gender'}
          </Text>
          <Feather name='chevron-down' size={16} color={colors.textSecondary} />
        </TouchableOpacity>
        {open ? (
          <Box
            style={[
              styles.menu,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            {(['Male', 'Female'] as const).map(option => (
              <TouchableOpacity
                key={option}
                style={styles.item}
                onPress={() => {
                  onChange(option);
                  setOpen(false);
                }}
              >
                <Text fontSize={FontSize.MEDIUM}>{option}</Text>
              </TouchableOpacity>
            ))}
          </Box>
        ) : null}
      </Box>
    </Box>
  );
}

const styles = StyleSheet.create({
  anchor: { position: 'relative', zIndex: 5 },
  active: { zIndex: 10 },
  select: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderRadius: 8,
    borderWidth: 1,
  },
  menu: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    marginTop: -2,
    borderRadius: 8,
    borderWidth: 1,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    zIndex: 20,
  },
  item: { paddingHorizontal: 12, paddingVertical: 12 },
});
