import {Box} from "@/components/common/Layout/Box";
import {Text} from '@/components/common/Text/Text';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import { HeaderHome } from "@/featurea/home/component/HeaderHome";
import TextField from "@/components/common/TextField/TextField";
import Input from "@/components/common/TextField/Input";
import {AntDesign} from "@expo/vector-icons";
import {useState} from "react";
import {HomeTopic} from "@/featurea/home/component/HomeTopic";
import {EventCard} from "@/featurea/home/component/EventCard";
import {RecentNewsSection} from "@/featurea/home/component/RecentNews";
import {TrendingNewsSection} from "@/featurea/home/component/TrendingNewSection";
import {ScrollView} from "react-native";
import {useTheme} from "@react-navigation/native";


const categories = [
    {id: "all", label: "All News"},
    {id: "sports", label: "Sports"},
    {id: "business", label: "Business"},
    {id: "montserrat", label: "Montserrat"},
    {id: "technology", label: "Technology"},
];

const recent = [
    {
        id: "1",
        title: "Elon Musk may be on the brink of achieving the impossible: S...",
        imageUrl: "https://picsum.photos/seed/1/120/120",
        timeText: "2 hours ago",
        category: "World",
    },
    {
        id: "2",
        title: "Elon Musk may be on the brink of achieving the impossible: S...",
        imageUrl: "https://picsum.photos/seed/1/120/120",
        timeText: "2 hours ago",
        category: "World",
    },
    {
        id: "3",
        title: "Elon Musk may be on the brink of achieving the impossible: S...",
        imageUrl: "https://picsum.photos/seed/1/120/120",
        timeText: "2 hours ago",
        category: "World",
    },
];

const trending = [
    {
        id: "t1",
        rank: 1,
        author: "Avery Schmitz",
        authorAvatar: "https://i.pravatar.cc/100?img=1",
        title: "The US now considers these cartels and gangs terrorist group...",
        timeText: "12 hours ago",
        category: "World",
    },
    {
        id: "t2",
        rank: 2,
        author: "Avery Schmitz",
        authorAvatar: "https://i.pravatar.cc/100?img=1",
        title: "The US now considers these cartels and gangs terrorist group...",
        timeText: "12 hours ago",
        category: "World",
    },
    {
        id: "t3",
        rank: 3,
        author: "Avery Schmitz",
        authorAvatar: "https://i.pravatar.cc/100?img=1",
        title: "The US now considers these cartels and gangs terrorist group...",
        timeText: "12 hours ago",
        category: "World",
    },
    {
        id: "t4",
        rank: 4,
        author: "Avery Schmitz",
        authorAvatar: "https://i.pravatar.cc/100?img=1",
        title: "The US now considers these cartels and gangs terrorist group...",
        timeText: "12 hours ago",
        category: "World",
    },
    // ...
];

const HomeScreen = () => {
    const {top} = useSafeAreaInsets();
    const [selected, setSelected] = useState("all");
    const {colors} = useTheme();
    return (
        <Box flex={1}
             paddingTop={top}
             paddingX={16}
             backgroundColor={colors.palette.greyscale[25]}
        >
            <HeaderHome
                name="Polina Shemanova"
                greeting="Good Morning!"
                hasNotification={true}
                onPressNotification={() => console.log("Notification pressed")}
            />
            <TextField
                // value={q}
                // onChange={(t) => setQ(t)}
                placeholder="Search"
                left={() => <AntDesign name="search1" size={24} color="black"/>}
                innerInputWrapper={{
                    backgroundColor: colors.palette.white,
                    borderRadius: 50,
                    borderWidth: 0,
                    height: 60,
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
                    onPress={() => console.log("open")}
                />
                <RecentNewsSection
                    data={recent}
                    onPressItem={(item) => console.log("open", item.id)}
                    onPressSeeAll={() => console.log("see all")}
                />
                <TrendingNewsSection
                    data={trending}
                    onPressItem={(it) => console.log("open", it.id)}
                    onPressSeeAll={() => console.log("see all")}
                />
            </ScrollView>

        </Box>
    )
}

export default HomeScreen