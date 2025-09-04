import React from 'react';
import { NotificationCard, NotificationItem } from '@/features/home/component/NotificationCard';
import { Box } from '@/components/common/Layout/Box';
import { useTheme } from '@react-navigation/native';


const today: NotificationItem[] = [
    {
        id: '1',
        title: 'Notifications',
        description: 'Lorem Ipsum has been the industry\'s standard dummy text ever since the...',
        time: '8.34 AM'
    },
    {
        id: '2',
        title: 'Notifications',
        description: 'Lorem Ipsum has been the industry\'s standard dummy text ever since the...',
        time: '8.34 AM'
    },
    {
        id: '3',
        title: 'Notifications',
        description: 'Lorem Ipsum has been the industry\'s standard dummy text ever since the...',
        time: '8.34 AM'
    },
];

const yesterday: NotificationItem[] = [
    {
        id: '4',
        title: 'Notifications',
        description: 'Lorem Ipsum has been the industry\'s standard dummy text ever since the...',
        time: '8.34 AM'
    },
    {
        id: '5',
        title: 'Notifications',
        description: 'Lorem Ipsum has been the industry\'s standard dummy text ever since the...',
        time: '8.34 AM'
    },
];

export default function NotificationScreen() {
    const {colors} = useTheme()
    return (
        <Box
            flex={1}
            padding={16}
            backgroundColor={colors.background}
        >
            <NotificationCard title="Today" data={today}/>
            <NotificationCard title="Yesterday" data={yesterday}/>
        </Box>
    );
}
