import React, { useState } from 'react';
import { Box } from '@/components/common/Layout/Box';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HeaderHome } from '@/features/home/component/HeaderHome';
import TextField from '@/components/common/TextField/TextField';
import { AntDesign } from '@expo/vector-icons';
import { HomeTopic } from '@/features/home/component/HomeTopic';
import { EventCard } from '@/features/home/component/EventCard';
import { RecentNewsSection } from '@/features/home/component/RecentNews';
import { TrendingNewsSection } from '@/features/home/component/TrendingNewsSection';
import { ScrollView } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { categories, featuredEvent, recentNews, trendingNews } from '@/features/home/api';

const HomeScreen = () => {
    const { top } = useSafeAreaInsets();
    const [selected, setSelected] = useState('all');
    const { colors } = useTheme();
    return (
        <Box flex={1}
             paddingTop={top}
             paddingX={16}
             backgroundColor={colors.background}
        >
            <HeaderHome
                name="Polina Shemanova"
                greeting="Good Morning!"
                hasNotification={true}
            />
            <TextField
                placeholder="Search"
                left={() => <AntDesign name="search1" size={24} color={colors.textTertiary}/>}
                innerInputWrapper={{
                    backgroundColor: colors.card,
                    borderRadius: 50,
                    borderWidth: 0,
                    height: 59,
                }}
                inputStyle={{
                    fontSize: 17,
                }}
            />
            <HomeTopic
                data={categories}
                selectedId={selected}
                onChange={setSelected}
            />
            <ScrollView>
                <EventCard
                    imageUrl={featuredEvent.imageUrl}
                    category={featuredEvent.category}
                    title={featuredEvent.title}
                    timeText={featuredEvent.timeText}
                    readTimeText={featuredEvent.readTimeText}
                />
                <RecentNewsSection
                    data={recentNews}
                />
                <TrendingNewsSection
                    data={trendingNews}
                />
            </ScrollView>
        </Box>
    );
};

export default HomeScreen;