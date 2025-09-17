import React from 'react';
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout/Box';
import { useTheme } from '@react-navigation/native';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { TopicKey } from '../../types/setup-account';
import TopicItem from './TopicItem';
import { setupAccount } from '../../translations/setup-account.en';
import { router } from 'expo-router';
import { ScrollView } from 'react-native-gesture-handler';
import { FontSize } from '@/theme/fonts';

const TopicsScreen = ({ onNext }: { onNext: () => void }) => {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation('setupAccount');

  const [selectedTopics, setSelectedTopics] = useState<TopicKey[]>([]);

  const handleChange = (topic: TopicKey) => {
    setSelectedTopics(prev => {
      if (prev.includes(topic)) {
        return prev.filter(item => item !== topic);
      } else {
        return [...prev, topic];
      }
    });
  };

  return (
    <Box height={'100%'} flex={1} mt={0}>
      <ScrollView>
        <Box
          flexDirection='row'
          flexWrap='wrap'
          mt={24}
          paddingBottom={6}
          rowGap={16}
          columnGap={12}
          flex={1}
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
      </ScrollView>

      <Box paddingBottom={insets.bottom + 6} gap={4}>
        <Button
          text={t('topics.continue')}
          contentStyle={{ paddingHorizontal: 13.5 }}
          textStyle={{
            fontWeight: 'semibold',
            fontSize: FontSize.LARGE,
            lineHeight: 24,
          }}
          onPress={onNext}
        />

        <Button
          variant='text'
          text={t('topics.skip')}
          contentStyle={{ paddingHorizontal: 13.5 }}
          textStyle={{
            fontWeight: 'semibold',
            fontSize: FontSize.LARGE,
            lineHeight: 24,
          }}
          onPress={onNext}
        />
      </Box>
    </Box>
  );
};

export default TopicsScreen;
