import React from 'react';
import { Image, TouchableOpacity } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';

type TrendingItem = {
    id: string;
    rank: number;
    author: string;
    authorAvatar: string;
    title: string;
    timeText: string;
    category: string;
};

type Props = {
    title?: string;
    data: TrendingItem[];
    onPressItem?: (item: TrendingItem) => void;
    onPressSeeAll?: () => void;
};

export function TrendingNewsSection({
                                        title = 'Trending News',
                                        data,
                                        onPressItem,
                                        onPressSeeAll,
                                    }: Props) {
    const { colors } = useTheme();

    return (
        <Box>
            <Box flexDirection="row" alignItems="center" justifyContent="space-between" marginY={18}>
                <Text fontSize={18} fontWeight={'semibold'} color={colors.text}>{title}</Text>
                <Box onPress={onPressSeeAll} accessibilityRole="button" hitSlop={8}>
                    <Text fontSize={15} fontWeight="semibold" color={colors.primary}>See All</Text>
                </Box>
            </Box>

            <Box>
                {data.map((item, idx) => (
                    <Box key={item.id} marginBottom={idx === data.length - 1 ? 0 : 10}>
                        <TouchableOpacity activeOpacity={0.85} onPress={() => onPressItem?.(item)}>
                            <Box
                                flexDirection="row"
                                alignItems="stretch"
                                gap={10}
                                borderRadius={20}
                                backgroundColor={colors.card}
                                padding={12}
                            >
                                <Box width={42} borderRadius={12} paddingTop={4} alignItems="center"
                                     justifyContent="flex-start">
                                    <Text fontSize={25} fontWeight="semibold" color={colors.rankPrimary}>
                                        {item.rank.toString().padStart(2, '0')}
                                    </Text>
                                </Box>

                                <Box flex={1}>
                                    <Box flexDirection="row" alignItems="center" marginBottom={6} gap={8}>
                                        <Box width={20} height={20} borderRadius={10} overflow="hidden"
                                             backgroundColor="#E5E7EB">
                                            <Image source={{ uri: item.authorAvatar }} style={{ flex: 1 }}/>
                                        </Box>
                                        <Text numberOfLines={1} fontSize={12} fontWeight="semibold" color="#6B7280">
                                            {item.author}
                                        </Text>
                                    </Box>

                                    <Text numberOfLines={2} fontSize={14} fontWeight="semibold" color={colors.text}
                                          marginBottom={8}>
                                        {item.title}
                                    </Text>

                                    <Box flexDirection="row" alignItems="center">
                                        <Text fontSize={14} color={colors.textSecondary}>
                                            {item.timeText}
                                        </Text>
                                        <Box width={4} height={4} borderRadius={2}
                                             backgroundColor={colors.textSecondary} marginHorizontal={6}/>
                                        <Text fontSize={14} color={colors.textSecondary}>
                                            {item.category}
                                        </Text>
                                    </Box>
                                </Box>
                            </Box>
                        </TouchableOpacity>
                    </Box>
                ))}
            </Box>
        </Box>
    );
}
