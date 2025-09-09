/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TouchableOpacity } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

export default function RequestScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation('request');
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <Box px={16}>
        {/* Leave Reqauest */}
        <Box
          flexDirection='row'
          alignItems='center'
          backgroundColor='#F9F9F9'
          borderRadius={12}
          mb={12}
          px={16}
          py={12}
        >
          <MaterialCommunityIcons name='run' size={28} color='#A89B91' />
          <Box ml={12} flex={1}>
            <Text fontSize={16} fontWeight='medium'>
              Leave Request
            </Text>
          </Box>
          <TouchableOpacity>
            <Feather name='edit-3' size={22} color='#A89B91' />
          </TouchableOpacity>
          <Box ml={16}>
            <Feather name='file-text' size={22} color='#A89B91' />
          </Box>
        </Box>
        {/* OT Request */}
        <Box
          flexDirection='row'
          alignItems='center'
          backgroundColor='#F9F9F9'
          borderRadius={12}
          mb={12}
          px={16}
          py={12}
        >
          <MaterialCommunityIcons name='shovel' size={28} color='#A89B91' />
          <Box ml={12} flex={1}>
            <Text fontSize={16} fontWeight='medium'>
              OT Request
            </Text>
          </Box>
          <TouchableOpacity>
            <Feather name='edit-3' size={22} color='#A89B91' />
          </TouchableOpacity>
          <Box ml={16}>
            <Feather name='file-text' size={22} color='#A89B91' />
          </Box>
        </Box>
      </Box>
    </SafeAreaView>
  );
}
