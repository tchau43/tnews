import React from 'react';
import {
    Image,
    StyleSheet,
    FlatList,
    Pressable,
    Platform,
} from 'react-native';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
import { useTheme } from '@react-navigation/native';

type NewsItem = {
    id: string;
    title: string;
    imageUrl: string;
    timeText: string;     // "2 hours ago"
    category: string;     // "World"
};

type SectionProps = {
    title?: string;
    data: NewsItem[];
    onPressItem?: (item: NewsItem) => void;
    onPressSeeAll?: () => void;
};

export function RecentNewsSection({
                                      title = 'Recent News',
                                      data,
                                      onPressItem,
                                      onPressSeeAll,
                                  }: SectionProps) {
    const { colors } = useTheme();
    return (
        <Box paddingY={16}
             paddingTop={8}>
            <Box marginBottom={8}
                 flexDirection={'row'}
                 alignItems={'center'}
                 justifyContent={'space-between'}>
                <Text fontSize={18}
                      color={colors.text}>{title}</Text>
                <Pressable onPress={onPressSeeAll} hitSlop={8}>
                    <Text fontSize={15}
                          color={colors.primaryVariant}
                          style={{
                              fontWeight: '700'
                          }}>See All</Text>
                </Pressable>
            </Box>

            <FlatList
                data={data}
                keyExtractor={(it) => it.id}
                scrollEnabled={false}
                ItemSeparatorComponent={() => <Box style={{ height: 12 }}/>}
                renderItem={({ item }) => (
                    <Pressable
                        onPress={() => onPressItem?.(item)}
                        style={{
                            flexDirection: 'row',
                            backgroundColor: colors.card,
                            borderRadius: 20,
                            alignItems: 'stretch',
                            gap: 10,
                        }}
                    >
                        <Image source={{ uri: item.imageUrl }} style={styles.thumb}/>
                        <Box style={styles.cardBody}>
                            <Text numberOfLines={2}
                                  style={{
                                      fontSize: 14,
                                      lineHeight: 18,
                                      color: colors.text,
                                      fontWeight: '600',
                                      marginBottom: 6,
                                  }}>
                                {item.title}
                            </Text>

                            <Box style={styles.metaRow}>
                                {/*    meta: {*/}
                                {/*    fontSize: 12,*/}
                                {/*    color: '#6B7280',*/}
                                {/*},*/}
                                <Text fontSize={12}
                                      color={colors.palette.greyscale[400]}>{item.timeText}</Text>
                                <Box style={styles.dot}/>
                                <Text style={styles.meta}>{item.category}</Text>
                            </Box>
                        </Box>
                    </Pressable>
                )}
            />
        </Box>
    );
}

const styles = StyleSheet.create({

    thumb: {
        width: 80,
        height: 80,
        borderRadius: 10,
        marginRight: 12,
    },
    cardBody: {
        flex: 1,
    },

    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    dot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#9CA3AF',
        marginHorizontal: 6,
    },
});
