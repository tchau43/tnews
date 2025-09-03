import React from 'react';
import { FlatList } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import UpNextItem from './UpNextItem';

export type UpNextItemType = {
  id: string;
  title: string;
  image: any;          
  timeAgo: string;    
  category: string;    
};

type Props = {
  items: UpNextItemType[];
};

const UpNextList = ({ items }: Props): JSX.Element => {
    return (
      <Box w="100%">
        <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ rowGap: 12 }}
        scrollEnabled={false}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Box>
            <UpNextItem {...item} />
          </Box>
        )}
      />
      </Box>
    );
  };
  export default UpNextList;