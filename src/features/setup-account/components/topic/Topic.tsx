import React from 'react';
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';

import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TopicKey } from '../../types/setup-account';
import TopicItem from './TopicItem';
import { setupAccount } from '../../translations/setup-account.en';

const TopicsScreen = ({ onNext }: { onNext: () => void }) => {
  const insets = useSafeAreaInsets();
  const { colors: themeColors } = useTheme();
  const { t } = useTranslation('setupAccount');

  const [selectedTopics, setSelectedTopics] = useState<TopicKey[]>([]);

  const handleChange = (topic: TopicKey) => {
    console.log('topic: ', topic);
    setSelectedTopics(prev => {
      if (prev.includes(topic)) {
        return prev.filter(item => item !== topic);
      } else {
        return [...prev, topic];
      }
    });
  };

  return (
    <Box height={'100%'} flex={1} mt={24}>
      <Box flex={1}>
        <Box
          flexDirection='row'
          flexWrap='wrap'
          mt={24}
          gap={8}
          rowGap={16}
          columnGap={12}
        >
          {(Object.keys(setupAccount.topics.topicList) as TopicKey[]).map(
            key => {
              return (
                <TopicItem
                  key={key}
                  isSelected={selectedTopics.includes(key)}
                  topicKey={key}
                  label={t(`topics.topicList.${key}`)}
                  onChange={handleChange}
                />
              );
            },
          )}
        </Box>
      </Box>

      <Box paddingBottom={insets.bottom + 6} gap={4}>
        <Button
          text={t('topics.continue')}
          contentStyle={{ paddingHorizontal: 13.5 }}
          textStyle={{ fontWeight: 'semibold', fontSize: 16 }}
          onPress={onNext}
        />

        <Button
          variant='secondary'
          text={t('topics.skip')}
          contentStyle={{ paddingHorizontal: 13.5 }}
          textStyle={{ fontWeight: 'semibold', fontSize: 16 }}
        />
      </Box>
    </Box>
  );
};

export default TopicsScreen;
