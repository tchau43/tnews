import { Box } from '@/components/common/Layout/Box';
import { LeaveRequest } from '../types/types';
import { TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { BorderRadius } from '@/theme/borderRadius';
import PenLinearIcon from '@/assets/icons/PenLinearIcon';
import DeleteButton from './DeleteButton';
import StatusLabel from './StatusLabel';
import { useDeleteLeaveRequestsMutation } from '../hooks/useDeleteLeaveRequest';
import { useCallback } from 'react';

const ActionBar = ({ item }: { item: LeaveRequest }) => {
  const { colors } = useTheme();

  if (item.status === 'pending') {
    return (
      <Box flexDirection='row' gap={8}>
        <TouchableOpacity>
          <Box
            border={1}
            borderColor={colors.palette.neutral[8]}
            borderRadius={BorderRadius.FULL}
            backgroundColor={colors.palette.orange[6]}
            padding={8}
            alignItems='center'
            justifyContent='center'
          >
            <PenLinearIcon />
          </Box>
        </TouchableOpacity>

        <DeleteButton leaveRequestId={item.id} />
      </Box>
    );
  }

  return <StatusLabel status={item.status} />;
};

export default ActionBar;
