import React, { memo } from 'react';
import { FlatList, Image, StyleSheet, TouchableOpacity, BoxStyle } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';

export type NotificationItem = {
    id: string;
    title: string;
    description: string;
    time: string;
    iconUri?: string;        // optional: override icon
};

type Props = {
    title: string;
    data: NotificationItem[];
    containerStyle?: BoxStyle;
    onPressItem?: (item: NotificationItem) => void;
};

export const NotificationCard = memo(function NotificationCard({
                                                                   title,
                                                                   data,
                                                                   containerStyle,
                                                                   onPressItem,
                                                               }: Props) {
    const { colors } = useTheme();
    const Card = ({ item }: { item: NotificationItem }) => (
        <TouchableOpacity
            onPress={() => onPressItem?.(item)}
            style={[
                styles.card,
                {
                    backgroundColor: colors.card,
                },
            ]}
        >
            <Box
                marginRight={15}
                borderRadius={50}
                backgroundColor={colors.primary}
                width={48}
                height={48}
            >
                <Image
                    source={{
                        uri: item.iconUri ?? 'https://img.icons8.com/color/96/confetti.png',
                    }}
                    style={styles.avatar}
                />
            </Box>
            <Box
                flex={1}
            >
                <Box
                    flexDirection={'row'}
                    justifyContent={'space-between'}
                    marginBottom={6}
                >
                    <Text
                        fontSize={16}
                        fontWeight={'bold'}
                        style={{ fontWeight: 700 }}>
                        {item.title}
                    </Text>
                    <Text
                        color={colors.palette.greyscale[400]}
                    >{item.time}</Text>
                </Box>
                <Text fontSize={15} numberOfLines={2}>
                    {item.description}
                </Text>
            </Box>
        </TouchableOpacity>
    );

    return (
        <Box marginBottom={10}>
            <Text
                fontSize={14}
                fontWeight={'medium'}
            >{title}</Text>
            <FlatList
                data={data}
                keyExtractor={(it) => it.id}
                renderItem={({ item }) => <Card item={item}/>}
                scrollEnabled={false}
            />
        </Box>
    );
});

const styles = StyleSheet.create({
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
    },
    card: {
        flexDirection: 'row',
        padding: 12,
        borderRadius: 12,
        marginVertical: 5,
        alignItems: 'center',
        height: 105,
        justifyContent: 'center',
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 48,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 4,
    },
    title: {
        fontSize: 14,
        fontWeight: '600',
        flex: 1,
        marginRight: 8,
    },
    time: {
        fontSize: 12,
    },
    description: {
        fontSize: 13,
        opacity: 0.8,
    },
});
