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
import { categories, recentNews, trendingNews } from '@/features/home/api';



const HomeScreen = () => {
    const { top } = useSafeAreaInsets();
    const [selected, setSelected] = useState('all');
    const { colors } = useTheme();
    console.log('colors', colors.card);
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
                onPressNotification={() => console.log('Notification pressed')}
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
                    imageUrl="https://images.pexels.com/photos/269948/pexels-photo-269948.jpeg"
                    category="Sports"
                    title="Lewis Hamilton feels ‘invigorated’ ahead of new F1 season for Ferrari"
                    timeText="Just Now"
                    readTimeText="5 mins read"
                    onPress={() => console.log('open')}
                />
                <RecentNewsSection
                    data={recentNews}
                    onPressItem={(item) => console.log('open', item.id)}
                    onPressSeeAll={() => console.log('see all')}
                />
                <TrendingNewsSection
                    data={trendingNews}
                    onPressItem={(it) => console.log('open', it.id)}
                    onPressSeeAll={() => console.log('see all')}
                />
            </ScrollView>

        </Box>
    );
};

export default HomeScreen;