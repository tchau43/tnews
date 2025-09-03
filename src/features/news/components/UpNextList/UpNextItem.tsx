import { useLocalSearchParams } from 'expo-router';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'react-native';
import { UpNextItemType } from './UpNextList';

const UpNextItem = ( item:UpNextItemType) => {
    const {image,title,timeAgo,category} = item;
    return (
        <Box flexDirection="row" gap={12} p={12} rounded={12}  backgroundColor="white" alignItems='center'>
            <Image source={image} style={{ width: 80, height: 80, borderRadius: 8 }} />
            <Box flex={1}>
                <Box mb={8}>
                <Text numberOfLines={2} ellipsizeMode="tail" fontWeight="semibold" fontSize={16}>
                {title}
                </Text>
                </Box>
                <Text color="#818898" fontSize={12}>
                {timeAgo}  •  {category}
                </Text>
            </Box>
        </Box>
    )
}

export default UpNextItem;