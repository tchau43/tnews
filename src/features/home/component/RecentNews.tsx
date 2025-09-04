import React from 'react';
import { Image, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';
import { NewsItem } from '@/features/home/types';


type SectionProps = {
    data: NewsItem[];
    onPressItem?: (item: NewsItem) => void;
    onPressSeeAll?: () => void;
    title?: string;
};

export const RecentNewsSection: React.FC<SectionProps> = ({
                                                              data,
                                                              onPressItem,
                                                              onPressSeeAll,
                                                              title = 'Recent News',
                                                          }) => {
    const { colors } = useTheme();

    return (
        <Box>
            <Box flexDirection="row" alignItems="center" justifyContent="space-between" marginY={15}>
                <Text fontSize={18} fontWeight="semibold">{title}</Text>
                <Box onPress={onPressSeeAll} accessibilityRole="button">
                    <Text fontSize={16} fontWeight="semibold" color={colors.primary}>See All</Text>
                </Box>
            </Box>

            <FlatList
                data={data}
                keyExtractor={(it) => it.id}
                scrollEnabled={false}
                ItemSeparatorComponent={() => <Box height={10} />}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={() => onPressItem?.(item)}
                        accessibilityRole="button"
                        style={styles.item}
                    >
                        <Image source={{ uri: item.imageUrl }} style={styles.thumb} />

                        <Box flex={1}>
                            <Text numberOfLines={2} fontSize={14} fontWeight="semibold" style={styles.title}>
                                {item.title}
                            </Text>

                            <Box flexDirection="row" alignItems="center">
                                <Text fontSize={12} color={colors.textSecondary}>
                                    {item.timeText}
                                </Text>
                                <Box width={4} height={4} borderRadius={2} backgroundColor={colors.textSecondary} mx={6} />
                                <Text fontSize={12} color={colors.textSecondary}>
                                    {item.readTimeText}
                                </Text>
                                {item.category ? (
                                    <>
                                        <Box width={4} height={4} borderRadius={2} backgroundColor={colors.textSecondary} mx={6} />
                                        <Text fontSize={12} color={colors.textSecondary}>
                                            {item.category}
                                        </Text>
                                    </>
                                ) : null}
                            </Box>
                        </Box>
                    </TouchableOpacity>
                )}
            />
        </Box>
    );
};

const styles = StyleSheet.create({
    item: {
        flexDirection: 'row',
        gap: 12,
    },
    thumb: {
        width: 96,
        height: 72,
        borderRadius: 10,
    },
    title: {
        marginBottom: 8,
    },
});
