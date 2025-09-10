import { Box } from '@/components/common/Layout/Box';
import React from 'react';
import UpNextItem from './UpNextItem';

export type UpNextItemType = {
  id: string;
  title: string;
  image: any;
  timeAgo: number;
  category: string;
  timeRead: number;
  onPress?: () => void;
};

type Props = {
  items: ReadonlyArray<UpNextItemType>;
  onItemPress?: (item: UpNextItemType) => void;
};

const UpNextList = ({ items, onItemPress }: Props): JSX.Element => {
  return (
    <Box w='100%'>
      <Box>
        {items.map((item, i) => (
          <Box key={item.id} mb={i === items.length - 1 ? 0 : 12}>
            <UpNextItem {...item} onPress={() => onItemPress?.(item)} />
          </Box>
        ))}
      </Box>
    </Box>
  );
};
export default UpNextList;
