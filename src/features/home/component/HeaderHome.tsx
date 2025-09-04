import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';
import NotificationIcon from '@/assets/icons/NotificationIcon';

type HeaderProps = {
    greeting?: string;
    name: string;
    onPressNotification?: () => void;
    hasNotification?: boolean;
};

export const HeaderHome: React.FC<HeaderProps> = ({
                                                      greeting = 'Good Morning!',
                                                      name,
                                                      onPressNotification,
                                                      hasNotification = false,
                                                  }) => {
    const { colors } = useTheme();
    return (
        <Box
            flexDirection="row"
            justifyContent="space-between"
            alignItems="center"
            paddingTop={10}
        >
            <Box>
                <Text fontSize={20} fontWeight="semibold" color={colors.text}>
                    {greeting}
                </Text>
                <Text fontSize={14} fontWeight="normal">
                    {name}
                </Text>
            </Box>
            <Box
                onPress={onPressNotification}
                accessibilityRole="button"
                accessibilityLabel="Notifications"
                accessibilityHint="Opens notifications"
                position="relative"
                p={10}
                backgroundColor={colors.card}
                borderRadius={50}
            >
                <NotificationIcon color={colors.text} size={25} />
                {hasNotification && (
                    <Box
                        backgroundColor={colors.error}
                        height={10}
                        width={10}
                        position="absolute"
                        top={8}
                        right={5}
                        borderRadius={10}
                    />
                )}
            </Box>
        </Box>
    );
};
