import React from 'react';
import { ImageBackground, StyleSheet, TouchableOpacity } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';

type Props = {
    imageUrl: string;
    category: string;
    title: string;
    timeText: string;
    readTimeText: string;
    onPress?: () => void;
};

export const EventCard: React.FC<Props> = ({
                                               imageUrl,
                                               category,
                                               title,
                                               timeText,
                                               readTimeText,
                                               onPress,
                                           }) => {
    const { colors } = useTheme();

    return (
        <TouchableOpacity
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel={title}
            onPress={onPress}
            style={styles.card}
        >
            <Box borderRadius={16} overflow="hidden" backgroundColor="#E5E7EB">
                <ImageBackground source={{ uri: imageUrl }} style={styles.image} resizeMode="cover">
                    <Box p={14} gap={8} flex={1}>
                        <Box
                            alignSelf="flex-start"
                            position="absolute"
                            top={20}
                            left={10}
                            px={10}
                            py={6}
                            borderRadius={12}
                            backgroundColor="rgba(255, 255, 255, 0.32)"
                        >
                            <Text fontSize={12} fontWeight="semibold" color="#111827">
                                {category}
                            </Text>
                        </Box>
                        <Text numberOfLines={2} fontSize={16} fontWeight="bold" color="#ffffff" style={styles.title}>
                            {title}
                        </Text>
                        <Box mt={2} flexDirection="row" alignItems="center" gap={8}>
                            <Text fontSize={12} color={colors.timeText}>
                                {timeText}
                            </Text>
                            <Box
                                width={4}
                                height={4}
                                borderRadius={2}
                                backgroundColor={colors.timeText}
                            />
                            <Text fontSize={12} color={colors.timeText}>
                                {readTimeText}
                            </Text>
                        </Box>
                    </Box>
                </ImageBackground>
            </Box>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        width: '100%',
    },
    image: {
        height: 200,
        width: '100%',
        justifyContent: 'flex-end',
    },
    title: {
        paddingTop: 100,
        lineHeight: 22,
    },
});
