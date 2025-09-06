import { Box } from '@/components/common/Layout/Box';
import React from 'react';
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
    <Box w='100%'>
      <Box>
        {items.map(item => (
          <Box key={item.id} mb={12}>
            <UpNextItem {...item} />
          </Box>
        ))}
      </Box>
    </Box>
  );
};
export default UpNextList;
