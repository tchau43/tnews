import { TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Box } from '@/components/common/Layout/Box';
import { useTheme } from '@react-navigation/native';

type Props = {
    onPress?: () => void;
};

export function MoreButton({ onPress }: Props) {
    const { colors } = useTheme();
    return (
        <TouchableOpacity
            style={{
                width: 44,
                height: 44,
                borderRadius: 20,
                backgroundColor: colors.card,
                alignItems: 'center',
                justifyContent: 'center',
            }}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <Box
                borderRadius={100}
                borderWidth={2}
                padding={3}
                borderColor={colors.text}
            >
                <Ionicons name="ellipsis-horizontal" size={15} color={colors.text}/>
            </Box>
        </TouchableOpacity>
    );
}

