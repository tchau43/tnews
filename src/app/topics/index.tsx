import { FlatList} from "react-native";
import { Box } from "@/components/common/Layout/Box";
import { colors } from "@/theme/colors";
import { TopicItemProps } from "@/types/topic";
import TopicItem from "./components/TopicItem";

const topicsData: TopicItemProps[] = [
    {
        id: 1,
        name: 'politics',
        postNum: '47.3M'
    },
    {
        id: 2,
        name: 'world news',
        postNum: '32M'
    },
    {
        id: 3,
        name: 'world news',
        postNum: '32M'
    },
    {
        id:4, 
        name: 'world news',
        postNum: '32M'
    },
    {
        id: 5,
        name: 'world news',
        postNum: '32M'
    },
    {
        id: 6,
        name: 'health',
        postNum: '20K'
    },
    {
        id: 7,
        name: 'technology',
        postNum: '42K'
    },
    {
        id: 8,
        name: 'business',
        postNum: '20M'
    },
    {
        id: 9,
        name: 'economy',
        postNum: '26K'
    }
]

export default function Topics() {
    return(  
        <Box flex={1} bgColor={colors.greyscale[25]}>
         <FlatList
            data={topicsData}
            keyExtractor={item => item.id.toString()}
            renderItem={({item}) => <TopicItem {...item}/>}
         />
        </Box>

    )
}